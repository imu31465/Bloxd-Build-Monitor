# Changed — Bundle Modifications Report (Part 015 / 073)

- **Updated at**: `2026-12-01T00:58 JST`
- **Part**: `15 / 73` (**286** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/285.js` (rsoc6a.fa9d956b → u1vbvt.471173eb · continued)

- **File**: `bundles/bloxd.io/chunks/js/285.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2)

#### 2. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L8-L74` → after: `L10-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L10-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/285.js#L10-L408) · [Before (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/285.js#L8-L74)

```diff
-     var fX = CX(5599),
-       aX = CX(37839),
-       nX = CX(1288),
-       AX = CX(37846);
-     const oX = new Map;
- 
-     function iX(XX, RX, CX, iX, LX) {
-       let cX, dX = 0;
-       if (RX) cX = new fX.Howl({
-         src: [`${nX.clientSideServerUrls.staticUrl}/sounds/music/${XX}.mp3`],
-         html5: !0,
-         volume: CX
-       });
-       else {
-         const RX = (0, aX.u)(XX);
-         dX = RX.ms / 1e3, cX = oX.get(XX), cX || (cX = new fX.Howl({
- ... (51 more removed lines; see GitHub link above)
+     var oC, aC = lC(39177),
+       PC = lC(39144);
+     ! function(CC) {
+       CC[CC.CW = 0] = "CW", CC[CC.CCW = 1] = "CCW"
+     }(oC || (oC = {}));
+     class AC {
+       static Interpolate(CC, DC, lC, oC, aC) {
+         if (0 === CC) return 0;
+         const PC = 1 - 3 * oC + 3 * DC,
+           AC = 3 * oC - 6 * DC,
+           KC = 3 * DC;
+         let LC = CC;
+         for (let vC = 0; vC < 5; vC++) {
+           const DC = LC * LC;
+           LC -= (PC * (DC * LC) + AC * DC + KC * LC - CC) * (1 / (3 * PC * DC + 2 * AC * LC + KC)), LC = Math.min(1, Math.max(0, LC))
+         }
+ ... (383 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/286.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/286.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469)

#### 1. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L4-L6` → after: `L4-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L4-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L4-L71) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L4-L6)

```diff
-   41781: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       default: () => sX
+   40933: (CC, DC, lC) => {
+     var oC = {
+       "./cape_cow_cream.png": 29479,
+       "./cape_cow_normal.png": 29481,
+       "./cape_creator_level1.png": 29487,
+       "./cape_creator_level2.png": 29491,
+       "./cape_creator_level3.png": 29500,
+       "./cape_none.png": 29508,
+       "./cape_pig.png": 29514,
+       "./cape_sheep.png": 29522,
+       "./cape_super.png": 29531,
+       "./cape_super_inverted.png": 29540,
+       "./cape_youtuber.png": 29549
+     };
+ 
+     function aC(CC) {
+ ... (52 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L8-L66` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L73-L78) · [Before (L8-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L8-L66)

```diff
-     CX(7393);
-     var fX = CX(58),
-       aX = CX(41789),
-       nX = CX(42057),
-       AX = CX(42170),
-       oX = CX(42212),
-       iX = CX(42231),
-       LX = CX(38657),
-       cX = CX(38542),
-       dX = CX(42375),
-       hX = CX(42433),
-       PX = (CX(42455), CX(1314)),
-       GX = CX(210),
-       NX = CX(1275),
-       eX = CX(23),
-       bX = CX(3886),
- ... (43 more removed lines; see GitHub link above)
+     var oC = lC(235);
+     const aC = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2" … [truncated]
+       PC = "PetRoot";
+     let AC = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+       KC = aC;
+     new Map, new Map;
```

#### 3. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L69-L255` → after: `L81-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L81-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L81-L119) · [Before (L69-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L69-L255)

```diff
-       let {
-         heatmap: RX,
-         scale: CX,
-         fullyOpaqueFrom: FX,
-         bounds: vX,
-         fitBounds: KX,
-         schematic: qX,
-         controls: lX,
-         onStepTime: YX,
-         onShowAllTime: DX,
-         onTogglePlaying: IX,
-         getReadout: HX = null
-       } = XX;
-       const {
-         t: sX
-       } = (0, NX.E)(), {
- ... (171 more removed lines; see GitHub link above)
+       var DC;
+       return null !== (DC = (0, oC.d)(AC, CC)) && void 0 !== DC ? DC : null
+     }
+ 
+     function vC(CC) {
+       var DC;
+       return null !== (DC = (0, oC.d)(KC, CC)) && void 0 !== DC ? DC : null
+     }
+   },
+   41262: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => oC,
+       h: () => aC,
+       i: () => PC
+     });
+     class oC {
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L257-L280` → after: `L121-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L121-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L121-L133) · [Before (L257-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L257-L280)

```diff
-       }), []), (0, fX.useEffect)((() => {
-         const XX = LR.current;
-         if (!XX) return;
-         const RX = () => {
-             QR.current = !1, NR(document.pointerLockElement === XX)
-           },
-           CX = () => {
-             QR.current && (QR.current = !1, bR(!1))
-           },
-           fX = RX => {
-             const CX = !KR.current.canLock && document.activeElement === XX && 0 !== (1 & RX.buttons);
-             if (document.pointerLockElement !== XX && !CX) return;
-             const fX = KR.current.mouseSensitivity * JX;
-             pR((XX => function(XX, RX, CX) {
-               const fX = 2 * Math.PI;
-               return {
- ... (8 more removed lines; see GitHub link above)
+         this.lastFeet[0] = lC[0], this.lastFeet[1] = lC[1], this.lastFeet[2] = lC[2], this.stillS = this.speed > .3 ? 0 : this.stillS + KC;
+         const cC = this.stillS >= .6 ? "perched" : "flying";
+         "flying" === cC && "perched" === LC.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += KC, LC.mode = cC;
+         const hC = Math.sin(oC),
+           kC = Math.cos(oC);
+         "perched" === cC ? (PC(bC, lC, AC.perchOffset, hC, kC), bC[1] += CC.headTopY - lC[1]) : (PC(bC, lC, AC.followOffset, hC, kC), bC[1] += aC(AC, CC.timeS));
+         const {
+           pos: QC
+         } = LC, rC = Math.hypot(bC[0] - QC[0], bC[1] - QC[1], bC[2] - QC[2]);
+         if (!this.started || rC > 8 || "perched" === cC && (this.perchLocked || rC < .05)) this.perchLocked = this.started && "perched" === cC, QC[0] = bC[0], QC[1] = bC[1], QC[2] = bC[2], vC[0] = vC[1] = vC[2] = 0;
+         else {
+           const CC = AC.followStiffness;
+           for (let DC = 0; DC < 3; DC++) vC[DC] += (CC * CC * (bC[DC] - QC[DC]) - 2 * CC * vC[DC]) * KC, QC[DC] += vC[DC] * KC
```

#### 5. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L282-L300` → after: `L135-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L135-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L135-L218) · [Before (L282-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L282-L300)

```diff
-       }), []), (0, fX.useEffect)((() => {
-         const XX = cR.current;
-         null !== XX && 0 !== dR.width && 0 !== dR.height && (XX.engine.resize(), XX.needsRender = !0)
-       }), [dR.width, dR.height]), (0, fX.useEffect)((() => {
-         const XX = cR.current;
-         null !== XX && (XX.targetFieldOfView = xR * (SR ? ZX : 1))
-       }), [xR, SR]), (0, fX.useEffect)((() => {
-         const XX = cR.current;
-         null !== XX && function(XX, RX, CX, fX) {
-           const aX = [],
-             nX = [],
-             AX = [],
-             oX = [];
-           for (let iX = 0; iX < RX.count; iX++) {
-             const XX = RX.values[iX],
-               LX = (0, uX.z)(XX, CX, fX);
- ... (3 more removed lines; see GitHub link above)
+         const yC = oC + AC.yawOffset;
+         var iC;
+         return this.started ? LC.yaw += ((iC = yC - LC.yaw) - 2 * Math.PI * Math.round(iC / (2 * Math.PI))) * Math.min(8 * KC, 1) : LC.yaw = yC, this.started = !0, LC.seated = "perched" === cC && this.perchLocked, LC.clip = null === (DC = AC.clips) || void 0 === DC ? void 0 : DC[ … [truncated]
+       }
+       reset() {
+         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
+       }
+       yP(CC) {
+         return "perched" === CC ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
+       }
+     }
+ 
+     function aC(CC, DC) {
+       return CC.bobAmplitude * Math.sin(2 * Math.PI * CC.bobHz * DC)
+     }
+ 
+ ... (68 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L302-L318` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L220-L221) · [Before (L302-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L302-L318)

```diff
-           EX(XX.cells, Float32Array.from(aX), Float32Array.from(nX), nX.length / 4), XX.translucent = {
-             Te: Float32Array.from(AX),
-             colours: Float32Array.from(oX),
-             count: oX.length / 4
-           }, XX.translucentSortedFrom = null, tX(XX), XX.needsRender = !0
-         }(XX, FR, CX, FX)
-       }), [FR, CX, FX]), (0, fX.useEffect)((() => {
-         const XX = cR.current;
-         null !== XX && function(XX, RX) {
-           XX.chunkGridOrigin = RX, XX.chunkGridCentre = null, gX(XX)
-         }(XX, vX.min)
-       }), [vX]), (0, fX.useEffect)((() => {
-         const XX = cR.current;
-         null !== XX && function(XX, RX, CX) {
-           const fX = [],
-             aX = [];
- ... (1 more removed lines; see GitHub link above)
+           let bC = "load_failed";
+           try {
```

#### 7. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L320-L443` → after: `L223-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L223-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L223-L235) · [Before (L320-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L320-L443)

```diff
-               positions: XX,
-               colours: nX,
-               count: AX
-             } = RX.surface;
-             for (let RX = 0; RX < AX; RX++) {
-               const AX = [XX[3 * RX], XX[3 * RX + 1], XX[3 * RX + 2]];
-               [0, 1, 2].every((XX => AX[XX] >= CX.min[XX] - UX && AX[XX] <= CX.max[XX] + UX)) && (fX.push(AX[0] - CX.min[0] + .5, AX[1] - CX.min[1] + .5, AX[2] - CX.min[2] + .5), aX.push(nX[3 * RX] / 255, nX[3 * RX + 1] / 255, nX[3 * RX + 2] / 255, 1))
-             }
-           }
-           EX(XX.schematicBlocks, Float32Array.from(fX), Float32Array.from(aX), aX.length / 4), XX.needsRender = !0
-         }(XX, qX, vX)
-       }), [qX, vX]), (0, fX.useEffect)((() => {
-         const XX = cR.current;
-         null !== XX && null !== XX.chunkGrid && (XX.chunkGrid.isVisible = WR, XX.needsRender = !0)
-       }), [WR, vX]), (0, fX.useEffect)((() => {
-         const XX = cR.current;
- ... (108 more removed lines; see GitHub link above)
+               create: lC
+             } = await (0, PC.l)(AC).load();
+             bC = "start_failed";
+             const oC = vC.e.antiAliasingOnWebGpuAdapter((0, kC.m)()),
+               aC = (0, LC.f)(CC),
+               KC = (0, LC.b)(aC, {
+                 size: CC => (0, cC.k)(aC, CC)
+               });
+             return await lC(CC, {
+               poC: oC,
+               sceneDepth: DC.sceneDepth,
+               sunShadow: DC.sunShadow,
+               bufferSize: KC
```

#### 8. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L445-L447` → after: `L237-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L237-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L237-L320) · [Before (L445-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L445-L447)

```diff
-           })]
-         })]
-       })
+           } catch (yC) {
+             const CC = (0, aC.e)(yC);
+             (0, hC.setWebGpuFallbackReason)(CC ? XC[CC] : bC);
+             const DC = null === yC || void 0 === yC ? void 0 : yC.fallbackReason;
+             return "string" === typeof DC ? (console.warn(`Lite could not start, falling back to WebGL: ${String(yC)}`), DC) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", yC), "it failed to start (see the console)")
+           }
+         }(CC, DC, "setting" === lC.source, lC.choice);
+         if ("lite" === lC.choice && QC.i.setItem(iC.v, "string" === typeof KC), "string" !== typeof KC) return vC.e.followGameGpu((0, kC.m)()), (0, hC.setWebGpuFallbackReason)("none"), (0, AC.q)(lC), (0, PC.A)(KC), {
+           lite: KC
+         };
+         bC = (0, AC.e)(lC.choice, [KC]), CC.replaceWith(CC.cloneNode(!1))
+       } else "lite" === lC.requested ? (0, hC.setWebGpuFallbackReason)("load_failed") : "default" === lC.source && DC.webGpuDefaultOffReason ? (0, hC.setWebGpuFallbackReason)(DC.webGpuDefaultOffReason) : (0, hC.setWebGpuFallbackReason)("not_requested");
+       return (0, AC.q)({
+         ...lC,
+         choice: "webgl2",
+         fallbackReason: bC
+ ... (68 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L451-L457` → after: `L341-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L341-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L341-L400) · [Before (L451-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L451-L457)

```diff
-       let {
-         heading: RX,
-         pitch: CX,
-         onViewFrom: aX,
-         onTurn: nX,
-         onFlip: AX
-       } = XX;
+       return !1 !== CC && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
+     }
+ 
+     function vC(CC, DC) {
+       return null !== CC && void 0 !== CC ? CC : DC
+     }
+ 
+     function bC(CC, DC, lC) {
+       return DC && !lC ? Math.max(1, CC / KC) : 1
+     }
+     const cC = new WeakMap;
+ 
+     function hC(CC, DC, lC, aC) {
+       const PC = CC.iZ.YlC(lC),
+         AC = PC.offset;
+       AC[0] = AC[1] = AC[2] = 0;
+ ... (44 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L459-L471` → after: `L402-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L402-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L402-L447) · [Before (L459-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L459-L471)

```diff
-         t: oX
-       } = (0, NX.E)(), iX = (0, fX.useRef)(null), LX = XR({
-         heading: RX,
-         pitch: CX
-       }), cX = RR(RX), dX = LR(LX, cX), hX = YX + DX + 2, PX = lX.flatMap((XX => [1, -1].map((RX => {
-         const CX = oR(XX.direction, RX);
-         return {
-           ...XX,
-           sign: RX,
-           direction: CX,
-           endX: hX + iR(CX, cX) * YX,
-           endY: hX - iR(CX, dX) * YX,
-           depth: iR(CX, LX)
+         mesh: lC,
+         offset: oC
+       } = CC.iZ.YlC(DC), PC = CC.iZ.v_(DC).q_, AC = PC[0] + oC[0], KC = PC[1] + oC[1], LC = PC[2] + oC[2];
+       (0, aC.n)(lC, AC, KC, LC)
+     }
+   },
+   40924: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => hC
+     });
+     var oC = lC(39276),
+       aC = lC(39384),
+       PC = lC(39367),
+       AC = lC(39297),
+       KC = lC(39279);
+ 
+ ... (30 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L473-L491` → after: `L449-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L449-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L449-L467) · [Before (L473-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L473-L491)

```diff
-       })))).sort(((XX, RX) => RX.depth - XX.depth));
-       return (0, zX.jsxs)("svg", {
-         className: "StudioHeatmap3DGizmo",
-         width: 2 * hX,
-         height: 2 * hX,
-         "aria-hidden": !0,
-         onPointerDown: XX => {
-           var RX, CX;
-           XX.currentTarget.setPointerCapture(XX.pointerId);
-           const fX = XX.target,
-             aX = fX.getAttribute("data-end");
-           iX.current = {
-             pointerId: XX.pointerId,
-             x: XX.clientX,
-             y: XX.clientY,
-             travel: 0,
- ... (3 more removed lines; see GitHub link above)
+       },
+       hC = {
+         name: "Cape",
+         className: "CapeMaterialPlugin",
+         priority: 200,
+         defines: (CC, DC) => ({
+           ...(0, oC.d)("CAPE"),
+           BLOXD_CAPE_BONES: `${CC}`,
+           BLOXD_CAPE_MAX_Y: (0, aC.Bb)(DC)
+         }),
+         getUniforms(CC) {
+           return (0, PC.c)(function(CC) {
+             const DC = [];
+             for (let lC = 0; lC < CC; lC++) DC.push({
+               name: `skele${lC}`,
+               type: "highp vec3"
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L493-L498` → after: `L469-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L469-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L469-L470) · [Before (L493-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L493-L498)

```diff
-         onPointerMove: XX => {
-           const RX = iX.current;
-           if (null === RX || RX.pointerId !== XX.pointerId) return;
-           const CX = XX.clientX - RX.x,
-             fX = XX.clientY - RX.y;
-           RX.x = XX.clientX, RX.y = XX.clientY, RX.travel += Math.abs(CX) + Math.abs(fX), RX.travel >= HX && nX(CX, fX)
+         bind(CC) {
+           for (let DC = 0; DC < this.skeleLen; DC++) CC.updateVector3(`skele${DC}`, cC.Nb(this.skele, 3 * DC))
```

#### 13. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L500-L502` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L472-L473) · [Before (L500-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L500-L502)

```diff
-         onPointerUp: XX => {
-           const RX = iX.current;
-           iX.current = null, null === RX || RX.pointerId !== XX.pointerId || RX.travel >= HX || (null !== RX.side ? aX(RX.side) : RX.isOnMiddle && AX())
+         uniformsVersion() {
+           return this.bonesVersion
```

#### 14. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L504-L505` → after: `L475-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L475-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L475-L511) · [Before (L504-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L504-L505)

```diff
-         onPointerCancel: () => {
-           iX.current = null
+         getCustomCode(CC, DC) {
+           return "vertex" !== CC ? null : {
+             CUSTOM_VERTEX_DEFINITIONS: LC(DC),
+             CUSTOM_VERTEX_UPDATE_POSITION: vC(DC, this.skeleLen),
+             CUSTOM_VERTEX_UPDATE_NORMAL: bC(DC)
+           }
+         }
+       };
+     (0, AC.n)(hC)
+   },
+   40823: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => bC,
+       g: () => cC
+     });
+     var oC = lC(39276),
+ ... (21 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L507-L556` → after: `L513-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L513-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L513-L540) · [Before (L507-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L507-L556)

```diff
-         children: [PX.map(((XX, RX) => {
-           const CX = XX.sign > 0;
-           return (0, zX.jsxs)("g", {
-             children: [(0, zX.jsx)("line", {
-               x1: hX,
-               y1: hX,
-               x2: XX.endX,
-               y2: XX.endY,
-               stroke: XX.colour,
-               strokeOpacity: CX ? 1 : .5,
-               strokeWidth: 2,
-               strokeLinecap: "round"
-             }), (0, zX.jsx)("circle", {
-               className: "StudioHeatmap3DGizmoEnd",
-               "data-end": RX,
-               cx: XX.endX,
- ... (34 more removed lines; see GitHub link above)
+         uniformsVersion: () => 0,
+         getCustomCode(CC, DC) {
+           if ("fragment" !== CC) return null;
+           const lC = (0, PC.J)(DC, `vec4 ${vC}(sampler2D s, vec2 uv, float bias)`, `fn ${vC}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
+             oC = (0, PC.J)(DC, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
+             aC = `${(0,PC.T)(DC,"vDiffuseUV")} + uvOffset`,
+             AC = (0, PC.J)(DC, `${vC}(diffuseSampler, ${aC}, ${(0,PC.Bb)(DC,KC)})`, `${vC}(diffuseSampler, diffuseSamplerSampler, ${aC}, ${(0,PC.Bb)(DC,KC)})`);
+           return {
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${lC} {\n\t\t\t\t\t${(0,PC.C)(DC,"vec4","texel",oC)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,PC … [truncated]
+             [(0, PC.D)(DC)]: `baseColor = ${AC};`
+           }
+         }
+       };
+     (0, AC.n)(cC)
+   },
+   40877: (CC, DC, lC) => {
+ ... (12 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L560-L582` → after: `L544-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L544-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L544-L545) · [Before (L560-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L560-L582)

```diff
-       var RX, CX, fX;
-       const {
-         chunkGridOrigin: aX,
-         camera: nX
-       } = XX;
-       if (null === aX) return;
-       const AX = [nX.position.x, nX.position.y, nX.position.z],
-         oX = [0, 2].map((XX => Math.floor((AX[XX] + aX[XX]) / GX.d.Ud))),
-         iX = XX.chunkGridCentre;
-       if (null !== iX && iX.every(((XX, RX) => XX === oX[RX]))) return;
-       const dX = null === (RX = null === (CX = XX.chunkGrid) || void 0 === CX ? void 0 : CX.isVisible) || void 0 === RX || RX;
-       null === (fX = XX.chunkGrid) || void 0 === fX || fX.dispose();
-       const [PX, NX] = [0, 2].map(((XX, RX) => {
-         const CX = [];
-         for (let fX = oX[RX] - xX; fX <= oX[RX] + xX + 1; fX++) CX.push(fX * GX.d.Ud - aX[XX]);
-         return CX
- ... (7 more removed lines; see GitHub link above)
+       if (!AC) throw new Error("No SkyMaterial: WebGL2's backend installs it");
+       return new AC("sky", CC)
```

#### 17. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L585-L590` → after: `L548-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L548-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L548-L660) · [Before (L585-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L585-L590)

```diff
-     function EX(XX, RX, CX, fX) {
-       XX.fXX("matrix", function(XX, RX) {
-         const CX = new Float32Array(16 * RX);
-         for (let fX = 0; fX < RX; fX++) {
-           const RX = 16 * fX;
-           CX[RX] = 1, CX[RX + 5] = 1, CX[RX + 10] = 1, CX[RX + 12] = XX[3 * fX], CX[RX + 13] = XX[3 * fX + 1], CX[RX + 14] = XX[3 * fX + 2], CX[RX + 15] = 1
+     function vC(CC, DC, lC) {
+       if (!(0, oC.g)(CC)) return void CC.material.forceCompilation(CC, DC);
+       const AC = () => {
+         if (CC.jT()) return void PC.delete(CC);
+         const oC = (0, aC.Y)(CC.material);
+         if (![null === oC || void 0 === oC ? void 0 : oC.diffuseTexture, null === oC || void 0 === oC ? void 0 : oC.opacityTexture, null === oC || void 0 === oC ? void 0 : oC.emissiveTexture, null === oC || void 0 === oC ? void 0 : oC.reflectionTexture].every((CC => !CC || lC.pre … [truncated]
+         PC.delete(CC), DC()
+       };
+       AC()
+     }
+   },
+   40977: (CC, DC, lC) => {
+     lC.d(DC, {
+       A: () => OC,
+       C: () => gC,
+       D: () => HC,
+ ... (97 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L592-L593` → after: `L662-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L662-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L662-L685) · [Before (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L592-L593)

```diff
-         return CX
-       }(RX, fX), 16, !0), XX.fXX("color", CX, 4, !0), XX.isVisible = fX > 0
+         let KC;
+         return KC = "string" !== typeof CC && "str" in CC ? CC : {
+             str: CC
+           }, null !== (lC = KC.style) && void 0 !== lC && lC.fontSize ? KC.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : KC.style ? KC.style.fontSize = `${DC}px` : KC.style = {
+             fontSize: `${DC}px`
+           },
+           function(CC) {
+             if ("object" !== typeof CC.str || !("translationKey" in CC.str)) return [CC];
+             const DC = aC.e.get().getCurrentLanguageCode(),
+               lC = (0, oC.s)(CC.str.params, wC.e.shown),
+               PC = (0, oC.w)(DC, CC.str.translationKey, lC);
+             if (PC.every((CC => "string" === typeof CC))) return [CC];
+             return PC.map((DC => "string" === typeof DC ? {
+               str: DC,
+               style: CC.style
+             } : {
+ ... (8 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L597-L609` → after: `L689-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L689-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L689-L692) · [Before (L597-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L597-L609)

```diff
-       const {
-         camera: RX,
-         translucent: CX
-       } = XX, fX = [RX.position.x, RX.position.y, RX.position.z], aX = XX.translucentSortedFrom;
-       if (null !== aX && Math.hypot(fX[0] - aX[0], fX[1] - aX[1], fX[2] - aX[2]) < FX) return;
-       XX.translucentSortedFrom = fX;
-       const nX = new Float64Array(CX.count),
-         AX = new Uint32Array(CX.count);
-       for (let LX = 0; LX < CX.count; LX++) {
-         const XX = CX.Te[3 * LX] - fX[0],
-           RX = CX.Te[3 * LX + 1] - fX[1],
-           aX = CX.Te[3 * LX + 2] - fX[2];
-         nX[LX] = XX * XX + RX * RX + aX * aX, AX[LX] = LX
+       const DC = Object.keys(CC).length;
+       return {
+         width: qC.EFFECT_ICON_SIZE * DC,
+         height: DC > 0 ? qC.EFFECT_ICON_SIZE : 0
```

#### 20. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L619-L624` → after: `L696-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L696-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L696-L697) · [Before (L619-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L619-L624)

```diff
-     function rX(XX, RX) {
-       const CX = (CX, fX, aX) => new cX.tG(0 === CX ? XX[0] : RX[0], 0 === fX ? XX[1] : RX[1], 0 === aX ? XX[2] : RX[2]),
-         fX = [];
-       for (const aX of [0, 1])
-         for (const XX of [0, 1]) fX.push([CX(0, aX, XX), CX(1, aX, XX)], [CX(aX, 0, XX), CX(aX, 1, XX)], [CX(aX, XX, 0), CX(aX, XX, 1)]);
-       return fX
+     function HC(CC) {
+       return CC && void 0 !== CC.str
```

#### 21. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L628` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L701) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L628)

```diff
-       return [Math.sin(XX.heading) * Math.cos(XX.pitch), -Math.sin(XX.pitch), Math.cos(XX.heading) * Math.cos(XX.pitch)]
+       return CC && "object" === typeof CC && "icon" in CC && !("mainRGB" in CC)
```

#### 22. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L632` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L705) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L632)

```diff
-       return [Math.cos(XX), 0, -Math.sin(XX)]
+       return CC && "object" === typeof CC && "mainRGB" in CC
```

#### 23. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L635-L638` → after: `L708-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L708-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L708-L739) · [Before (L635-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L635-L638)

```diff
-     function CR(XX, RX, CX) {
-       let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
-         heading: vX,
-         pitch: KX
+     function fC(CC) {
+       var DC, lC;
+       const oC = null !== (DC = HC(CC) ? null === (lC = CC.style) || void 0 === lC ? void 0 : lC.fontSize : void 0) && void 0 !== DC ? DC : `${qC.DEFAULT_FONT_SIZE}px`;
+       return tC.text(Number(oC.replace("px", "")))
+     }
+ 
+     function GC(CC) {
+       var DC;
+       const lC = null !== (DC = Object.hasOwn(MC.d, CC) ? MC.d[CC] : null) && void 0 !== DC ? DC : (0, AC.d)(CC, (0, AC.l)(CC));
+       return lC || console.warn(`Unknown rank icon "${CC}" \u2014 not in the bundled Font Awesome subset.`), lC
+     }
+ 
+     function gC(CC) {
+       return mC(CC) ? "" : zC(CC)
+     }
+ 
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L640-L653` → after: `L741-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L741-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L741-L757) · [Before (L640-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L640-L653)

```diff
-       const aX = [XX.max[0] - XX.min[0], XX.max[1] - XX.min[1], XX.max[2] - XX.min[2]],
-         nX = XR(fX),
-         AX = RR(fX.heading),
-         oX = LR(nX, AX),
-         iX = Math.tan(CX / 2),
-         LX = iX * RX;
-       let cX = 1;
-       for (const dX of [-aX[0] / 2, aX[0] / 2])
-         for (const XX of [-aX[1] / 2, aX[1] / 2])
-           for (const RX of [-aX[2] / 2, aX[2] / 2]) {
-             const CX = [dX, XX, RX],
-               fX = iR(CX, nX);
-             cX = Math.max(cX, Math.abs(iR(CX, AX)) / LX - fX, Math.abs(iR(CX, oX)) / iX - fX)
-           }
+       let lC = 0;
+       for (const AC of CC) {
+         const CC = vD(AC);
+         lC = Math.max(lC, CC)
+       }
+       const oC = lC + qC.VERTICAL_PADDING,
+         aC = [];
+       let PC = 0;
+       PC += CD(void 0, CC[0]);
+       for (let AC = 0; AC < CC.length; AC++) {
+         const lC = CC[AC],
+           oC = {
+             x: PC,
+             width: 0
+           };
+         PC += NC(lC, DC), PC += CD(lC, CC[AC + 1]), oC.width = PC - oC.x, aC.push(oC)
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L655-L657` → after: `L759-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L759-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L759-L761) · [Before (L655-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L655-L657)

```diff
-         position: AR([XX.min[0] + aX[0] / 2, XX.min[1] + aX[1] / 2, XX.min[2] + aX[2] / 2], oR(nX, -cX * qX)),
-         heading: fX.heading,
-         pitch: fX.pitch
+         width: PC,
+         height: oC,
+         sizeCache: aC
```

#### 26. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L661` → after: `L765-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L765-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L765-L783) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L661)

```diff
-     function fR(XX, RX, CX) {
+     function NC(CC, DC) {
+       if (WC(CC)) return vD(CC);
+       if (mC(CC)) return function(CC) {
+         const DC = GC(CC);
+         if (!DC) return FC;
+         const [lC, oC] = DC.icon;
+         return FC * (lC / oC)
+       }(CC.icon) + qC.HORIZONTAL_PADDING;
+       const lC = fC(CC);
+       return function(CC, DC, lC) {
+         return lC.font = DC, lC.measureText(CC).width
+       }(zC(CC), lC, DC)
+     }
+ 
+     function pC(CC) {
+       return HC(CC) || WC(CC)
+ ... (3 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L663-L669` → after: `L785-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L785-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L785-L801) · [Before (L663-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L663-L669)

```diff
-         aX = nR(CX),
-         nX = AR(XX.position, oR(RX, -1)),
-         AX = [0, 1, 2].reduce(((XX, RX) => AR(XX, oR(aX[RX], iR(nX, fX[RX])))), [0, 0, 0]);
-       return {
-         position: AR(RX, AX),
-         heading: CX.heading,
-         pitch: CX.pitch
+         oC = pC(DC);
+       return void 0 === CC && !oC || !lC && void 0 === DC ? 0 : lC !== oC ? .5 * qC.HORIZONTAL_PADDING : 0
+     }
+     let DD;
+ 
+     function lD() {
+       return DD ??= document.createElement("canvas").getContext("2d"), DD
+     }
+     const oD = () => 0;
+ 
+     function aD(CC, DC, lC, oC, aC) {
+       let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : oD;
+       DC += CD(void 0, CC[0]);
+       for (let AC = 0; AC < CC.length; AC++) {
+         const KC = CC[AC],
+           LC = PD(KC, DC, lC, oC, aC, void 0, PC);
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L673-L674` → after: `L805-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L805-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L805-L932) · [Before (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L673-L674)

```diff
-     function aR(XX) {
-       return oR(AR(XX.min, XX.max), .5)
+     function PD(CC, DC, lC, oC, aC, AC) {
+       var cC;
+       let hC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : oD;
+       if (WC(CC)) {
+         const oC = vD(CC);
+         return function(CC, DC, lC, oC, aC) {
+           var PC;
+           let AC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : oD;
+           const cC = (0, bC.g)(aC);
+           lC += qC.VERTICAL_PADDING / 2;
+           const hC = AC(),
+             kC = (0, ZC.j)(CC.icon),
+             QC = CC => {
+               if (hC === AC())
+                 if (cC.imageSmoothingEnabled = kC, kC && CC.width > CC.height) {
+                   const aC = oC * CC.height / CC.width;
+ ... (112 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L678-L680` → after: `L937-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L937-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L937-L942) · [Before (L678-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L678-L680)

```diff
-       const RX = XR(XX),
-         CX = RR(XX.heading);
-       return [RX, CX, LR(RX, CX)]
+       if (HC(CC) || WC(CC)) {
+         var DC, lC;
+         const oC = null !== (DC = null === (lC = CC.style) || void 0 === lC ? void 0 : lC.fontSize) && void 0 !== DC ? DC : `${qC.DEFAULT_FONT_SIZE}px`;
+         return Number(oC.replace("px", "")) || qC.DEFAULT_FONT_SIZE
+       }
+       return qC.DEFAULT_FONT_SIZE
```

#### 30. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L683-L684` → after: `L945-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L945-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L945-L993) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L683-L684)

```diff
-     function AR(XX, RX) {
-       return [XX[0] + RX[0], XX[1] + RX[1], XX[2] + RX[2]]
+     function bD(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+         aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
+         PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const AC = CC.wc.YV(),
+         KC = (0, XC.i)(CC, `${lC}Tex`, oC, aC, {
+           mipped: cC.f.nearestLinearMipLinear,
+           unmipped: cC.f.nearestLinearMipNearest
+         }),
+         LC = (0, hC.m)(CC.wc, lC, (0, kC.i)({
+           width: 1,
+           height: 1
+         }));
+       LC.metadata = new CC.wc.Yr, LC.metadata[QC.y] = !0, LC.billboardMode = rC.c.BILLBOARDMODE_ALL, LC.renderingGroupId = yC.e;
+       const vC = CC.iZ.add([0, 0, 0], 1, 1, LC, [0, 0, 0]);
+       let bC;
+ ... (33 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L688` → after: `L997-L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L997-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L997-L1000) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L688)

```diff
-       return [XX[0] * RX, XX[1] * RX, XX[2] * RX]
+       let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const aC = (0, yC.p)(DC, lC, oC);
+       return CC.renderingGroupId = aC ? yC.e : yC.j, aC
```

#### 32. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L691-L692` → after: `L1014-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1014-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L1014-L1029) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L691-L692)

```diff
-     function iR(XX, RX) {
-       return XX[0] * RX[0] + XX[1] * RX[1] + XX[2] * RX[2]
+     function AC(CC, DC, lC, aC, PC) {
+       const AC = function(CC) {
+           return !CC.wc.engine.needPOTTextures
+         }(CC),
+         KC = AC ? PC.mipped : PC.unmipped;
+       return (0, oC.i)(CC.wc.YV(), DC, {
+         width: lC,
+         height: aC,
+         mipmaps: AC,
+         samplingMode: KC,
+         hasAlpha: !0
+       })
+     }
+ 
+     function KC(CC) {
+       (0, oC.T)(CC, !0, !CC.sampler.noMipmap)
```

#### 33. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L696` → after: `L1051-L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1051-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/286.js#L1051-L1057) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/286.js#L696)

```diff
-       return [XX[1] * RX[2] - XX[2] * RX[1], XX[2] * RX[0] - XX[0] * RX[2], XX[0] * RX[1] - XX[1] * RX[0]]
+       return "object" === typeof CC && null !== CC ? Object.assign(CC, {
+         startStep: DC
+       }) : CC
+     }
+ 
+     function aC(CC) {
+       return "object" === typeof CC && null !== CC && "startStep" in CC ? CC.startStep : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/287.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/287.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1)

#### 1. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L4)

```diff
-   42181: (XX, RX, CX) => {
+   43386: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L6-L7)

```diff
-       c: () => eX,
-       e: () => TX
+       b: () => PC,
+       c: () => AC
```

#### 3. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L9-L635` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L9) · [Before (L9-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L9-L635)

```diff
-     var fX = CX(41969),
-       aX = CX(41975),
-       nX = CX(42074),
-       AX = CX(38580),
-       oX = CX(38547),
-       iX = CX(42184),
-       LX = CX(40278),
-       cX = CX(38593),
-       dX = CX(41861),
-       hX = CX(39618),
-       PX = CX(39261),
-       GX = CX(41937),
-       NX = CX(41994);
-     let eX = (() => {
-       var XX;
-       let RX, CX, cX, eX, bX, QX, TX, uX, jX, SX, zX, WX, ZX, JX, pX, BX, VX, MX, UX = iX.e,
- ... (611 more removed lines; see GitHub link above)
+     var oC = lC(2223);
```

#### 4. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L639-L695` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L13) · [Before (L639-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L639-L695)

```diff
-       QX || (QX = !0, eX.Parse = bX)
-     }
-   },
-   42196: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => aX
-     });
-     var fX = CX(38547);
-     class aX {
-       constructor(XX, RX, CX) {
-         this._cameraPosition = RX, this._behavior = CX, this.activeInput = !1, this.speed = 1, this.rD = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = . … [truncated]
-       }
-       computeCurrentFrameDeltas() {
-         const XX = this._scene.gG().getDeltaTime(),
-           RX = this._getEffectiveDeltaMs(XX);
-         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
- ... (41 more removed lines; see GitHub link above)
+       aC = !0
```

#### 5. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L697-L809` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L15-L17) · [Before (L697-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L697-L809)

```diff
-   },
-   42204: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => fX
-     });
-     class fX {
-       constructor(XX, RX) {
-         this.inputMap = [], this.handlers = XX, this._createDefaultEntries = RX, this.resetInputMap()
-       }
-       resolveInteraction(XX, RX) {
-         for (const CX of this.inputMap)
-           if (CX.source === XX && this._entryMatches(CX, RX)) return CX;
-         return null
-       }
-       resetInputMap() {
-         this.inputMap = this._createDefaultEntries?.() ?? []
- ... (97 more removed lines; see GitHub link above)
+ 
+     function AC() {
+       aC && (aC = !1, (0, oC.d)())
```

#### 6. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L812` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L20) · [Before (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L812)

```diff
-   42176: (XX, RX, CX) => {
+   43234: (CC, DC, lC) => {
```

#### 7. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L814-L815` → after: `L22-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L22-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L22-L39) · [Before (L814-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L814-L815)

```diff
-       b: () => bX,
-       e: () => NX
+       C: () => zC,
+       D: () => qC,
+       H: () => UC,
+       J: () => eC,
+       M: () => ZC,
+       O: () => WC,
+       P: () => HC,
+       T: () => dC,
+       d: () => mC,
+       h: () => FC,
+       k: () => BC,
+       l: () => fC,
+       o: () => sC,
+       p: () => SC,
+       t: () => tC,
+       u: () => TC,
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L817-L1067` → after: `L41-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L41-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L41-L59) · [Before (L817-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L817-L1067)

```diff
-     var fX = CX(41969),
-       aX = CX(41975),
-       nX = CX(42181),
-       AX = CX(38547),
-       oX = CX(38552),
-       iX = CX(42190),
-       LX = CX(42184),
-       cX = CX(42196),
-       dX = CX(42204);
-     class hX extends cX.e {
-       constructor(XX, RX, CX) {
-         super(XX, RX, CX), this.input = new dX.c({
-           translate: (XX, RX, CX) => {
-             this.panAccumulatedPixels.x += XX, this.panAccumulatedPixels.y += RX, this.panAccumulatedPixels.z += CX
-           },
-           rotate: (XX, RX) => {
- ... (235 more removed lines; see GitHub link above)
+     var oC = lC(1642),
+       aC = lC(29),
+       PC = lC(1438),
+       AC = lC(3533),
+       KC = lC(5949),
+       LC = lC(5912),
+       vC = lC(4939);
+     let bC, cC = !1,
+       hC = !1,
+       kC = !1,
+       QC = !1;
+     const rC = 1300,
+       yC = 3e3;
+     let iC = 0,
+       XC = !1,
+       RC = !1,
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1071` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L65) · [Before (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L1071)

```diff
-       eX || (eX = !0, LX.e.AddNodeConstructor("TargetCamera", ((XX, RX) => () => new NX(XX, AX.r.Zero(), RX))))
+       return cC
```

#### 10. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1082-L1096` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L69) · [Before (L1082-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L1082-L1096)

```diff
-       aX || (aX = !0, fX.e.prototype.getInputElement = function() {
-         return this._renderingCanvas
-       }, fX.e.prototype.getRenderingCanvasClientRect = function() {
-         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
-       }, fX.e.prototype.getInputElementClientRect = function() {
-         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
-       }, fX.e.prototype.getAspectRatio = function(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const CX = XX.viewport;
-         return this.getRenderWidth(RX) * CX.width / (this.getRenderHeight(RX) * CX.height)
-       }, fX.e.prototype.getScreenAspectRatio = function() {
-         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
-       }, fX.e.prototype._verifyPointerLock = function() {
-         this._onPointerLockChange?.()
-       })
+       return RC
```

#### 11. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1124-L1144` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L73) · [Before (L1124-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L1124-L1144)

```diff
-       aX || (aX = !0, fX.e.prototype.getRenderPassNames = function() {
-         return this._renderPassNames
-       }, fX.e.prototype.getCurrentRenderPassName = function() {
-         return this._renderPassNames[this.currentRenderPassId]
-       }, fX.e.prototype.createRenderPassId = function(XX) {
-         const RX = ++fX.e._RenderPassIdCounter;
-         return this._renderPassNames[RX] = XX ?? "NONAME", RX
-       }, fX.e.prototype.releaseRenderPassId = function(XX) {
-         this._renderPassNames[XX] = void 0;
-         for (let RX = 0; RX < this.scenes.length; ++RX) {
-           const CX = this.scenes[RX];
-           for (let RX = 0; RX < CX.meshes.length; ++RX) {
-             const fX = CX.meshes[RX];
-             if (fX._releaseRenderPassId(XX), fX.yJ)
-               for (let RX = 0; RX < fX.yJ.length; ++RX) {
-                 fX.yJ[RX]._removeDrawWrapper(XX)
- ... (5 more removed lines; see GitHub link above)
+       return wC
```

#### 12. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1161-L1173` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L77) · [Before (L1161-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L1161-L1173)

```diff
-       aX || (aX = !0, fX.ThinEngine.prototype.setAlphaMode = function(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (this._alphaMode[CX] === XX) {
-           if (!RX) {
-             const RX = 0 === XX;
-             this.depthCullingState.depthMask !== RX && (this.depthCullingState.depthMask = RX)
-           }
-           return
-         }
-         const fX = 0 === XX;
-         this._alphaState.setAlphaBlend(!fX, CX), this._alphaState.setAlphaMode(XX, CX), RX || (this.depthCullingState.depthMask = fX), this._alphaMode[CX] = XX
-       })
+       return (0, PC.z)() && !wC
```

#### 13. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1175-L1199` → after: `L79-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L79-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L79-L85) · [Before (L1175-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L1175-L1199)

```diff
-   },
-   41949: (XX, RX, CX) => {
-     var fX = CX(41806),
-       aX = CX(40278),
-       nX = CX(41818),
-       AX = CX(41953),
-       oX = CX(41922);
-     class iX extends AX.c {
-       setDepthStencilTexture(XX) {
-         let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (super.setDepthStencilTexture(XX, RX), !XX) return;
-         const CX = this._engine,
-           fX = this._context,
-           aX = XX._hardwareTexture;
-         if (aX && XX._autoMSAAManagement && this._MSAAFramebuffer) {
-           const RX = CX._currentFramebuffer;
- ... (9 more removed lines; see GitHub link above)
+ 
+     function UC(CC) {
+       let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (CC !== wC) {
+         wC = CC;
+         for (const CC of [...jC]) CC(wC);
+         DC && HC()
```

#### 14. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1201-L1283` → after: `L87-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L87-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L87-L91) · [Before (L1201-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L1201-L1283)

```diff
-       _swapRenderTargetWrapper(XX) {
-         super._swapRenderTargetWrapper(XX), XX._framebuffer = this._framebuffer, XX._depthStencilBuffer = this._depthStencilBuffer, XX._MSAAFramebuffer = this._MSAAFramebuffer, XX._colorTextureArray = this._colorTextureArray, XX._depthStencilTextureArray = this._depthStencilTextu … [truncated]
-       }
-       createDepthStencilTexture() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
-           nX = arguments.length > 5 ? arguments[5] : void 0;
-         if (this._depthStencilBuffer) {
-           const XX = this._engine,
-             RX = XX._currentFramebuffer,
-             CX = this._context;
-           XX._bindUnboundFramebuffer(this._framebuffer), CX.framebufferRenderbuffer(CX.FRAMEBUFFER, CX.DEPTH_STENCIL_ATTACHMENT, CX.RENDERBUFFER, null), CX.framebufferRenderbuffer(CX.FRAMEBUFFER, CX.DEPTH_ATTACHMENT, CX.RENDERBUFFER, null), CX.framebufferRenderbuffer(CX.FRAMEBUFF … [truncated]
-         }
- ... (67 more removed lines; see GitHub link above)
+     }
+ 
+     function TC(CC) {
+       return jC.add(CC), () => {
+         jC.delete(CC)
```

#### 15. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1407-L1418` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L95-L97) · [Before (L1407-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L1407-L1418)

```diff
-       function RX(XX) {
-         return function(RX, CX, fX, aX, nX, oX, iX, LX) {
-           let cX = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-             dX = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
-           const hX = XX ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             PX = XX ? 10 : 11,
-             GX = new AX.b(this, PX);
-           GX.baseWidth = CX, GX.baseHeight = fX, GX.baseDepth = aX, GX.width = CX, GX.height = fX, GX.depth = aX, GX.format = nX, GX.type = dX, GX.generateMipMaps = oX, GX.samplingMode = LX, XX ? GX.is3D = !0 : GX.is2DArray = !0, this._doNotHandleContextLost || (GX._bufferView =  … [truncated]
-           const NX = this._getSamplingParameters(LX, oX);
-           return this._gl.texParameteri(hX, this._gl.TEXTURE_MAG_FILTER, NX.mag), this._gl.texParameteri(hX, this._gl.TEXTURE_MIN_FILTER, NX.min), oX && this._gl.generateMipmap(hX), this._bindTextureDirectly(hX, null), this._internalTexturesCache.push(GX), GX
-         }
-       }
+     function dC() {
+       (0, KC.h)(AC.v.Menu, (0, PC.z)() ? 0 : AC.v.Menu)
+     }
```

#### 16. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1420-L1883` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L99-L100) · [Before (L1420-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L1420-L1883)

```diff
-       function CX(XX) {
-         return function(RX, CX, fX, aX) {
-           let nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-             AX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-           const oX = XX ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             iX = this._getWebGLTextureType(AX),
-             LX = this._getInternalFormat(fX),
-             cX = this._getRGBABufferInternalSizedFormat(AX, fX);
-           this._bindTextureDirectly(oX, RX, !0), this._unpackFlipY(void 0 === aX || !!aX), this._doNotHandleContextLost || (RX._bufferView = CX, RX.format = fX, RX.invertY = aX, RX._compression = nX), RX.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), nX && … [truncated]
-         }
-       }
-       LX || (LX = !0, aX.ThinEngine.prototype.updateRawTexture = function(XX, RX, CX, fX) {
-         let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           AX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-         if (!XX) return;
- ... (448 more removed lines; see GitHub link above)
+     function MC() {
+       RC = !1, EC = 0, dC(), HC()
```

#### 17. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1885-L1910` → after: `L102-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L102-L105) · [Before (L1885-L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L1885-L1910)

```diff
-     class iX {
-       constructor(XX) {
-         this._samples = new Array(XX), this.reset()
-       }
-       add(XX) {
-         let RX;
-         if (this.isSaturated()) {
-           const XX = this._samples[this._pos];
-           RX = XX - this.average, this.average -= RX / (this._sampleCount - 1), this._m2 -= RX * (XX - this.average)
-         } else this._sampleCount++;
-         RX = XX - this.average, this.average += RX / this._sampleCount, this._m2 += RX * (XX - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = XX, this._pos++, this._pos %= this._samples.length
-       }
-       history(XX) {
-         if (XX >= this._sampleCount || XX >= this._samples.length) return 0;
-         const RX = this._wrapPosition(this._pos - 1);
-         return this._samples[this._wrapPosition(RX - XX)]
- ... (10 more removed lines; see GitHub link above)
+ 
+     function IC(CC) {
+       return uC.add(CC), () => {
+         uC.delete(CC)
```

#### 18. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1920-L1977` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L110) · [Before (L1920-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L1920-L1977)

```diff
-       const RX = function(XX) {
-         if (!(0, PX.g)() || !document.body) return null;
-         const RX = document.createElement("span");
-         RX.textContent = "Hg", RX.style.font = XX;
-         const CX = document.createElement("div");
-         CX.style.display = "inline-block", CX.style.width = "1px", CX.style.height = "0px", CX.style.verticalAlign = "bottom";
-         const fX = document.createElement("div");
-         let aX, nX;
-         fX.style.whiteSpace = "nowrap", fX.appendChild(RX), fX.appendChild(CX), document.body.appendChild(fX);
-         try {
-           nX = CX.getBoundingClientRect().top - RX.getBoundingClientRect().top, CX.style.verticalAlign = "baseline", aX = CX.getBoundingClientRect().top - RX.getBoundingClientRect().top
-         } finally {
-           document.body.removeChild(fX)
-         }
-         const AX = {
-           ascent: aX,
- ... (42 more removed lines; see GitHub link above)
+       hC = !1, CC !== cC && (cC = CC, QC = !1, clearTimeout(bC), kC = !cC && nC, cC ? (XC = !1, RC = !1, EC = 0) : ZC() && !nC && (RC = !0), nC = !1, cC && !ZC() && gC(), YC(), kC && HC())
```

#### 19. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1981` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L114) · [Before (L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L1981)

```diff
-       return Number.isFinite(XX.ascent) && Number.isFinite(XX.height) && Number.isFinite(XX.descent) && XX.height > 0
+       CC !== XC && (XC = CC, CC || HC())
```

#### 20. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1984-L1990` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L117-L118) · [Before (L1984-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L1984-L1990)

```diff
-     function eX(XX) {
-       if (XX.requestPointerLock) {
-         const RX = XX.requestPointerLock();
-         RX instanceof Promise ? RX.then((() => {
-           XX.focus()
-         })).catch((() => {})) : XX.focus()
-       }
+     function tC() {
+       hC = !1, QC || !0 !== (0, vC.l)() || (QC = !0, clearTimeout(bC), bC = setTimeout(JC, rC))
```

#### 21. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1992-L2277` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L120-L122) · [Before (L1992-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L1992-L2277)

```diff
-     var bX = CX(41929),
-       QX = CX(41873),
-       TX = CX(41932),
-       uX = CX(41937);
-     class jX extends nX.ThinEngine {
-       static get NpmPackage() {
-         return hX.e.NpmPackage
-       }
-       static get Version() {
-         return hX.e.Version
-       }
-       static get Instances() {
-         return aX.b.Instances
-       }
-       static get LastCreatedEngine() {
-         return aX.b.LastCreatedEngine
- ... (270 more removed lines; see GitHub link above)
+ 
+     function FC() {
+       return (!hC || performance.now() - iC > yC) && (hC = (0, LC.F)().lockPointer(), iC = performance.now()), hC
```

#### 22. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L2279-L2494` → after: `L124-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L124-L126) · [Before (L2279-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L2279-L2494)

```diff
-     jX.ALPHA_DISABLE = 0, jX.ALPHA_ADD = 1, jX.ALPHA_COMBINE = 2, jX.ALPHA_SUBTRACT = 3, jX.ALPHA_MULTIPLY = 4, jX.ALPHA_MAXIMIZED = 5, jX.ALPHA_ONEONE = 6, jX.ALPHA_PREMULTIPLIED = 7, jX.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, jX.ALPHA_INTERPOLATE = 9, jX.ALPHA_SCREENMODE = 10, jX.D … [truncated]
-   },
-   41953: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => aX
-     });
-     var fX = CX(41922);
-     class aX {
-       get depthStencilTexture() {
-         return this._depthStencilTexture
-       }
-       setDepthStencilTexture(XX) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = XX, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, X … [truncated]
-       }
-       get depthStencilTextureWithStencil() {
-         return this._depthStencilTextureWithStencil
- ... (200 more removed lines; see GitHub link above)
+ 
+     function JC() {
+       OC() && VC() && FC()
```

#### 23. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L2496-L2525` → after: `L128-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L128-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L128-L130) · [Before (L2496-L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L2496-L2525)

```diff
-   },
-   42398: (XX, RX, CX) => {
-     CX.d(RX, {
-       b: () => fX
-     });
-     class fX {
-       static get ForceFullSceneLoadingForIncremental() {
-         return fX._ForceFullSceneLoadingForIncremental
-       }
-       static set ForceFullSceneLoadingForIncremental(XX) {
-         fX._ForceFullSceneLoadingForIncremental = XX
-       }
-       static get ShowLoadingScreen() {
-         return fX._ShowLoadingScreen
-       }
-       static set ShowLoadingScreen(XX) {
- ... (14 more removed lines; see GitHub link above)
+ 
+     function OC() {
+       return ZC() && !cC && !XC && !(0, oC.i)()
```

#### 24. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L2536-L2539` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L133-L134) · [Before (L2536-L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L2536-L2539)

```diff
-     function nX(XX, RX) {
-       (function(XX) {
-         return aX.delete(XX)
-       })(XX) && fX.e.Warn(`Extension with the name '${XX}' already exists`), aX.set(XX, RX)
+     function VC() {
+       return kC && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, vC.d)()
```

#### 25. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L2542-L2545` → after: `L137-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L137-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L137-L169) · [Before (L2542-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L2542-L2545)

```diff
-     function AX(XX, RX) {
-       "image/ktx" !== RX && "image/ktx2" !== RX || (XX = ".ktx"), aX.has(XX) || (XX.endsWith(".ies") && nX(".ies", (async () => await CX.e(628).then((() => CX(54165))).then((XX => new XX._IESTextureLoader)))), XX.endsWith(".dds") && nX(".dds", (async () => await CX.e(626).then((( … [truncated]
-       const fX = aX.get(XX);
-       return fX ? Promise.resolve(fX(RX)) : null
+     function HC() {
+       ZC() ? OC() && !RC && VC() && FC() : cC && !nC && gC()
+     }
+ 
+     function WC() {
+       RC ? (0, vC.h)() ? GC() : EC = xC : HC()
+     }
+ 
+     function mC() {
+       EC > 0 && 0 === --EC && GC()
+     }
+ 
+     function fC() {
+       EC = 0
+     }
+ 
+ ... (17 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L2548` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L172) · [Before (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L2548)

```diff
-   42424: (XX, RX, CX) => {
+   43212: (CC, DC, lC) => {
```

#### 27. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L2550-L2551` → after: `L174-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L174-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L174-L180) · [Before (L2550-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L2550-L2551)

```diff
-       c: () => AX,
-       d: () => LX
+       d: () => hC,
+       g: () => KC,
+       h: () => cC,
+       l: () => vC,
+       o: () => AC,
+       s: () => bC,
+       v: () => LC
```

#### 28. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L2553-L6874` → after: `L182-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L182-L184) · [Before (L2553-L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L2553-L6874)

```diff
-     var fX = CX(42258),
-       aX = CX(41997),
-       nX = CX(38593);
-     class AX extends fX.e {
-       get nXX() {
-         return this._subMaterials
-       }
-       set nXX(XX) {
-         this._subMaterials = XX, this._hookArray(XX)
-       }
-       getChildren() {
-         return this.nXX
-       }
-       constructor(XX, RX) {
-         super(XX, RX, !0), this._waitingSubMaterialsUniqueIds = [], this.Bx().addMultiMaterial(this), this.nXX = [], this._storeEffectOnSubMeshes = !0
-       }
- ... (4306 more removed lines; see GitHub link above)
+     let oC = null,
+       aC = null,
+       PC = null;
```

#### 29. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L6877-L6878` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L187) · [Before (L6877-L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L6877-L6878)

```diff
-       const RX = XX.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
-       return RX instanceof Float32Array || RX instanceof Uint16Array
+       oC = CC
```

#### 30. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L6881-L6888` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L190-L191) · [Before (L6881-L6888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L6881-L6888)

```diff
-     function cX(XX, RX, CX, fX) {
-       CX.v_(Number.POSITIVE_INFINITY), fX.v_(Number.NEGATIVE_INFINITY);
-       for (let aX = 0; aX < 3 * RX; aX += 3) {
-         const RX = XX[aX],
-           nX = XX[aX + 1],
-           AX = XX[aX + 2];
-         RX < CX.x && (CX.x = RX), nX < CX.y && (CX.y = nX), AX < CX.z && (CX.z = AX), RX > fX.x && (fX.x = RX), nX > fX.y && (fX.y = nX), AX > fX.z && (fX.z = AX)
-       }
+     function KC() {
+       return oC
```

#### 31. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L6891-L6892` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L194-L195) · [Before (L6891-L6892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L6891-L6892)

```diff
-     function dX(XX, RX, CX) {
-       CX && (XX.x -= XX.x * CX.x + CX.y, XX.y -= XX.y * CX.x + CX.y, XX.z -= XX.z * CX.x + CX.y, RX.x += RX.x * CX.x + CX.y, RX.y += RX.y * CX.x + CX.y, RX.z += RX.z * CX.x + CX.y)
+     function LC(CC) {
+       aC = CC
```

#### 32. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L6895-L6900` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L198-L199) · [Before (L6895-L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L6895-L6900)

```diff
-     function hX(XX, RX, CX, aX, nX) {
-       const AX = fX.m.tG[7],
-         oX = fX.m.tG[8];
-       for (let iX = 0; iX < 2; ++iX)
-         for (let LX = 0; LX < 2; ++LX)
-           for (let cX = 0; cX < 2; ++cX) AX.set(iX ? RX.x : XX.x, LX ? RX.y : XX.y, cX ? RX.z : XX.z), fX.r.TransformCoordinatesToRef(AX, CX, oX), aX.minimizeInPlace(oX), nX.maximizeInPlace(oX)
+     function vC() {
+       return aC
```

#### 33. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L6903-L6905` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L202-L203) · [Before (L6903-L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L6903-L6905)

```diff
-     function PX(XX, RX, CX, aX, nX) {
-       const AX = fX.m.tG[7];
-       for (let oX = 0; oX < 3 * RX; oX += 3) fX.r.TransformCoordinatesFromFloatsToRef(XX[oX], XX[oX + 1], XX[oX + 2], CX, AX), aX.minimizeInPlace(AX), nX.maximizeInPlace(AX)
+     function bC(CC) {
+       PC = CC
```

#### 34. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L6907-L6943` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L205-L206) · [Before (L6907-L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L6907-L6943)

```diff
-     let GX = !1;
-     GX || (GX = !0, AX.e.prototype.thinInstanceAdd = function(XX) {
-       let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (!this.Bx().gG().getCaps().instancedArrays) return aX.e.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
-       this._thinInstanceUpdateBufferSize("matrix", Array.isArray(XX) ? XX.length : 1);
-       const CX = this._thinInstanceDataStorage.instancesCount;
-       if (Array.isArray(XX))
-         for (let fX = 0; fX < XX.length; ++fX) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, XX[fX], fX === XX.length - 1 && RX);
-       else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, XX, RX);
-       return CX
-     }, AX.e.prototype.thinInstanceAddSelf = function() {
-       let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       return this.thinInstanceAdd(fX.b.IdentityReadOnly, XX)
-     }, AX.e.prototype.thinInstanceRegisterAttribute = function(XX, RX) {
-       XX === oX.i.ColorKind && (XX = oX.i.ColorInstanceKind), this.removeVerticesData(XX), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[XX] = RX, this._userThinInstanceBuffersStorage.sizes[XX] = RX * Math.max(32, this._thinInstanceDataSt … [truncated]
-     }, AX.e.prototype.thinInstanceSetMatrixAt = function(XX, RX) {
- ... (21 more removed lines; see GitHub link above)
+ 
+     function cC() {
```

#### 35. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L6945-L7058` → after: `L208-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L208-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L208-L253) · [Before (L6945-L7058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L6945-L7058)

```diff
-     }, AX.e.prototype.fXX = function(XX, RX) {
-       let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         fX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-       if (CX = CX || 16, "matrix" === XX) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = RX ? RX.length : 32 * CX, this._thinInstanceDataStorage.matrixData = RX, this._thin … [truncated]
-       else if ("previousMatrix" === XX) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = RX, null !== RX && (this._thinInstanceDataStorage.previousMatrixBuf … [truncated]
-       else if ("splatIndex" === XX && RX) {
-         this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = RX.length / CX, this._userThinInstanceBuffersStorage.data[XX] = RX, this._userThinInstanceBuffersStorage.strides[XX] = CX, this._userThinInstanceBuffersStorage.sizes[XX] = RX.length;
-         const fX = new oX.c(this.gG(), RX, !0, 16, !1, !0);
-         this._thinInstanceDataStorage.matrixBuffer = fX;
-         for (let RX = 0; RX < 4; RX++) this.setVerticesBuffer(fX.createVertexBuffer(XX + RX, 4 * RX, 4))
-       } else XX === oX.i.ColorKind && (XX = oX.i.ColorInstanceKind), null === RX ? this._userThinInstanceBuffersStorage?.data[XX] && (this.removeVerticesData(XX), delete this._userThinInstanceBuffersStorage.data[XX], delete this._userThinInstanceBuffersStorage.strides[XX], delete … [truncated]
-     }, AX.e.prototype.Z6 = function(XX) {
-       "matrix" === XX ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(XX), this._thinInstanceDataStorage.matrixBuffer?.updateDir … [truncated]
-     }, AX.e.prototype.thinInstancePartialBufferUpdate = function(XX, RX, CX) {
-       if ("matrix" === XX) this._thinInstanceDataStorage.matrixBuffer && ("number" === typeof RX ? this._thinInstanceDataStorage.matrixBuffer.updateDirectly(new Float32Array(this._thinInstanceDataStorage.matrixData.buffer, this._thinInstanceDataStorage.matrixData.byteOffset + 16  … [truncated]
-       else if (XX === oX.i.ColorKind && (XX = oX.i.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[XX]) {
- ... (98 more removed lines; see GitHub link above)
+     }
+ 
+     function hC() {
+       var CC, DC;
+       return !0 === (null === (CC = aC) || void 0 === CC || null === (DC = CC.currentViewer) || void 0 === DC ? void 0 : DC.inPlayback)
+     }
+   },
+   43380: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => AC,
+       f: () => PC,
+       i: () => KC
+     });
+     var oC = lC(43104),
+       aC = lC(38313);
+ 
+ ... (30 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L7060-L7069` → after: `L255-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L255-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L255-L306) · [Before (L7060-L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L7060-L7069)

```diff
-     }, AX.e.prototype._thinInstanceInitializeUserStorage = function() {
-       this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
-         data: {},
-         sizes: {},
-         vertexBuffers: {},
-         strides: {}
-       })
-     }, AX.e.prototype._disposeThinInstanceSpecificData = function() {
-       this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), th … [truncated]
-     })
+     }
+ 
+     function AC(CC) {
+       const {
+         terrainOpaque: DC,
+         terrainTransparent: lC,
+         earthSky: oC,
+         skyMeshes: aC,
+         regular: PC,
+         thin: AC,
+         line: KC,
+         text: LC,
+         particles: vC
+       } = CC;
+       return DC + lC + oC + aC + PC + AC + KC + LC + vC
+     }
+ ... (36 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L7071` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L308) · [Before (L7071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L7071)

```diff
-   42419: (XX, RX, CX) => {
+   43355: (CC, DC, lC) => {
```

#### 38. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L7074` → after: `L312-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L312-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L312-L363) · [Before (L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L7074)

```diff
-       g: () => NX
+       f: () => kC
+     });
+     var oC = lC(2226),
+       aC = lC(1442),
+       PC = lC(38313),
+       AC = lC(43129),
+       KC = lC(43137),
+       LC = lC(43154);
+     const vC = new aC.b;
+     let bC = !1;
+ 
+     function cC(CC) {
+       const DC = (0, PC.h)();
+       return null !== DC && +CC === DC.api.localId
+     }
+ 
+ ... (36 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L7076-L7084` → after: `L365-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L365-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L365-L373) · [Before (L7076-L7084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L7076-L7084)

```diff
-     var fX, aX, nX, AX, oX = CX(41969),
-       iX = CX(41975),
-       LX = CX(41994),
-       cX = CX(38580),
-       dX = CX(38547),
-       hX = CX(42184),
-       PX = CX(38593),
-       GX = CX(41861);
-     let NX = (() => {
+     var oC = lC(5932),
+       aC = lC(5928),
+       PC = lC(43141),
+       AC = lC(43154);
+     const KC = new Set(oC.O),
+       LC = oC.O.map((CC => (new TextEncoder).encode(CC))),
+       vC = new Map;
+ 
+     function bC(CC, DC) {
```

#### 40. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L7086-L7541` → after: `L375-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L375-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L375-L382) · [Before (L7086-L7541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L7086-L7541)

```diff
-       let RX, CX, fX, aX, nX, AX, PX, GX, NX, eX = hX.e,
-         bX = [],
-         QX = [],
-         TX = [],
-         uX = [],
-         jX = [],
-         SX = [],
-         zX = [],
-         WX = [],
-         ZX = [],
-         JX = [],
-         pX = [],
-         BX = [],
-         VX = [],
-         MX = [],
-         UX = [],
- ... (440 more removed lines; see GitHub link above)
+       return null === (lC = vC.get(CC)) || void 0 === lC ? void 0 : lC[DC]
+     }(0, AC.m)(oC.kc.NewOtherEntitySettings, (CC => {
+       CC.payloadKind === aC.hc.Msgpack && LC.some((DC => function(CC, DC) {
+         const lC = DC[0];
+         for (let oC = CC.indexOf(lC); - 1 !== oC && oC + DC.length <= CC.length; oC = CC.indexOf(lC, oC + 1)) {
+           let lC = 1;
+           for (; lC < DC.length && CC[oC + lC] === DC[lC];) lC++;
+           if (lC === DC.length) return !0
```

#### 41. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L7543-L7544` → after: `L384-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L384-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L384-L393) · [Before (L7543-L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L7543-L7544)

```diff
-         _syncAbsoluteScalingAndRotation() {
-           this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
+         return !1
+       }(CC.payload, DC))) && function(CC) {
+         if (null === CC || "object" !== typeof CC || null === CC.settings || "object" !== typeof CC.settings) return;
+         const DC = String(CC.eId),
+           lC = CC.settings;
+         let oC = vC.get(DC);
+         for (const aC in lC) {
+           if (!KC.has(aC)) continue;
+           const CC = lC[aC];
+           null === CC || void 0 === CC ? oC && delete oC[aC] : (oC ??= {}, oC[aC] = CC)
```

#### 42. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L7546-L7672` → after: `L395-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L395-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L395-L414) · [Before (L7546-L7672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L7546-L7672)

```diff
-       }, (() => {
-         const LX = "function" === typeof Symbol && Symbol.metadata ? Object.create(eX[Symbol.metadata] ?? null) : void 0;
-         RX = [(0, iX.G)("position")], CX = [(0, iX.G)("rotation")], fX = [(0, iX.z)("rotationQuaternion")], aX = [(0, iX.G)("qd")], nX = [(0, iX.H)("billboardMode")], AX = [(0, iX.H)()], PX = [(0, iX.H)("infiniteDistance")], GX = [(0, iX.H)()], NX = [(0, iX.H)()], (0, oX.j)(null, … [truncated]
-           kind: "field",
-           name: "_position",
-           static: !1,
-           private: !1,
-           access: {
-             has: XX => "_position" in XX,
-             get: XX => XX._position,
-             set: (XX, RX) => {
-               XX._position = RX
-             }
-           },
-           metadata: LX
-         }, bX, QX), (0, oX.j)(null, null, CX, {
- ... (111 more removed lines; see GitHub link above)
+         oC && vC.set(DC, oC)
+       }((0, PC.d)(CC.payload))
+     })), (0, AC.i)((() => {
+       vC.clear()
+     }))
+   },
+   43348: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => kC,
+       c: () => vC,
+       g: () => cC
+     });
+     var oC = lC(41112),
+       aC = lC(2220),
+       PC = lC(1442),
+       AC = lC(43129),
+ ... (4 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L7674-L7684` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L416-L417) · [Before (L7674-L7684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L7674-L7684)

```diff
-     function eX(XX, RX, CX) {
-       const fX = LX.d.Parse((() => new NX(XX.name, RX)), XX, RX, CX);
-       if (XX.localMatrix ? fX.setPreTransformMatrix(dX.b.FromArray(XX.localMatrix)) : XX.pivotMatrix && fX.setPivotMatrix(dX.b.FromArray(XX.pivotMatrix)), fX.OW(XX.isEnabled), fX._waitingParsedUniqueId = XX.uniqueId, void 0 !== XX.parentId && (fX._waitingParentId = XX.parentId),  … [truncated]
-         for (let RX = 0; RX < XX.animations.length; RX++) {
-           const CX = XX.animations[RX],
-             aX = (0, PX.e)("BABYLON.Animation");
-           aX && fX.animations.push(aX.Parse(CX))
-         }
-         hX.e.ParseAnimationRanges(fX, XX, RX)
-       }
-       return XX.autoAnimate && RX.beginAnimation(fX, XX.autoAnimateFrom, XX.autoAnimateTo, XX.autoAnimateLoop, XX.autoAnimateSpeed || 1), fX
+     function cC(CC) {
+       return bC[CC]
```

#### 44. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L7686` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L419) · [Before (L7686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L7686)

```diff
-     let bX = !1;
+     const hC = new PC.b;
```

#### 45. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L7688-L7690` → after: `L421-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L421-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L421-L484) · [Before (L7688-L7690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L7688-L7690)

```diff
-     function QX() {
-       bX || (bX = !0, NX.Parse = eX)
-     }(fX = NX.prototype).Iq ?? (fX.Iq = (0, GX.g)("TransformNode", "Iq")), (aX = NX.prototype).applyImpulse ?? (aX.applyImpulse = (0, GX.g)("TransformNode", "applyImpulse")), (nX = NX.prototype).applyAngularImpulse ?? (nX.applyAngularImpulse = (0, GX.g)("TransformNode", "applyAng … [truncated]
+     function kC(CC) {
+       return hC.add(CC)
+     }
+ 
+     function QC(CC) {
+       hC.callEach(CC, "a roster listener")
+     }(0, LC.m)(AC.Q, (CC => {
+       const DC = (0, KC.e)(AC.Q, CC);
+       if (void 0 === DC) return;
+       const lC = DC.Go.some((CC => {
+           let {
+             zo: DC,
+             Yo: lC
+           } = CC;
+           return null !== lC && vC.has(DC) && vC.getName(DC) !== lC
+         })),
+ ... (48 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L7692-L7700` → after: `L486-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L486-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L486-L522) · [Before (L7692-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L7692-L7700)

```diff
-   42389: (XX, RX, CX) => {
-     function fX(XX, RX, CX) {
-       try {
-         const fX = XX.next();
-         fX.done ? RX(fX) : fX.value ? fX.value.then((() => {
-           fX.value = void 0, RX(fX)
-         }), CX) : RX(fX)
-       } catch (fX) {
-         CX(fX)
+   43373: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => BC,
+       d: () => yC,
+       e: () => TC,
+       h: () => dC
+     });
+     var oC = lC(1404),
+       aC = lC(684),
+       PC = lC(125),
+       AC = lC(5932),
+       KC = lC(43104),
+       LC = lC(43122),
+       vC = lC(38313),
+       bC = lC(43364),
+       cC = lC(43348),
+ ... (21 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L7704-L7710` → after: `L526-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L526-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L526-L536) · [Before (L7704-L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L7704-L7710)

```diff
-     function aX() {
-       let XX, RX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
-       return (CX, aX, nX) => {
-         const AX = performance.now();
-         void 0 === XX || AX - XX > RX ? (XX = AX, setTimeout((() => {
-           fX(CX, aX, nX)
-         }), 0)) : fX(CX, aX, nX)
+     function rC(CC) {
+       let {
+         killer: DC,
+         victim: lC,
+         withItem: oC
+       } = CC;
+       return {
+         killer: EC(DC),
+         victim: EC(lC),
+         withItem: oC,
+         killstreak: 0
```

#### 48. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L7714-L7724` → after: `L540-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L540-L541) · [Before (L7714-L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L7714-L7724)

```diff
-     function nX(XX, RX, CX, fX, aX) {
-       const nX = () => {
-         let AX;
-         const oX = XX => {
-           XX.done ? CX(XX.value) : void 0 === AX ? AX = !0 : nX()
-         };
-         do {
-           AX = void 0, aX && aX.aborted ? fX(new Error("Aborted")) : RX(XX, oX, fX), void 0 === AX && (AX = !1)
-         } while (AX)
-       };
-       nX()
+     function yC(CC) {
+       uC && SC((() => "killed" === CC.kind ? QC(CC.body) : rC(CC.body)))
```

#### 49. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L7728-L7731` → after: `L547-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L547-L548) · [Before (L7728-L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L7728-L7731)

```diff
-       let CX;
-       return nX(XX, fX, (XX => CX = XX), (XX => {
-         throw XX
-       }), RX), CX
+       var lC;
+       return cC.c.has(CC) ? null === (lC = cC.c.getSettings(CC)) || void 0 === lC ? void 0 : lC[DC] : (0, bC.c)(CC, DC)
```

#### 50. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L7733-L7736` → after: `L550-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L550-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L550-L597) · [Before (L7733-L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L7733-L7736)

```diff
-     async function oX(XX, RX, CX) {
-       return await new Promise(((fX, aX) => {
-         nX(XX, RX, fX, aX, CX)
-       }))
+ 
+     function EC(CC) {
+       var DC, lC, AC, KC, bC;
+       let {
+         eId: hC,
+         name: kC,
+         colour: QC,
+         lifeformType: rC
+       } = CC;
+       if (void 0 === hC || null === hC || "" === hC) {
+         const CC = kC || null;
+         return {
+           id: null,
+           shownName: CC,
+           lifeformType: null === CC && null !== rC && void 0 !== rC ? rC : null,
+           colour: QC || null,
+ ... (32 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L7739-L7741` → after: `L600-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L600-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L600-L648) · [Before (L7739-L7741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L7739-L7741)

```diff
-     function iX(XX, RX) {
-       return function() {
-         return AX(XX(...arguments), RX)
+     function BC() {
+       jC || (jC = !0, (0, kC.m)(AC.kc.PlayerKilled, (CC => {
+         const DC = (0, hC.f)(CC);
+         (0, hC.b)(DC) && SC((() => QC(DC)))
+       })), (0, kC.m)(AC.kc.CustomKillfeed, (CC => {
+         const DC = (0, hC.f)(CC);
+         (0, hC.b)(DC) && (0, hC.b)(DC.killer) && (0, hC.b)(DC.victim) && SC((() => rC(DC)))
+       })), (0, kC.i)((() => {
+         nC = []
+       })))
+     }
+     const sC = Object.freeze([0, 0, 0]),
+       ZC = [0, 0, 0],
+       UC = [0, 0, 0],
+       TC = {
+         kill: {
+ ... (33 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L7743` → after: `L650-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L650-L651) · [Before (L7743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L7743)

```diff
-     }
+   },
+   41112: (CC, DC, lC) => {
```

#### 53. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L7745-L7749` → after: `L653-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L653-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/287.js#L653-L711) · [Before (L7745-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/287.js#L7745-L7749)

```diff
-       b: () => aX,
-       d: () => iX,
-       f: () => oX,
-       i: () => AX
-     })
+       d: () => oC
+     });
+     class oC {
+       constructor() {
+         this.members = new Map
+       }
+       apply(CC) {
+         const DC = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const oC of CC.Go) {
+           let CC = this.members.get(oC.zo);
+           if (CC || (CC = {
+               name: null,
+ ... (43 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/288.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/288.js` (65 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1)

#### 1. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L4)

```diff
-   42111: (XX, RX, CX) => {
+   41628: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L6-L9)

```diff
-       c: () => oX,
-       e: () => NX,
-       f: () => LX,
-       i: () => iX
+       c: () => aC
```

#### 3. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L11-L71` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L8-L12) · [Before (L11-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L11-L71)

```diff
-     var fX = CX(41907),
-       aX = CX(40278),
-       nX = CX(42042),
-       AX = CX(41946);
-     class oX {
-       get mp() {
-         return this._isDisposed
-       }
-       constructor(XX, RX, CX) {
-         let aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           nX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           oX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           iX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           LX = arguments.length > 7 ? arguments[7] : void 0,
-           cX = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, AX.b)(), XX && XX.Bx ? this._engine = XX.Bx().gG() : this._engine = XX, this._updatable = CX, this._instanced = oX, this._divisor = LX || 1, this._label = cX, RX instanceof fX.b ? (this._data = null, this._buffer = RX) … [truncated]
- ... (45 more removed lines; see GitHub link above)
+     const oC = 1e3;
+ 
+     function aC(CC, DC) {
+       const lC = performance.now() + CC;
+       return 0 !== DC && Math.abs(lC - DC) < oC ? DC : lC
```

#### 4. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L73-L180` → after: `L14-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L14-L51) · [Before (L73-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L73-L180)

```diff
-     class iX {
-       get mp() {
-         return this._isDisposed
-       }
-       get instanceDivisor() {
-         return this._instanceDivisor
-       }
-       set instanceDivisor(XX) {
-         const RX = 0 != XX;
-         this._instanceDivisor = XX, RX !== this._instanced && (this._instanced = RX, this._computeHashCode())
-       }
-       get _maxVerticesCount() {
-         const XX = this.getData();
-         return XX ? Array.isArray(XX) ? XX.length / (this.byteStride / 4) - this.byteOffset / 4 : (XX.byteLength - this.byteOffset) / this.byteStride : 0
-       }
-       constructor(XX, RX, CX, fX, aX, AX, dX, hX, PX, GX) {
- ... (92 more removed lines; see GitHub link above)
+   },
+   41837: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       default: () => hl
+     });
+     var oC = lC(81);
+     const aC = "shootingLobby",
+       PC = {
+         Red: "#fc6464",
+         Blue: "#4f94f1"
+       };
+ 
+     function AC(CC, DC) {
+       const lC = CC.reduce(((CC, DC) => CC + DC[5]), 0);
+       return 0 === lC ? 0 === CC.length ? 0 : Math.round(100 / CC.length) : Math.round(CC[DC][5] / lC * 100)
+     }
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L183-L204` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L54-L56) · [Before (L183-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L183-L204)

```diff
-     function LX(XX) {
-       switch (XX) {
-         case iX.UVKind:
-         case iX.UV2Kind:
-         case iX.UV3Kind:
-         case iX.UV4Kind:
-         case iX.UV5Kind:
-         case iX.UV6Kind:
-           return 2;
-         case iX.NormalKind:
-         case iX.PositionKind:
-           return 3;
-         case iX.ColorKind:
-         case iX.ColorInstanceKind:
-         case iX.MatricesIndicesKind:
-         case iX.MatricesIndicesExtraKind:
- ... (6 more removed lines; see GitHub link above)
+     function SC(CC, DC) {
+       return {
+         "--team": jC(CC, DC)
```

#### 6. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L209` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L70) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L209)

```diff
-       return XX instanceof Int8Array ? iX.BYTE : XX instanceof Uint8Array ? iX.UNSIGNED_BYTE : XX instanceof Int16Array ? iX.SHORT : XX instanceof Uint16Array ? iX.UNSIGNED_SHORT : XX instanceof Int32Array ? iX.INT : XX instanceof Uint32Array ? iX.UNSIGNED_INT : iX.FLOAT
+       return Object.hasOwn(PC, CC)
```

#### 7. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L213` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L80) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L213)

```diff
-       return (0, nX.q)(XX)
+       return UC[CC]
```

#### 8. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L216-L219` → after: `L83-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L83-L85) · [Before (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L216-L219)

```diff
-     function hX(XX, RX, CX, fX, aX, AX, oX, iX) {
-       (0, nX.h)(XX, RX, CX, fX, aX, AX, oX, ((XX, RX) => {
-         for (let CX = 0; CX < fX; CX++) iX(XX[CX], RX + CX)
-       }))
+     function dC() {
+       const CC = (0, kC.g)("hiddenPlayerNames");
+       return (0, oC.useCallback)((DC => "" === DC ? "" : (0, nC.f)(DC, CC)), [CC])
```

#### 9. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L222-L223` → after: `L88-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L88-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L88-L96) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L222-L223)

```diff
-     function PX(XX, RX, CX, fX, aX, AX, oX, iX) {
-       return (0, nX.m)(XX, RX, CX, fX, aX, AX, oX, iX)
+     function MC(CC) {
+       var DC;
+       let {
+         playerId: lC
+       } = CC;
+       const oC = null === (DC = (0, kC.g)("players").byId[lC]) || void 0 === DC ? void 0 : DC.cosmetics;
+       return (0, wC.jsx)(xC.c, {
+         cosmetics: null !== oC && void 0 !== oC ? oC : {}
+       })
```

#### 10. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L228-L229` → after: `L99-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L99-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L99-L119) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L228-L229)

```diff
-     function NX() {
-       GX || (GX = !0, iX.DeduceStride = LX, iX.GetDataType = cX, iX.GetTypeByteLength = dX, iX.ForEach = hX, iX.GetFloatData = PX)
+     function IC(CC) {
+       let {
+         icon: DC,
+         value: lC,
+         label: oC,
+         gold: aC = !1
+       } = CC;
+       return (0, wC.jsxs)("div", {
+         className: "ShootingStat",
+         children: [(0, wC.jsxs)("b", {
+           className: hC()("FullyFancyText", {
+             Gold: aC
+           }),
+           children: [DC && (0, wC.jsx)(QC.b, {
+             name: DC
+           }), lC]
+ ... (5 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L231-L242` → after: `L121-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L121-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L121-L125) · [Before (L231-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L231-L242)

```diff
-   },
-   41907: (XX, RX, CX) => {
-     CX.d(RX, {
-       b: () => fX
-     });
-     class fX {
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.dh = 0, this.is32Bits = !1, this.uniqueId = fX._Counter++
-       }
+     var eC = lC(1644),
+       qC = lC(41628);
+ 
+     function tC(CC) {
+       return `shooting:${CC}`
```

#### 12. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L254` → after: `L129-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L129-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L129-L148) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L254)

```diff
-         this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this … [truncated]
+         this.slices = {
+           hud: {
+             wire: null,
+             endsAt: 0,
+             spawnProtectionEndsAt: 0
+           },
+           lobby: {
+             wire: ["none"],
+             startsAt: 0
+           },
+           roundEnd: {
+             wire: ["none"],
+             lobbyAt: 0
+           },
+           leaderboard: [],
+           killfeed: [],
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L256-L287` → after: `L150-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L150-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L150-L179) · [Before (L256-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L256-L287)

```diff
-       getNormal() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!this.pickedMesh || RX && !this.pickedMesh.isVerticesDataPresent(aX.i.NormalKind)) return null;
-         let CX, nX = this.pickedMesh.laX();
-         0 === nX?.length && (nX = null);
-         const AX = fX.m.tG[0],
-           oX = fX.m.tG[1],
-           iX = fX.m.tG[2];
-         if (RX) {
-           const XX = this.pickedMesh.getVerticesData(aX.i.NormalKind);
-           let RX = nX ? fX.r.FromArrayToRef(XX, 3 * nX[3 * this.faceId], AX) : AX.LXX(XX[3 * this.faceId * 3], XX[3 * this.faceId * 3 + 1], XX[3 * this.faceId * 3 + 2]),
-             LX = nX ? fX.r.FromArrayToRef(XX, 3 * nX[3 * this.faceId + 1], oX) : oX.LXX(XX[3 * (3 * this.faceId + 1)], XX[3 * (3 * this.faceId + 1) + 1], XX[3 * (3 * this.faceId + 1) + 2]),
-             cX = nX ? fX.r.FromArrayToRef(XX, 3 * nX[3 * this.faceId + 2], iX) : iX.LXX(XX[3 * (3 * this.faceId + 2)], XX[3 * (3 * this.faceId + 2) + 1], XX[3 * (3 * this.faceId + 2) + 2]);
-           RX = RX.scale(this.bu), LX = LX.scale(this.bv), cX = cX.scale(1 - this.bu - this.bv), CX = new fX.r(RX.x + LX.x + cX.x, RX.y + LX.y + cX.y, RX.z + LX.z + cX.z)
-         } else {
- ... (16 more removed lines; see GitHub link above)
+       get(CC) {
+         return this.slices[CC]
+       }
+       nc(CC, DC) {
+         switch (CC) {
+           case "shootingHud":
+             return this.receiveHud(DC), !0;
+           case aC: {
+             const CC = DC;
+             return this.set("lobby", {
+               wire: CC,
+               startsAt: "lobby" === CC[0] ? (0, qC.c)(CC[2], this.slices.lobby.startsAt) : 0
+             }), !0
+           }
+           case "shootingRoundEnd": {
+             const CC = DC;
+ ... (14 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L289-L290` → after: `L181-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L181-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L181-L200) · [Before (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L289-L290)

```diff
-           let CX = XX.getWorldMatrix();
-           XX.nonUniformScaling && (fX.m.Matrix[0].YV(CX), CX = fX.m.Matrix[0], CX.setTranslationFromFloats(0, 0, 0), CX.invert(), CX.transposeToRef(fX.m.Matrix[1]), CX = fX.m.Matrix[1]), fX.r.TransformNormalToRef(RX, CX, RX)
+           case "shootingEvent":
+             return this.receiveEvent(DC), !0;
+           default:
+             return !1
+         }
+       }
+       receiveHud(CC) {
+         var DC;
+         const lC = this.slices.hud,
+           oC = (null === (DC = lC.wire) || void 0 === DC ? void 0 : DC[1]) === CC[1];
+         lC.wire && !oC && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
+           wire: CC,
+           endsAt: (0, qC.c)(CC[4], oC ? lC.endsAt : 0),
+           spawnProtectionEndsAt: 0 === CC[13] ? 0 : (0, qC.c)(CC[13], lC.spawnProtectionEndsAt)
+         })
+       }
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L292-L294` → after: `L202-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L202-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L202-L219) · [Before (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L292-L294)

```diff
-         if (XX && LX(this.pickedMesh, CX), this.ray) {
-           const RX = fX.m.tG[0].YV(CX);
-           XX || LX(this.pickedMesh, RX), fX.r.Dot(RX, this.ray.direction) > 0 && CX.negateInPlace()
+         switch (CC[0]) {
+           case "kill":
+             this.set("kill", {
+               ...DC,
+               wire: CC
+             });
+             break;
+           case "tier":
+             this.set("tier", {
+               ...DC,
+               wire: CC
+             });
+             break;
+           case "death":
+             this.set("death", {
+               ...DC,
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L298-L308` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L222-L223) · [Before (L298-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L298-L308)

```diff
-       getTextureCoordinates() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aX.i.UVKind;
-         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(XX)) return null;
-         const RX = this.pickedMesh.laX();
-         if (!RX) return null;
-         const CX = this.pickedMesh.getVerticesData(XX);
-         if (!CX) return null;
-         let nX = fX.n.FromArray(CX, 2 * RX[3 * this.faceId]),
-           AX = fX.n.FromArray(CX, 2 * RX[3 * this.faceId + 1]),
-           oX = fX.n.FromArray(CX, 2 * RX[3 * this.faceId + 2]);
-         return nX = nX.scale(this.bu), AX = AX.scale(this.bv), oX = oX.scale(1 - this.bu - this.bv), new fX.n(nX.x + AX.x + oX.x, nX.y + AX.y + oX.y)
+       set(CC, DC) {
+         this.slices[CC] = DC, KC.h.zb(tC(CC), DC, !0)
```

#### 17. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L319-L326` → after: `L227-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L227-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L227-L303) · [Before (L319-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L319-L326)

```diff
-     function nX() {
-       aX || (aX = !0, fX.ThinEngine.prototype.updateDynamicIndexBuffer = function(XX, RX) {
-         let CX;
-         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(XX), CX = XX.is32Bits ? RX instanceof Uint32Array ? RX : new Uint32Array(RX) : RX instanceof Uint16Array ? RX : new Uint16Array(RX), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, CX, … [truncated]
-       }, fX.ThinEngine.prototype.updateDynamicVertexBuffer = function(XX, RX, CX, fX) {
-         this.bindArrayBuffer(XX), void 0 === CX && (CX = 0);
-         const aX = RX.byteLength || RX.length;
-         void 0 === fX || fX >= aX && 0 === CX ? RX instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, CX, new Float32Array(RX)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, CX, RX) : RX instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, CX, new Floa … [truncated]
+     function JC(CC, DC) {
+       return (0, eC.c)(tC(DC), (() => CC.get(DC)))
+     }
+     const OC = ["Red", "Blue"],
+       VC = {
+         streak: `${uC}scoreIs_streak`,
+         diamonds: `${uC}scoreIs_diamonds`,
+         kills: `${uC}scoreIs_kills`
+       };
+ 
+     function HC(CC) {
+       var DC;
+       let {
+         store: lC,
+         variation: oC
+       } = CC;
+ ... (61 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L329-L366` → after: `L306-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L306-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L306-L387) · [Before (L329-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L329-L366)

```diff
-   },
-   41919: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => fX
-     });
-     class fX {
-       get underlyingResource() {
-         return this._webGLTexture
-       }
-       constructor() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           RX = arguments.length > 1 ? arguments[1] : void 0;
-         if (this._MSAARenderBuffers = null, this._context = RX, !XX && (XX = RX.createTexture(), !XX)) throw new Error("Unable to create webGL texture");
-         this.set(XX)
-       }
-       setUsage() {}
- ... (22 more removed lines; see GitHub link above)
+ 
+     function WC(CC) {
+       let {
+         title: DC,
+         team: lC,
+         rows: oC,
+         localId: aC
+       } = CC;
+       const {
+         t: PC
+       } = (0, RC.E)(), AC = dC(), KC = [{
+         key: "name",
+         header: (0, wC.jsxs)("span", {
+           className: "ShootingBoardTeam",
+           children: [(0, wC.jsxs)("span", {
+             children: [DC, (null === lC || void 0 === lC ? void 0 : lC.mine) && (0, wC.jsxs)("span", {
+ ... (66 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L368-L378` → after: `L389-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L389-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L389-L404) · [Before (L368-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L368-L378)

```diff
-   },
-   41880: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => QX
-     });
-     var fX = CX(38580),
-       aX = CX(41821),
-       nX = CX(38574),
-       AX = CX(40278),
-       oX = CX(38570),
-       iX = CX(41882);
+     var mC = lC(38756),
+       fC = lC(35967),
+       GC = lC(22),
+       gC = lC(3324),
+       zC = lC(3200),
+       YC = lC(3285),
+       NC = lC(3221),
+       pC = lC(3306),
+       CD = lC(6051),
+       DD = lC(2267),
+       lD = lC(5593),
+       oD = lC(3875),
+       aD = lC(1692),
+       PD = lC(1721),
+       AD = lC(40654);
+     const KD = "shooting:vote";
```

#### 20. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L380-L430` → after: `L406-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L406-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L406-L447) · [Before (L380-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L380-L430)

```diff
-       constructor() {
-         let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, XX && this.reset()
-       }
-       get isDirty() {
-         return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
-       }
-       get zOffset() {
-         return this._zOffset
-       }
-       set zOffset(XX) {
-         this._zOffset !== XX && (this._zOffset = XX, this._isZOffsetDirty = !0)
-       }
-       get zOffsetUnits() {
-         return this._zOffsetUnits
-       }
- ... (35 more removed lines; see GitHub link above)
+       constructor(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new AD.b;
+         this.zb = CC, this.sendCommand = DC, this.pacer = lC, this.view = {
+           hidden: !1,
+           pending: null
+         }, this.unsent = !1, this.cardsKey = "", this.pendingTimer = null, this.unsubscribePacer = void 0, this.vote = CC => {
+           this.unsent = !0, this.set({
+             ...this.view,
+             pending: CC
+           }), this.flush()
+         }, this.setHidden = CC => {
+           this.set({
+             ...this.view,
+             hidden: CC
+           })
+         }, this.flush = () => {
+ ... (26 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L432-L433` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L449-L450) · [Before (L432-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L432-L433)

```diff
-       set frontFace(XX) {
-         this._frontFace !== XX && (this._frontFace = XX, this._isFrontFaceDirty = !0)
+       dispose() {
+         this.unsubscribePacer(), this.pacer.dispose(), this.clearPendingTimer()
```

#### 22. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L435-L436` → after: `L452-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L452-L453) · [Before (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L435-L436)

```diff
-       reset() {
-         this._depthMask = !0, this._depthTest = !0, this._depthFunc = null, this._cullFace = null, this._cull = null, this._zOffset = 0, this._zOffsetUnits = 0, this._frontFace = null, this._isDepthTestDirty = !0, this._isDepthMaskDirty = !0, this._isDepthFuncDirty = !1, this._is … [truncated]
+       clearPendingTimer() {
+         null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
```

#### 23. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L438-L439` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L455-L456) · [Before (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L438-L439)

```diff
-       apply(XX) {
-         this.isDirty && (this._isCullDirty && (this.cull ? XX.enable(XX.CULL_FACE) : XX.disable(XX.CULL_FACE), this._isCullDirty = !1), this._isCullFaceDirty && (XX.cullFace(this.cullFace), this._isCullFaceDirty = !1), this._isDepthMaskDirty && (XX.depthMask(this.depthMask), this … [truncated]
+       set(CC) {
+         this.view = CC, this.zb(CC)
```

#### 24. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L442-L529` → after: `L459-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L459-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L459-L547) · [Before (L442-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L442-L529)

```diff
-     class cX {
-       get isDirty() {
-         return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
-       }
-       get func() {
-         return this._func
-       }
-       set func(XX) {
-         this._func !== XX && (this._func = XX, this._isStencilFuncDirty = !0)
-       }
-       get backFunc() {
-         return this._func
-       }
-       set backFunc(XX) {
-         this._backFunc !== XX && (this._backFunc = XX, this._isStencilFuncDirty = !0)
-       }
- ... (72 more removed lines; see GitHub link above)
+     const vD = "ShootingVoteStripOpen";
+ 
+     function bD(CC) {
+       var DC, lC, aC, PC, KC;
+       let {
+         maps: LC,
+         myVoteWeight: vC,
+         votes: bC
+       } = CC;
+       const {
+         t: cC
+       } = (0, RC.E)(), kC = (0, zC.usePurchasesAllowed)(), yC = vC > 1, iC = !yC && kC && (0, YC.e)(Date.now()), XC = (0, aD.k)(KD, bC.getView()), {
+         isTouchScreen: EC,
+         openInGameMenuName: xC,
+         openEverythingMenuName: nC
+       } = (0, GC.n)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName"]), uC = null !== xC || null !== nC, jC = (0, oD.c)();
+ ... (73 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L531-L609` → after: `L549-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L549-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L549-L632) · [Before (L531-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L531-L609)

```diff
-     class dX {
-       constructor() {
-         this.reset()
-       }
-       reset() {
-         this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = dX.ALWAYS, this.opStencilFail = dX.KEEP, this.opDepthFail = dX.KEEP, this.opStencilDepthPass = dX.REPLACE, this.backFunc = dX.ALWAYS, this.backOpStencilFail = dX.KEEP, this.backOpDepthF … [truncated]
-       }
-       get stencilFunc() {
-         return this.func
-       }
-       set stencilFunc(XX) {
-         this.func = XX
-       }
-       get stencilBackFunc() {
-         return this.backFunc
-       }
- ... (63 more removed lines; see GitHub link above)
+ 
+     function cD(CC) {
+       let {
+         map: DC,
+         chance: lC,
+         mine: aC,
+         doubleVote: PC,
+         onVote: AC,
+         showHeads: KC
+       } = CC;
+       const {
+         t: LC
+       } = (0, RC.E)(), [vC, bC, cC, kC, rC, , , yC, iC] = DC, [XC, EC] = (0, oC.useState)(!1);
+       return (0, wC.jsxs)("button", {
+         type: "button",
+         className: hC()("ShootingMapCard", {
+ ... (68 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L618-L631` → after: `L635-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L635-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L635-L648) · [Before (L618-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L618-L631)

```diff
-     function bX(XX, RX) {
-       if (RX) {
-         const {
-           requestAnimationFrame: CX
-         } = RX;
-         if ("function" === typeof CX) return CX(XX)
-       }
-       if ((0, NX.j)()) {
-         const {
-           requestAnimationFrame: CX
-         } = RX || window;
-         if ("function" === typeof CX) return CX(XX)
-       } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(XX);
-       return setTimeout(XX, 16)
+     function hD(CC) {
+       let {
+         voters: DC
+       } = CC;
+       const lC = (0, kC.g)("players");
+       return (0, wC.jsx)("span", {
+         className: "ShootingMapCardHeads",
+         children: DC.slice(0, 8).map((CC => {
+           var DC;
+           return (null === (DC = lC.byId[CC]) || void 0 === DC ? void 0 : DC.cosmetics) && (0, wC.jsx)(MC, {
+             playerId: CC
+           }, CC)
+         }))
+       })
```

#### 27. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L633-L1365` → after: `L650-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L650-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L650-L675) · [Before (L633-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L633-L1365)

```diff
-     class QX {
-       get frameId() {
-         return this._frameId
-       }
-       get isWebGPU() {
-         return this._isWebGPU
-       }
-       _getShaderProcessor(XX) {
-         return this._shaderProcessor
-       }
-       _resetAlphaMode() {
-         this._alphaMode.fill(-1), this._alphaEquation.fill(-1)
-       }
-       get shaderPlatformName() {
-         return this._shaderPlatformName
-       }
- ... (717 more removed lines; see GitHub link above)
+ 
+     function kD(CC) {
+       var DC;
+       let {
+         store: lC,
+         votes: oC,
+         variation: aC
+       } = CC;
+       const PC = JC(lC, "lobby"),
+         AC = (0, kC.g)("localPlayerAlive"),
+         KC = (0, kC.e)("connectedGame", (CC => CC.replay));
+       if ("lobby" !== PC.wire[0] || KC) return null;
+       const LC = PC.wire;
+       return (0, wC.jsxs)(wC.Fragment, {
+         children: [(0, wC.jsx)(QD, {
+           wire: LC,
+ ... (10 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1367-L1372` → after: `L677-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L677-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L677-L730) · [Before (L1367-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1367-L1372)

```diff
-     var aX = CX(41854);
-     const nX = new WeakMap,
-       AX = {
-         _webGLVersion: 2,
-         cachedPipelines: {}
-       };
+     const QD = (0, oC.memo)((function(CC) {
+       let {
+         wire: DC,
+         startsAt: lC,
+         variation: aC
+       } = CC;
+       const {
+         t: PC
+       } = (0, RC.E)(), [AC, KC] = (0, oC.useState)(null), [LC, vC] = (0, oC.useState)(null), bC = (0, fC.o)(AC, LC), [, cC, , hC, kC, rC, yC, iC, XC] = DC, {
+         isTouchScreen: EC
+       } = (0, GC.n)(["isTouchScreen"]);
+       return (0, wC.jsx)("div", {
+         ref: vC,
+         className: "ShootingLobbyStatusContainer",
+         style: null === bC ? void 0 : {
+           top: bC
+ ... (38 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1375-L1385` → after: `L733-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L733-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L733-L756) · [Before (L1375-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1375-L1385)

```diff
-       let RX = nX.get(XX);
-       if (!RX) {
-         if (!XX) return AX;
-         RX = {
-           _webGLVersion: XX.TEXTURE_BINDING_3D ? 2 : 1,
-           _context: XX,
-           parallelShaderCompile: XX.getExtension("KHR_parallel_shader_compile") || void 0,
-           cachedPipelines: {}
-         }, nX.set(XX, RX)
-       }
-       return RX
+       let {
+         waiting: DC,
+         startsAt: lC
+       } = CC;
+       const {
+         t: oC
+       } = (0, RC.E)(), aC = (0, XC.i)(DC ? 0 : lC);
+       return (0, wC.jsxs)("div", {
+         className: "ShootingLobbyCountdown",
+         children: [DC && (0, wC.jsx)("span", {
+           className: "ShootingLobbyCountdownLabel",
+           children: oC("shootingLobby:waiting")
+         }), !DC && (0, wC.jsxs)(wC.Fragment, {
+           children: [(0, wC.jsx)("span", {
+             className: "ShootingLobbyCountdownLabel",
+             children: oC("shootingLobby:startingIn")
+ ... (8 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1389` → after: `L760-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L760-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L760-L782) · [Before (L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1389)

```diff
-       nX.delete(XX)
+       let {
+         team: DC,
+         count: lC,
+         cap: oC,
+         mine: aC
+       } = CC;
+       const {
+         t: PC
+       } = (0, RC.E)();
+       return (0, wC.jsxs)("span", {
+         className: hC()("ShootingLobbyTeam", {
+           Mine: aC,
+           Full: lC >= oC
+         }),
+         style: SC(DC, "tdm"),
+         children: [PC(BC[DC]), (0, wC.jsx)("span", {
+ ... (7 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1392-L1395` → after: `L902-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L902-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L902-L919) · [Before (L1392-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1392-L1395)

```diff
-     function LX(XX, RX, CX, fX, aX, nX) {
-       const AX = oX(fX);
-       nX || (nX = AX._createShaderProgramInjection ?? hX);
-       return nX(XX, bX(RX, "vertex", fX, AX._contextWasLost), bX(CX, "fragment", fX, AX._contextWasLost), fX, aX, AX.validateShaderPrograms)
+     function nD(CC) {
+       let {
+         endsAt: DC,
+         label: lC
+       } = CC;
+       const oC = (0, XC.i)(DC);
+       return (0, wC.jsxs)("div", {
+         className: "CubeWarfareClock",
+         children: [(0, wC.jsx)("div", {
+           className: hC()("CubeWarfareClockTime", {
+             Urgent: oC < 60
+           }),
+           children: (0, XC.d)(oC)
+         }), (0, wC.jsx)("div", {
+           className: "CubeWarfareClockLabel",
+           children: lC
+ ... (2 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1398-L1404` → after: `L922-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L922-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L922-L975) · [Before (L1398-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1398-L1404)

```diff
-     function cX(XX, RX, CX, fX, aX) {
-       let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-         AX = arguments.length > 6 ? arguments[6] : void 0;
-       const iX = oX(aX);
-       AX || (AX = iX._createShaderProgramInjection ?? hX);
-       const LX = iX._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
-       return AX(XX, eX(RX, "vertex", fX, LX, aX, iX._contextWasLost), eX(CX, "fragment", fX, LX, aX, iX._contextWasLost), aX, nX, iX.validateShaderPrograms)
+     function wD(CC) {
+       const {
+         t: DC
+       } = (0, RC.E)(), lC = DC => CC.leaderboard.filter((CC => CC[2] === DC)), oC = {
+         team: "Red",
+         name: DC(BC.Red),
+         score: CC.redScore,
+         members: lC("Red")
+       }, aC = {
+         team: "Blue",
+         name: DC(BC.Blue),
+         score: CC.blueScore,
+         members: lC("Blue")
+       }, [PC, AC] = "Blue" === CC.myTeam ? [aC, oC] : [oC, aC], KC = (lC, oC) => (0, wC.jsxs)("div", {
+         className: hC()("CubeWarfareSide", oC, `Team-${lC.team}`, {
+           Mine: lC.team === CC.myTeam
+ ... (38 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1407-L1410` → after: `L978-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L978-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L978-L1032) · [Before (L1407-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1407-L1410)

```diff
-     function dX(XX, RX) {
-       const CX = new fX,
-         aX = oX(XX);
-       return aX.parallelShaderCompile && !aX.disableParallelShaderCompile && (CX.isParallelCompiled = !0), CX.context = aX._context, CX
+     function uD(CC) {
+       var DC;
+       const {
+         t: lC
+       } = (0, RC.E)(), oC = dC(), aC = null !== (DC = CC.second) && void 0 !== DC ? DC : CC.spectating || CC.playerCount > 1 ? CC.leader : null;
+       return (0, wC.jsxs)(wC.Fragment, {
+         children: [!CC.spectating && (0, wC.jsxs)("div", {
+           className: hC()("CubeWarfareSide", "Left", "Mine", "Ffa"),
+           style: {
+             "--team": (0, EC.rb)(CC.myTeam)
+           },
+           children: [(0, wC.jsx)("span", {
+             className: "CubeWarfareYouTag",
+             children: lC("shootingOverlays:you")
+           }), (0, wC.jsxs)("div", {
+             className: "CubeWarfareSideText",
+ ... (39 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1413-L1417` → after: `L1035-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1035-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L1035-L1049) · [Before (L1413-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1413-L1417)

```diff
-     function hX(XX, RX, CX, fX) {
-       let aX = arguments.length > 5 ? arguments[5] : void 0;
-       const nX = fX.createProgram();
-       if (XX.program = nX, !nX) throw new Error("Unable to create program");
-       return fX.attachShader(nX, RX), fX.attachShader(nX, CX), fX.linkProgram(nX), XX.context = fX, XX.vertexShader = RX, XX.fragmentShader = CX, XX.isParallelCompiled || GX(XX, fX, aX), nX
+     function jD(CC) {
+       let {
+         score: DC,
+         target: lC
+       } = CC;
+       return (0, wC.jsx)("div", {
+         className: hC()("CubeWarfareStrip", {
+           Progress: lC > 0
+         }),
+         children: lC > 0 && (0, wC.jsx)("i", {
+           style: {
+             transform: `scaleX(${Math.min(1,DC/lC)})`
+           }
+         })
+       })
```

#### 35. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1420-L1424` → after: `L1072-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1072-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L1072-L1130) · [Before (L1420-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1420-L1424)

```diff
-     function PX(XX, RX, CX) {
-       const fX = XX;
-       if (fX._isDisposed) return !1;
-       const aX = oX(RX);
-       return !!(aX && aX.parallelShaderCompile && aX.parallelShaderCompile.COMPLETION_STATUS_KHR && fX.program && RX.getProgramParameter(fX.program, aX.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (GX(fX, RX, CX), !0)
+     function BD(CC) {
+       let {
+         wire: DC,
+         touch: lC = !1
+       } = CC;
+       const {
+         t: oC
+       } = (0, RC.E)(), aC = DC[11], PC = DC[12], AC = PC.findIndex((CC => {
+         let [, DC] = CC;
+         return aC < DC
+       }));
+       return (0, wC.jsxs)("div", {
+         className: "CubeWarfarePerkColumn",
+         children: [(0, wC.jsxs)("div", {
+           className: "CubeWarfarePerkPoints SmallTextBold",
+           children: [(0, wC.jsx)(QC.b, {
+ ... (43 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1427-L1448` → after: `L1133-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1133-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L1133-L1140) · [Before (L1427-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1427-L1448)

```diff
-     function GX(XX, RX, CX) {
-       const fX = XX.context,
-         aX = XX.vertexShader,
-         nX = XX.fragmentShader,
-         AX = XX.program;
-       if (!fX.getProgramParameter(AX, fX.LINK_STATUS)) {
-         if (!RX.getShaderParameter(aX, RX.COMPILE_STATUS)) {
-           const CX = RX.getShaderInfoLog(aX);
-           if (CX) throw XX.vertexCompilationError = CX, new Error("VERTEX SHADER " + CX)
-         }
-         if (!RX.getShaderParameter(nX, RX.COMPILE_STATUS)) {
-           const CX = RX.getShaderInfoLog(nX);
-           if (CX) throw XX.fragmentCompilationError = CX, new Error("FRAGMENT SHADER " + CX)
-         }
-         const CX = fX.getProgramInfoLog(AX);
-         if (CX) throw XX.programLinkError = CX, new Error(CX)
- ... (6 more removed lines; see GitHub link above)
+     function sD(CC) {
+       const [, DC] = (0, oC.useReducer)((CC => CC + 1), 0);
+       (0, oC.useEffect)((() => {
+         const lC = CC - performance.now();
+         if (0 === CC || lC <= 0) return;
+         const oC = window.setTimeout(DC, lC);
+         return () => {
+           window.clearTimeout(oC)
```

#### 37. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1450-L1451` → after: `L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L1142) · [Before (L1450-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1450-L1451)

```diff
-       }
-       fX.deleteShader(aX), fX.deleteShader(nX), XX.vertexShader = void 0, XX.fragmentShader = void 0, XX.onCompiled && (XX.onCompiled(), XX.onCompiled = void 0)
+       }), [CC])
```

#### 38. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1454-L1461` → after: `L1146-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1146-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L1146-L1157) · [Before (L1454-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1454-L1461)

```diff
-     function NX(XX, RX, CX, fX, aX, nX, AX, iX, dX) {
-       let hX = arguments.length > 10 ? arguments[10] : void 0,
-         PX = arguments.length > 11 ? arguments[11] : void 0,
-         GX = arguments.length > 12 ? arguments[12] : void 0;
-       const NX = oX(XX.context);
-       PX || (PX = NX.createRawShaderProgramInjection ?? LX), GX || (GX = NX.createShaderProgramInjection ?? cX);
-       const eX = XX;
-       eX.program = fX ? PX(eX, RX, CX, eX.context, dX) : GX(eX, RX, CX, iX, eX.context, dX), eX.program.__SPECTOR_rebuildProgram = AX, hX()
+     function UD(CC) {
+       let {
+         store: DC
+       } = CC;
+       const lC = ID(JC(DC, "kill"), 2500),
+         oC = dC();
+       return lC ? (0, wC.jsx)(dD, {
+         victimName: oC(lC.wire[2]),
+         headshot: lC.wire[4],
+         killsThisLife: lC.wire[5],
+         gold: lC.wire[6]
+       }, lC.seq) : null
```

#### 39. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1464-L1465` → after: `L1160-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1160-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L1160-L1169) · [Before (L1464-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1464-L1465)

```diff
-     function eX(XX, RX, CX, fX, nX, AX) {
-       return bX((0, aX.d)(XX, CX, fX), RX, nX, AX)
+     function TD(CC) {
+       let {
+         store: DC
+       } = CC;
+       const lC = ID(JC(DC, "tier"), 3500);
+       return lC ? (0, wC.jsx)(MD, {
+         tier: lC.wire[1],
+         perk: lC.wire[2],
+         icon: lC.wire[3]
+       }, lC.seq) : null
```

#### 40. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1468-L1476` → after: `L1172-L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1172-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L1172-L1211) · [Before (L1468-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1468-L1476)

```diff
-     function bX(XX, RX, CX, fX) {
-       const aX = CX.createShader("vertex" === RX ? CX.VERTEX_SHADER : CX.FRAGMENT_SHADER);
-       if (!aX) {
-         let XX, aX = CX.NO_ERROR;
-         for (;
-           (XX = CX.getError()) !== CX.NO_ERROR;) aX = XX;
-         throw new Error(`Something went wrong while creating a gl ${RX} shader object. gl error=${aX}, gl isContextLost=${CX.isContextLost()}, _contextWasLost=${fX}`)
-       }
-       return CX.shaderSource(aX, XX), CX.compileShader(aX), aX
+     function dD(CC) {
+       let {
+         victimName: DC,
+         headshot: lC,
+         killsThisLife: oC,
+         gold: aC
+       } = CC;
+       const {
+         t: PC
+       } = (0, RC.E)(), AC = ZD[Math.min(oC, ZD.length - 1)];
+       return (0, wC.jsxs)("div", {
+         className: "CubeWarfareKillPop",
+         children: [AC && (0, wC.jsx)("div", {
+           className: "CubeWarfareMultiKill SmallTextBold",
+           children: PC(AC)
+         }), (0, wC.jsxs)("div", {
+ ... (24 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1479-L1481` → after: `L1214-L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1214-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L1214-L1244) · [Before (L1479-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1479-L1481)

```diff
-     function QX(XX, RX) {
-       RX.useProgram(XX)
-     }
+     function MD(CC) {
+       let {
+         tier: DC,
+         perk: lC,
+         icon: oC
+       } = CC;
+       const {
+         t: aC
+       } = (0, RC.E)();
+       return (0, wC.jsxs)("div", {
+         className: "CubeWarfareTierBanner",
+         children: [(0, wC.jsx)("div", {
+           className: "CubeWarfareTierIcon",
+           children: (0, wC.jsx)(QC.b, {
+             name: oC || "crosshairs"
+           })
+ ... (15 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1484-L1489` → after: `L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L1247) · [Before (L1484-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1484-L1489)

```diff
-       const CX = XX;
-       if (!CX.isParallelCompiled) return void RX(XX);
-       const fX = CX.onCompiled;
-       CX.onCompiled = () => {
-         fX?.(), RX(XX)
-       }
+       return sD(CC ? CC.at + DC : 0), CC && performance.now() - CC.at < DC ? CC : null
```

#### 43. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1491-L1512` → after: `L1249-L1269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1249-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L1249-L1269) · [Before (L1491-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1491-L1512)

```diff
-   },
-   41818: (XX, RX, CX) => {
-     CX.d(RX, {
-       ThinEngine: () => jX
-     });
-     var fX = CX(41821),
-       aX = CX(41847),
-       nX = CX(41880),
-       AX = CX(41894),
-       oX = CX(40278),
-       iX = CX(41840);
-     class LX {
-       constructor() {
-         this.shaderLanguage = 0
-       }
-       postProcessor(XX, RX, CX, fX, aX) {
- ... (6 more removed lines; see GitHub link above)
+     var eD = lC(3564);
+ 
+     function qD() {
+       var CC, DC;
+       const lC = null === (CC = (0, eD.h)("currencyAmounts")) || void 0 === CC || null === (DC = CC.gold) || void 0 === DC ? void 0 : DC.amount,
+         [aC, PC] = (0, oC.useState)(0),
+         AC = (0, oC.useRef)(lC);
+       return (0, oC.useEffect)((() => {
+         void 0 !== lC && void 0 !== AC.current && lC > AC.current && PC((CC => CC + 1)), AC.current = lC
+       }), [lC]), void 0 === lC ? null : (0, wC.jsx)(mC.f, {
+         placement: "statBars",
+         children: (0, wC.jsxs)("div", {
+           className: hC()("CubeWarfareWallet SmallTextBold", {
+             Bump: aC > 0
+           }),
+           children: [(0, wC.jsx)(QC.b, {
+ ... (5 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1514-L1540` → after: `L1271-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1271-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L1271-L1278) · [Before (L1514-L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1514-L1540)

```diff
-     const cX = /(flat\s)?\s*varying\s*.*/;
-     class dX {
-       constructor() {
-         this.shaderLanguage = 0
-       }
-       attributeProcessor(XX) {
-         return XX.replace("attribute", "in")
-       }
-       varyingCheck(XX, RX) {
-         return cX.test(XX)
-       }
-       varyingProcessor(XX, RX) {
-         return XX.replace("varying", RX ? "in" : "out")
-       }
-       postProcessor(XX, RX, CX) {
-         const fX = -1 !== XX.search(/#extension.+GL_EXT_draw_buffers.+require/);
- ... (11 more removed lines; see GitHub link above)
+ 
+     function tD(CC) {
+       let {
+         endsAt: DC
+       } = CC;
+       return 0 === DC ? null : (0, wC.jsx)(JD, {
+         endsAt: DC
+       }, DC)
```

#### 45. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1542-L1610` → after: `L1280-L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1280-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L1280-L1402) · [Before (L1542-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1542-L1610)

```diff
-     var hX = CX(41899),
-       PX = CX(41911),
-       GX = CX(41919),
-       NX = CX(41806),
-       eX = CX(41854),
-       bX = CX(41831),
-       QX = CX(41922),
-       TX = CX(41887);
-     class uX {}
-     class jX extends nX.e {
-       get name() {
-         return this._name
-       }
-       set name(XX) {
-         this._name = XX
-       }
- ... (53 more removed lines; see GitHub link above)
+ 
+     function FD(CC) {
+       let {
+         endsAt: DC
+       } = CC;
+       return sD(DC), DC <= performance.now() ? null : (0, wC.jsx)("div", {
+         className: "CubeWarfareProtectionEdge"
+       })
+     }
+ 
+     function JD(CC) {
+       let {
+         endsAt: DC
+       } = CC;
+       const {
+         t: lC
+ ... (107 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1612-L1629` → after: `L1404-L1601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1404-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L1404-L1601) · [Before (L1612-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1612-L1629)

```diff
-             }
-           }
-           if (this._doNotHandleContextLost ? this._onContextLost = () => {
-               (0, aX.z)(this._gl)
-             } : (this._onContextLost = XX => {
-               XX.preventDefault(), this._contextWasLost = !0, (0, aX.z)(this._gl), oX.e.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
-             }, this._onContextRestored = () => {
-               this._restoreEngineAfterContextLost((() => this._initGLContext()))
-             }, nX.addEventListener("webglcontextrestored", this._onContextRestored, !1), CX.powerPreference = CX.powerPreference || "high-performance"), nX.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (CX.xrCompatible = !1), !CX.disableWebG … [truncated]
-             this._gl = nX.getContext("webgl2", CX) || nX.getContext("experimental-webgl2", CX), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
-           } catch (cX) {}
-           if (!this._gl) {
-             if (!nX) throw new Error("The provided canvas is null or undefined.");
-             try {
-               this._gl = nX.getContext("webgl", CX) || nX.getContext("experimental-webgl", CX)
-             } catch (cX) {
- ... (2 more removed lines; see GitHub link above)
+             }, AC.key)]
+           }), (0, wC.jsx)("span", {
+             className: "CubeWarfareAmmoGun",
+             children: (0, wC.jsx)(RD.c, {
+               itemName: DC.name,
+               amount: 0,
+               gunTransform: "none"
+             })
+           }), KC && null === AC && (0, wC.jsx)(DD.d, {
+             noaAction: "ReloadGun",
+             className: "CubeWarfareAmmoKey",
+             padHidesKey: !0
+           })]
+         })
+       })
+     }
+ ... (182 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1631-L1777` → after: `L1603-L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1603-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L1603-L1610) · [Before (L1631-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1631-L1777)

```diff
-             }
-           }
-           if (!this._gl) throw new Error("WebGL not supported")
-         } else {
-           this._gl = XX, nX = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
-           const RX = this._gl.getContextAttributes();
-           RX && (CX.stencil = RX.stencil)
-         }
-         this._sharedInit(nX), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== CX.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = CX.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
-         for (let aX = 0; aX < this._caps.maxVertexAttribs; aX++) this._currentBufferPointers[aX] = new uX;
-         this._shaderProcessor = this.zN > 1 ? new dX : new LX;
-         const AX = `Babylon.js v${jX.Version}`;
-         oX.e.Log(AX + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", AX);
-         const iX = (0, aX.C)(this._gl);
-         iX.validateShaderPrograms = this.validateShaderPrograms, iX.parallelShaderCompile = this._caps.parallelShaderCompile
-       }
- ... (131 more removed lines; see GitHub link above)
+             },
+             touchPressOn: "pointerup",
+             children: (0, wC.jsxs)("span", {
+               className: "ShootingDeathLoadoutText",
+               children: [KC(`${uC}changeLoadout`), (0, wC.jsx)(DD.d, {
+                 noaAction: "OpenShop",
+                 padHidesKey: !0
+               })]
```

#### 48. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1779-L1787` → after: `L1612-L1627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1612-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L1612-L1627) · [Before (L1779-L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1779-L1787)

```diff
-           }
-           if (this._creationOptions) {
-             const XX = this._creationOptions.forceSRGBBufferSupportState;
-             void 0 !== XX && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && XX)
-           }
-         }
-         this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
-         for (let CX = 0; CX < this._maxSimultaneousTextures; CX++) this._nextFreeTextureSlots.push(CX);
-         "Mali-G72" === this._glRenderer && (this._caps.disableMorphTargetTexture = !0)
+           }), (0, wC.jsx)("div", {
+             className: "ShootingDeathStatus FullyFancyText",
+             children: AC.status
+           })]
+         })]
+       })
+     }
+ 
+     function zD(CC) {
+       switch (CC) {
+         case "self":
+           return `${uC}diedSelf`;
+         case "void":
+           return `${uC}diedVoid`;
+         default:
+           return "respawnPage:youDied"
```

#### 49. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1789-L1816` → after: `L1629-L1807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1629-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L1629-L1807) · [Before (L1789-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1789-L1816)

```diff
-       _initFeatures() {
-         this._features = {
-           forceBitmapOverHTMLImageElement: "undefined" === typeof HTMLImageElement,
-           supportRenderAndCopyToLodForFloatTextures: 1 !== this._webGLVersion,
-           supportDepthStencilTexture: 1 !== this._webGLVersion,
-           supportShadowSamplers: 1 !== this._webGLVersion,
-           uniformBufferHardCheckMatrix: !1,
-           allowTexturePrefiltering: 1 !== this._webGLVersion,
-           trackUbosInFrame: !1,
-           checkUbosContentBeforeUpload: !1,
-           supportCSM: 1 !== this._webGLVersion,
-           basisNeedsPOT: 1 === this._webGLVersion,
-           support3DTextures: 1 !== this._webGLVersion,
-           needTypeSuffixInShaderConstants: 1 !== this._webGLVersion,
-           supportMSAA: 1 !== this._webGLVersion,
-           supportSSAO2: 1 !== this._webGLVersion,
- ... (12 more removed lines; see GitHub link above)
+     }
+ 
+     function YD(CC) {
+       let {
+         secondsLeft: DC,
+         totalSeconds: lC,
+         alive: oC
+       } = CC;
+       const aC = oC || DC <= 0,
+         PC = lC > 0 ? Math.min(1, DC / lC) : 0;
+       return (0, wC.jsxs)("div", {
+         className: "ShootingDeathRing",
+         children: [(0, wC.jsxs)("svg", {
+           viewBox: "0 0 44 44",
+           children: [(0, wC.jsx)("circle", {
+             className: "ShootingDeathRingTrack",
+ ... (163 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1819-L1834` → after: `L1812-L1900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1812-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L1812-L1900) · [Before (L1819-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1819-L1834)

```diff
-       get zN() {
-         return this._webGLVersion
-       }
-       getClassName() {
-         return "ThinEngine"
-       }
-       _prepareWorkingCanvas() {
-         if (this._workingCanvas) return;
-         this._workingCanvas = this.createCanvas(1, 1);
-         const XX = this._workingCanvas.getContext("2d");
-         XX && (this._workingContext = XX)
-       }
-       getInfo() {
-         return this.getGlInfo()
-       }
-       getGlInfo() {
+     }
+ 
+     function Kl(CC) {
+       let {
+         entry: DC,
+         place: lC,
+         mvp: oC,
+         tdm: aC
+       } = CC;
+       const {
+         t: PC
+       } = (0, RC.E)(), AC = dC(), [KC, LC, vC, bC, cC] = DC, rC = (0, kC.g)("players").localId;
+       return (0, wC.jsxs)("div", {
+         className: hC()("ShootingPodiumCard", `Place${lC+1}`, {
+           Mvp: oC,
+           Mine: KC === rC,
+ ... (73 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1836-L1864` → after: `L1902-L1930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1902-L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L1902-L1930) · [Before (L1836-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1836-L1864)

```diff
-           vendor: this._glVendor,
-           renderer: this._glRenderer,
-           version: this._glVersion
-         }
-       }
-       extractDriverInfo() {
-         const XX = this.getGlInfo();
-         return XX && XX.renderer ? XX.renderer : ""
-       }
-       getRenderWidth() {
-         return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
-       }
-       getRenderHeight() {
-         return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
-       }
-       clear(XX, RX, CX) {
- ... (13 more removed lines; see GitHub link above)
+           onCreate: CC => {
+             document.body.classList.add(bl), document.body.classList.toggle(cl, "ffa" === hC), QC = new bC.c(CC, AC), rC = new LD((CC => {
+               KC.h.zb(KD, CC, !0)
+             }), (DC => {
+               CC.sendCommand(DC)
+             })), kC = (0, LC.I)((0, oC.createElement)(oC.Fragment, null, (0, oC.createElement)(vC.c, {
+               controller: QC
+             }), (0, oC.createElement)(vl, {
+               store: cC,
+               votes: rC,
+               variation: hC
+             })), {
+               content: (0, oC.createElement)(HC, {
+                 store: cC,
+                 variation: hC
+               })
+ ... (13 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1910-L1926` → after: `L1934-L1991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1934-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L1934-L1991) · [Before (L1910-L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1910-L1926)

```diff
-       setState(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           CX = arguments.length > 2 ? arguments[2] : void 0,
-           fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           aX = arguments.length > 4 ? arguments[4] : void 0,
-           nX = arguments.length > 5 ? arguments[5] : void 0,
-           AX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-         (this._depthCullingState.cull !== XX || CX) && (this._depthCullingState.cull = XX), this.setStateCullFaceType(aX, CX), this.setZOffset(RX), this.setZOffsetUnits(AX);
-         const oX = fX ? this._gl.CW : this._gl.CCW;
-         (this._depthCullingState.frontFace !== oX || CX) && (this._depthCullingState.frontFace = oX), this._stencilStateComposer.stencilMaterial = nX
-       }
-       _resolveAndGenerateMipMapsFramebuffer(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         XX.disableAutomaticMSAAResolve || (XX.isMulti ? this.resolveMultiFramebuffer(XX) : this.resolveFramebuffer(XX)), RX || (XX.isMulti ? this.generateMipMapsMultiFramebuffer(XX) : this.generateMipMapsFramebuffer(XX))
-       }
-       _bindUnboundFramebuffer(XX) {
- ... (1 more removed lines; see GitHub link above)
+   },
+   41620: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => PC
+     });
+     var oC = lC(81),
+       aC = lC(1431);
+     const PC = (0, oC.memo)((function(CC) {
+       let {
+         controller: DC
+       } = CC;
+       return (0, aC.jsxs)("div", {
+         className: "DamageFeedback",
+         ref: DC.bindElement,
+         children: [(0, aC.jsx)("div", {
+           className: "DamageFeedbackLow",
+ ... (42 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1928-L1929` → after: `L1993-L1994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1993-L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L1993-L1994) · [Before (L1928-L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1928-L1929)

```diff
-       _currentFrameBufferIsDefaultFrameBuffer() {
-         return null === this._currentFramebuffer
+       fn(CC) {
+         CC !== this.enabled && (this.enabled = CC, this.showCustomDamage(), CC || this.clearHits(), this.showRoot())
```

#### 54. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1931-L1933` → after: `L1996-L1998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1996-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L1996-L1998) · [Before (L1931-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1931-L1933)

```diff
-       generateMipmaps(XX) {
-         const RX = this._getTextureTarget(XX);
-         this._bindTextureDirectly(RX, XX, !0), this._gl.generateMipmap(RX), this._bindTextureDirectly(RX, null)
+       frame(CC) {
+         this.syncHealth(), this.cameraHeading = CC;
+         for (const DC of this.arcs) this.drawArcAngle(DC)
```

#### 55. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1935` → after: `L2000-L2081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2000-L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L2000-L2081) · [Before (L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1935)

```diff
-       unBindFramebuffer(XX, RX, CX) {
+       dispose() {
+         oC.h.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(aC)
+       }
+       showCustomDamage() {
+         document.body.classList.toggle(aC, this.enabled && this.parts.arcs)
+       }
+       showRoot() {
+         this.root && (this.root.style.display = this.enabled ? "" : "none")
+       }
+       syncHealth() {
+         const CC = this.api.getClientOption(this.localPlayerId, "_health"),
+           DC = this.api.getClientOption(this.localPlayerId, "_shield"),
+           lC = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
+         if (Object.is(CC, this.readHealth) && Object.is(DC, this.readShield) && Object.is(lC, this.readMaxHealth)) return;
+         if (this.readHealth = CC, this.readShield = DC, this.readMaxHealth = lC, null === CC || void 0 === CC || !lC) return this.lastHealthPool = null, this.maxHealth = null, this.ka = 1, this.dead = !1, void this.drawLow();
+         const oC = CC + (null !== DC && void 0 !== DC ? DC : 0);
+ ... (66 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1937-L2093` → after: `L2083-L2096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2083-L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L2083-L2096) · [Before (L1937-L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L1937-L2093)

```diff
-         this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(XX, RX), CX && (fX._MSAAFramebuffer && this._bindUnboundFramebuffer(fX._framebuffer), CX()), this._bindUnboundFramebuffer(null)
-       }
-       generateMipMapsFramebuffer(XX) {
-         XX.isMulti || !XX.texture?.generateMipMaps || XX.isCube || this.generateMipmaps(XX.texture)
-       }
-       resolveFramebuffer(XX) {
-         const RX = XX,
-           CX = this._gl;
-         if (!RX._MSAAFramebuffer || RX.isMulti) return;
-         let fX = RX.resolveMSAAColors ? CX.COLOR_BUFFER_BIT : 0;
-         fX |= RX._generateDepthBuffer && RX.resolveMSAADepth ? CX.DEPTH_BUFFER_BIT : 0, fX |= RX._generateStencilBuffer && RX.resolveMSAAStencil ? CX.STENCIL_BUFFER_BIT : 0, CX.bindFramebuffer(CX.READ_FRAMEBUFFER, RX._MSAAFramebuffer), CX.bindFramebuffer(CX.DRAW_FRAMEBUFFER, RX._ … [truncated]
-       }
-       flushFramebuffer() {
-         this._gl.flush()
-       }
-       restoreDefaultFramebuffer() {
- ... (141 more removed lines; see GitHub link above)
+         AC.onfinish = () => {
+           if (KC.fade !== AC) return;
+           const CC = KC.element.animate([{
+             opacity: 1
+           }, {
+             opacity: 0
+           }], {
+             delay: 936,
+             duration: 864,
+             easing: "cubic-bezier(0.4, 0, 0.7, 1)",
+             fill: "forwards"
+           });
+           CC.startTime = AC.startTime, KC.fade = CC, CC.onfinish = () => {
+             KC.fade === CC && (KC.element.remove(), bC(this.arcs, KC))
```

#### 57. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L2155-L2158` → after: `L2100-L2102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2100-L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L2100-L2102) · [Before (L2155-L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L2155-L2158)

```diff
-       _releaseEffect(XX) {
-         this._compiledEffects[XX._key] && delete this._compiledEffects[XX._key];
-         const RX = XX.getPipelineContext();
-         RX && this._deletePipelineContext(RX)
+       drawArcAngle(CC) {
+         const DC = CC.direction - this.cameraHeading;
+         (null === CC.drawnAngle || Math.abs(DC - CC.drawnAngle) > .005) && (CC.drawnAngle = DC, CC.element.style.rotate = `${DC}rad`)
```

#### 58. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L2160` → after: `L2104-L2177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2104-L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L2104-L2177) · [Before (L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L2160)

```diff
-       _deletePipelineContext(XX) {
+       flashEdge(CC, DC) {
+         var lC, oC, aC;
+         if (!this.root) return;
+         let PC = this.flashes.find((DC => null === DC.angle || null === CC ? DC.angle === CC : LC(DC.angle, CC) < .5));
+         if (!PC) {
+           const DC = document.createElement("div");
+           DC.className = "DamageFeedbackFlash";
+           const lC = DC.appendChild(document.createElement("div"));
+           lC.className = "DamageFeedbackFlashGlow", this.root.insertBefore(DC, this.arcLayer), PC = {
+             element: DC,
+             glow: lC,
+             angle: CC,
+             level: 0,
+             animation: null
+           }, this.flashes.push(PC)
+         }
+ ... (58 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L2162-L2179` → after: `L2179-L2180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2179-L2180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L2179-L2180) · [Before (L2162-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L2162-L2179)

```diff
-         RX && RX.program && (RX.program.__SPECTOR_rebuildProgram = null, (0, bX.k)(RX), this._gl && (this._currentProgram === RX.program && this._setProgram(null), this._gl.deleteProgram(RX.program)))
-       }
-       _getGlobalDefines(XX) {
-         return (0, eX.f)(XX, this.isNDCHalfZRange, this.bfX, this.useExactSrgbConversions)
-       }
-       createEffect(XX, RX, CX, nX, AX, oX, iX, LX, cX) {
-         let dX = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
-           hX = arguments.length > 10 ? arguments[10] : void 0;
-         const PX = "string" === typeof XX ? XX : XX.vertexToken || XX.vertexSource || XX.vertexElement || XX.vertex,
-           GX = "string" === typeof XX ? XX : XX.fragmentToken || XX.fragmentSource || XX.fragmentElement || XX.fragment,
-           NX = this._getGlobalDefines(),
-           eX = void 0 !== RX.attributes;
-         let bX = AX ?? RX.defines ?? "";
-         NX && (bX += NX);
-         const QX = PX + "+" + GX + "@" + bX;
-         if (this._compiledEffects[QX]) {
- ... (2 more removed lines; see GitHub link above)
+         rC.onfinish = () => {
+           yC.animation === rC && (yC.element.remove(), bC(this.flashes, yC))
```

#### 60. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L2198-L2203` → after: `L2183-L2186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2183-L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L2183-L2186) · [Before (L2198-L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L2198-L2203)

```diff
-       inlineShaderCode(XX) {
-         return XX
-       }
-       createPipelineContext(XX) {
-         if (this._gl) {
-           (0, aX.C)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
+       clearHits() {
+         for (const oC of this.arcs) {
+           var CC, DC;
+           null === (CC = oC.fade) || void 0 === CC || CC.cancel(), oC.fade = null, null === (DC = oC.pop) || void 0 === DC || DC.cancel(), oC.element.remove()
```

#### 61. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L2205-L2239` → after: `L2188-L2191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2188-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L2188-L2191) · [Before (L2205-L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L2205-L2239)

```diff
-         const RX = (0, aX.s)(this._gl, XX);
-         return RX.engine = this, RX
-       }
-       createMaterialContext() {}
-       createDrawContext() {}
-       _finalizePipelineContext(XX) {
-         return (0, aX.j)(XX, this._gl, this.validateShaderPrograms)
-       }
-       _preparePipelineContextAsync(XX, RX, CX, fX, nX, AX, oX, iX, LX, cX, dX) {
-         const hX = (0, aX.C)(this._gl);
-         return hX._contextWasLost = this._contextWasLost, hX.validateShaderPrograms = this.validateShaderPrograms, hX._createShaderProgramInjection = this._createShaderProgram.bind(this), hX.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), hX.createShader … [truncated]
-       }
-       _createShaderProgram(XX, RX, CX, fX) {
-         let nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-         return (0, aX.c)(XX, RX, CX, fX, nX)
-       }
- ... (19 more removed lines; see GitHub link above)
+         this.arcs.length = 0;
+         for (const oC of this.flashes) {
+           var lC;
+           null === (lC = oC.animation) || void 0 === lC || lC.cancel(), oC.element.remove()
```

#### 62. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L2241-L3367` → after: `L2193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L2193) · [Before (L2241-L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L2241-L3367)

```diff
-         return CX
-       }
-       enableEffect(XX) {
-         (XX = null !== XX && (0, AX.d)(XX) ? XX.effect : XX) && XX !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(XX), this._currentEffect = XX, XX.onBind && XX.onBind(XX), XX._onBindObservable && XX._onBindObservable.notifyObse … [truncated]
-       }
-       setInt(XX, RX) {
-         return !!XX && (this._gl.uniform1i(XX, RX), !0)
-       }
-       setInt2(XX, RX, CX) {
-         return !!XX && (this._gl.uniform2i(XX, RX, CX), !0)
-       }
-       setInt3(XX, RX, CX, fX) {
-         return !!XX && (this._gl.uniform3i(XX, RX, CX, fX), !0)
-       }
-       setInt4(XX, RX, CX, fX, aX) {
-         return !!XX && (this._gl.uniform4i(XX, RX, CX, fX, aX), !0)
- ... (1111 more removed lines; see GitHub link above)
+         this.flashes.length = 0
```

#### 63. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3377-L3378` → after: `L2197-L2198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2197-L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L2197-L2198) · [Before (L3377-L3378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L3377-L3378)

```diff
-     function aX(XX) {
-       return 8 === XX || 9 === XX || 10 === XX || 11 === XX
+     function LC(CC, DC) {
+       return Math.abs(Math.atan2(Math.sin(CC - DC), Math.cos(CC - DC)))
```

#### 64. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3382` → after: `L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L2202) · [Before (L3382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L3382)

```diff
-       return 0 === XX || 5 === XX || 7 === XX || 11 === XX
+       return Math.max(0, Math.min(1, CC))
```

#### 65. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4191-L9690` → after: `L2206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/288.js#L2206) · [Before (L4191-L9690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/288.js#L4191-L9690)

```diff
-       const CX = Number.isNaN(XX) ? cX : Math.max(XX, cX),
-         fX = (0, oX.Clamp)(1e6 / CX, LX[0][0], LX[LX.length - 1][0]);
-       let aX = 0,
-         nX = LX.length - 1;
-       for (; nX - aX > 1;) {
-         const XX = aX + nX >> 1;
-         LX[XX][0] <= fX ? aX = XX : nX = XX
-       }
-       const AX = aX,
-         [hX, PX, GX, NX] = LX[AX],
-         [eX, bX, QX, TX] = LX[AX + 1],
-         uX = (fX - hX) / (eX - hX),
-         jX = iX.n.Lerp(new iX.n(PX, GX), new iX.n(bX, QX), uX),
-         SX = iX.n.Normalize(new iX.n(1, NX)),
-         zX = iX.n.Normalize(new iX.n(1, TX)),
-         WX = iX.n.Normalize(iX.n.Lerp(SX, zX, uX)),
- ... (5484 more removed lines; see GitHub link above)
+       const lC = CC.indexOf(DC); - 1 !== lC && CC.splice(lC, 1)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/289.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/289.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848)

#### 1. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/289.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/289.js#L2)

```diff
- export const ids = [289, 672];
+ export const ids = [289];
```

#### 2. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L4` → after: `L4-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L4-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/289.js#L4-L468) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/289.js#L4)

```diff
-   41826: (XX, RX, CX) => {
+   42025: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => vC
+     });
+     var oC = lC(5759);
+     const aC = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];
+ 
+     function PC(CC) {
+       return new Promise(((DC, lC) => {
+         CC.onsuccess = () => {
+           DC(CC.result)
+         }, CC.onerror = () => {
+           lC(CC.error)
+         }
+       }))
+     }
+ ... (449 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L9-L32` → after: `L479-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L479-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/289.js#L479-L783) · [Before (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/289.js#L9-L32)

```diff
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fX.ShadersRepository : fX.ShadersRepositoryWGSL
-       }
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fX.ShadersStore : fX.ShadersStoreWGSL
-       }
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fX.IncludesShadersStore : fX.IncludesShadersStoreWGSL
-       }
-     }
-     fX.ShadersRepository = "src/Shaders/", fX.ShadersStore = {}, fX.IncludesShadersStore = {}, fX.ShadersRepositoryWGSL = "src/ShadersWGSL/", fX.ShadersStoreWGSL = {}, fX.IncludesShadersStoreWGSL = {}
-   },
-   64789: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       postprocessVertexShader: () => AX
-     });
- ... (8 more removed lines; see GitHub link above)
+       constructor() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = CC, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+       }
+       pack(CC) {
+         return new Promise(((DC, lC) => {
+           var oC;
+           const aC = null !== (oC = this.worker) && void 0 !== oC ? oC : this.start();
+           if (null === aC) return void lC(this.failure);
+           const PC = this.nextId++;
+           this.waiting.set(PC, {
+             resolve: DC,
+             reject: lC
+           });
+           const AC = {
+             id: PC,
+ ... (289 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (101 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 1. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L4)

```diff
-   42042: (XX, RX, CX) => {
+   42055: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L8-L12` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L7) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L8-L12)

```diff
-       h: () => iX,
-       l: () => PX,
-       m: () => LX,
-       q: () => oX,
-       s: () => cX
+       f: () => Wk
```

#### 3. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L14-L15` → after: `L9-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L9-L131) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L14-L15)

```diff
-     var fX = CX(40278),
-       aX = CX(42047);
+     const oC = "0.9.4",
+       aC = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: oC
+       };
+     var PC = aC;
+     const AC = "$early_access_features",
+       KC = "$active_feature_flags",
+       LC = "$feature_flag_details",
+       vC = "$feature_flag_errors",
+       bC = "$feature_flag_evaluated_at",
+       cC = "$feature_flag_request_id",
+       hC = "$minimal_flag_called_events",
+       kC = "$enabled_feature_flags",
+ ... (107 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L17-L45` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L133-L134) · [Before (L17-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L17-L45)

```diff
-     function nX(XX, RX, CX, fX) {
-       switch (RX) {
-         case 5120: {
-           let RX = XX.getInt8(CX);
-           return fX && (RX = Math.max(RX / 127, -1)), RX
-         }
-         case 5121: {
-           let RX = XX.getUint8(CX);
-           return fX && (RX /= 255), RX
-         }
-         case 5122: {
-           let RX = XX.getInt16(CX, !0);
-           return fX && (RX = Math.max(RX / 32767, -1)), RX
-         }
-         case 5123: {
-           let RX = XX.getUint16(CX, !0);
- ... (13 more removed lines; see GitHub link above)
+     function hl(CC, DC) {
+       return -1 !== CC.indexOf(DC)
```

#### 5. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L48-L76` → after: `L143-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L143-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L143-L161) · [Before (L48-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L48-L76)

```diff
-     function AX(XX, RX, CX, fX, nX) {
-       switch (RX) {
-         case 5120:
-           fX && (nX = Math.round(127 * nX)), XX.setInt8(CX, nX);
-           break;
-         case 5121:
-           fX && (nX = Math.round(255 * nX)), XX.setUint8(CX, nX);
-           break;
-         case 5122:
-           fX && (nX = Math.round(32767 * nX)), XX.setInt16(CX, nX, !0);
-           break;
-         case 5123:
-           fX && (nX = Math.round(65535 * nX)), XX.setUint16(CX, nX, !0);
-           break;
-         case 5131:
-           XX.setUint16(CX, (0, aX.h)(nX), !0);
- ... (13 more removed lines; see GitHub link above)
+     function rl(CC) {
+       var DC;
+       const lC = [];
+       return null !== (DC = JSON.stringify(CC, (function(CC, DC) {
+         if ("bigint" == typeof DC) return DC.toString();
+         if ("function" != typeof DC && "symbol" != typeof DC) {
+           if (DC instanceof Error) return {
+             name: DC.name,
+             message: DC.message,
+             stack: DC.stack
+           };
+           if (DC && "object" == typeof DC) {
+             for (; lC.length > 0 && lC[lC.length - 1] !== this;) lC.pop();
+             if (lC.includes(DC)) return "[Circular]";
+             lC.push(DC)
+           }
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L80-L94` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L191) · [Before (L80-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L80-L94)

```diff
-       switch (XX) {
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
-         default:
-           throw new Error(`Invalid type '${XX}'`)
-       }
+       return null === CC || "object" != typeof CC
```

#### 7. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L97-L118` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L194-L195) · [Before (L97-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L97-L118)

```diff
-     function iX(XX, RX, CX, fX, aX, iX, LX, cX) {
-       const dX = new Array(fX),
-         hX = new Array(fX);
-       if (XX instanceof Array) {
-         let aX = RX / 4;
-         const nX = CX / 4;
-         for (let RX = 0; RX < iX; RX += fX) {
-           for (let RX = 0; RX < fX; RX++) dX[RX] = hX[RX] = XX[aX + RX];
-           cX(hX, RX);
-           for (let RX = 0; RX < fX; RX++) dX[RX] !== hX[RX] && (XX[aX + RX] = hX[RX]);
-           aX += nX
-         }
-       } else {
-         const PX = ArrayBuffer.isView(XX) ? new DataView(XX.buffer, XX.byteOffset, XX.byteLength) : new DataView(XX),
-           GX = oX(aX);
-         for (let XX = 0; XX < iX; XX += fX) {
- ... (6 more removed lines; see GitHub link above)
+     function Il(CC, DC) {
+       return {}.toString.call(CC) === `[object ${DC}]`
```

#### 8. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L121-L139` → after: `L198-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L198-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L198-L207) · [Before (L121-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L121-L139)

```diff
-     function LX(XX, RX, CX, aX, nX, AX, LX, cX) {
-       const dX = RX * oX(CX),
-         hX = LX * RX;
-       if (5126 !== CX || nX !== dX) {
-         const fX = new Float32Array(hX);
-         return iX(XX, aX, nX, RX, CX, hX, AX, ((XX, CX) => {
-           for (let aX = 0; aX < RX; aX++) fX[CX + aX] = XX[aX]
-         })), fX
-       }
-       if (!(XX instanceof Array || XX instanceof Float32Array) || 0 !== aX || XX.length !== hX) {
-         if (XX instanceof Array) {
-           const RX = aX / 4;
-           return XX.slice(RX, RX + hX)
-         }
-         if (ArrayBuffer.isView(XX)) {
-           const RX = XX.byteOffset + aX;
- ... (3 more removed lines; see GitHub link above)
+     function el(CC) {
+       switch ({}.toString.call(CC)) {
+         case "[object Error]":
+         case "[object Exception]":
+         case "[object DOMException]":
+         case "[object DOMError]":
+         case "[object WebAssembly.Exception]":
+           return !0;
+         default:
+           return tl(CC, Error)
```

#### 9. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L144-L216` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L211-L212) · [Before (L144-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L144-L216)

```diff
-     function cX(XX, RX, CX, aX, nX, AX, LX) {
-       const cX = oX(CX),
-         dX = function(XX) {
-           switch (XX) {
-             case 5120:
-               return Int8Array;
-             case 5121:
-               return Uint8Array;
-             case 5122:
-               return Int16Array;
-             case 5123:
-             case 5131:
-               return Uint16Array;
-             case 5124:
-               return Int32Array;
-             case 5125:
- ... (57 more removed lines; see GitHub link above)
+     function ql(CC) {
+       return "u" > typeof Event && tl(CC, Event)
```

#### 10. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L220-L224` → after: `L216-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L216-L218) · [Before (L220-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L220-L224)

```diff
-       let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       if (Array.isArray(XX)) {
-         for (let aX = 0; aX < RX; aX++)
-           if (XX[CX + aX] - fX > 65535) return !0;
+       try {
+         return CC instanceof DC
+       } catch (CC) {
```

#### 11. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L230-L274` → after: `L226-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L226-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L226-L231) · [Before (L230-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L230-L274)

```diff
-     function PX(XX) {
-       const RX = XX.buffer;
-       if (RX instanceof ArrayBuffer) return XX;
-       const CX = new ArrayBuffer(XX.byteLength);
-       return new Uint8Array(CX).set(new Uint8Array(RX, XX.byteOffset, XX.byteLength)), CX
-     }
-   },
-   41868: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => WX,
-       f: () => SX,
-       k: () => zX,
-       h: () => UX,
-       n: () => FX
-     });
-     class fX {
- ... (29 more removed lines; see GitHub link above)
+     function Vl(CC, DC, lC, oC, aC, PC, AC) {
+       try {
+         var KC = CC[PC](AC),
+           LC = KC.value
+       } catch (CC) {
+         return void lC(CC)
```

#### 12. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L277-L299` → after: `L235-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L235-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L235-L244) · [Before (L277-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L277-L299)

```diff
-     class aX {
-       constructor() {
-         this._lines = []
-       }
-       get currentLine() {
-         return this._lines[this.lineIndex]
-       }
-       get canRead() {
-         return this.lineIndex < this._lines.length - 1
-       }
-       set lines(XX) {
-         this._lines.length = 0;
-         for (const RX of XX) {
-           if (!RX || "\r" === RX) continue;
-           if ("#" === RX[0]) {
-             this._lines.push(RX);
- ... (7 more removed lines; see GitHub link above)
+ 
+     function Hl(CC) {
+       return function() {
+         var DC = this,
+           lC = arguments;
+         return new Promise((function(oC, aC) {
+           var PC = CC.apply(DC, lC);
+ 
+           function AC(CC) {
+             Vl(PC, oC, aC, AC, KC, "next", CC)
```

#### 13. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L301-L309` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L246-L248) · [Before (L301-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L301-L309)

```diff
-           const CX = XX.indexOf(";");
-           if (-1 === CX) this._lines.push(XX);
-           else if (CX === XX.length - 1) XX.length > 1 && this._lines.push(XX);
-           else {
-             const XX = RX.split(";");
-             for (let RX = 0; RX < XX.length; RX++) {
-               let CX = XX[RX];
-               CX && (CX = CX.trim(), CX && this._lines.push(CX + (RX !== XX.length - 1 ? ";" : "")))
-             }
+ 
+           function KC(CC) {
+             Vl(PC, oC, aC, AC, KC, "throw", CC)
```

#### 14. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L311` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L250-L251) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L311)

```diff
-         }
+           AC(void 0)
+         }))
```

#### 15. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L314-L321` → after: `L254-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L254-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L254-L275) · [Before (L314-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L314-L321)

```diff
-     class nX extends fX {
-       process(XX, RX, CX) {
-         for (let fX = 0; fX < this.children.length; fX++) {
-           const aX = this.children[fX];
-           if (aX.isValid(XX)) return aX.process(XX, RX, CX)
-         }
-         return ""
-       }
+     const Wl = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       ml = new Map,
+       fl = function(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!CC) return !1;
+         const lC = function(CC, DC) {
+             let lC = "";
+             for (let oC = 0; DC.length > oC; oC++) {
+               const CC = DC[oC];
+               lC += CC.length + ":" + CC
+             }
+             return CC.length + ":" + CC + "|" + DC.length + ":" + lC
+           }(CC, DC),
+           oC = ml.get(lC);
+         if (void 0 !== oC) return oC;
+         const aC = CC.toLowerCase(),
+ ... (6 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L323-L325` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L277-L279) · [Before (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L323-L325)

```diff
-     class AX extends fX {
-       isValid(XX) {
-         return this.testExpression.isTrue(XX)
+     var gl = class {
+       constructor(CC) {
+         this._buckets = {}, this._onBucketRateLimited = CC._onBucketRateLimited, this._bucketSize = Gl(CC.bucketSize, 0, 100, CC._logger), this._refillRate = Gl(CC.refillRate, 0, this._bucketSize, CC._logger), this._refillInterval = Gl(CC.refillInterval, 0, 864e5, CC._logger)
```

#### 17. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L327-L330` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L281-L283) · [Before (L327-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L327-L330)

```diff
-     }
-     class oX {
-       isTrue(XX) {
-         return !0
+       _applyRefill(CC, DC) {
+         const lC = Math.floor((DC - CC.lastAccess) / this._refillInterval);
+         lC > 0 && (CC.tokens = Math.min(CC.tokens + lC * this._refillRate, this._bucketSize), CC.lastAccess = CC.lastAccess + lC * this._refillInterval)
```

#### 18. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L332-L375` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L285-L293) · [Before (L332-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L332-L375)

```diff
-       static postfixToInfix(XX) {
-         const RX = [];
-         for (const CX of XX)
-           if (void 0 === oX._OperatorPriority[CX]) RX.push(CX);
-           else {
-             const XX = RX[RX.length - 1],
-               fX = RX[RX.length - 2];
-             RX.length -= 2, RX.push(`(${fX}${CX}${XX})`)
-           } return RX[RX.length - 1]
-       }
-       static infixToPostfix(XX) {
-         const RX = oX._InfixToPostfixCache.get(XX);
-         if (RX) return RX.accessTime = Date.now(), RX.result;
-         if (!XX.includes("&&") && !XX.includes("||") && !XX.includes(")") && !XX.includes("(")) return [XX];
-         const CX = [];
-         let fX = -1;
- ... (28 more removed lines; see GitHub link above)
+       consumeRateLimit(CC) {
+         var DC;
+         const lC = Date.now(),
+           oC = String(CC);
+         let aC = this._buckets[oC];
+         return aC ? this._applyRefill(aC, lC) : (aC = {
+           tokens: this._bucketSize,
+           lastAccess: lC
+         }, this._buckets[oC] = aC), 0 === aC.tokens || (aC.tokens--, 0 === aC.tokens && (null === (DC = this._onBucketRateLimited) || void 0 === DC || DC.call(this, CC)), 0 === aC.tokens)
```

#### 19. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L377-L379` → after: `L295-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L295-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L295-L484) · [Before (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L377-L379)

```diff
-       static ClearCache() {
-         const XX = Array.from(oX._InfixToPostfixCache.entries()).sort(((XX, RX) => XX[1].accessTime - RX[1].accessTime));
-         for (let RX = 0; RX < oX.InfixToPostfixCacheCleanupSize; RX++) oX._InfixToPostfixCache.delete(XX[RX][0])
+       stop() {
+         this._buckets = {}
+       }
+     };
+     const zl = "Mobile",
+       Yl = "Android",
+       Nl = "Tablet",
+       pl = "Android Tablet",
+       Co = "iPad",
+       Do = "Apple Watch",
+       oo = "Safari",
+       ao = "BlackBerry",
+       Po = "Samsung Internet",
+       Ao = "Chrome",
+       Ko = "Chrome iOS",
+       Lo = "Internet Explorer",
+ ... (174 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L382-L391` → after: `L488-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L488-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L488-L495) · [Before (L382-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L382-L391)

```diff
-     oX.InfixToPostfixCacheLimitSize = 5e4, oX.InfixToPostfixCacheCleanupSize = 25e3, oX._InfixToPostfixCache = new Map, oX._OperatorPriority = {
-       ")": 0,
-       "(": 1,
-       "||": 2,
-       "&&": 3
-     }, oX._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
-     class iX extends oX {
-       constructor(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         super(), this.define = XX, this.not = RX
+ 
+     function Aa(CC, DC) {
+       if (!DC) return CC;
+       let lC = [];
+       try {
+         lC = Object.keys(DC)
+       } catch (CC) {
+         lC = []
```

#### 21. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L393-L395` → after: `L497-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L497-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L497-L509) · [Before (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L393-L395)

```diff
-       isTrue(XX) {
-         let RX = void 0 !== XX[this.define];
-         return this.not && (RX = !RX), RX
+       for (const oC of lC) {
+         let lC;
+         try {
+           lC = DC[oC]
+         } catch (CC) {
+           lC = aa
+         }
+         Object.defineProperty(CC, oC, {
+           value: lC,
+           enumerable: !0,
+           writable: !0,
+           configurable: !0
+         })
```

#### 22. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L398-L400` → after: `L513-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L513-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L513-L524) · [Before (L398-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L398-L400)

```diff
-     class LX extends oX {
-       isTrue(XX) {
-         return this.leftOperand.isTrue(XX) || this.rightOperand.isTrue(XX)
+     Date, Date;
+     const Ka = 3e5;
+     var La = class {
+       record(CC) {
+         if ("too-large" === CC.kind) return;
+         if ("retry-later" !== CC.kind) return void this.reset();
+         if (!CC.retryAfterMs) return;
+         const DC = this.isOpen(),
+           lC = Date.now(),
+           oC = Math.min(CC.retryAfterMs, Ka);
+         if (!DC) return this._installedAt = lC, void(this._until = lC + oC);
+         this._until = Math.max(this._until, Math.min(lC + oC, this._installedAt + Ka))
```

#### 23. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L402-L405` → after: `L526-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L526-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L526-L530) · [Before (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L402-L405)

```diff
-     }
-     class cX extends oX {
-       isTrue(XX) {
-         return this.leftOperand.isTrue(XX) && this.rightOperand.isTrue(XX)
+       remainingMs() {
+         const CC = Date.now();
+         if (this._installedAt - 5e3 > CC) return this.reset(), 0;
+         const DC = Math.min(Ka, Math.max(0, this._until - CC));
+         return 0 === DC && this.reset(), DC
```

#### 24. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L407-L410` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L532-L533) · [Before (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L407-L410)

```diff
-     }
-     class dX extends oX {
-       constructor(XX, RX, CX) {
-         super(), this.define = XX, this.operand = RX, this.testValue = CX
+       isOpen() {
+         return this.remainingMs() > 0
```

#### 25. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L412-L413` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L535-L536) · [Before (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L412-L413)

```diff
-       toString() {
-         return `${this.define} ${this.operand} ${this.testValue}`
+       reset() {
+         this._until = 0, this._installedAt = 0
```

#### 26. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L415-L439` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L538-L539) · [Before (L415-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L415-L439)

```diff
-       isTrue(XX) {
-         let RX = !1;
-         const CX = parseInt(void 0 != XX[this.define] ? XX[this.define] : this.define),
-           fX = parseInt(void 0 != XX[this.testValue] ? XX[this.testValue] : this.testValue);
-         if (isNaN(CX) || isNaN(fX)) return !1;
-         switch (this.operand) {
-           case ">":
-             RX = CX > fX;
-             break;
-           case "<":
-             RX = CX < fX;
-             break;
-           case "<=":
-             RX = CX <= fX;
-             break;
-           case ">=":
- ... (9 more removed lines; see GitHub link above)
+       constructor() {
+         this._until = 0, this._installedAt = 0
```

#### 27. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L441-L451` → after: `L541-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L541-L542) · [Before (L441-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L441-L451)

```diff
-     }
-     var hX = CX(41861),
-       PX = CX(41854);
-     const GX = /defined\s*?\((.+?)\)/g,
-       NX = /defined\s*?\[(.+?)\]/g,
-       eX = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
-       bX = /__decl__/,
-       QX = /light\{X\}.(\w*)/g,
-       TX = /\{X\}/g,
-       uX = [],
-       jX = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
+     };
+     const va = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
```

#### 28. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L453-L454` → after: `L544-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L544-L546) · [Before (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L453-L454)

```diff
-     function SX(XX) {
-       XX.processor && XX.processor.initializeShaders && XX.processor.initializeShaders(XX.processingContext)
+     function ba(CC, DC) {
+       return "string" == typeof(lC = CC) && va.test(lC) ? CC : DC();
+       var lC
```

#### 29. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L457-L479` → after: `L549-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L549-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L549-L559) · [Before (L457-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L457-L479)

```diff
-     function zX(XX, RX, CX, fX) {
-       RX.processor?.preProcessShaderCode && (XX = RX.processor.preProcessShaderCode(XX, RX.isFragment)), UX(XX, RX, (XX => {
-         RX.processCodeAfterIncludes && (XX = RX.processCodeAfterIncludes(RX.isFragment ? "fragment" : "vertex", XX, RX.defines));
-         const aX = function(XX, RX, CX) {
-           let fX = function(XX, RX) {
-             if (RX.processor?.noPrecision) return XX;
-             const CX = RX.shouldUseHighPrecisionShader; - 1 === XX.indexOf("precision highp float") ? XX = CX ? "precision highp float;\n" + XX : "precision mediump float;\n" + XX : CX || (XX = XX.replace("precision highp float", "precision mediump float"));
-             return XX
-           }(XX, RX);
-           if (!RX.processor) return fX;
-           if (0 === RX.processor.shaderLanguage && -1 !== fX.indexOf("#version 3") && (fX = fX.replace("#version 300 es", ""), !RX.processor.parseGLES3)) return fX;
-           const aX = RX.defines,
-             nX = MX(RX, CX);
-           RX.processor.preProcessor && (fX = RX.processor.preProcessor(fX, aX, nX, RX.isFragment, RX.processingContext));
-           const AX = {};
-           fX = VX(fX, nX, RX, AX), RX.processor.postProcessor && (fX = RX.processor.postProcessor(fX, aX, RX.isFragment, RX.processingContext, CX ? {
- ... (7 more removed lines; see GitHub link above)
+     function ca(CC, DC) {
+       const lC = new Error(DC);
+       try {
+         Object.defineProperty(lC, "name", {
+           value: CC,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (CC) {}
+       return lC
```

#### 30. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L482-L486` → after: `L562-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L562-L563) · [Before (L482-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L482-L486)

```diff
-     function WX(XX, RX, CX) {
-       return CX.processor && CX.processor.finalizeShaders ? CX.processor.finalizeShaders(XX, RX, CX.processingContext) : {
-         vertexCode: XX,
-         fragmentCode: RX
-       }
+     function ha(CC) {
+       return CC ? CC.split("#")[0] : CC
```

#### 31. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L490-L500` → after: `L567-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L567-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L567-L571) · [Before (L490-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L490-L500)

```diff
-       const RX = /defined\((.+)\)/.exec(XX);
-       if (RX && RX.length) return new iX(RX[1].trim(), "!" === XX[0]);
-       const CX = ["==", "!=", ">=", "<=", "<", ">"];
-       let fX = "",
-         aX = 0;
-       for (fX of CX)
-         if (aX = XX.indexOf(fX), aX > -1) break;
-       if (-1 === aX) return new iX(XX);
-       const nX = XX.substring(0, aX).trim(),
-         AX = XX.substring(aX + fX.length).trim();
-       return new dX(nX, fX, AX)
+       try {
+         return CC()
+       } catch (CC) {
+         return
+       }
```

#### 32. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L504-L522` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L575-L576) · [Before (L504-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L504-L522)

```diff
-       const CX = new AX,
-         fX = XX.substring(0, RX);
-       let aX = XX.substring(RX);
-       return aX = aX.substring(0, (aX.indexOf("//") + 1 || aX.length + 1) - 1).trim(), CX.testExpression = "#ifdef" === fX ? new iX(aX) : "#ifndef" === fX ? new iX(aX, !0) : function(XX) {
-         XX = XX.replace(GX, "defined[$1]");
-         const RX = oX.infixToPostfix(XX),
-           CX = [];
-         for (const aX of RX)
-           if ("||" !== aX && "&&" !== aX) CX.push(aX);
-           else if (CX.length >= 2) {
-           let XX = CX[CX.length - 1],
-             RX = CX[CX.length - 2];
-           CX.length -= 2;
-           const fX = "&&" == aX ? new cX : new LX;
-           "string" === typeof XX && (XX = XX.replace(NX, "defined($1)")), "string" === typeof RX && (RX = RX.replace(NX, "defined($1)")), fX.leftOperand = "string" === typeof RX ? ZX(RX) : RX, fX.rightOperand = "string" === typeof XX ? ZX(XX) : XX, CX.push(fX)
-         }
- ... (3 more removed lines; see GitHub link above)
+       const lC = setTimeout(CC, DC);
+       return null != lC && lC.unref && (null == lC || lC.unref()), lC
```

#### 33. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L525-L538` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L579-L580) · [Before (L525-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L525-L538)

```diff
-     function pX(XX, RX, CX, aX) {
-       let nX;
-       for (; BX(XX, CX, aX);) {
-         nX = XX.currentLine;
-         const AX = nX.substring(0, 5).toLowerCase();
-         if ("#else" === AX) {
-           const CX = new fX;
-           return RX.children.push(CX), void BX(XX, CX, aX)
-         }
-         if ("#elif" === AX) {
-           const XX = JX(nX, 5);
-           RX.children.push(XX), CX = XX
-         }
-       }
+     function ra(CC, DC, lC) {
+       return ya.apply(this, arguments)
```

#### 34. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L541-L572` → after: `L583-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L583-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L583-L592) · [Before (L541-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L541-L572)

```diff
-     function BX(XX, RX, CX) {
-       for (; XX.canRead;) {
-         XX.lineIndex++;
-         const aX = XX.currentLine;
-         if (aX.indexOf("#") >= 0) {
-           const fX = jX.exec(aX);
-           if (fX && fX.length) {
-             switch (fX[0]) {
-               case "#ifdef": {
-                 const fX = new nX;
-                 RX.children.push(fX);
-                 const AX = JX(aX, 6);
-                 fX.children.push(AX), pX(XX, fX, AX, CX);
-                 break
-               }
-               case "#else":
- ... (16 more removed lines; see GitHub link above)
+     function ya() {
+       return (ya = Hl((function*(CC, DC, lC) {
+         let oC;
+         try {
+           return yield Promise.race([CC, new Promise(((CC, aC) => {
+             oC = Qa((() => {
+               try {
+                 null == lC || lC(), CC()
+               } catch (CC) {
+                 aC(CC)
```

#### 35. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L574-L576` → after: `L594-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L594-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L594-L597) · [Before (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L574-L576)

```diff
-             }
-             continue
-           }
+             }), DC)
+           }))])
+         } finally {
+           clearTimeout(oC)
```

#### 36. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L578-L584` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L599) · [Before (L578-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L578-L584)

```diff
-         const AX = new fX;
-         if (AX.line = aX, RX.children.push(AX), "#" === aX[0] && "d" === aX[1]) {
-           const XX = aX.replace(";", "").split(" ");
-           AX.additionalDefineKey = XX[1], 3 === XX.length && (AX.additionalDefineValue = XX[2])
-         }
-       }
-       return !1
+       }))).apply(this, arguments)
```

#### 37. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L587-L600` → after: `L602-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L602-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L602-L607) · [Before (L587-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L587-L600)

```diff
-     function VX(XX, RX, CX, nX) {
-       const AX = new fX,
-         oX = new aX;
-       return oX.lineIndex = -1, oX.lines = XX.split("\n"), BX(oX, AX, nX), AX.process(RX, CX, nX)
-     }
- 
-     function MX(XX, RX) {
-       const CX = XX.defines,
-         fX = {};
-       for (const aX of CX) {
-         const XX = aX.replace("#define", "").replace(";", "").trim().split(" ");
-         fX[XX[0]] = XX.length > 1 ? XX[1] : ""
-       }
-       return 0 === XX.processor?.shaderLanguage && (fX.GL_ES = "true"), fX.__VERSION__ = XX.version, fX[XX.platformName] = "true", (0, PX.f)(fX, RX?.isNDCHalfZRange, RX?.bfX, RX?.useExactSrgbConversions), fX
+     function ia(CC) {
+       return ia = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(CC) {
+         return typeof CC
+       } : function(CC) {
+         return CC && "function" == typeof Symbol && CC.constructor === Symbol && CC !== Symbol.prototype ? "symbol" : typeof CC
+       }, ia(CC)
```

#### 38. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L604-L634` → after: `L611-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L611-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L611-L618) · [Before (L604-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L604-L634)

```diff
-       let fX;
-       for (uX.length = 0; null !== (fX = eX.exec(XX));) uX.push(fX);
-       let aX = [XX],
-         nX = !1;
-       for (const oX of uX) {
-         let XX = oX[1];
-         if (-1 !== XX.indexOf("__decl__") && (XX = XX.replace(bX, ""), RX.supportsUniformBuffers && (XX = XX.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), XX += "Declaration"), !RX.includesShadersStore[XX]) {
-           const fX = RX.shadersRepository + "ShadersInclude/" + XX + ".fx";
-           return void FX.loadFile(fX, (fX => {
-             RX.includesShadersStore[XX] = fX, UX(aX.join(""), RX, CX)
-           }))
-         } {
-           let CX = RX.includesShadersStore[XX];
-           if (oX[2]) {
-             const XX = oX[3].split(",");
-             for (let RX = 0; RX < XX.length; RX += 2) {
- ... (15 more removed lines; see GitHub link above)
+       return (DC = function(CC) {
+         var DC = function(CC) {
+           if ("object" != ia(CC) || !CC) return CC;
+           var DC = CC[Symbol.toPrimitive];
+           if (void 0 !== DC) {
+             var lC = DC.call(CC, "string");
+             if ("object" != ia(lC)) return lC;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
```

#### 39. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L636-L652` → after: `L620-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L620-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L620-L628) · [Before (L636-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L636-L652)

```diff
-           const fX = [];
-           for (const XX of aX) {
-             const RX = XX.split(oX[0]);
-             for (let XX = 0; XX < RX.length - 1; XX++) fX.push(RX[XX]), fX.push(CX);
-             fX.push(RX[RX.length - 1])
-           }
-           aX = fX, nX = nX || CX.indexOf("#include<") >= 0 || CX.indexOf("#include <") >= 0
-         }
-       }
-       uX.length = 0;
-       const AX = aX.join("");
-       nX ? UX(AX.toString(), RX, CX) : CX(AX)
-     }
-     const FX = {
-       loadFile: (XX, RX, CX, fX, aX, nX) => {
-         throw (0, hX.j)("FileTools")
- ... (1 more removed lines; see GitHub link above)
+           return String(CC)
+         }(CC);
+         return "symbol" == ia(DC) ? DC : DC + ""
+       }(DC)) in CC ? Object.defineProperty(CC, DC, {
+         value: lC,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : CC[DC] = lC, CC
```

#### 40. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L667-L680` → after: `L632-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L632-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L632-L637) · [Before (L667-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L667-L680)

```diff
-       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (RX ? RX + "\n" : "") + XX
-     }
- 
-     function AX(XX, RX, CX, nX, AX, oX, iX) {
-       const LX = iX || aX.loadFile;
-       if (!LX) throw (0, fX.j)("FileTools");
-       return LX(XX, RX, CX, nX, AX, oX)
-     }
- 
-     function oX(XX, RX, CX, fX) {
-       if (XX) return RX ? XX.IS_NDC_HALF_ZRANGE = "" : delete XX.IS_NDC_HALF_ZRANGE, CX ? XX.USE_REVERSE_DEPTHBUFFER = "" : delete XX.USE_REVERSE_DEPTHBUFFER, void(fX ? XX.USE_EXACT_SRGB_CONVERSIONS = "" : delete XX.USE_EXACT_SRGB_CONVERSIONS);
-       {
-         let XX = "";
-         return RX && (XX += "#define IS_NDC_HALF_ZRANGE"), CX && (XX && (XX += "\n"), XX += "#define USE_REVERSE_DEPTHBUFFER"), fX && (XX && (XX += "\n"), XX += "#define USE_EXACT_SRGB_CONVERSIONS"), XX
+       var lC = Object.keys(CC);
+       if (Object.getOwnPropertySymbols) {
+         var oC = Object.getOwnPropertySymbols(CC);
+         DC && (oC = oC.filter((function(DC) {
+           return Object.getOwnPropertyDescriptor(CC, DC).enumerable
+         }))), lC.push.apply(lC, oC)
```

#### 41. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L740` → after: `L643-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L643-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L643-L651) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L740)

```diff
-       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !fX[XX]) return fX[XX] = !0, `${XX} needs to be imported before as it contains a side-effect required by your code.`
+       for (var DC = 1; arguments.length > DC; DC++) {
+         var lC = null != arguments[DC] ? arguments[DC] : {};
+         DC % 2 ? Ra(Object(lC), !0).forEach((function(DC) {
+           Xa(CC, DC, lC[DC])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(lC)) : Ra(Object(lC)).forEach((function(DC) {
+           Object.defineProperty(CC, DC, Object.getOwnPropertyDescriptor(lC, DC))
+         }))
+       }
+       return CC
```

#### 42. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L742-L744` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L653) · [Before (L742-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L742-L744)

```diff
-     const nX = {};
-     let AX = !1,
-       oX = 0;
+     let xa, na, wa, ua;
```

#### 43. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L746-L751` → after: `L655-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L655-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L655-L681) · [Before (L746-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L746-L751)

```diff
-     function iX(XX, RX) {
-       let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const fX = function() {
-         if ((CX || AX) && 0 === oX) {
-           const CX = `${XX}.${RX}`;
-           nX[CX] || (nX[CX] = !0, console.warn(`[Babylon.js] ${CX}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
+     function ja(CC) {
+       var DC;
+       const lC = globalThis._posthogChunkIds,
+         oC = globalThis._debugIds;
+       if (!lC && !oC) return;
+       const aC = lC ? Object.keys(lC) : [],
+         PC = oC ? Object.keys(oC) : [];
+       if (ua && Sa(lC, aC, na) && Sa(oC, PC, wa)) return ua;
+       na = lC ? Ea({}, lC) : void 0, wa = oC ? Ea({}, oC) : void 0, ua = {}, null !== (DC = xa) && void 0 !== DC || (xa = {});
+       const AC = (DC, lC) => {
+         for (const aC of DC) {
+           const DC = lC[aC];
+           if (!DC) continue;
+           const PC = null == xa ? void 0 : xa[aC];
+           if (PC) {
+             ua[PC] = DC;
+ ... (11 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L754` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L684) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L754)

```diff
-       return fX.__isSideEffectStub = !0, fX
+       return oC && AC(PC, oC), lC && AC(aC, lC), ua
```

#### 45. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L757-L758` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L687-L688) · [Before (L757-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L757-L758)

```diff
-     function LX(XX) {
-       return !!XX && !XX.__isSideEffectStub
+     function Sa(CC, DC, lC) {
+       return CC && lC ? DC.length === Object.keys(lC).length && DC.every((DC => CC[DC] === lC[DC])) : CC === lC
```

#### 46. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L760-L853` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L690) · [Before (L760-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L760-L853)

```diff
- 
-     function cX(XX, RX) {
-       return {
-         get() {},
-         set(XX) {
-           Object.defineProperty(this, RX, {
-             value: XX,
-             writable: !0,
-             configurable: !0,
-             enumerable: !0
-           })
-         },
-         configurable: !0,
-         enumerable: !0
-       }
-     }
- ... (78 more removed lines; see GitHub link above)
+     var Ba = class {
```

#### 47. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L855` → after: `L692-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L692-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L692-L693) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L855)

```diff
-         super(XX, oX.h.LoadFileError), this.name = "LoadFileError", oX.d._setPrototypeOf(this, eX.prototype), RX instanceof fX.c ? this.request = RX : this.file = RX
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = CC, this.stackParser = DC, this.modifiers = lC
```

#### 48. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L857-L860` → after: `L695-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L695-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L695-L707) · [Before (L857-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L857-L860)

```diff
-     }
-     class bX extends oX.l {
-       constructor(XX, RX) {
-         super(XX, oX.h.RequestFileError), this.request = RX, this.name = "RequestFileError", oX.d._setPrototypeOf(this, bX.prototype)
+       buildFromUnknown(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const lC = DC && DC.mechanism || {
+             handled: !0,
+             type: "generic"
+           },
+           oC = this.buildCoercingContext(lC, DC, 0).apply(CC),
+           aC = this.buildParsingContext(DC),
+           PC = this.parseStacktrace(oC, aC);
+         return {
+           $exception_list: this.convertToExceptionList(PC, lC),
+           $exception_level: "error"
+         }
```

#### 49. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L862-L865` → after: `L709-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L709-L714) · [Before (L862-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L862-L865)

```diff
-     }
-     class QX extends oX.l {
-       constructor(XX, RX) {
-         super(XX, oX.h.ReadFileError), this.file = RX, this.name = "ReadFileError", oX.d._setPrototypeOf(this, QX.prototype)
+       modifyFrames(CC) {
+         var DC = this;
+         return Hl((function*() {
+           for (const lC of CC) lC.stacktrace && lC.stacktrace.frames && Rl(lC.stacktrace.frames) && (lC.stacktrace.frames = yield DC.applyModifiers(lC.stacktrace.frames));
+           return CC
+         }))()
```

#### 50. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L867-L949` → after: `L716-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L716-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L716-L722) · [Before (L867-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L867-L949)

```diff
-     }
-     const TX = {
-         DefaultRetryStrategy: class {
-           static ExponentialBackoff() {
-             let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
-               RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
-             return (CX, fX, aX) => 0 !== fX.status || aX >= XX || -1 !== CX.indexOf("file:") ? -1 : Math.pow(2, aX) * RX
-           }
-         }.ExponentialBackoff(),
-         BaseUrl: "",
-         CorsBehavior: "anonymous",
-         PreprocessUrl: XX => XX,
-         ScriptBaseUrl: "",
-         ScriptPreprocessUrl: XX => XX,
-         CleanUrl: XX => XX = XX.replace(/#/gm, "%23")
-       },
- ... (67 more removed lines; see GitHub link above)
+       coerceFallback(CC) {
+         var DC;
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (DC = CC.syntheticException) || void 0 === DC ? void 0 : DC.stack,
+           synthetic: !0
```

#### 51. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L951` → after: `L724-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L724-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L724-L753) · [Before (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L951)

```diff
-         uX(nX, NX);
+       }
+       parseStacktrace(CC, DC) {
+         var lC;
+         let oC, aC;
+         if (null != CC.cause && (oC = this.parseStacktrace(CC.cause, DC)), "" != CC.stack && null != CC.stack) try {
+           aC = this.applyChunkIds(this.stackParser(CC.stack, CC.synthetic ? DC.skipFirstLines : 0), DC.chunkIdMap)
+         } catch (CC) {}
+         return Ea(Ea({}, CC), {}, {
+           cause: oC,
+           stack: aC,
+           errors: null === (lC = CC.errors) || void 0 === lC ? void 0 : lC.map((CC => this.parseStacktrace(CC, DC)))
+         })
+       }
+       applyChunkIds(CC, DC) {
+         return CC.map((CC => (CC.filename && DC && (CC.chunk_id = DC[CC.filename]), CC)))
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L953-L995` → after: `L755-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L755-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L755-L783) · [Before (L953-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L953-L995)

```diff
-           bX = () => {
-             for (const XX of eX) XX.target.removeEventListener(XX.name, XX.handler);
-             eX.length = 0
-           };
-         eX.push({
-           target: NX,
-           name: "load",
-           handler: () => {
-             bX(), RX(NX), hX && NX.src && URL.revokeObjectURL(NX.src)
-           }
-         }), eX.push({
-           target: NX,
-           name: "error",
-           handler: XX => {
-             bX(), PX(XX), hX && NX.src && URL.revokeObjectURL(NX.src)
-           }
- ... (27 more removed lines; see GitHub link above)
+           oC = (CC, aC, PC) => {
+             var AC;
+             const KC = lC.length,
+               LC = void 0 === aC ? Ea(Ea({
+                 type: "string" == typeof DC.type && DC.type.length > 0 ? DC.type : "generic"
+               }, "boolean" == typeof DC.handled ? {
+                 handled: DC.handled
+               } : void 0 === DC.handled ? {
+                 handled: !0
+               } : {}), {}, {
+                 synthetic: "boolean" == typeof DC.synthetic ? DC.synthetic : CC.synthetic,
+                 exception_id: KC
+               }) : {
+                 type: "chained",
+                 source: PC,
+                 synthetic: CC.synthetic,
+ ... (13 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L997-L1003` → after: `L785-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L785-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L785-L824) · [Before (L997-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L997-L1003)

```diff
-         if (!QX && !SX && aX && aX.enableTexturesOffline) aX.open(ZX, zX);
-         else {
-           if (-1 !== nX.indexOf("file:")) {
-             const XX = decodeURIComponent(nX.substring(5).toLowerCase());
-             if (AX.FilesToLoad[XX] && "undefined" !== typeof URL) {
-               try {
-                 let RX;
+         return oC(CC), lC
+       }
+       buildParsingContext(CC) {
+         var DC;
+         return {
+           chunkIdMap: ja(this.stackParser),
+           skipFirstLines: null !== (DC = CC.skipFirstLines) && void 0 !== DC ? DC : 1
+         }
+       }
+       getAggregateErrors(CC) {
+         try {
+           if (el(CC)) {
+             let lC = Object.getPrototypeOf(CC);
+             for (let oC = 0; lC && 100 > oC; oC++) {
+               var DC;
+               const oC = null === (DC = Object.getOwnPropertyDescriptor(lC, "constructor")) || void 0 === DC ? void 0 : DC.value;
+ ... (24 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1005-L1007` → after: `L826-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L826-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L826-L828) · [Before (L1005-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1005-L1007)

```diff
-                   RX = URL.createObjectURL(AX.FilesToLoad[XX])
-                 } catch (JX) {
-                   RX = URL.createObjectURL(AX.FilesToLoad[XX])
+                   return hC(DC)
+                 } finally {
+                   LC.pop()
```

#### 55. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1009` → after: `L830-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L830-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L830-L856) · [Before (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1009)

```diff
-                 NX.src = RX, hX = !0
+               }, oC > 4 || oC > 0 && -1 !== LC.indexOf(CC)) return lC.coerceFallback(bC);
+             const kC = "object" == typeof CC && null !== CC || "function" == typeof CC;
+             if (0 === oC && aC >= 50 || kC && KC.has(CC)) return;
+             kC && KC.add(CC), 0 === oC && aC++;
+             const QC = lC.getAggregateErrors(CC);
+             let rC, yC;
+             AC || (AC = !!QC);
+             try {
+               if (rC = lC.applyCoercers(CC, bC), !rC) throw vC
+             } catch (CC) {
+               if (CC === vC) return void(0 === oC && aC--);
+               if (!AC) throw CC;
+               rC = lC.coerceFallback(bC)
+             }
+             if (!QC || aC >= 50) return rC;
+             try {
+ ... (11 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1011` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L858) · [Before (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1011)

```diff
-                 NX.src = ""
+                 aC++, oC = lC.coerceFallback(cC(DC + 1))
```

#### 57. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1013` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L860) · [Before (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1013)

```diff
-               return NX
+               oC && iC.push(oC)
```

#### 58. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1016-L1018` → after: `L885-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L885-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L885-L909) · [Before (L1016-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1016-L1018)

```diff
-           zX()
-         }
-         return NX
+         })
+       }
+     };
+     const sa = /^([a-z][a-z0-9.+-]+):/i,
+       Za = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
+ 
+     function Ua(CC) {
+       if (!CC || "<anonymous>" === CC) return !1;
+       const DC = sa.exec(CC);
+       return !DC || Za.includes(DC[1].toLowerCase())
+     }
+ 
+     function Ta(CC, DC, lC, oC, aC) {
+       const PC = {
+         platform: CC,
+         filename: DC,
+ ... (9 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1020-L1041` → after: `L911-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L911-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L911-L918) · [Before (L1020-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1020-L1041)

```diff
-       zX = (XX, RX, CX, fX, aX) => {
-         const AX = new FileReader,
-           oX = {
-             onCompleteObservable: new nX.d,
-             abort: () => AX.abort()
-           };
-         return AX.onloadend = () => oX.onCompleteObservable.notifyObservers(oX), aX && (AX.onerror = () => {
-           aX(new QX(`Unable to read ${XX.name}`, XX))
-         }), AX.onload = XX => {
-           RX(XX.target.result)
-         }, CX && (AX.onprogress = CX), fX ? AX.readAsArrayBuffer(XX) : AX.readAsText(XX), oX
-       },
-       WX = (XX, RX, CX, fX, aX, iX, LX) => {
-         if (XX.name) return zX(XX, RX, CX, aX, iX ? XX => {
-           iX(void 0, XX)
-         } : void 0);
- ... (6 more removed lines; see GitHub link above)
+       Ma = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
+       Ia = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
+       ea = /\((\S*)(?::(\d+))(?::(\d+))\)/,
+       qa = (CC, DC) => {
+         const lC = Ma.exec(CC);
+         if (lC) {
+           const [, CC, oC, aC] = lC;
+           return Ta(DC, CC, "?", +oC, +aC)
```

#### 60. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1043-L1046` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L920) · [Before (L1043-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1043-L1046)

```diff
-         const {
-           match: dX,
-           type: GX
-         } = VX(cX);
+         const oC = Ia.exec(CC);
```

#### 61. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1048-L1056` → after: `L922-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L922-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L922-L924) · [Before (L1048-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1048-L1056)

```diff
-           const XX = {
-             onCompleteObservable: new nX.d,
-             abort: () => () => {}
-           };
-           try {
-             const XX = aX ? MX(cX) : UX(cX);
-             RX(XX, void 0, GX)
-           } catch (oX) {
-             iX ? iX(void 0, oX) : hX.e.Error(oX.message || "Failed to parse the Data URL")
+           if (oC[2] && 0 === oC[2].indexOf("eval")) {
+             const CC = ea.exec(oC[2]);
+             CC && (oC[2] = CC[1], oC[3] = CC[2], oC[4] = CC[3])
```

#### 62. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1058-L1168` → after: `L926-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L926-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L926-L927) · [Before (L1058-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1058-L1168)

```diff
-           return PX.c.SetImmediate((() => {
-             XX.onCompleteObservable.notifyObservers(XX)
-           })), XX
-         }
-         return ZX(cX, ((XX, CX) => {
-           RX(XX, CX?.responseURL, CX?.getResponseHeader("content-type"))
-         }), CX, fX, aX, iX ? XX => {
-           iX(XX.request, new eX(XX.message, XX.request))
-         } : void 0, LX)
-       },
-       ZX = (XX, RX, CX, AX, oX, iX, cX) => {
-         null !== AX && (AX ?? (AX = LX.b.LastCreatedScene?.offlineProvider)), XX = TX.CleanUrl(XX), XX = TX.PreprocessUrl(XX);
-         const dX = TX.BaseUrl + XX;
-         let PX = !1;
-         const GX = {
-             onCompleteObservable: new nX.d,
- ... (95 more removed lines; see GitHub link above)
+           const [CC, lC] = da(oC[1] || "?", oC[2]);
+           return Ta(DC, lC, CC, oC[3] ? +oC[3] : void 0, oC[4] ? +oC[4] : void 0)
```

#### 63. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1171-L1173` → after: `L930-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L930-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L930-L932) · [Before (L1171-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1171-L1173)

```diff
-       pX = () => "undefined" !== typeof location && "file:" === location.protocol,
-       BX = XX => NX.test(XX),
-       VX = XX => {
+       ta = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
+       Fa = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
+       Ja = (CC, DC) => {
```

#### 64. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1175-L1181` → after: `L934-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L934-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L934-L941) · [Before (L1175-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1175-L1181)

```diff
-         if (null === RX || 0 === RX.length) return {
-           match: !1,
-           type: ""
-         };
-         return {
-           match: !0,
-           type: RX[0].replace("data:", "").replace(";base64,", "")
+         if (lC) {
+           if (lC[3] && lC[3].indexOf(" > eval") > -1) {
+             const CC = Fa.exec(lC[3]);
+             CC && (lC[1] = lC[1] || "eval", lC[3] = CC[1], lC[4] = CC[2], lC[5] = "")
+           }
+           let CC = lC[3],
+             oC = lC[1] || "?";
+           return [oC, CC] = da(oC, CC), Ta(DC, CC, oC, lC[4] ? +lC[4] : void 0, lC[5] ? +lC[5] : void 0)
```

#### 65. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1183` → after: `L943-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L943-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L943-L944) · [Before (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1183)

```diff
-       };
+       },
+       Oa = /\(error: (.*)\)/;
```

#### 66. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1185-L1186` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L946-L947) · [Before (L1185-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1185-L1186)

```diff
-     function MX(XX) {
-       return (0, iX.e)(XX.split(",")[1])
+     function Va(CC, DC) {
+       return CC.filename === DC.filename && CC.function === DC.function && CC.module === DC.module && CC.lineno === DC.lineno && CC.colno === DC.colno
```

#### 67. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1237-L1238` → after: `L950-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L950-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L950-L966) · [Before (L1237-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1237-L1238)

```diff
-     function kX() {
-       yX || (yX = !0, xX(MX, UX, TX, BX, pX, WX, SX, zX, ZX, uX), cX.c.loadFile = WX, cX.c.loadImage = SX, dX.n.loadFile = WX)
+     function Ha(CC) {
+       for (let DC = 1; 10 >= DC; DC++) {
+         const lC = CC.length - 2 * DC;
+         if (0 > lC) break;
+         let oC = !0;
+         for (let aC = 0; DC > aC; aC++)
+           if (!Va(CC[lC + aC], CC[lC + DC + aC])) {
+             oC = !1;
+             break
+           } if (oC) {
+           for (let oC = 0; DC > oC; oC++) CC[lC + oC] = CC[lC + DC + oC];
+           return CC.length = lC + DC, {
+             start: lC,
+             length: DC
+           }
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1249-L1285` → after: `L969-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L969-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L969-L973) · [Before (L1249-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1249-L1285)

```diff
-     function aX() {
-       if (fX) return fX;
-       const XX = new ArrayBuffer(4),
-         RX = new Float32Array(XX),
-         CX = new Uint32Array(XX),
-         aX = new Uint32Array(512),
-         nX = new Uint32Array(512);
-       for (let fX = 0; fX < 256; ++fX) {
-         const XX = fX - 127;
-         XX < -24 ? (aX[fX] = 0, aX[256 | fX] = 32768, nX[fX] = 24, nX[256 | fX] = 24) : XX < -14 ? (aX[fX] = 1024 >> -XX - 14, aX[256 | fX] = 1024 >> -XX - 14 | 32768, nX[fX] = -XX - 1, nX[256 | fX] = -XX - 1) : XX <= 15 ? (aX[fX] = XX + 15 << 10, aX[256 | fX] = XX + 15 << 10 | 3 … [truncated]
-       }
-       const AX = new Uint32Array(2048),
-         oX = new Uint32Array(64),
-         iX = new Uint32Array(64);
-       for (let fX = 1; fX < 1024; ++fX) {
-         let XX = fX << 13,
- ... (21 more removed lines; see GitHub link above)
+     function Wa(CC, DC) {
+       const lC = DC.start + DC.length,
+         oC = fa(CC, DC);
+       oC && CC.splice(lC + oC === CC.length ? lC : DC.start, oC)
+     }
```

#### 69. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1287-L1292` → after: `L975-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L975-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L975-L978) · [Before (L1287-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1287-L1292)

```diff
-     function AX(XX) {
-       const RX = aX();
-       RX.floatView[0] = XX;
-       const CX = RX.uint32View[0],
-         fX = CX >> 23 & 511;
-       return RX.baseTable[fX] + ((8388607 & CX) >> RX.shiftTable[fX])
+     function ma(CC, DC) {
+       let lC = DC.start;
+       for (; lC > 0 && Va(CC[lC - 1], CC[lC - 1 + DC.length]);) lC--;
+       return DC.start - lC
```

#### 70. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1295-L1297` → after: `L981-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L981-L985) · [Before (L1295-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1295-L1297)

```diff
-     function oX(XX) {
-       const RX = aX();
-       return RX.uint32View[0] = RX.mantissaTable[RX.offsetTable[XX >> 10] + (1023 & XX)] + RX.exponentTable[XX >> 10], RX.floatView[0]
+     function fa(CC, DC) {
+       const lC = DC.start + DC.length;
+       let oC = lC;
+       for (; CC.length > oC && Va(CC[oC], CC[oC - DC.length]);) oC++;
+       return oC - lC
```

#### 71. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1299-L1338` → after: `L987-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L987-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L987-L992) · [Before (L1299-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1299-L1338)

```diff
-   },
-   42040: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => nX,
-       h: () => aX,
-       l: () => fX
-     });
-     const fX = XX => {
-         const RX = ArrayBuffer.isView(XX) ? new Uint8Array(XX.buffer, XX.byteOffset, XX.byteLength) : new Uint8Array(XX);
-         return "function" === typeof RX.toBase64 ? RX.toBase64() : function(XX) {
-           const RX = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
-           let CX, fX, aX, nX, AX, oX, iX, LX = "",
-             cX = 0;
-           for (; cX < XX.length;) CX = XX[cX++], fX = cX < XX.length ? XX[cX++] : Number.NaN, aX = cX < XX.length ? XX[cX++] : Number.NaN, nX = CX >> 2, AX = (3 & CX) << 4 | fX >> 4, oX = (15 & fX) << 2 | aX >> 6, iX = 63 & aX, isNaN(fX) ? oX = iX = 64 : isNaN(aX) && (iX = 64), L … [truncated]
-           return LX
-         }(RX)
- ... (24 more removed lines; see GitHub link above)
+ 
+     function Ga(CC, DC) {
+       const lC = DC[0];
+       let oC = CC.length - (lC ? ma(CC, lC) : 0);
+       for (const aC of DC) oC -= fa(CC, aC);
+       return oC
```

#### 72. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1342-L1345` → after: `L996-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L996-L999) · [Before (L1342-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1342-L1345)

```diff
-       try {
-         if (XX()) return RX(), !0
-       } catch (fX) {
-         return CX?.(fX), !0
+       for (let oC = 0; CC.length > oC; oC++) {
+         const aC = CC[(DC + oC) % CC.length],
+           PC = CC[(lC + oC) % CC.length];
+         if (aC !== PC) return PC > aC
```

#### 73. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1349-L1366` → after: `L1003-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1003-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1003-L1093) · [Before (L1349-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1349-L1366)

```diff
-     const AX = function(XX, RX, CX) {
-       let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
-         aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
-         AX = arguments.length > 6 ? arguments[6] : void 0;
-       if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && nX(XX, RX, CX)) return null;
-       const oX = setInterval((() => {
-         nX(XX, RX, CX) ? clearInterval(oX) : (aX -= fX, aX < 0 && (clearInterval(oX), CX?.(new Error("Operation timed out after maximum retries. " + (AX || "")), !0)))
-       }), fX);
-       return () => clearInterval(oX)
-     }
-   },
-   42025: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => fX
-     });
-     class fX {
- ... (2 more removed lines; see GitHub link above)
+     var za = class {
+         match(CC) {
+           return this.isDOMException(CC) || this.isDOMError(CC)
+         }
+         coerce(CC, DC) {
+           const lC = ul(CC.stack);
+           return {
+             type: this.getType(CC),
+             value: this.getValue(CC),
+             stack: lC ? CC.stack : void 0,
+             cause: CC.cause ? DC.next(CC.cause) : void 0,
+             synthetic: !1
+           }
+         }
+         getType(CC) {
+           return this.isDOMError(CC) ? "DOMError" : "DOMException"
+ ... (75 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1368-L1369` → after: `L1095-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1095-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1095-L1103) · [Before (L1368-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1368-L1369)

```diff
-       static get IsCustomRequestAvailable() {
-         return Object.keys(fX.CustomRequestHeaders).length > 0 || fX.CustomRequestModifiers.length > 0
+       coerce(CC, DC) {
+         var lC;
+         const [oC, aC] = this.getInfos(CC);
+         return {
+           type: null != oC ? oC : "Error",
+           value: null != aC ? aC : CC,
+           stack: null === (lC = DC.syntheticException) || void 0 === lC ? void 0 : lC.stack,
+           synthetic: !0
+         }
```

#### 75. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1371-L1372` → after: `L1105-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1105-L1109) · [Before (L1371-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1371-L1372)

```diff
-       static _CleanUrl(XX) {
-         return XX = (XX = XX.replace("file:http:", "http:")).replace("file:https:", "https:")
+       getInfos(CC) {
+         let DC = "Error",
+           lC = CC;
+         const oC = CC.match(pa);
+         return oC && (DC = oC[1], lC = oC[2]), [DC, lC]
```

#### 76. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1374-L1375` → after: `L1111-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1111-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1111-L1120) · [Before (L1374-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1374-L1375)

```diff
-       static _ShouldSkipRequestModifications(XX) {
-         return fX.SkipRequestModificationForBabylonCDN && (XX.includes("preview.babylonjs.com") || XX.includes("cdn.babylonjs.com"))
+     };
+     const DP = ["fatal", "error", "warning", "log", "info", "debug"];
+ 
+     function lP(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const lC = Object.keys(CC);
+       if (lC.sort(), !lC.length) return "[object has no keys]";
+       for (let oC = lC.length; oC > 0; oC--) {
+         const CC = lC.slice(0, oC).join(", ");
+         if (DC >= CC.length) return oC === lC.length ? CC : CC.length > DC ? `${CC.slice(0,DC)}...` : CC
```

#### 77. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1377-L1387` → after: `L1122-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1122-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1122-L1126) · [Before (L1377-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1377-L1387)

```diff
-       static _CollectCustomizations(XX) {
-         const RX = {
-           ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
-         };
-         if (fX._ShouldSkipRequestModifications(XX)) return {
-           url: XX,
-           headers: RX
-         };
-         for (const aX in fX.CustomRequestHeaders) {
-           const XX = fX.CustomRequestHeaders[aX];
-           XX && (RX[aX] = XX)
+       return ""
+     }
+     var oP = class {
+         match(CC) {
+           return "object" == typeof CC && null !== CC
```

#### 78. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1389-L1391` → after: `L1128-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1128-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1128-L1136) · [Before (L1389-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1389-L1391)

```diff
-         const CX = {
-           setRequestHeader: (XX, CX) => {
-             RX[XX] = CX
+         coerce(CC, DC) {
+           var lC, oC;
+           const aC = this.getErrorPropertyFromObject(CC);
+           return aC ? DC.apply(aC) : {
+             type: this.getType(CC),
+             value: this.getValue(CC),
+             stack: null !== (lC = this.getStack(CC)) && void 0 !== lC ? lC : null === (oC = DC.syntheticException) || void 0 === oC ? void 0 : oC.stack,
+             level: this.isSeverityLevel(CC.level) ? CC.level : "error",
+             synthetic: !0
```

#### 79. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1399-L1401` → after: `L1139-L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1139-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1139-L1142) · [Before (L1399-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1399-L1401)

```diff
-         return {
-           url: XX,
-           headers: RX
+         getType(CC) {
+           if (ql(CC)) return CC.constructor.name;
+           const DC = "name" in CC ? CC.name : void 0;
+           return ul(DC) && !jl(DC) ? DC : "Error"
```

#### 80. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1404-L1416` → after: `L1258-L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1258-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1258-L1310) · [Before (L1404-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1404-L1416)

```diff
-       static async FetchAsync(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const CX = RX.method ?? "GET";
-         if ("undefined" !== typeof fetch) {
-           const {
-             url: aX,
-             headers: nX
-           } = fX._CollectCustomizations(fX._CleanUrl(XX), RX.headers ?? {});
-           return await fetch(aX, {
-             method: CX,
-             headers: nX,
-             body: RX.body ?? void 0
-           })
+       setConfig(CC) {
+         this._config = cP(CC), this._trimToMaxBytes()
+       }
+       add(CC) {
+         const DC = function(CC) {
+           let DC;
+           try {
+             DC = rl(CC)
+           } catch (CC) {
+             return
+           }
+           try {
+             const CC = JSON.parse(DC);
+             if (!xl(CC)) return;
+             const lC = CC,
+               oC = lC[KP],
+ ... (37 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1442-L1443` → after: `L1313-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1313-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1313-L1412) · [Before (L1442-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1442-L1443)

```diff
-       get requestURL() {
-         return this._requestURL
+     };
+ 
+     function kP(CC, DC) {
+       if (!sl(CC) || 1 / 0 === CC || -1 / 0 === CC) return DC;
+       const lC = Math.floor(CC);
+       return 0 > lC ? DC : lC
+     }
+     const QP = CC => {
+       if ("string" != typeof CC) return CC;
+       try {
+         return JSON.parse(CC)
+       } catch (aC) {
+         return CC
+       }
+     };
+ 
+ ... (84 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1445-L1446` → after: `L1414-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1414-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1414-L1470) · [Before (L1445-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1445-L1446)

```diff
-       get onprogress() {
-         return this._xhr.onprogress
+       return aC
+     }
+     const sP = "[redacted]",
+       ZP = /^[A-Za-z0-9+/\n\r]+=*$/,
+       UP = /^[A-Za-z0-9_-]+={0,2}$/,
+       TP = /[-_]/,
+       dP = /^data:[^,\s]*;base64,/i,
+       MP = /^[A-Za-z0-9+/_-]+={0,2}$/,
+       IP = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
+       eP = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
+       qP = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
+       tP = /[\s<>"]/,
+       FP = new RegExp(qP.source, "i"),
+       JP = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
+       OP = new RegExp(`^${JP.source}`, "i"),
+       VP = new RegExp(JP.source, "gi"),
+ ... (41 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1448-L1449` → after: `L1472-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1472-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1472-L1475) · [Before (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1448-L1449)

```diff
-       set onprogress(XX) {
-         this._xhr.onprogress = XX
+       return {
+         changed: oC,
+         lastFieldSensitive: aC,
+         serialized: lC.toString()
```

#### 84. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1451-L1452` → after: `L1477-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1477-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1477-L1487) · [Before (L1451-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1451-L1452)

```diff
-       get readyState() {
-         return this._xhr.readyState
+     }
+ 
+     function PA(CC, DC) {
+       if (!CC.includes("=")) return {
+         value: AA(CC, DC),
+         lastFieldSensitive: !1
+       };
+       const lC = aA(CC, DC);
+       return {
+         value: lC.changed ? lC.serialized : CC,
+         lastFieldSensitive: lC.lastFieldSensitive
```

#### 85. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1454-L1455` → after: `L1489-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1489-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1489-L1523) · [Before (L1454-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1454-L1455)

```diff
-       get status() {
-         return this._xhr.status
+     }
+ 
+     function AA(CC, DC) {
+       return DC ? vA(CC, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : FP.test(CC) ? sP : CC
+     }
+ 
+     function KA(CC, DC, lC) {
+       return "#" === CC ? !DC.fragment && (DC.fragment = !0) : "?" === CC && (DC.fragment ? "=" !== lC && !DC.fragmentQuery && (DC.fragmentQuery = !0) : !DC.query && (DC.query = !0))
+     }
+ 
+     function LA(CC, DC) {
+       var lC;
+       if (CC.length > 8192 && OP.test(CC)) return sP;
+ ... (19 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1457-L1458` → after: `L1525-L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1525-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1525-L1598) · [Before (L1457-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1457-L1458)

```diff
-       get statusText() {
-         return this._xhr.statusText
+       const AC = PC.search.slice(1),
+         KC = "" !== PC.hash,
+         LC = function(CC) {
+           const DC = CC.slice(1),
+             lC = DC.indexOf("?");
+           return 0 > lC ? {
+             head: DC,
+             tail: null
+           } : {
+             head: DC.slice(0, lC),
+             tail: DC.slice(lC + 1)
+           }
+         }(PC.hash);
+       if (lA(AC) || lA(LC.head) || lA(null !== (lC = LC.tail) && void 0 !== lC ? lC : "")) return sP + aC;
+       let vC = !1;
+       (PC.username || PC.password) && (PC.username = sP, PC.password = "", vC = !0);
+ ... (58 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1460-L1461` → after: `L1600-L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1600-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1600-L1617) · [Before (L1460-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1460-L1461)

```diff
-       get response() {
-         return this._xhr.response
+       return DC % 10 == 0
+     }
+ 
+     function hA(CC) {
+       const DC = [];
+       for (let PC = NP.exec(CC); null !== PC; PC = NP.exec(CC)) DC.push({
+         digits: PC[0],
+         start: PC.index,
+         end: PC.index + PC[0].length
+       });
+       let lC = "",
+         oC = 0,
+         aC = 0;
+       for (; DC.length > aC;) {
+         let PC = "",
+           AC = -1;
+ ... (2 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1463-L1464` → after: `L1619-L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1619-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1619-L1630) · [Before (L1463-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1463-L1464)

```diff
-       get responseURL() {
-         return this._xhr.responseURL
+       return lC + CC.slice(oC)
+     }
+     const kA = {}.propertyIsEnumerable;
+ 
+     function QA(CC, DC) {
+       try {
+         return iA(CC, DC, {
+           ancestors: new WeakSet,
+           remainingNodes: 1e4
+         }, 0)
+       } catch (CC) {
+         return []
```

#### 89. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1466-L1467` → after: `L1632-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1632-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1632-L1670) · [Before (L1466-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1466-L1467)

```diff
-       get responseText() {
-         return this._xhr.responseText
+     }
+ 
+     function rA(CC, DC, lC, oC) {
+       if (0 >= lC.remainingNodes) return {
+         stringValue: oa
+       };
+       if (lC.remainingNodes--, Ul(CC)) return {
+         boolValue: CC
+       };
+       if ("bigint" == typeof CC) return function(CC, DC) {
+         const lC = CC.toString(),
+           oC = BigInt("9223372036854775808");
+         return CC >= oC || -oC > CC ? (null == DC || DC.debug(`Attribute ${lC} is outside the int64 range; encoding it as a string`), {
+           stringValue: lC
+         }) : {
+           intValue: lC
+ ... (23 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1469-L1470` → after: `L1672-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1672-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1672-L1712) · [Before (L1469-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1469-L1470)

```diff
-       get responseType() {
-         return this._xhr.responseType
+       if ("string" == typeof CC) return {
+         stringValue: Pa(CC)
+       };
+       if ("function" == typeof CC) return {
+         stringValue: "[Function]"
+       };
+       if ("symbol" == typeof CC) return {
+         stringValue: String(CC)
+       };
+       if ("object" == typeof CC && null !== CC) {
+         if (lC.ancestors.has(CC)) return {
+           stringValue: "[Circular]"
+         };
+         if (oC >= 20) return {
+           stringValue: oa
+         };
+ ... (25 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1472-L1473` → after: `L1714-L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1714-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1714-L1715) · [Before (L1472-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1472-L1473)

```diff
-       set responseType(XX) {
-         this._xhr.responseType = XX
+       return {
+         stringValue: Pa(String(CC))
```

#### 92. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1475-L1476` → after: `L1717-L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1717-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1717-L1730) · [Before (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1475-L1476)

```diff
-       get timeout() {
-         return this._xhr.timeout
+     }
+ 
+     function yA(CC, DC, lC, oC) {
+       const aC = [],
+         PC = Math.min(CC.length, 1e3);
+       let AC = 0;
+       for (; PC > AC && lC.remainingNodes > 0; AC++) try {
+         const PC = AC in CC ? CC[AC] : void 0;
+         if (Bl(PC)) continue;
+         aC.push(rA(PC, DC, lC, oC))
+       } catch (CC) {
+         aC.push({
+           stringValue: aa
+         })
```

#### 93. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1478-L1479` → after: `L1732-L1833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1732-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1732-L1833) · [Before (L1478-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1478-L1479)

```diff
-       set timeout(XX) {
-         this._xhr.timeout = XX
+       return CC.length > AC && aC.push({
+         stringValue: oa
+       }), aC
+     }
+ 
+     function iA(CC, DC, lC, oC) {
+       const aC = [];
+       for (const PC in CC)
+         if (kA.call(CC, PC)) {
+           if (!PC) {
+             null == DC || DC.debug("Dropping an attribute with an empty key");
+             continue
+           }
+           if (aC.length >= 1e3 || 0 >= lC.remainingNodes) {
+             null == DC || DC.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
+ ... (86 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1481-L1482` → after: `L1835-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1835-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1835-L1871) · [Before (L1481-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1481-L1482)

```diff
-       addEventListener(XX, RX, CX) {
-         this._xhr.addEventListener(XX, RX, CX)
+     }
+ 
+     function jA(CC, DC, lC, oC) {
+       const aC = CC.level || "info",
+         {
+           text: PC,
+           number: AC
+         } = nA[aC] || wA,
+         KC = function() {
+           let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(CC) + "000000"
+         }(sl(oC) ? oC : void 0),
+         LC = {};
+       DC.distinctId && (LC.posthogDistinctId = DC.distinctId), DC.sessionId && (LC.sessionId = DC.sessionId), DC.windowId && (LC["window.id"] = DC.windowId), Bl(DC.sessionStartTimestamp) || (LC.sessionStartTimestamp = String(DC.sessionStartTimestamp)), Bl(DC.lastActivityTimestamp … [truncated]
+       const vC = Ea({}, LC),
+         bC = CC.attributes;
+ ... (21 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1484-L1485` → after: `L1873-L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1873-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1873-L1903) · [Before (L1484-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1484-L1485)

```diff
-       removeEventListener(XX, RX, CX) {
-         this._xhr.removeEventListener(XX, RX, CX)
+       const cC = {
+         timeUnixNano: KC,
+         observedTimeUnixNano: KC,
+         severityNumber: AC,
+         severityText: PC,
+         body: {
+           stringValue: uA(CC.body)
+         },
+         attributes: QA(vC, lC)
+       };
+       return CC.trace_id && (cC.traceId = CC.trace_id), CC.span_id && (cC.spanId = CC.span_id), wl(CC.trace_flags) || (cC.flags = CC.trace_flags), cC
+     }
+ 
+     function SA(CC, DC, lC) {
+       return XA(CC, DC, lC)
+     }
+ ... (15 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1487-L1488` → after: `L1905-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1905-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1905-L1908) · [Before (L1487-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1487-L1488)

```diff
-       abort() {
-         this._xhr.abort()
+     }
+     var sA = class {
+       constructor(CC) {
+         this._onFire = CC, this._firesAt = 0
```

#### 97. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1490-L1491` → after: `L1910-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1910-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1910-L1911) · [Before (L1490-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1490-L1491)

```diff
-       send(XX) {
-         this._xhr.send(XX)
+       get pending() {
+         return !!this._timer
```

#### 98. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1493-L1499` → after: `L1913-L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1913-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1913-L1916) · [Before (L1493-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1493-L1499)

```diff
-       open(XX, RX, CX) {
-         const {
-           url: aX,
-           headers: nX
-         } = fX._CollectCustomizations(RX, CX);
-         this._requestURL = fX._CleanUrl(aX), this._xhr.open(XX, this._requestURL, !0);
-         for (const fX in nX) this._xhr.setRequestHeader(fX, nX[fX])
+       arm(CC) {
+         this.clear(), this._firesAt = Date.now() + CC, this._timer = Qa((() => {
+           this._timer = void 0, this._onFire()
+         }), CC)
```

#### 99. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1501-L1502` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1918-L1919) · [Before (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1501-L1502)

```diff
-       setRequestHeader(XX, RX) {
-         this._xhr.setRequestHeader(XX, RX)
+       armNoEarlierThan(CC) {
+         this._timer && Date.now() + CC <= this._firesAt || this.arm(CC)
```

#### 100. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1504-L1505` → after: `L1921-L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1921-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1921-L1922) · [Before (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1504-L1505)

```diff
-       getResponseHeader(XX) {
-         return this._xhr.getResponseHeader(XX)
+       clear() {
+         this._timer && (clearTimeout(this._timer), this._timer = void 0)
```

#### 101. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1508` → after: `L1929-L12783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1929-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/290.js#L1929-L12783) · [Before (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/290.js#L1508)

```diff
-     fX.CustomRequestHeaders = {}, fX.CustomRequestModifiers = new Array, fX.SkipRequestModificationForBabylonCDN = !0
+ 
+     function UA(CC, DC, lC, oC) {
+       const aC = Math.min(Math.max(0, DC - 1), 6),
+         PC = CC * Math.pow(2, aC);
+       return Math.round((void 0 === oC ? PC : Math.min(PC, Math.max(oC, CC))) * lC)
+     }
+     var TA = class {
+       constructor(CC, DC, lC, oC, aC) {
+         let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           AC = arguments.length > 6 ? arguments[6] : void 0;
+         var KC;
+         this._instance = CC, this._config = DC, this._logger = lC, this._getContext = oC, this._onReady = aC, this._waitForStoragePersist = PC, this._scopeName = AC, this._flushTimer = new sA((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance … [truncated]
+       }
+       clearQueue() {
+         this._queueGeneration++, this._instance.setPersistedProperty(Ll.LogsQueue, [])
+       }
+ ... (10839 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 1. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/291.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/291.js#L4-L6)

```diff
-   42071: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => nX
+   42337: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       playDocsSound: () => LC
```

#### 2. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L8-L19` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/291.js#L8-L26) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/291.js#L8-L19)

```diff
-     var fX = CX(40278),
-       aX = CX(38593);
-     class nX {
-       static Instantiate(XX) {
-         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[XX]) return this.RegisteredExternalClasses[XX];
-         const RX = (0, aX.e)(XX);
-         if (RX) return RX;
-         fX.e.Warn(XX + " not found, you may have missed an import.");
-         const CX = XX.split(".");
-         let nX = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
-         for (let fX = 0, aX = CX.length; fX < aX; fX++) nX = nX[CX[fX]];
-         return "function" !== typeof nX ? null : nX
+     var oC = lC(5990),
+       aC = lC(38480),
+       PC = lC(1321),
+       AC = lC(38488);
+     const KC = new Map;
+ 
+     function LC(CC, DC, lC, LC, vC) {
+       let bC, cC = 0;
+       if (DC) bC = new oC.Howl({
+         src: [`${PC.clientSideServerUrls.staticUrl}/sounds/music/${CC}.mp3`],
+         html5: !0,
+         volume: lC
+       });
+       else {
+         const DC = (0, aC.y)(CC);
+         cC = DC.ms / 1e3, bC = KC.get(CC), bC || (bC = new oC.Howl({
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L21-L279` → after: `L28-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L28-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/291.js#L28-L71) · [Before (L21-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/291.js#L21-L279)

```diff
-     }
-     nX.RegisteredExternalClasses = {}
-   },
-   41882: (XX, RX, CX) => {
-     CX.d(RX, {
-       d: () => aX
-     });
-     var fX = CX(41840);
-     class aX {
-       static get Now() {
-         return (0, fX.j)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
-       }
-     }
-   },
-   41911: (XX, RX, CX) => {
-     function fX(XX) {
- ... (243 more removed lines; see GitHub link above)
+       const hC = DC ? bC.play() : bC.play(AC.c);
+       bC.volume(lC, hC), LC > 0 && bC.seek(LC, hC);
+       const kC = () => {
+         const CC = bC.duration();
+         return DC || CC > 0 ? CC : cC
+       };
+       let QC = !1;
+       const rC = CC => {
+           QC || (QC = !0, bC.off("play", yC, hC), bC.off("end", iC, hC), bC.off("loaderror", RC), bC.off("playerror", XC, hC), DC && bC.unload(), vC.onEnd(CC))
+         },
+         yC = () => {
+           vC.onPlay(kC())
+         },
+         iC = () => {
+           rC(!1)
+         },
+ ... (28 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/292.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/292.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76)

#### 1. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/292.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/292.js#L4-L6)

```diff
-   42405: (XX, RX, CX) => {
-     CX.d(RX, {
-       b: () => fX
+   42347: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       default: () => GC
```

#### 2. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L8-L195` → after: `L8-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L8-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/292.js#L8-L102) · [Before (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/292.js#L8-L195)

```diff
-     let fX = !1
-   },
-   41962: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => GX
-     });
-     var fX = CX(41969),
-       aX = CX(41975),
-       nX = CX(38580),
-       AX = CX(38547),
-       oX = CX(38574),
-       iX = CX(39424),
-       LX = CX(41986);
-     class cX {
-       get wrapU() {
-         return this._wrapU
- ... (172 more removed lines; see GitHub link above)
+     lC(7655);
+     var oC = lC(81),
+       aC = lC(42352),
+       PC = lC(42639),
+       AC = lC(42747),
+       KC = lC(42788),
+       LC = lC(42810),
+       vC = lC(39266),
+       bC = lC(39136),
+       cC = lC(42937),
+       hC = lC(42983),
+       kC = (lC(43008), lC(1355)),
+       QC = lC(226),
+       rC = lC(1312),
+       yC = lC(22),
+       iC = lC(4038),
+ ... (79 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L197-L286` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/292.js#L104-L107) · [Before (L197-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/292.js#L197-L286)

```diff
-           this.Bx()?.markAllMaterialsAsDirty(1, (XX => XX.hasTexture(this)))
-         }
-         get isRGBD() {
-           return null != this._texture && this._texture._isRGBD
-         }
-         set isRGBD(XX) {
-           XX !== this.isRGBD && (this._texture && (this._texture._isRGBD = XX), this.Bx()?.markAllMaterialsAsDirty(1, (XX => XX.hasTexture(this))))
-         }
-         get noMipmap() {
-           return !1
-         }
-         get lodGenerationOffset() {
-           return this._texture ? this._texture._lodGenerationOffset : 0
-         }
-         set lodGenerationOffset(XX) {
-           this._texture && (this._texture._lodGenerationOffset = XX)
- ... (74 more removed lines; see GitHub link above)
+           return {
+             positions: Int32Array.from(lC),
+             values: Float64Array.from(oC),
+             count: oC.length
```

#### 4. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L288-L324` → after: `L109-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L109-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/292.js#L109-L115) · [Before (L288-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/292.js#L288-L324)

```diff
-           return null
-         }
-         _rebuild() {}
-         clone() {
-           return null
-         }
-         get textureType() {
-           return this._texture && void 0 !== this._texture.type ? this._texture.type : 0
-         }
-         get textureFormat() {
-           return this._texture && void 0 !== this._texture.format ? this._texture.format : 5
-         }
-         _markAllSubMeshesAsTexturesDirty() {
-           const XX = this.Bx();
-           XX && XX.markAllMaterialsAsDirty(1)
-         }
- ... (21 more removed lines; see GitHub link above)
+         }(DC, sD)), [DC, sD]),
+         MD = uC * PD.cameraFOV / 100,
+         ID = cD.height > 0 ? cD.width / cD.height : 1,
+         eD = (0, oC.useMemo)((() => function(CC, DC) {
+           return {
+             min: [CC.min[0] - DC[0], CC.min[1] - DC[1], CC.min[2] - DC[2]],
+             max: [CC.max[0] - DC[0] + 1, CC.max[1] - DC[1] + 1, CC.max[2] - DC[2] + 1]
```

#### 5. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L326-L337` → after: `L117-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L117-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/292.js#L117-L132) · [Before (L326-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/292.js#L326-L337)

```diff
-         }
-         _readPixelsSync() {
-           let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-             RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-             CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-             fX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-             aX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-           if (!this._texture) return null;
-           const nX = this.getSize();
-           let AX = nX.width,
-             oX = nX.height;
-           const iX = this._getEngine();
+         }(FC, sD)), [FC, sD]),
+         qD = lD(eD, ID, MD),
+         tD = null !== SD && void 0 !== SD ? SD : qD,
+         FD = (0, oC.useRef)({
+           fittedView: qD,
+           fieldOfView: MD,
+           mouseSensitivity: PD.mouseSensitivity,
+           canLock: yD
+         });
+       FD.current = {
+         fittedView: qD,
+         fieldOfView: MD,
+         mouseSensitivity: PD.mouseSensitivity,
+         canLock: yD
+       };
+       const JD = (0, oC.useMemo)((() => {
```

#### 6. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L339-L362` → after: `L134-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L134-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/292.js#L134-L172) · [Before (L339-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/292.js#L339-L362)

```diff
-           0 != RX && (AX /= Math.pow(2, RX), oX /= Math.pow(2, RX), AX = Math.round(AX), oX = Math.round(oX));
-           try {
-             return this._texture.isCube ? iX._readTexturePixelsSync(this._texture, AX, oX, XX, RX, CX, fX, aX) : iX._readTexturePixelsSync(this._texture, AX, oX, -1, RX, CX, fX, aX)
-           } catch (LX) {
-             return null
-           }
-         }
-         get _lodTextureHigh() {
-           return this._texture ? this._texture._lodTextureHigh : null
-         }
-         get _lodTextureMid() {
-           return this._texture ? this._texture._lodTextureMid : null
-         }
-         get _lodTextureLow() {
-           return this._texture ? this._texture._lodTextureLow : null
-         }
- ... (8 more removed lines; see GitHub link above)
+           const CC = (CC, lC, oC) => {
+               var aC, PC, AC;
+               return null !== (aC = null === (PC = DC.frequencies[CC + sD[0]]) || void 0 === PC || null === (AC = PC[lC + sD[1]]) || void 0 === AC ? void 0 : AC[oC + sD[2]]) && void 0 !== aC ? aC : 0
+             },
+             oC = function(CC, DC, lC, oC) {
+               let aC = 0,
+                 PC = 1 / 0;
+               for (const cC of [0, 1, 2]) {
+                 if (0 === DC[cC]) {
+                   if (CC[cC] < 0 || CC[cC] > lC[cC]) return null;
+                   continue
+                 }
+                 const oC = (0 - CC[cC]) / DC[cC],
+                   AC = (lC[cC] - CC[cC]) / DC[cC];
+                 aC = Math.max(aC, Math.min(oC, AC)), PC = Math.min(PC, Math.max(oC, AC))
+               }
+ ... (23 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L364-L382` → after: `L174-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L174-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/292.js#L174-L186) · [Before (L364-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/292.js#L364-L382)

```diff
-           this.vx.notifyObservers(this), this.vx.clear(), this.metadata = null, super.dispose()
-         }
-         serialize() {
-           let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (!this.name && !XX) return null;
-           const RX = hX.d.Serialize(this);
-           return hX.d.AppendSerializedAnimations(this, RX), RX
-         }
-         static WhenAllReady(XX, RX) {
-           let CX = XX.length;
-           if (0 !== CX)
-             for (let fX = 0; fX < XX.length; fX++) {
-               const aX = XX[fX];
-               if (aX.isReady()) 0 === --CX && RX();
-               else {
-                 const XX = aX.onLoadObservable;
- ... (3 more removed lines; see GitHub link above)
+         }), [xD, DC, sD, tD, TD, lC, dC]),
+         {
+           keyHandlers: OD
+         } = (0, xC.e)({
+           isEnabled: xD,
+           claimedKeyCodes: UC,
+           eh: CC => {
+             BD((DC => function(CC, DC) {
+               const lC = [Math.sin(CC.heading), 0, Math.cos(CC.heading)],
+                 oC = AD(AD(KD(lC, DC.forward), KD(DD(CC.heading), DC.right)), [0, DC.up, 0]);
+               return {
+                 ...CC,
+                 position: AD(CC.position, oC)
```

#### 8. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L384-L458` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/292.js#L188) · [Before (L384-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/292.js#L384-L458)

```diff
-             } else RX()
-         }
-         static _IsScene(XX) {
-           return "Scene" === XX.getClassName()
-         }
-       }, (() => {
-         const nX = "function" === typeof Symbol && Symbol.metadata ? Object.create(yX[Symbol.metadata] ?? null) : void 0;
-         RX = [(0, aX.H)()], CX = [(0, aX.H)()], LX = [(0, aX.H)()], dX = [(0, aX.H)()], PX = [(0, aX.H)("hasAlpha")], GX = [(0, aX.H)("getAlphaFromRGB")], NX = [(0, aX.H)()], eX = [(0, aX.H)("coordinatesIndex")], bX = [(0, aX.H)()], QX = [(0, aX.H)("coordinatesMode")], TX = [(0,  … [truncated]
-           kind: "getter",
-           name: "wrapU",
-           static: !1,
-           private: !1,
-           access: {
-             has: XX => "wrapU" in XX,
-             get: XX => XX.wrapU
-           },
- ... (59 more removed lines; see GitHub link above)
+             }(null !== DC && void 0 !== DC ? DC : FD.current.fittedView, CC)))
```

#### 9. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L460-L591` → after: `L190-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L190-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/292.js#L190-L245) · [Before (L460-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/292.js#L460-L591)

```diff
-           metadata: nX
-         }, null, kX), (0, fX.j)(XX, null, MX, {
-           kind: "getter",
-           name: "lodGenerationScale",
-           static: !1,
-           private: !1,
-           access: {
-             has: XX => "lodGenerationScale" in XX,
-             get: XX => XX.lodGenerationScale
-           },
-           metadata: nX
-         }, null, kX), (0, fX.j)(XX, null, UX, {
-           kind: "getter",
-           name: "linearSpecularLOD",
-           static: !1,
-           private: !1,
- ... (116 more removed lines; see GitHub link above)
+           onZoomChange: wD
+         });
+       (0, oC.useEffect)((() => {
+         const CC = vD.current;
+         if (!CC) return;
+         let DC;
+         try {
+           DC = function(CC, DC) {
+             const lC = new aC.b(CC, !0, {
+                 stencil: !1
+               }, !0),
+               oC = new PC.e(lC),
+               [kC, QC, rC] = EC.S;
+             oC.clearColor = new vC.e(kC / 255, QC / 255, rC / 255, 1);
+             const yC = new AC.c("Heatmap3DCamera", bC.tQ.Zero(), oC);
+             yC.fov = DC, yC.minZ = .05;
+ ... (40 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L594-L605` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/292.js#L263-L264) · [Before (L594-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/292.js#L594-L605)

```diff
-           metadata: nX
-         }, tX, rX), (0, fX.j)(null, null, bX, {
-           kind: "field",
-           name: "optimizeUVAllocation",
-           static: !1,
-           private: !1,
-           access: {
-             has: XX => "optimizeUVAllocation" in XX,
-             get: XX => XX.optimizeUVAllocation,
-             set: (XX, RX) => {
-               XX.optimizeUVAllocation = RX
-             }
+           lC = () => {
+             XD.current && (XD.current = !1, iD(!1))
```

#### 11. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L607-L617` → after: `L266-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L266-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/292.js#L266-L326) · [Before (L607-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/292.js#L607-L617)

```diff
-           metadata: nX
-         }, XR, RR), (0, fX.j)(null, null, QX, {
-           kind: "field",
-           name: "_coordinatesMode",
-           static: !1,
-           private: !1,
-           access: {
-             has: XX => "_coordinatesMode" in XX,
-             get: XX => XX._coordinatesMode,
-             set: (XX, RX) => {
-               XX._coordinatesMode = RX
+           oC = DC => {
+             const lC = !FD.current.canLock && document.activeElement === CC && 0 !== (1 & DC.buttons);
+             if (document.pointerLockElement !== CC && !lC) return;
+             const oC = FD.current.mouseSensitivity * SC;
+             BD((CC => function(CC, DC, lC) {
+               const oC = 2 * Math.PI;
+               return {
+                 ...CC,
+                 heading: ((CC.heading + DC) % oC + oC) % oC,
+                 pitch: Math.max(-qC, Math.min(qC, CC.pitch + lC))
+               }
+             }(null !== CC && void 0 !== CC ? CC : FD.current.fittedView, DC.movementX * oC, DC.movementY * oC)))
+           };
+         return document.addEventListener("pointerlockchange", DC), document.addEventListener("pointerlockerror", lC), document.addEventListener("pointermove", oC), () => {
+           document.removeEventListener("pointerlockchange", DC), document.removeEventListener("pointerlockerror", lC), document.removeEventListener("pointermove", oC), document.pointerLockElement === CC && (0, nC.d)()
+         }
+ ... (45 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L620-L631` → after: `L361-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L361-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/292.js#L361-L372) · [Before (L620-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/292.js#L620-L631)

```diff
-           metadata: nX
-         }, CR, fR), (0, fX.j)(null, null, jX, {
-           kind: "field",
-           name: "wrapR",
-           static: !1,
-           private: !1,
-           access: {
-             has: XX => "wrapR" in XX,
-             get: XX => XX.wrapR,
-             set: (XX, RX) => {
-               XX.wrapR = RX
-             }
+           tabIndex: 0,
+           "aria-label": GC("3D heatmap"),
+           onClick: () => {
+             const CC = vD.current;
+             if (null === CC) return;
+             if (CC.focus({
+                 preventScroll: !0
+               }), QD || !yD) return;
+             const DC = CC.requestPointerLock();
+             DC instanceof Promise ? DC.catch((CC => {
+               CC instanceof DOMException && ("WrongDocumentError" === CC.name || "NotSupportedError" === CC.name) && iD(!1)
+             })) : XD.current = !0
```

#### 13. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L633-L644` → after: `L374-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L374-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/292.js#L374-L381) · [Before (L633-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/292.js#L633-L644)

```diff
-           metadata: nX
-         }, aR, nR), (0, fX.j)(null, null, SX, {
-           kind: "field",
-           name: "anisotropicFilteringLevel",
-           static: !1,
-           private: !1,
-           access: {
-             has: XX => "anisotropicFilteringLevel" in XX,
-             get: XX => XX.anisotropicFilteringLevel,
-             set: (XX, RX) => {
-               XX.anisotropicFilteringLevel = RX
-             }
+           ...OD,
+           onKeyDown: CC => {
+             if (xD && BC.has(CC.code)) return CC.preventDefault(), void(() => {
+               const CC = vD.current;
+               null !== CC && document.pointerLockElement === CC ? (0, nC.d)() : null === CC || void 0 === CC || CC.blur()
+             })();
+             const DC = sC[CC.code];
+             return xD && void 0 !== DC ? (CC.preventDefault(), void VC(DC)) : xD && (0, xC.c)("replayPlayPause", CC.code) && !(0, xC.c)("Zoom", CC.code) ? (CC.preventDefault(), void(CC.repeat || WC())) : xD && CC.code === ZC ? (CC.preventDefault(), void HC()) : xD && CC.code ===  … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L646-L657` → after: `L383-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/292.js#L383-L384) · [Before (L646-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/292.js#L646-L657)

```diff
-           metadata: nX
-         }, AR, oR), (0, fX.j)(null, null, pX, {
-           kind: "field",
-           name: "invertZ",
-           static: !1,
-           private: !1,
-           access: {
-             has: XX => "invertZ" in XX,
-             get: XX => XX.invertZ,
-             set: (XX, RX) => {
-               XX.invertZ = RX
-             }
+           onFocus: () => {
+             ED(!0)
```

#### 15. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L659-L670` → after: `L386-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L386-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/292.js#L386-L409) · [Before (L659-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/292.js#L659-L670)

```diff
-           metadata: nX
-         }, iR, LR), (0, fX.j)(null, null, BX, {
-           kind: "field",
-           name: "lodLevelInAlpha",
-           static: !1,
-           private: !1,
-           access: {
-             has: XX => "lodLevelInAlpha" in XX,
-             get: XX => XX.lodLevelInAlpha,
-             set: (XX, RX) => {
-               XX.lodLevelInAlpha = RX
-             }
+           onBlur: () => {
+             ED(!1), OD.onBlur()
+           }
+         }), hD && (0, wC.jsx)("div", {
+           className: "StudioHeatmap3DUnavailable SmallTextLight",
+           children: GC("3D view isn't available in this browser.")
+         }), xD && (0, wC.jsx)("div", {
+           className: "StudioHeatmap3DCrosshair"
+         }), (0, wC.jsx)("div", {
+           className: "StudioHeatmap3DCoordinates SmallTextLight",
+           children: tD.position.map(((CC, DC) => (CC + sD[DC]).toFixed(2))).join(" ")
+         }), uD && (0, wC.jsx)(gC, {
+           heading: tD.heading,
+           pitch: tD.pitch,
+           onViewFrom: CC => {
+             const DC = KD(CC, -1),
+ ... (8 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L672-L683` → after: `L411-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L411-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/292.js#L411-L417) · [Before (L672-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/292.js#L672-L683)

```diff
-           metadata: nX
-         }, cR, dR), (0, fX.j)(null, null, xX, {
-           kind: "field",
-           name: "isRenderTarget",
-           static: !1,
-           private: !1,
-           access: {
-             has: XX => "isRenderTarget" in XX,
-             get: XX => XX.isRenderTarget,
-             set: (XX, RX) => {
-               XX.isRenderTarget = RX
-             }
+           onTurn: (CC, DC) => {
+             BD((lC => function(CC, DC, lC, oC) {
+               return oD(CC, DC, {
+                 heading: CC.heading + lC * mC,
+                 pitch: Math.max(-qC, Math.min(qC, CC.pitch + oC * mC))
+               })
+             }(null !== lC && void 0 !== lC ? lC : FD.current.fittedView, aD(eD), CC, DC)))
```

#### 17. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L685-L711` → after: `L419-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L419-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/292.js#L419-L617) · [Before (L685-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/292.js#L685-L711)

```diff
-           metadata: nX
-         }, hR, PR), nX && Object.defineProperty(XX, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: nX
-         })
-       })(), XX.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, XX
-     })();
-     (dX = GX.prototype).forceSphericalPolynomialsRecompute ?? (dX.forceSphericalPolynomialsRecompute = (0, PX.g)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(GX.prototype, "sphericalPolynomial") || Object.defineProperty(GX.prototype, "sph … [truncated]
-   },
-   42447: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => jX,
-       e: () => TX
-     });
- ... (11 more removed lines; see GitHub link above)
+           onFlip: () => {
+             BD((CC => function(CC, DC) {
+               return oD(CC, DC, {
+                 heading: CC.heading + Math.PI,
+                 pitch: -CC.pitch
+               })
+             }(null !== CC && void 0 !== CC ? CC : FD.current.fittedView, aD(eD))))
+           }
+         }), null !== JD && (0, wC.jsx)("div", {
+           className: "StudioHeatmapMapReadout SmallTextLight",
+           children: null === fC ? GC("studio:heatmapBlockReadout", {
+             x: JD.x,
+             y: JD.y,
+             z: JD.z,
+             count: (0, kC.I)(JD.value)
+           }) : fC(JD.x, JD.y, JD.z, JD.value)
+ ... (183 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L714-L724` → after: `L620-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L620-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/292.js#L620-L657) · [Before (L714-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/292.js#L714-L724)

```diff
-       let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const fX = RX.width,
-         aX = RX.height;
-       if (XX instanceof Float32Array) {
-         let RX = XX.byteLength / XX.BYTES_PER_ELEMENT;
-         const CX = new Uint8Array(RX);
-         for (; --RX >= 0;) {
-           let fX = XX[RX];
-           fX < 0 ? fX = 0 : fX > 1 && (fX = 1), CX[RX] = 255 * fX
-         }
-         XX = CX
+       const lC = (lC, oC, aC) => new bC.tQ(0 === lC ? CC[0] : DC[0], 0 === oC ? CC[1] : DC[1], 0 === aC ? CC[2] : DC[2]),
+         oC = [];
+       for (const aC of [0, 1])
+         for (const CC of [0, 1]) oC.push([lC(0, aC, CC), lC(1, aC, CC)], [lC(aC, 0, CC), lC(aC, 1, CC)], [lC(aC, CC, 0), lC(aC, CC, 1)]);
+       return oC
+     }
+ 
+     function CD(CC) {
+       return [Math.sin(CC.heading) * Math.cos(CC.pitch), -Math.sin(CC.pitch), Math.cos(CC.heading) * Math.cos(CC.pitch)]
+     }
+ 
+     function DD(CC) {
+       return [Math.cos(CC), 0, -Math.sin(CC)]
+     }
+ 
+     function lD(CC, DC, lC) {
+ ... (22 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L726-L735` → after: `L659-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L659-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/292.js#L659-L669) · [Before (L726-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/292.js#L726-L735)

```diff
-       const nX = document.createElement("canvas");
-       nX.width = fX, nX.height = aX;
-       const AX = nX.getContext("2d");
-       if (!AX) return null;
-       const oX = AX.createImageData(fX, aX);
-       if (oX.data.set(XX), AX.putImageData(oX, 0, 0), CX) {
-         const XX = document.createElement("canvas");
-         XX.width = fX, XX.height = aX;
-         const RX = XX.getContext("2d");
-         return RX ? (RX.translate(0, aX), RX.scale(1, -1), RX.drawImage(nX, 0, 0), XX.toDataURL("image/png")) : null
+     }
+ 
+     function oD(CC, DC, lC) {
+       const oC = PD(CC),
+         aC = PD(lC),
+         PC = AD(CC.position, KD(DC, -1)),
+         AC = [0, 1, 2].reduce(((CC, DC) => AD(CC, KD(aC[DC], LD(PC, oC[DC])))), [0, 0, 0]);
+       return {
+         position: AD(DC, AC),
+         heading: lC.heading,
+         pitch: lC.pitch
```

#### 20. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L741-L746` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/292.js#L674) · [Before (L741-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/292.js#L741-L746)

```diff
-       let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const fX = XX.getInternalTexture();
-       if (!fX) return null;
-       const aX = XX._readPixelsSync(RX, CX);
-       return aX ? GX(aX, XX.getSize(), fX.invertY) : null
+       return KD(AD(CC.min, CC.max), .5)
```

#### 21. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L748-L754` → after: `L676-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L676-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/292.js#L676-L680) · [Before (L748-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/292.js#L748-L754)

```diff
-     async function eX(XX) {
-       let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const fX = XX.getInternalTexture();
-       if (!fX) return null;
-       const aX = await XX.readPixels(RX, CX);
-       return aX ? GX(aX, XX.getSize(), fX.invertY) : null
+ 
+     function PD(CC) {
+       const DC = CD(CC),
+         lC = DD(CC.heading);
+       return [DC, lC, vD(DC, lC)]
```

#### 22. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L1230-L1231` → after: `L683-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/292.js#L683-L684) · [Before (L1230-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/292.js#L1230-L1231)

```diff
-     function jX() {
-       uX || (uX = !0, (0, iX.f)("BABYLON.Texture", TX), QX.d._TextureParser = TX.Parse)
+     function AD(CC, DC) {
+       return [CC[0] + DC[0], CC[1] + DC[1], CC[2] + DC[2]]
```

#### 23. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L1233-L1289` → after: `L686-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L686-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/292.js#L686-L696) · [Before (L1233-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/292.js#L1233-L1289)

```diff
-   },
-   41986: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => fX
-     });
-     class fX {
-       constructor(XX, RX) {
-         this.width = XX, this.height = RX
-       }
-       toString() {
-         return `{W: ${this.width}, H: ${this.height}}`
-       }
-       getClassName() {
-         return "Size"
-       }
-       getHashCode() {
- ... (41 more removed lines; see GitHub link above)
+ 
+     function KD(CC, DC) {
+       return [CC[0] * DC, CC[1] * DC, CC[2] * DC]
+     }
+ 
+     function LD(CC, DC) {
+       return CC[0] * DC[0] + CC[1] * DC[1] + CC[2] * DC[2]
+     }
+ 
+     function vD(CC, DC) {
+       return [CC[1] * DC[2] - CC[2] * DC[1], CC[2] * DC[0] - CC[0] * DC[2], CC[0] * DC[1] - CC[1] * DC[0]]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (83 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 1. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4` → after: `L4-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L4-L642) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L4)

```diff
-   42208: (XX, RX, CX) => {
+   42756: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => yC,
+       g: () => RC
+     });
+     var oC = lC(42530),
+       aC = lC(42534),
+       PC = lC(42669),
+       AC = lC(39174),
+       KC = lC(39144),
+       LC = lC(42763),
+       vC = lC(40814),
+       bC = lC(39182),
+       cC = lC(42405),
+       hC = lC(40182),
+       kC = lC(39847),
+ ... (623 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L9-L12` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L646) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L9-L12)

```diff
-     var fX = CX(40278),
-       aX = CX(41994),
-       nX = CX(42181),
-       AX = {};
+     var oC = lC(39144);
```

#### 3. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L14-L15` → after: `L648-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L648-L649) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L14-L15)

```diff
-       constructor(XX) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = XX, this.checkInputs = () => {}
+       constructor(CC, DC, lC) {
+         this._cameraPosition = DC, this._behavior = lC, this.activeInput = !1, this.speed = 1, this.P_ = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = . … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L17-L19` → after: `L651-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L651-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L651-L656) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L17-L19)

```diff
-       add(XX) {
-         const RX = XX.getSimpleName();
-         this.attached[RX] ? fX.e.Warn("camera input of type " + RX + " already exists on camera") : (this.attached[RX] = XX, XX.camera = this.camera, XX.checkInputs && (this.checkInputs = this._addCheckInputs(XX.checkInputs.bind(XX))), this.attachedToElement && XX.attachControl(t … [truncated]
+       computeCurrentFrameDeltas() {
+         const CC = this._scene.eQ().getDeltaTime(),
+           DC = this._getEffectiveDeltaMs(CC);
+         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
+         this.panDeltaCurrentFrame.pCC(0), this.rotationDeltaCurrentFrame.pCC(0), this.zoomDeltaCurrentFrame = 0;
+         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.ZDC(this._calculateCurrentVelocity(this._p … [truncated]
```
