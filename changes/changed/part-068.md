# Changed — Bundle Modifications Report (Part 068 / 134)

- **Updated at**: `2026-12-02T20:23 JST`
- **Part**: `68 / 134` (**364** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 067](part-067.md) · [Part 069 →](part-069.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/94.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/94.js` (4977 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8)

#### 723. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6081` → after: `L6133-L6244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6133-L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6133-L6244) · [Before (L6081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6081)

```diff
-       oj(FF[Hj[0]] = Hj[1], FF[Hj[13]] = Hj[1], pj = (...jF) => (oj(jF[Hj[0]] = Hj[5], jF[Hj[10]] = jF[Hj[1]].getItemId(null === jF[Hj[2]] || void 0 === jF[Hj[2]] ? void 0 : jF[Hj[2]].name), jF[Hj[10]] = jF[Hj[10]] << Hj[11], (0, RF.isInitSendColyMessage)(RF.sendColyMessage) ? YF … [truncated]
+       fX(VV[tX[0]] = tX[1], VV[tX[30]] = tX[1], PX = (...XV) => {
+         if (XV[tX[0]] = tX[4], "YLy84N" in pX && function(...VV) {
+             fX(VV[tX[0]] = tX[1], VV[tX[15]] = function(...VV) {
+               for (fX(VV[tX[0]] = tX[3], VV[tX[3]] = VV[tX[1]].length, VV[tX[4]] = [], VV[tX[13]] = tX[1], VV[tX[14]] = tX[1], VV[tX[1]].sort(((VV, XV) => VV - XV))), VV[-tX[12]] = tX[1]; VV[-tX[12]] < VV[tX[3]]; VV[-tX[12]]++)
+                 if (!(VV[-tX[12]] > tX[1] && VV[tX[1]][VV[-tX[12]]] === VV[tX[1]][VV[-tX[12]] - tX[3]]))
+                   for (fX(VV[tX[13]] = VV[-tX[12]] + tX[3], VV[tX[14]] = VV[tX[3]] - tX[3]); VV[tX[13]] < VV[tX[14]];)
+                     if (VV[tX[1]][VV[-tX[12]]] + VV[tX[1]][VV[tX[13]]] + VV[tX[1]][VV[tX[14]]] < tX[1]) VV[tX[13]]++;
+                     else if (VV[tX[1]][VV[-tX[12]]] + VV[tX[1]][VV[tX[13]]] + VV[tX[1]][VV[tX[14]]] > tX[1]) VV[tX[14]]--;
+               else {
+                 for (VV[tX[4]].push([VV[tX[1]][VV[-tX[12]]], VV[tX[1]][VV[tX[13]]], VV[tX[1]][VV[tX[14]]]]); VV[tX[13]] < VV[tX[14]] && VV[tX[1]][VV[tX[13]]] === VV[tX[1]][VV[tX[13]] + tX[3]];) VV[tX[13]]++;
+                 for (; VV[tX[13]] < VV[tX[14]] && VV[tX[1]][VV[tX[14]]] === VV[tX[1]][VV[tX[14]] - tX[3]];) VV[tX[14]]--;
+                 fX(VV[tX[13]]++, VV[tX[14]]--)
+               }
+               return VV[tX[4]]
+             }, console.log(VV[tX[15]]))
+           }(), fX(XV[tX[4]] = XV[tX[1]].getItemId(XV[tX[3]] === tX[16] || XV[tX[3]] === void tX[1] ? void tX[1] : XV[tX[3]].name), XV[tX[4]] = XV[tX[4]] << tX[2]), (tX[1], sV.isInitSendColyMessage)(sV.sendColyMessage)) {
+ ... (96 more added lines; see GitHub link above)
```

#### 724. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6084` → after: `L6247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6247) · [Before (L6084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6084)

```diff
-   40342: (FF, jF, pF) => {
+   40920: (VV, XV, PV) => {
```

#### 725. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6092` → after: `L6255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6255) · [Before (L6092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6092)

```diff
-   40334: (FF, jF, pF) => {
+   40916: (VV, XV, PV) => {
```

#### 726. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6094` → after: `L6257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6257) · [Before (L6094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6094)

```diff
-       b: () => RF
+       c: () => sV
```

#### 727. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6096` → after: `L6259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6259) · [Before (L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6096)

```diff
-     var HF = pF(375),
+     var tV = PV(420),
```

#### 728. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6098-L6108` → after: `L6261-L6271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6261-L6271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6261-L6271) · [Before (L6098-L6108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6098-L6108)

```diff
-       vF = pF(40342),
-       WF = pF(2511),
-       tF = pF(2500),
-       KF = pF(39909),
-       zF = pF(2614),
-       CF = pF(182),
-       qF = pF(39503),
-       gF = pF(39408),
-       iF = pF(39499),
-       lF = pF(40345),
-       sF = pF(40224);
+       fV = PV(40920),
+       IV = PV(2718),
+       SV = PV(2691),
+       gV = PV(40489),
+       jV = PV(2824),
+       ZV = PV(219),
+       cV = PV(40082),
+       bV = PV(39964),
+       kV = PV(40077),
+       LV = PV(40926),
+       TV = PV(40786);
```

#### 729. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6114` → after: `L6277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6277) · [Before (L6114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6114)

```diff
-         this.Lg = void 0, this._playerEId = void 0, this.entityRayStart = [0, 0, 0], this.entityRayOrigin = new gF.wl, this.entityRayDirection = new gF.wl, this.entityRay = new iF.f(this.entityRayOrigin, this.entityRayDirection), this.entityHitEId = null, this.Lg = FF, this._play … [truncated]
+         this.rb = void 0, this._playerEId = void 0, this.entityRayStart = [0, 0, 0], this.entityRayOrigin = new bV.hL, this.entityRayDirection = new bV.hL, this.entityRay = new kV.c(this.entityRayOrigin, this.entityRayDirection), this.entityHitEId = null, this.rb = VV, this._play … [truncated]
```

#### 730. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6118-L6119` → after: `L6281-L6282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6281-L6282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6281-L6282) · [Before (L6118-L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6118-L6119)

```diff
-         const pF = this.doPickAction(null !== (jF = this.Lg.SpF) && void 0 !== jF ? jF : this.Lg.camera.jFF(), FF);
-         return this._attackWasBlocked(pF) && pF.localHitPosition && pF.Kw ? {
+         const PV = this.doPickAction(null !== (XV = this.rb.xPV) && void 0 !== XV ? XV : this.rb.camera.SVV(), VV);
+         return this._attackWasBlocked(PV) && PV.localHitPosition && PV.YH ? {
```

#### 731. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6121` → after: `L6284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6284) · [Before (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6121)

```diff
-           normal: pF.Kw
+           normal: PV.YH
```

#### 732. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6126-L6127` → after: `L6289-L6290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6289-L6290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6289-L6290) · [Before (L6126-L6127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6126-L6127)

```diff
-         const HF = (0, WF.c)(),
-           vF = HF.ZHF(HF.getLifeformEyePos(this._playerEId, !1)),
+         const tV = (0, IV.d)(),
+           fV = tV.YtV(tV.getLifeformEyePos(this._playerEId, !1)),
```

#### 733. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6131` → after: `L6294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6294) · [Before (L6131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6131)

```diff
-           const pF = this._tryDoPick(KF, FF, jF, tF ? ZF : null),
+           const PV = this._tryDoPick(gV, VV, XV, SV ? wV : null),
```

#### 734. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6134` → after: `L6297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6297) · [Before (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6134)

```diff
-           pF.localHitPosition ? WF = pF.localHitPosition : (oF().normalize(FF, FF), WF = oF().create(), oF().fi(WF, KF, FF, 1e3)), oF().subtract(HF, WF, vF), oF().normalize(HF, HF);
+           PV.localHitPosition ? IV = PV.localHitPosition : (pV().normalize(VV, VV), IV = pV().create(), pV().ck(IV, gV, VV, 1e3)), pV().subtract(tV, IV, fV), pV().normalize(tV, tV);
```

#### 735. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6136` → after: `L6299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6299) · [Before (L6136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6136)

```diff
-             ...this._tryDoPick(vF, HF, jF, tF ? yF : null),
+             ...this._tryDoPick(fV, tV, XV, SV ? nV : null),
```

#### 736. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6140` → after: `L6303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6303) · [Before (L6140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6140)

```diff
-         return this._tryDoPick(vF, FF, jF, tF ? yF : null)
+         return this._tryDoPick(fV, VV, XV, SV ? nV : null)
```

#### 737. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6143-L6144` → after: `L6306-L6307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6306-L6307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6306-L6307) · [Before (L6143-L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6143-L6144)

```diff
-         const pF = (0, WF.c)(),
-           HF = pF.ZHF(pF.getLifeformEyePos(this._playerEId, !1)),
+         const PV = (0, IV.d)(),
+           tV = PV.YtV(PV.getLifeformEyePos(this._playerEId, !1)),
```

#### 738. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6146-L6147` → after: `L6309-L6310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6309-L6310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6309-L6310) · [Before (L6146-L6147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6146-L6147)

```diff
-           KF = null !== tF && void 0 !== tF ? tF : HF,
-           zF = this._tryDoPick(KF, FF, jF + (tF ? oF().gt(tF, HF) : 0));
+           gV = null !== SV && void 0 !== SV ? SV : tV,
+           jV = this._tryDoPick(gV, VV, XV + (SV ? pV().FI(SV, tV) : 0));
```

#### 739. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6149` → after: `L6312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6312) · [Before (L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6149)

```diff
-         const CF = oF().gt(zF.localHitPosition, HF);
+         const ZV = pV().FI(jV.localHitPosition, tV);
```

#### 740. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6157-L6159` → after: `L6320-L6322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6320-L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6320-L6322) · [Before (L6157-L6159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6157-L6159)

```diff
-         if (this._playerEId !== this.Lg.XE || 0 === this.Lg.camera.m_) return null;
-         const pF = null !== (FF = null === (jF = this.Lg.mq.EoF()) || void 0 === jF ? void 0 : jF.eye) && void 0 !== FF ? FF : this.Lg.mq.camera.globalPosition.RvF();
-         return oF().ti(pF[0], pF[1], pF[2])
+         if (this._playerEId !== this.rb.GJ || 0 === this.rb.camera.W8) return null;
+         const PV = null !== (VV = null === (XV = this.rb.Fc.hpV()) || void 0 === XV ? void 0 : XV.eye) && void 0 !== VV ? VV : this.rb.Fc.camera.globalPosition.lfV();
+         return pV().pk(PV[0], PV[1], PV[2])
```

#### 741. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6170` → after: `L6333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6333) · [Before (L6170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6170)

```diff
-               ...this._tryDoPick(FF.localOrigin, jF, pF, !0 === HF.visualiseRaycasts ? yF : null), localRayOrigin: FF.localOrigin, globalRayOrigin: FF.globalOrigin
+               ...this._tryDoPick(VV.localOrigin, XV, PV, !0 === tV.visualiseRaycasts ? nV : null), localRayOrigin: VV.localOrigin, globalRayOrigin: VV.globalOrigin
```

#### 742. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6175-L6178` → after: `L6338-L6341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6338-L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6338-L6341) · [Before (L6175-L6178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6175-L6178)

```diff
-         if (this._playerEId === this.Lg.XE && this.Lg.camera.Q_ < .01) return this.getDefaultWeaponRay();
-         if (!this.Lg.HO.jzF(this._playerEId)) return null;
-         const FF = this.Lg.HO.JHF(this._playerEId),
-           jF = null === FF || void 0 === FF ? void 0 : FF.jB;
+         if (this._playerEId === this.rb.GJ && this.rb.camera.K8 < .01) return this.getDefaultWeaponRay();
+         if (!this.rb.QE.SjV(this._playerEId)) return null;
+         const VV = this.rb.QE.CtV(this._playerEId),
+           XV = null === VV || void 0 === VV ? void 0 : VV.ZN;
```

#### 743. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6180` → after: `L6343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6343) · [Before (L6180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6180)

```diff
-         const pF = this.Lg.mq.fn;
+         const PV = this.rb.Fc.pN;
```

#### 744. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6186` → after: `L6349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6349) · [Before (L6186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6186)

```diff
-           tF = gF.wl.TransformNormal(new gF.wl(0, 0, 1), vF);
+           SV = bV.hL.TransformNormal(new bV.hL(0, 0, 1), fV);
```

#### 745. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6191` → after: `L6354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6354) · [Before (L6191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6191)

```diff
-         return this.Lg.B3(KF, zF), {
+         return this.rb.tVV(gV, jV), {
```

#### 746. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6202` → after: `L6365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6365) · [Before (L6202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6202)

```diff
-             return null !== (jF = this.getHeadRay()) && void 0 !== jF ? jF : this.getDefaultWeaponRay();
+             return null !== (XV = this.getHeadRay()) && void 0 !== XV ? XV : this.getDefaultWeaponRay();
```

#### 747. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6208` → after: `L6371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6371) · [Before (L6208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6208)

```diff
-         const FF = (0, WF.c)(),
+         const VV = (0, IV.d)(),
```

#### 748. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6211` → after: `L6374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6374) · [Before (L6211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6211)

```diff
-           localOrigin: FF.ZHF(jF),
+           localOrigin: VV.YtV(XV),
```

#### 749. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6213` → after: `L6376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6376) · [Before (L6213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6213)

```diff
-           direction: KF.d.copyAimDirection(this.Lg, [0, 0, 0]),
+           direction: gV.b.copyAimDirection(this.rb, [0, 0, 0]),
```

#### 750. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6223` → after: `L6386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6386) · [Before (L6223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6223)

```diff
-           Kw: WF,
+           YH: IV,
```

#### 751. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6225-L6226` → after: `L6388-L6389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6388-L6389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6388-L6389) · [Before (L6225-L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6225-L6226)

```diff
-         } = this.doPickAction(FF, CF.i.entityInteractReach);
-         return jF === vF.c.HIT_ENTITY ? pF : null
+         } = this.doPickAction(VV, ZV.e.entityInteractReach);
+         return XV === fV.c.HIT_ENTITY ? PV : null
```

#### 752. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6230-L6231` → after: `L6393-L6394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6393-L6394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6393-L6394) · [Before (L6230-L6231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6230-L6231)

```diff
-         const vF = null !== (HF = null === (oF = this.Lg.HO.YHF(this._playerEId)) || void 0 === oF ? void 0 : oF.ridingVehicleEId) && void 0 !== HF ? HF : null,
-           WF = this.Lg.ZHF(FF, null, this.entityRayStart);
+         const fV = null !== (tV = null === (pV = this.rb.QE.rtV(this._playerEId)) || void 0 === pV ? void 0 : pV.ridingVehicleEId) && void 0 !== tV ? tV : null,
+           IV = this.rb.YtV(VV, null, this.entityRayStart);
```

#### 753. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6252` → after: `L6415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6415) · [Before (L6252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6252)

```diff
-         const oF = (0, lF.d)(this.Lg.mq, this.entityRay),
+         const pV = (0, LV.c)(this.rb.Fc, this.entityRay),
```

#### 754. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6254` → after: `L6417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6417) · [Before (L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6254)

```diff
-           WF = this.Lg.mq.fn.Di(this.entityRayOrigin, this.entityRayDirection, null !== vF && void 0 !== vF ? vF : FF);
+           IV = this.rb.Fc.pN.sk(this.entityRayOrigin, this.entityRayDirection, null !== fV && void 0 !== fV ? fV : VV);
```

#### 755. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6256` → after: `L6419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6419) · [Before (L6256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6256)

```diff
-         const tF = null !== (jF = null === oF || void 0 === oF || null === (pF = oF.pickedMesh) || void 0 === pF || null === (HF = pF.metadata) || void 0 === HF ? void 0 : HF.eId) && void 0 !== jF ? jF : null;
+         const SV = null !== (XV = null === pV || void 0 === pV || null === (PV = pV.pickedMesh) || void 0 === PV || null === (tV = PV.metadata) || void 0 === tV ? void 0 : tV.eId) && void 0 !== XV ? XV : null;
```

#### 756. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6275-L6276` → after: `L6438-L6439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6438-L6439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6438-L6439) · [Before (L6275-L6276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6275-L6276)

```diff
-         const pF = null !== (FF = null === (jF = this.Lg.HO.JHF(this._playerEId)) || void 0 === jF ? void 0 : jF.jB) && void 0 !== FF ? FF : null,
-           HF = this.Lg.mq.fn;
+         const PV = null !== (VV = null === (XV = this.rb.QE.CtV(this._playerEId)) || void 0 === XV ? void 0 : XV.ZN) && void 0 !== VV ? VV : null,
+           tV = this.rb.Fc.pN;
```

#### 757. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6280` → after: `L6443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6443) · [Before (L6280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6280)

```diff
-         null !== FF && this.Lg.mq.fn.setPickable(FF, !0)
+         null !== VV && this.rb.Fc.pN.setPickable(VV, !0)
```

#### 758. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6284` → after: `L6447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6447) · [Before (L6284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6284)

```diff
-           WF = HF ? oF().gt(FF, HF.pHF) : pF,
+           IV = tV ? pV().FI(VV, tV.StV) : PV,
```

#### 759. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6290` → after: `L6453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6453) · [Before (L6290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6290)

```diff
-           CF = null !== KF ? oF().ti(tF.pickedPoint.x, tF.pickedPoint.y, tF.pickedPoint.z) : null,
+           ZV = null !== gV ? pV().pk(SV.pickedPoint.x, SV.pickedPoint.y, SV.pickedPoint.z) : null,
```

#### 760. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6292` → after: `L6455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6455) · [Before (L6292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6292)

```diff
-         null !== CF && zF.Lg.B3(CF, qF);
+         null !== ZV && jV.rb.tVV(ZV, cV);
```

#### 761. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6295` → after: `L6458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6458) · [Before (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6295)

```diff
-           const FF = oF().ti(tF.pickedPoint.x, tF.pickedPoint.y, tF.pickedPoint.z),
+           const VV = pV().pk(SV.pickedPoint.x, SV.pickedPoint.y, SV.pickedPoint.z),
```

#### 762. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6297` → after: `L6460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6460) · [Before (L6297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6297)

```diff
-           zF.Lg.B3(FF, pF);
+           jV.rb.tVV(VV, PV);
```

#### 763. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6304` → after: `L6467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6467) · [Before (L6304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6304)

```diff
-             Kw: HF,
+             YH: tV,
```

#### 764. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6310` → after: `L6473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6473) · [Before (L6310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6310)

```diff
-           oF().copy(jF, HF.pHF);
+           pV().copy(XV, tV.StV);
```

#### 765. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6316` → after: `L6479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6479) · [Before (L6316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6316)

```diff
-             distanceTravelled: oF().gt(FF, HF.pHF),
+             distanceTravelled: pV().FI(VV, tV.StV),
```

#### 766. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6319` → after: `L6482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6482) · [Before (L6319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6319)

```diff
-             Kw: WF,
+             YH: IV,
```

#### 767. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6328` → after: `L6491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6491) · [Before (L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6328)

```diff
-           Kw: null,
+           YH: null,
```

#### 768. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6335-L6340` → after: `L6498-L6503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6498-L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6498-L6503) · [Before (L6335-L6340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6335-L6340)

```diff
-         const tF = new gF.wl(FF[0], FF[1], FF[2]),
-           KF = new gF.wl(jF[0], jF[1], jF[2]),
-           zF = new iF.f(tF, KF, pF),
-           CF = (0, lF.d)(this.Lg.mq, zF),
-           qF = null !== (HF = null === (oF = CF.pickedMesh) || void 0 === oF || null === (vF = oF.metadata) || void 0 === vF ? void 0 : vF.eId) && void 0 !== HF ? HF : null,
-           sF = this.Lg.mq.fn.Di(tF, KF, null !== (WF = null !== CF && void 0 !== CF && CF.hit ? CF.distance : null) && void 0 !== WF ? WF : pF);
+         const SV = new bV.hL(VV[0], VV[1], VV[2]),
+           gV = new bV.hL(XV[0], XV[1], XV[2]),
+           jV = new kV.c(SV, gV, PV),
+           ZV = (0, LV.c)(this.rb.Fc, jV),
+           cV = null !== (tV = null === (pV = ZV.pickedMesh) || void 0 === pV || null === (fV = pV.metadata) || void 0 === fV ? void 0 : fV.eId) && void 0 !== tV ? tV : null,
+           TV = this.rb.Fc.pN.sk(SV, gV, null !== (IV = null !== ZV && void 0 !== ZV && ZV.hit ? ZV.distance : null) && void 0 !== IV ? IV : PV);
```

#### 769. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6347-L6348` → after: `L6510-L6511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6510-L6511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6510-L6511) · [Before (L6347-L6348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6347-L6348)

```diff
-         const HF = this.Lg.fq;
-         return this.Lg.pN(FF, jF, pF, ((FF, jF, pF, oF) => HF.N7(jF, pF, oF)))
+         const tV = this.rb.uc;
+         return this.rb.P_(VV, XV, PV, ((VV, XV, PV, pV) => tV.y_(XV, PV, pV)))
```

#### 770. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6355-L6356` → after: `L6518-L6519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6518-L6519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6518-L6519) · [Before (L6355-L6356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6355-L6356)

```diff
-         const oF = new gF.wl(FF[0], FF[1], FF[2]),
-           vF = new gF.wl(jF[0], jF[1], jF[2]);
+         const pV = new bV.hL(VV[0], VV[1], VV[2]),
+           fV = new bV.hL(XV[0], XV[1], XV[2]);
```

#### 771. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6360-L6361` → after: `L6523-L6524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6523-L6524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6523-L6524) · [Before (L6360-L6361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6360-L6361)

```diff
-           tF = (0, sF.m)(this.Lg.mq, "gunRaycastTrace_" + JF++, {
-             positions: [...oF.RvF(), ...WF.RvF()],
+           SV = (0, TV.h)(this.rb.Fc, "gunRaycastTrace_" + eV++, {
+             positions: [...pV.lfV(), ...IV.lfV()],
```

#### 772. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6364-L6365` → after: `L6527-L6528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6527-L6528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6527-L6528) · [Before (L6364-L6365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6364-L6365)

```diff
-         tF.color = HF, tF.Sl = !0, tF.gZ = !1, this.Lg.mq.lZ(tF, !1, this.Lg.rg), setTimeout((() => {
-           tF.BX() || tF.dispose()
+         SV.color = tV, SV.oL = !0, SV.AT = !1, this.rb.Fc.xT(SV, !1, this.rb.Mb), setTimeout((() => {
+           SV.WK() || SV.dispose()
```

#### 773. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6370` → after: `L6533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6533) · [Before (L6370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6370)

```diff
-     const MF = [195, 0, 1, 8, 105, "a", 9, 7, "e", "f", 85, 255, "length", 34, 2, 3, 161, 4, "undefined", void 0, 121, "b", 63, 6, "fromCodePoint", 12, "push", 213, 5, 120, "h", 188, 91, 196, 171, 8191, 88, 13, 14, 113, "g", 151, 140, 218, 246, 30, !0, "i", 94, "d", 209, 242, 23, … [truncated]
+     const WV = [1, 2, 0, 226, "c", 33, "g", 233, "f", 4, 8, 255, "length", "b", "d", "a", "undefined", void 0, 76, 185, 209, 63, 6, "fromCodePoint", 7, 12, "push", 79, 3, 202, "h", "i", 160, 91, 16, 72, 8191, 88, 13, 14, 9, 113, 5, 86, 184, !1, 50, !0, 78, "e", 83, 161, 108, 110, … [truncated]
```

#### 774. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6373-L6376` → after: `L6536-L6539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6536-L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6536-L6539) · [Before (L6373-L6376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6373-L6376)

```diff
-       return FF[MF[12]] = MF[2], typeof DF[FF[MF[1]]] === MF[18] ? DF[FF[MF[1]]] = function(...FF) {
-         for (aF(FF[MF[12]] = MF[2], FF[MF[5]] = 'v0HSP!7=K5DXmOpuz%Y$xV96A2BhLd#|}FJ@e:CtfG"*~1r>IQgi)kc(aUEw4`bR8[,ojZq+?&.3lMy^NT/{_n;Ws]<', FF[-MF[0]] = "" + (FF[MF[1]] || ""), FF[MF[4]] = FF[-MF[0]].length, FF[-MF[10]] = [], FF[MF[8]] = MF[1], FF[MF[9]] = MF[1], FF[MF[7]] = - … [truncated]
-           if (FF[MF[6]] = FF[MF[5]].indexOf(FF[-MF[0]][FF[MF[3]]]), FF[MF[6]] !== -MF[2])
-             if (FF[MF[7]] < MF[1]) FF[MF[7]] = FF[MF[6]];
+       return VV[WV[12]] = WV[0], typeof YV[VV[WV[2]]] === WV[16] ? YV[VV[WV[2]]] = function(...VV) {
+         for (uV(VV[WV[12]] = WV[0], VV[WV[0]] = 'VhtFCm"NQ@!Pk10e6:o[*5{u`x+rO~B87DnbWRd3T/lZv#cILjM>Ya}^2K<gXsf]w=;Jpq&G|_?9(.4S$AiEy),z%UH', VV[WV[1]] = "" + (VV[WV[2]] || ""), VV[WV[4]] = VV[WV[1]].length, VV[WV[9]] = [], VV[-WV[7]] = WV[2], VV[WV[8]] = WV[2], VV[WV[6]] = -WV[ … [truncated]
+           if (VV[WV[5]] = VV[WV[0]].indexOf(VV[WV[1]][VV[WV[3]]]), VV[WV[5]] !== -WV[0])
+             if (VV[WV[6]] < WV[2]) VV[WV[6]] = VV[WV[5]];
```

#### 775. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6378` → after: `L6541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6541) · [Before (L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6378)

```diff
-               aF(FF[MF[7]] += FF[MF[6]] * MF[32], FF[MF[8]] |= FF[MF[7]] << FF[MF[9]], FF[MF[9]] += (FF[MF[7]] & MF[35]) > MF[36] ? MF[37] : MF[38]);
+               uV(VV[WV[6]] += VV[WV[5]] * WV[33], VV[-WV[7]] |= VV[WV[6]] << VV[WV[8]], VV[WV[8]] += (VV[WV[6]] & WV[36]) > WV[37] ? WV[38] : WV[39]);
```

#### 776. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6380-L6384` → after: `L6543-L6547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6543-L6547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6543-L6547) · [Before (L6380-L6384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6380-L6384)

```diff
-                 aF(FF[-MF[10]].push(FF[MF[8]] & MF[11]), FF[MF[8]] >>= MF[3], FF[MF[9]] -= MF[3])
-               } while (FF[MF[9]] > MF[7]);
-               FF[MF[7]] = -MF[2]
-             } return FF[MF[7]] > -MF[2] && FF[-MF[10]].push((FF[MF[8]] | FF[MF[7]] << FF[MF[9]]) & MF[11]), LF(FF[-MF[10]])
-       }(hF[FF[MF[1]]]) : DF[FF[MF[1]]]
+                 uV(VV[WV[9]].push(VV[-WV[7]] & WV[11]), VV[-WV[7]] >>= WV[10], VV[WV[8]] -= WV[10])
+               } while (VV[WV[8]] > WV[24]);
+               VV[WV[6]] = -WV[0]
+             } return VV[WV[6]] > -WV[0] && VV[WV[9]].push((VV[-WV[7]] | VV[WV[6]] << VV[WV[8]]) & WV[11]), aV(VV[WV[9]])
+       }(UV[VV[WV[2]]]) : YV[VV[WV[2]]]
```

#### 777. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6388` → after: `L6551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6551) · [Before (L6388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6388)

```diff
-       return FF[MF[12]] = MF[2], typeof OF !== MF[18] && OF ? (new OF).decode(new YF(FF[MF[1]])) : typeof XF !== MF[18] && XF ? XF.from(FF[MF[1]]).toString("utf-8") : IF(FF[MF[1]])
+       return VV[WV[12]] = WV[0], typeof lV !== WV[16] && lV ? (new lV).decode(new EV(VV[WV[2]])) : typeof OV !== WV[16] && OV ? OV.from(VV[WV[2]]).toString("utf-8") : rV(VV[WV[2]])
```

#### 778. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6392` → after: `L6555-L6568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6555-L6568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6555-L6568) · [Before (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6392)

```diff
-       if (FF[MF[12]] = MF[15], FF[MF[1]] === TF(102) + MF[66]) return FF[MF[2]] + FF[MF[14]]
+       if (VV[WV[12]] = WV[28], VV[WV[2]] === function(...VV) {
+           return VV[WV[12]] = WV[0], typeof YV[VV[WV[2]]] === WV[16] ? YV[VV[WV[2]]] = function(...VV) {
+             for (uV(VV[WV[12]] = WV[0], VV[WV[0]] = '(4{)u"7~+58]&=oX#%}vwUk;dmxMcK3,LVWyz6iAb>P`Nqa_TORFB/C*f<grEIQ|?@pn:SZYD!jH9h^0le1[.2JtG$s', VV[-WV[29]] = "" + (VV[WV[2]] || ""), VV[WV[28]] = VV[-WV[29]].length, VV[WV[14]] = [], VV[WV[34]] = WV[2], VV[-WV[35]] = WV[2], VV[W … [truncated]
+               if (VV[WV[31]] = VV[WV[0]].indexOf(VV[-WV[29]][VV[WV[30]]]), VV[WV[31]] !== -WV[0])
+                 if (VV[WV[32]] < WV[2]) VV[WV[32]] = VV[WV[31]];
+                 else {
+                   uV(VV[WV[32]] += VV[WV[31]] * WV[33], VV[WV[34]] |= VV[WV[32]] << VV[-WV[35]], VV[-WV[35]] += (VV[WV[32]] & WV[36]) > WV[37] ? WV[38] : WV[39]);
+                   do {
+                     uV(VV[WV[14]].push(VV[WV[34]] & WV[11]), VV[WV[34]] >>= WV[10], VV[-WV[35]] -= WV[10])
+                   } while (VV[-WV[35]] > WV[24]);
+                   VV[WV[32]] = -WV[0]
+                 } return VV[WV[32]] > -WV[0] && VV[WV[14]].push((VV[WV[34]] | VV[WV[32]] << VV[-WV[35]]) & WV[11]), aV(VV[WV[14]])
+           }(UV[VV[WV[2]]]) : YV[VV[WV[2]]]
+         }(WV[66]) + WV[59]) return VV[WV[0]] + VV[WV[1]]
```

#### 779. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6400-L6401` → after: `L6576-L6577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6576-L6577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6576-L6577) · [Before (L6400-L6401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6400-L6401)

```diff
-     aF(DF = {}, hF = ["UxO|n)7A4Xv:[Il$<1(&?4;fwaG", "G7a7Vw[drX;4c`F6Qx)D_Cv", "OYM|nlCYsE[MB/<GE6b=UtCAFu4N@EaLSV|Q1N?7&p6JxuD", "mjok)E9)nO", ']SKF+g@ZNY"b<Qa@Mj{dsC/Jhw:Zv', "31HMqe_rJ$NKZP@#YcL|^1`Z#Y<.Ihuxbj&i,kI#4K8,KuItp}%h4_cr=", "*|vF=ZkOD(v/`P", '4S0#&4"E^K*', 'q1*.1/{ … [truncated]
-       aF(FF[MF[12]] = MF[1], FF[MF[16]] = [function() {
+     uV(YV = {}, UV = ["mjW~rE;`#g}x)C:n", '^}cOD_Ycfa"SpC[*|8cNdT(o=X0:"RLn#fn>cjV<Bg:=S0*T40$@8ILYy1', '*Kh9uEOkFw[|^E>/lGL}RRN1i@"RE0G[Ua~O|WkQ0oeSYF', "GPJQCSP[/*9.`|^~%gFMZ]Fason`_W;B+h", "JR?7$fh9x=ZL0s(+JFBNQn]/gP$JgiB`Jf/}r", "$&.Yx)i$>@WS!0=utkxBB", 'IGHmdIQogPI5>i|8fT@"8 … [truncated]
+       uV(VV[WV[12]] = WV[2], VV[WV[15]] = [function() {
```

#### 780. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6409` → after: `L6585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6585) · [Before (L6409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6409)

```diff
-       }], FF[MF[13]] = MF[19], FF[MF[14]] = []);
+       }], VV[WV[13]] = WV[17], VV[WV[1]] = []);
```

#### 781. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6411` → after: `L6587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6587) · [Before (L6411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6411)

```diff
-         aF(FF[MF[13]] = Object, FF[MF[14]][MF[26]]("".__proto__.constructor.name))
+         uV(VV[WV[13]] = Object, VV[WV[1]][WV[26]]("".__proto__.constructor.name))
```

#### 782. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6413-L6415` → after: `L6589-L6591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6589-L6591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6589-L6591) · [Before (L6413-L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6413-L6415)

```diff
-       FF: for (FF[MF[15]] = MF[1]; FF[MF[15]] < FF[MF[16]][MF[12]]; FF[MF[15]]++) try {
-         for (FF[MF[13]] = FF[MF[16]][FF[MF[15]]](), FF[MF[17]] = MF[1]; FF[MF[17]] < FF[MF[14]][MF[12]]; FF[MF[17]]++)
-           if (typeof FF[MF[13]][FF[MF[14]][FF[MF[17]]]] === MF[18]) continue FF;
+       VV: for (VV[WV[14]] = WV[2]; VV[WV[14]] < VV[WV[15]][WV[12]]; VV[WV[14]]++) try {
+         for (VV[WV[13]] = VV[WV[15]][VV[WV[14]]](), VV[WV[9]] = WV[2]; VV[WV[9]] < VV[WV[1]][WV[12]]; VV[WV[9]]++)
+           if (typeof VV[WV[13]][VV[WV[1]][VV[WV[9]]]] === WV[16]) continue VV;
```

#### 783. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6419-L6420` → after: `L6595-L6596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6595-L6596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6595-L6596) · [Before (L6419-L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6419-L6420)

```diff
-     }() || {}, OF = bF.TextDecoder, YF = bF.Uint8Array, XF = bF.oq, QF = bF.String || String, mF = bF.Array || Array, IF = function(...FF) {
-       return aF(FF[MF[12]] = MF[1], FF[MF[5]] = new mF(MF[73]), FF[MF[2]] = QF[MF[24]] || QF.fromCharCode, FF[-MF[14]] = []),
+     }() || {}, lV = CV.TextDecoder, EV = CV.Uint8Array, OV = CV.Vc, FV = CV.String || String, KV = CV.Array || Array, rV = function(...VV) {
+       return uV(VV[WV[12]] = WV[2], VV[WV[15]] = new KV(WV[74]), VV[-WV[27]] = FV[WV[23]] || FV.fromCharCode, VV[-WV[18]] = []),
```

#### 784. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6422-L6430` → after: `L6598-L6602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6598-L6602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6598-L6602) · [Before (L6422-L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6422-L6430)

```diff
-           for (aF(jF[MF[12]] = MF[2], jF[MF[2]] = MF[19], jF[MF[21]] = MF[19], jF[MF[15]] = jF[MF[1]][MF[12]], FF[-MF[14]][MF[12]] = MF[1]), jF[-MF[20]] = MF[1]; jF[-MF[20]] < jF[MF[15]];) aF(jF[MF[21]] = jF[MF[1]][jF[-MF[20]]++], jF[MF[21]] <= MF[72] ? jF[MF[2]] = jF[MF[21]] : j … [truncated]
-           return FF[-MF[14]].join("")
-         }
-     }()), TF(103) in fF && function(...FF) {
-       aF(FF[MF[12]] = MF[1], FF[MF[5]] = function(...FF) {
-         for (aF(FF[MF[12]] = MF[2], FF[MF[2]] = FF[MF[1]].length, FF[MF[14]] = [], FF[MF[29]] = MF[1]), FF[MF[27]] = MF[1]; FF[MF[27]] < FF[MF[2]]; FF[MF[27]]++) FF[MF[14]].push(FF[MF[27]] !== MF[1] && FF[MF[1]][FF[MF[27]]] > FF[MF[1]][FF[MF[27]] - MF[2]] ? FF[MF[14]][FF[MF[27]]  … [truncated]
-         for (FF[MF[28]] = FF[MF[2]] - MF[2]; FF[MF[28]] >= MF[1]; FF[MF[28]]--) FF[MF[28]] !== FF[MF[2]] - MF[2] && FF[MF[1]][FF[MF[28]]] > FF[MF[1]][FF[MF[28]] + MF[2]] && (FF[MF[14]][FF[MF[28]]] = Math.max(FF[MF[14]][FF[MF[28]]], FF[MF[14]][FF[MF[28]] + MF[2]] + MF[2])), FF[MF[ … [truncated]
-         return FF[MF[29]]
-       }, console.log(FF[MF[5]]))
+           for (uV(XV[WV[12]] = WV[0], XV[WV[15]] = WV[17], XV[-WV[20]] = WV[17], XV[-WV[19]] = XV[WV[2]][WV[12]], VV[-WV[18]][WV[12]] = WV[2]), XV[WV[9]] = WV[2]; XV[WV[9]] < XV[-WV[19]];) uV(XV[-WV[20]] = XV[WV[2]][XV[WV[9]]++], XV[-WV[20]] <= WV[72] ? XV[WV[15]] = XV[-WV[20]] : … [truncated]
+           return VV[-WV[18]].join("")
+         }
+     }()), dV(WV[43]) + "I" in zV && function(...VV) {
+       VV[WV[12]] = WV[2]
```

#### 785. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6432-L6436` → after: `L6604-L6643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6604-L6643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6604-L6643) · [Before (L6432-L6436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6432-L6436)

```diff
-       if (MF[46]) {
-         function FF(...FF) {
-           for (aF(FF[MF[12]] = MF[2], FF[MF[2]] = ';OH,0jE24*Ko[x}IV&BQr$:gt<J1D7+qfA.]~n"8/(euUT9asYb%m{k^lPC5=h)vGMZSwNdy|F3!#ziLWpXc?>`R_@6', FF[MF[14]] = "" + (FF[MF[1]] || ""), FF[MF[15]] = FF[MF[14]].length, FF[MF[17]] = [], FF[MF[33]] = MF[1], FF[MF[34]] = MF[1], FF[MF[31] … [truncated]
-             if (FF[MF[6]] = FF[MF[2]].indexOf(FF[MF[14]][FF[MF[30]]]), FF[MF[6]] !== -MF[2])
-               if (FF[MF[31]] < MF[1]) FF[MF[31]] = FF[MF[6]];
+       if (function(...VV) {
+           return VV[WV[12]] = WV[0], typeof YV[VV[WV[2]]] === WV[16] ? YV[VV[WV[2]]] = function(...VV) {
+             for (uV(VV[WV[12]] = WV[0], VV[WV[48]] = '$+4`}9x:,w*?MFekP8N[g!qzcBj~vKJ5<>oAdV"as(7y2%Tmn^tbY&_CI3]Q1plZW6/DHOELGiRruf|X)#{0h.@S=;U', VV[WV[1]] = "" + (VV[WV[2]] || ""), VV[WV[28]] = VV[WV[1]].length, VV[WV[14]] = [], VV[WV[49]] = WV[2], VV[WV[8]] = WV[2], VV[WV[6]] … [truncated]
+               if (VV[WV[31]] = VV[WV[48]].indexOf(VV[WV[1]][VV[WV[30]]]), VV[WV[31]] !== -WV[0])
+                 if (VV[WV[6]] < WV[2]) VV[WV[6]] = VV[WV[31]];
+                 else {
+                   uV(VV[WV[6]] += VV[WV[31]] * WV[33], VV[WV[49]] |= VV[WV[6]] << VV[WV[8]], VV[WV[8]] += (VV[WV[6]] & WV[36]) > WV[37] ? WV[38] : WV[39]);
+                   do {
+                     uV(VV[WV[14]].push(VV[WV[49]] & WV[11]), VV[WV[49]] >>= WV[10], VV[WV[8]] -= WV[10])
+                   } while (VV[WV[8]] > WV[24]);
+                   VV[WV[6]] = -WV[0]
+                 } return VV[WV[6]] > -WV[0] && VV[WV[14]].push((VV[WV[49]] | VV[WV[6]] << VV[WV[8]]) & WV[11]), aV(VV[WV[14]])
+           }(UV[VV[WV[2]]]) : YV[VV[WV[2]]]
+         }(WV[37]) in zV && function(...VV) {
+           uV(VV[WV[12]] = WV[2], VV[WV[52]] = function(...XV) {
+             return uV(XV[WV[12]] = WV[0], XV[WV[15]] = []), (XV[WV[2]] === WV[0] || XV[WV[2]] >= WV[9]) && VV[WV[4]](XV[WV[15]], [], XV[WV[2]], WV[2]), XV[WV[15]]
+ ... (24 more added lines; see GitHub link above)
```

#### 786. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6438` → after: `L6645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6645) · [Before (L6438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6438)

```diff
-                 aF(FF[MF[31]] += FF[MF[6]] * MF[32], FF[MF[33]] |= FF[MF[31]] << FF[MF[34]], FF[MF[34]] += (FF[MF[31]] & MF[35]) > MF[36] ? MF[37] : MF[38]);
+                 uV(IV += gV * WV[33], pV |= IV << fV, fV += (IV & WV[36]) > WV[37] ? WV[38] : WV[39]);
```

#### 787. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6440-L6443` → after: `L6647-L6652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6647-L6652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6647-L6652) · [Before (L6440-L6443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6440-L6443)

```diff
-                   aF(FF[MF[17]].push(FF[MF[33]] & MF[11]), FF[MF[33]] >>= MF[3], FF[MF[34]] -= MF[3])
-                 } while (FF[MF[34]] > MF[7]);
-                 FF[MF[31]] = -MF[2]
-               } return FF[MF[31]] > -MF[2] && FF[MF[17]].push((FF[MF[33]] | FF[MF[31]] << FF[MF[34]]) & MF[11]), LF(FF[MF[17]])
+                   uV(tV.push(pV & WV[11]), pV >>= WV[10], fV -= WV[10])
+                 } while (fV > WV[24]);
+                 IV = -WV[0]
+               }
+           }
+           return IV > -WV[0] && tV.push((pV | IV << fV) & WV[11]), aV(tV)
```

#### 788. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6446-L6447` → after: `L6655-L6656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6655-L6656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6655-L6656) · [Before (L6446-L6447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6446-L6447)

```diff
-         function jF(...jF) {
-           return jF[MF[12]] = MF[2], typeof DF[jF[MF[1]]] === MF[18] ? DF[jF[MF[1]]] = FF(hF[jF[MF[1]]]) : DF[jF[MF[1]]]
+         function XV(XV) {
+           return typeof YV[XV] === WV[16] ? YV[XV] = VV(UV[XV]) : YV[XV]
```

#### 789. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6451-L6475` → after: `L6660-L6680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6660-L6680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6660-L6680) · [Before (L6451-L6475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6451-L6475)

```diff
-           aF(FF[MF[12]] = MF[1], FF[MF[21]] = function(FF) {
-             var jF, pF, HF, oF, vF, WF, tF, KF, zF, CF, qF = FF.length;
-             if (qF < MF[14]) return MF[1];
-             if (aF(jF = Math.max(...FF), pF = Math.min(...FF)), jF === pF) return MF[1];
-             for (aF(HF = Array(qF - MF[2]).fill(Number.MAX_SAFE_INTEGER), oF = Array(qF - MF[2]).fill(Number.MIN_SAFE_INTEGER), vF = Math.ceil((jF - pF) / (qF - MF[2])), WF = MF[1]), tF = MF[1]; tF < qF; tF++) FF[tF] !== pF && FF[tF] !== jF && aF(WF = Math.floor((FF[tF] - pF) / v … [truncated]
-             for (aF(KF = Number.MIN_SAFE_INTEGER, zF = pF), CF = MF[1]; CF < qF - MF[2]; CF++) HF[CF] === Number.MAX_SAFE_INTEGER && oF[CF] === Number.MIN_SAFE_INTEGER || aF(KF = Math.max(KF, HF[CF] - zF), zF = oF[CF]);
-             return KF = Math.max(KF, jF - zF)
-           }, console.log(FF[MF[21]]))
-         }
-         jF(104) + MF[30] in fF && pF();
-         let HF = MF[56];
-         aF(setInterval((() => {
-           if (!HF && (0, WF[MF[40]])()) {
-             function FF(...FF) {
-               for (aF(FF[MF[12]] = MF[2], FF[-MF[43]] = 'sAP?Q9_wu%b$TLIWOjBZ4~|<v>53x7^,&.+y(*82]}6=)#`z/0@[:1!{Nt;nlFVHYCDfEhRGirpkKSoJXMaUqcgdem"', FF[MF[39]] = "" + (FF[MF[1]] || ""), FF[-MF[42]] = FF[MF[39]].length, FF[-MF[45]] = [], FF[-MF[44]] = MF[1], FF[MF[23]] = MF[1],  … [truncated]
-                 if (FF[MF[6]] = FF[-MF[43]].indexOf(FF[MF[39]][FF[-MF[41]]]), FF[MF[6]] !== -MF[2])
- ... (9 more removed lines; see GitHub link above)
+           uV(VV[WV[12]] = WV[2], VV[WV[53]] = function(...XV) {
+             return XV[WV[12]] = WV[1], VV[-WV[34]]({}, XV[WV[2]], XV[WV[0]])
+           }, VV[-WV[34]] = function(...XV) {
+             if (uV(XV[WV[12]] = WV[28], XV[WV[28]] = {}), XV[WV[2]][XV[WV[0]] + XV[WV[1]]] !== WV[17]) return XV[WV[2]][XV[WV[0]] + XV[WV[1]]];
+             if (XV[WV[0]] === XV[WV[1]]) return WV[47];
+             for (XV[WV[13]] = WV[2]; XV[WV[13]] < XV[WV[0]].length; XV[WV[13]]++) XV[WV[28]][XV[WV[0]][XV[WV[13]]]] === WV[17] && (XV[WV[28]][XV[WV[0]][XV[WV[13]]]] = WV[2]), XV[WV[28]][XV[WV[1]][XV[WV[13]]]] === WV[17] && (XV[WV[28]][XV[WV[1]][XV[WV[13]]]] = WV[2]), uV(XV[WV[28] … [truncated]
+             for (XV[WV[42]] in XV[WV[28]])
+               if (XV[WV[28]][XV[WV[42]]] !== WV[2]) return XV[WV[2]][XV[WV[0]] + XV[WV[1]]] = WV[45], WV[45];
+             for (XV[WV[49]] = WV[0]; XV[WV[49]] < XV[WV[0]].length; XV[WV[49]]++)
+               if (VV[-WV[34]](XV[WV[2]], XV[WV[0]].substr(WV[2], XV[WV[49]]), XV[WV[1]].substr(WV[2], XV[WV[49]])) && VV[-WV[34]](XV[WV[2]], XV[WV[0]].substr(XV[WV[49]]), XV[WV[1]].substr(XV[WV[49]])) || VV[-WV[34]](XV[WV[2]], XV[WV[0]].substr(WV[2], XV[WV[49]]), XV[WV[1]].substr … [truncated]
+             return XV[WV[2]][XV[WV[0]] + XV[WV[1]]] = WV[45], WV[45]
+           }, console.log(VV[WV[53]]))
+         }
+         XV(89) + "F" in zV && PV();
+         let tV = WV[45];
+         uV(setInterval(((...VV) => {
+ ... (5 more added lines; see GitHub link above)
```

#### 790. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6477-L6510` → after: `L6682-L6684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6682-L6684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6682-L6684) · [Before (L6477-L6510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6477-L6510)

```diff
-             function jF(...jF) {
-               return jF[MF[12]] = MF[2], typeof DF[jF[MF[1]]] === MF[18] ? DF[jF[MF[1]]] = FF(hF[jF[MF[1]]]) : DF[jF[MF[1]]]
-             }
-             let pF = null;
-             aF(HF = MF[46], (0, tF[jF(MF[4])])(zF.Di, pF))
-           }
-         }), 9968), (0, tF[jF(106) + jF(107)])(((...FF) => {
-           FF[MF[12]] = MF[1],
-             function(...FF) {
-               return FF[MF[12]] = MF[2], typeof DF[FF[MF[1]]] === MF[18] ? DF[FF[MF[1]]] = function(...FF) {
-                 for (aF(FF[MF[12]] = MF[2], FF[MF[2]] = '*E@XevD>WdoCbhL`1cB8n]3~lOx2+^Q/=RVjpAt&?Yygr.u(z}90JiwFNaK%kmU:6,4;T[qZ<5{sG!f#$_7SP)IH|"M', FF[MF[14]] = "" + (FF[MF[1]] || ""), FF[MF[15]] = FF[MF[14]].length, FF[MF[49]] = [], FF[MF[28]] = MF[1], FF[MF[48]] = MF[1], FF[ … [truncated]
-                   if (FF[MF[47]] = FF[MF[2]].indexOf(FF[MF[14]][FF[MF[3]]]), FF[MF[47]] !== -MF[2])
-                     if (FF[MF[40]] < MF[1]) FF[MF[40]] = FF[MF[47]];
-                     else {
-                       aF(FF[MF[40]] += FF[MF[47]] * MF[32], FF[MF[28]] |= FF[MF[40]] << FF[MF[48]], FF[MF[48]] += (FF[MF[40]] & MF[35]) > MF[36] ? MF[37] : MF[38]);
-                       do {
- ... (18 more removed lines; see GitHub link above)
+                 function tV(VV, XV) {
+                   return gV(SV(cV(VV), cV(XV)))
+                 }
```

#### 791. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6512-L6528` → after: `L6686-L6688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6686-L6688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6686-L6688) · [Before (L6512-L6528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6512-L6528)

```diff
-               function pF(...FF) {
-                 return FF[MF[12]] = MF[2], typeof DF[FF[MF[1]]] === MF[18] ? DF[FF[MF[1]]] = jF(hF[FF[MF[1]]]) : DF[FF[MF[1]]]
-               }
-               throw FF[MF[12]] = MF[1], new Error(pF(109))
-             }) => {
-               function jF(...FF) {
-                 for (aF(FF[MF[12]] = MF[2], FF[MF[5]] = 'W6MRcbfUAqH8&?p5.nr}`sFZ>B$h0:u]2%ltQGgzVmovEN/({jx4K[|iC+OS*X=,9!L~PT1;Dd)@eI3^yak"_w7#JY<', FF[MF[21]] = "" + (FF[MF[1]] || ""), FF[MF[15]] = FF[MF[21]].length, FF[-MF[55]] = [], FF[MF[28]] = MF[1], FF[MF[23]] = MF[1], FF … [truncated]
-                   if (FF[MF[47]] = FF[MF[5]].indexOf(FF[MF[21]][FF[-MF[54]]]), FF[MF[47]] !== -MF[2])
-                     if (FF[MF[7]] < MF[1]) FF[MF[7]] = FF[MF[47]];
-                     else {
-                       aF(FF[MF[7]] += FF[MF[47]] * MF[32], FF[MF[28]] |= FF[MF[7]] << FF[MF[23]], FF[MF[23]] += (FF[MF[7]] & MF[35]) > MF[36] ? MF[37] : MF[38]);
-                       do {
-                         aF(FF[-MF[55]].push(FF[MF[28]] & MF[11]), FF[MF[28]] >>= MF[3], FF[MF[23]] -= MF[3])
-                       } while (FF[MF[23]] > MF[7]);
-                       FF[MF[7]] = -MF[2]
-                     } return FF[MF[7]] > -MF[2] && FF[-MF[55]].push((FF[MF[28]] | FF[MF[7]] << FF[MF[23]]) & MF[11]), LF(FF[-MF[55]])
- ... (1 more removed lines; see GitHub link above)
+                 function pV(...VV) {
+                   return VV[WV[12]] = WV[1], jV(SV(cV(VV[WV[2]]), cV(VV[WV[0]])))
+                 }
```

#### 792. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6540-L6549` → after: `L6691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6691) · [Before (L6540-L6549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6540-L6549)

```diff
-                   for (aF(FF[MF[12]] = MF[2], FF[MF[57]] = '7GgPTRjAkibDXHEtnUBMLcYmoraplZseCJIWSKdqhFOVQ)~fN4^5}&%.=8:{x]?_w@|*3z9;`y16+<$2#/v>["(0u,!', FF[MF[14]] = "" + (FF[MF[1]] || ""), FF[MF[15]] = FF[MF[14]].length, FF[MF[58]] = [], FF[MF[28]] = MF[1], FF[MF[9]] = MF[1], F … [truncated]
-                     if (FF[MF[47]] = FF[MF[57]].indexOf(FF[MF[14]][FF[MF[30]]]), FF[MF[47]] !== -MF[2])
-                       if (FF[MF[7]] < MF[1]) FF[MF[7]] = FF[MF[47]];
-                       else {
-                         aF(FF[MF[7]] += FF[MF[47]] * MF[32], FF[MF[28]] |= FF[MF[7]] << FF[MF[9]], FF[MF[9]] += (FF[MF[7]] & MF[35]) > MF[36] ? MF[37] : MF[38]);
-                         do {
-                           aF(FF[MF[58]].push(FF[MF[28]] & MF[11]), FF[MF[28]] >>= MF[3], FF[MF[9]] -= MF[3])
-                         } while (FF[MF[9]] > MF[7]);
-                         FF[MF[7]] = -MF[2]
-                       } return FF[MF[7]] > -MF[2] && FF[MF[58]].push((FF[MF[28]] | FF[MF[7]] << FF[MF[9]]) & MF[11]), LF(FF[MF[58]])
+                   return VV[WV[12]] = WV[28], ZV(SV(cV(VV[WV[2]]), cV(VV[WV[0]])), VV[WV[1]])
```

#### 793. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6553` → after: `L6695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6695) · [Before (L6553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6553)

```diff
-                   return FF[MF[12]] = MF[2], typeof DF[FF[MF[1]]] === MF[18] ? DF[FF[MF[1]]] = HF(hF[FF[MF[1]]]) : DF[FF[MF[1]]]
+                   return VV[WV[12]] = WV[0], kV(EV(bV(VV[WV[2]]), VV[WV[2]].length * WV[10]))
```

#### 794. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6697-L6698` → after: `L6699-L6710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6699-L6710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6699-L6710) · [Before (L6697-L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6697-L6698)

```diff
-                   return FF[MF[12]] = MF[14], WF(oF(tF(FF[MF[1]]), tF(FF[MF[2]])))
-                 }
+                   function XV(...VV) {
+                     for (uV(VV[WV[12]] = WV[0], VV[WV[15]] = 'gDJ?kXdVGojqbpItSnOELhHKlZAiQsMFYCWcrT3#BRmeaf%P{UN6$9~^4[>u"}:/y|1.5;2`,w!<0*+&_(7vx=]@)z8', VV[WV[1]] = "" + (VV[WV[2]] || ""), VV[WV[28]] = VV[WV[1]].length, VV[WV[9]] = [], VV[WV[58]] = WV[2], VV[WV[8]] = WV[2], VV … [truncated]
+                       if (VV[-WV[38]] = VV[WV[15]].indexOf(VV[WV[1]][VV[WV[57]]]), VV[-WV[38]] !== -WV[0])
+                         if (VV[WV[24]] < WV[2]) VV[WV[24]] = VV[-WV[38]];
+                         else {
+                           uV(VV[WV[24]] += VV[-WV[38]] * WV[33], VV[WV[58]] |= VV[WV[24]] << VV[WV[8]], VV[WV[8]] += (VV[WV[24]] & WV[36]) > WV[37] ? WV[38] : WV[39]);
+                           do {
+                             uV(VV[WV[9]].push(VV[WV[58]] & WV[11]), VV[WV[58]] >>= WV[10], VV[WV[8]] -= WV[10])
+                           } while (VV[WV[8]] > WV[24]);
+                           VV[WV[24]] = -WV[0]
+                         } return VV[WV[24]] > -WV[0] && VV[WV[9]].push((VV[WV[58]] | VV[WV[24]] << VV[WV[8]]) & WV[11]), aV(VV[WV[9]])
+                   }
```

#### 795. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6700-L6712` → after: `L6712-L6719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6712-L6719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6712-L6719) · [Before (L6700-L6712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6700-L6712)

```diff
-                 function HF(...FF) {
-                   return FF[MF[12]] = MF[15],
-                     function(...FF) {
-                       var jF, pF, HF, oF;
-                       for (aF(FF[MF[12]] = MF[14], FF[MF[78]] = FF[MF[2]].length, FF[-MF[55]] = Array()), FF[MF[17]] = Array(Math.ceil(FF[MF[1]].length / MF[14])), jF = MF[1]; jF < FF[MF[17]].length; jF++) FF[MF[17]][jF] = FF[MF[1]].charCodeAt(jF * MF[14]) << MF[3] | FF[MF[1]].ch … [truncated]
-                       for (; FF[MF[17]].length > MF[1];) {
-                         for (aF(oF = Array(), HF = MF[1]), jF = MF[1]; jF < FF[MF[17]].length; jF++) aF(HF = (HF << MF[65]) + FF[MF[17]][jF], pF = Math.floor(HF / FF[MF[78]]), HF -= pF * FF[MF[78]]), (oF.length > MF[1] || pF > MF[1]) && (oF[oF.length] = pF);
-                         aF(FF[-MF[55]][FF[-MF[55]].length] = HF, FF[MF[17]] = oF)
-                       }
-                       for (FF[-MF[79]] = "", jF = FF[-MF[55]].length - MF[2]; jF >= MF[1]; jF--) FF[-MF[79]] += FF[MF[2]].charAt(FF[-MF[55]][jF]);
-                       for (FF[MF[23]] = Math.ceil(FF[MF[1]].length * MF[3] / (Math.log(FF[MF[2]].length) / Math.log(MF[14]))), jF = FF[-MF[79]].length; jF < FF[MF[23]]; jF++) FF[-MF[79]] = FF[MF[2]][MF[1]] + FF[-MF[79]];
-                       return FF[-MF[79]]
-                     }(oF(tF(FF[MF[1]]), tF(FF[MF[2]])), FF[MF[14]])
+                   function PV(...VV) {
+                     return VV[WV[12]] = WV[0], typeof YV[VV[WV[2]]] === WV[16] ? YV[VV[WV[2]]] = XV(UV[VV[WV[2]]]) : YV[VV[WV[2]]]
+                   }
+                   VV[WV[12]] = WV[1], VV[WV[1]] = bV(VV[WV[2]]), VV[WV[1]].length > WV[34] && (VV[WV[1]] = EV(VV[WV[1]], VV[WV[2]].length * WV[10]));
+                   var tV = Array(WV[34]),
+                     pV = Array(WV[34]);
+                   for (VV[WV[28]] = WV[2]; VV[WV[28]] < WV[34]; VV[WV[28]]++) uV(tV[VV[WV[28]]] = 909522486 ^ VV[WV[1]][VV[WV[28]]], pV[VV[WV[28]]] = 1549556828 ^ VV[WV[1]][VV[WV[28]]]);
+                   return VV[WV[9]] = EV(tV.concat(bV(VV[WV[0]])), WV[60] + VV[WV[0]].length * WV[10]), kV(EV(pV.concat(VV[WV[9]]), iV(PV(99) + WV[59], WV[60], 256)))
```

#### 796. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6716-L6721` → after: `L6723-L6734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6723-L6734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6723-L6734) · [Before (L6716-L6721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6716-L6721)

```diff
-                   aF(FF[MF[12]] = MF[14], FF[MF[5]] = KF(FF[MF[1]])), FF[MF[5]].length > MF[65] && (FF[MF[5]] = JF(FF[MF[5]], FF[MF[1]].length * MF[3]));
-                   var pF = Array(MF[65]),
-                     HF = Array(MF[65]);
-                   for (FF[MF[21]] = MF[1]; FF[MF[21]] < MF[65]; FF[MF[21]]++) aF(pF[FF[MF[21]]] = 909522486 ^ FF[MF[5]][FF[MF[21]]], HF[FF[MF[21]]] = 1549556828 ^ FF[MF[5]][FF[MF[21]]]);
-                   return FF[MF[17]] = JF(pF.concat(KF(FF[MF[2]])), MF[67] + FF[MF[2]].length * MF[3]), zF(JF(HF.concat(FF[MF[17]]), xF(jF(126) + MF[66], MF[67], MF[68])))
-                 }
+                   function tV(...VV) {
+                     for (uV(VV[WV[12]] = WV[0], VV[WV[0]] = 'knEoGVi:7)}]9aAh*&jdNp>3Z0HuY=IB!x^s~vf5T,4t2?FyRLl`|M6C;"b{m%$XKPSU#DecJ(WQwOgz@r18+[.<_/q', VV[WV[1]] = "" + (VV[WV[2]] || ""), VV[WV[28]] = VV[WV[1]].length, VV[WV[9]] = [], VV[WV[42]] = WV[2], VV[WV[8]] = WV[2], VV[ … [truncated]
+                       if (VV[-WV[61]] = VV[WV[0]].indexOf(VV[WV[1]][VV[WV[30]]]), VV[-WV[61]] !== -WV[0])
+                         if (VV[WV[6]] < WV[2]) VV[WV[6]] = VV[-WV[61]];
+                         else {
+                           uV(VV[WV[6]] += VV[-WV[61]] * WV[33], VV[WV[42]] |= VV[WV[6]] << VV[WV[8]], VV[WV[8]] += (VV[WV[6]] & WV[36]) > WV[37] ? WV[38] : WV[39]);
+                           do {
+                             uV(VV[WV[9]].push(VV[WV[42]] & WV[11]), VV[WV[42]] >>= WV[10], VV[WV[8]] -= WV[10])
+                           } while (VV[WV[8]] > WV[24]);
+                           VV[WV[6]] = -WV[0]
+                         } return VV[WV[6]] > -WV[0] && VV[WV[9]].push((VV[WV[42]] | VV[WV[6]] << VV[WV[8]]) & WV[11]), aV(VV[WV[9]])
+                   }
```

#### 797. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6725-L6736` → after: `L6737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6737) · [Before (L6725-L6736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6725-L6736)

```diff
-                     return FF[MF[12]] = MF[2], typeof DF[FF[MF[1]]] === MF[18] ? DF[FF[MF[1]]] = function(...FF) {
-                       for (aF(FF[MF[12]] = MF[2], FF[MF[2]] = 'CNzDLS/suhe`$dW5X}pM*?(:A7P.0tR2,IfKEcnBU)vgxk~Qqolb%"1GO3Vi8|H+<6JYrTjaZm#>&=w!^;{9[4_@]yF', FF[-MF[69]] = "" + (FF[MF[1]] || ""), FF[MF[15]] = FF[-MF[69]].length, FF[MF[17]] = [], FF[MF[8]] = MF[1], FF[-MF[70]] = MF … [truncated]
-                         if (FF[MF[6]] = FF[MF[2]].indexOf(FF[-MF[69]][FF[-MF[71]]]), FF[MF[6]] !== -MF[2])
-                           if (FF[-MF[2]] < MF[1]) FF[-MF[2]] = FF[MF[6]];
-                           else {
-                             aF(FF[-MF[2]] += FF[MF[6]] * MF[32], FF[MF[8]] |= FF[-MF[2]] << FF[-MF[70]], FF[-MF[70]] += (FF[-MF[2]] & MF[35]) > MF[36] ? MF[37] : MF[38]);
-                             do {
-                               aF(FF[MF[17]].push(FF[MF[8]] & MF[11]), FF[MF[8]] >>= MF[3], FF[-MF[70]] -= MF[3])
-                             } while (FF[-MF[70]] > MF[7]);
-                             FF[-MF[2]] = -MF[2]
-                           } return FF[-MF[2]] > -MF[2] && FF[MF[17]].push((FF[MF[8]] | FF[-MF[2]] << FF[-MF[70]]) & MF[11]), LF(FF[MF[17]])
-                     }(hF[FF[MF[1]]]) : DF[FF[MF[1]]]
+                     return VV[WV[12]] = WV[0], typeof YV[VV[WV[2]]] === WV[16] ? YV[VV[WV[2]]] = tV(UV[VV[WV[2]]]) : YV[VV[WV[2]]]
```

#### 798. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6738` → after: `L6739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6739) · [Before (L6738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6738)

```diff
-                   pF[MF[12]] = MF[2];
+                   PV[WV[12]] = WV[0];
```

#### 799. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6740` → after: `L6741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6741) · [Before (L6740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6740)

```diff
-                     FF[MF[21]]
+                     VV[-WV[33]]
```

#### 800. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6742` → after: `L6743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6743) · [Before (L6742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6742)

```diff
-                     FF[MF[21]] = MF[1]
+                     VV[-WV[33]] = WV[2]
```

#### 801. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6744-L6745` → after: `L6745-L6746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6745-L6746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6745-L6746) · [Before (L6744-L6745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6744-L6745)

```diff
-                   for (aF(pF[MF[5]] = FF[MF[21]] ? jF(MF[72]) + oF(MF[73]) + oF(MF[80]) : oF(130) + oF(131) + oF(MF[64]), pF[MF[21]] = "", pF[MF[60]] = MF[19]), pF[-MF[74]] = MF[1]; pF[-MF[74]] < pF[MF[1]].length; pF[-MF[74]]++) aF(pF[MF[60]] = pF[MF[1]].charCodeAt(pF[-MF[74]]),  … [truncated]
-                   return pF[MF[21]]
+                   for (uV(PV[WV[15]] = VV[-WV[33]] ? XV(100) + pV(WV[70]) + pV(WV[91]) : pV(WV[67]) + pV(104) + pV(WV[102]), PV[WV[13]] = "", PV[WV[28]] = WV[17]), PV[WV[14]] = WV[2]; PV[WV[14]] < PV[WV[2]].length; PV[WV[14]]++) uV(PV[WV[28]] = PV[WV[2]].charCodeAt(PV[WV[14]]), P … [truncated]
+                   return PV[WV[13]]
```

#### 802. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6750-L6761` → after: `L6751-L6764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6751-L6764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6751-L6764) · [Before (L6750-L6761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6750-L6761)

```diff
-                     return FF[MF[12]] = MF[2], typeof DF[FF[MF[1]]] === MF[18] ? DF[FF[MF[1]]] = function(...FF) {
-                       for (aF(FF[MF[12]] = MF[2], FF[MF[2]] = 'MTUPWjVzt<vu4%A`kG93B]Y~#[H^)8{6|/m$!cyb=hf;}Jdq>1"r&O0S*nw?F_I+s7lxR2.@Qo(5,i:NXECeKgaLZDp', FF[MF[21]] = "" + (FF[MF[1]] || ""), FF[MF[15]] = FF[MF[21]].length, FF[MF[76]] = [], FF[MF[8]] = MF[1], FF[MF[9]] = MF[1], … [truncated]
-                         if (FF[MF[6]] = FF[MF[2]].indexOf(FF[MF[21]][FF[MF[3]]]), FF[MF[6]] !== -MF[2])
-                           if (FF[MF[40]] < MF[1]) FF[MF[40]] = FF[MF[6]];
-                           else {
-                             aF(FF[MF[40]] += FF[MF[6]] * MF[32], FF[MF[8]] |= FF[MF[40]] << FF[MF[9]], FF[MF[9]] += (FF[MF[40]] & MF[35]) > MF[36] ? MF[37] : MF[38]);
-                             do {
-                               aF(FF[MF[76]].push(FF[MF[8]] & MF[11]), FF[MF[8]] >>= MF[3], FF[MF[9]] -= MF[3])
-                             } while (FF[MF[9]] > MF[7]);
-                             FF[MF[40]] = -MF[2]
-                           } return FF[MF[40]] > -MF[2] && FF[MF[76]].push((FF[MF[8]] | FF[MF[40]] << FF[MF[9]]) & MF[11]), LF(FF[MF[76]])
-                     }(hF[FF[MF[1]]]) : DF[FF[MF[1]]]
+                     for (uV(VV[WV[12]] = WV[0], VV[-WV[28]] = 'wDOns@E`u.|_+S"q#;NR(t]Hgd&L$^e3GKmrM!)<Cz:lFic{%fyIovW7h>jkY2a[TP148B69,}X=QZx~*?0bA5V/UpJ', VV[WV[1]] = "" + (VV[WV[2]] || ""), VV[WV[4]] = VV[WV[1]].length, VV[-WV[64]] = [], VV[WV[49]] = WV[2], VV[WV[22]] = WV[2], … [truncated]
+                       if (VV[WV[63]] = VV[-WV[28]].indexOf(VV[WV[1]][VV[WV[10]]]), VV[WV[63]] !== -WV[0])
+                         if (VV[WV[24]] < WV[2]) VV[WV[24]] = VV[WV[63]];
+                         else {
+                           uV(VV[WV[24]] += VV[WV[63]] * WV[33], VV[WV[49]] |= VV[WV[24]] << VV[WV[22]], VV[WV[22]] += (VV[WV[24]] & WV[36]) > WV[37] ? WV[38] : WV[39]);
+                           do {
+                             uV(VV[-WV[64]].push(VV[WV[49]] & WV[11]), VV[WV[49]] >>= WV[10], VV[WV[22]] -= WV[10])
+                           } while (VV[WV[22]] > WV[24]);
+                           VV[WV[24]] = -WV[0]
+                         } return VV[WV[24]] > -WV[0] && VV[-WV[64]].push((VV[WV[49]] | VV[WV[24]] << VV[WV[22]]) & WV[11]), aV(VV[-WV[64]])
+                   }
+ 
+                   function pV(...VV) {
+                     return VV[WV[12]] = WV[0], typeof YV[VV[WV[2]]] === WV[16] ? YV[VV[WV[2]]] = tV(UV[VV[WV[2]]]) : YV[VV[WV[2]]]
```

#### 803. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6763` → after: `L6766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6766) · [Before (L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6763)

```diff
-                   jF[MF[12]] = MF[2];
+                   PV[WV[12]] = WV[0];
```

#### 804. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6765` → after: `L6768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6768) · [Before (L6765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6765)

```diff
-                     FF[MF[60]]
+                     VV[WV[0]]
```

#### 805. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6767` → after: `L6770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6770) · [Before (L6767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6767)

```diff
-                     FF[MF[60]] = ""
+                     VV[WV[0]] = ""
```

#### 806. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6769-L6771` → after: `L6772-L6774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6772-L6774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6772-L6774) · [Before (L6769-L6771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6769-L6771)

```diff
-                   for (aF(jF[MF[5]] = pF(133) + pF(134) + pF(135) + "/", jF[MF[77]] = "", jF[MF[60]] = jF[MF[1]].length), jF[MF[49]] = MF[1]; jF[MF[49]] < jF[MF[60]]; jF[MF[49]] += MF[15])
-                     for (jF[MF[8]] = jF[MF[1]].charCodeAt(jF[MF[49]]) << MF[65] | (jF[MF[49]] + MF[2] < jF[MF[60]] ? jF[MF[1]].charCodeAt(jF[MF[49]] + MF[2]) << MF[3] : MF[1]) | (jF[MF[49]] + MF[14] < jF[MF[60]] ? jF[MF[1]].charCodeAt(jF[MF[49]] + MF[14]) : MF[1]), jF[MF[23]] = M … [truncated]
-                   return jF[MF[77]]
+                   for (uV(PV[-WV[65]] = XV(106) + pV(107) + pV(WV[52]) + WV[96], PV[WV[1]] = "", PV[WV[28]] = PV[WV[2]].length), PV[WV[9]] = WV[2]; PV[WV[9]] < PV[WV[28]]; PV[WV[9]] += WV[28])
+                     for (PV[WV[42]] = PV[WV[2]].charCodeAt(PV[WV[9]]) << WV[34] | (PV[WV[9]] + WV[0] < PV[WV[28]] ? PV[WV[2]].charCodeAt(PV[WV[9]] + WV[0]) << WV[10] : WV[2]) | (PV[WV[9]] + WV[1] < PV[WV[28]] ? PV[WV[2]].charCodeAt(PV[WV[9]] + WV[1]) : WV[2]), PV[WV[22]] = WV[2]; … [truncated]
+                   return PV[WV[1]]
```

#### 807. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6775-L6777` → after: `L6778-L6786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6778-L6786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6778-L6786) · [Before (L6775-L6777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6775-L6777)

```diff
-                   var jF, pF;
-                   for (aF(FF[MF[12]] = MF[2], FF[MF[5]] = "", FF[MF[80]] = -MF[2]); ++FF[MF[80]] < FF[MF[1]].length;) aF(jF = FF[MF[1]].charCodeAt(FF[MF[80]]), pF = FF[MF[80]] + MF[2] < FF[MF[1]].length ? FF[MF[1]].charCodeAt(FF[MF[80]] + MF[2]) : MF[1]), 55296 <= jF && jF <= 563 … [truncated]
-                   return FF[MF[5]]
+                   var XV, PV, tV, pV;
+                   for (uV(VV[WV[12]] = WV[1], VV[-WV[66]] = VV[WV[0]].length, VV[-WV[67]] = Array()), VV[WV[68]] = Array(Math.ceil(VV[WV[2]].length / WV[1])), XV = WV[2]; XV < VV[WV[68]].length; XV++) VV[WV[68]][XV] = VV[WV[2]].charCodeAt(XV * WV[1]) << WV[10] | VV[WV[2]].charCod … [truncated]
+                   for (; VV[WV[68]].length > WV[2];) {
+                     for (uV(pV = Array(), tV = WV[2]), XV = WV[2]; XV < VV[WV[68]].length; XV++) uV(tV = (tV << WV[34]) + VV[WV[68]][XV], PV = Math.floor(tV / VV[-WV[66]]), tV -= PV * VV[-WV[66]]), (pV.length > WV[2] || PV > WV[2]) && (pV[pV.length] = PV);
+                     uV(VV[-WV[67]][VV[-WV[67]].length] = tV, VV[WV[68]] = pV)
+                   }
+                   for (VV[WV[69]] = "", XV = VV[-WV[67]].length - WV[0]; XV >= WV[2]; XV--) VV[WV[69]] += VV[WV[0]].charAt(VV[-WV[67]][XV]);
+                   for (VV[WV[49]] = Math.ceil(VV[WV[2]].length * WV[10] / (Math.log(VV[WV[0]].length) / Math.log(WV[1]))), XV = VV[WV[69]].length; XV < VV[WV[49]]; XV++) VV[WV[69]] = VV[WV[0]][WV[2]] + VV[WV[69]];
+                   return VV[WV[69]]
```

#### 808. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6781-L6783` → after: `L6790-L6792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6790-L6792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6790-L6792) · [Before (L6781-L6783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6781-L6783)

```diff
-                   for (aF(FF[MF[12]] = MF[2], FF[MF[85]] = Array(FF[MF[1]].length >> MF[14])), FF[MF[21]] = MF[1]; FF[MF[21]] < FF[MF[85]].length; FF[MF[21]]++) FF[MF[85]][FF[MF[21]]] = MF[1];
-                   for (FF[MF[21]] = MF[1]; FF[MF[21]] < FF[MF[1]].length * MF[3]; FF[MF[21]] += MF[3]) FF[MF[85]][FF[MF[21]] >> MF[28]] |= (FF[MF[1]].charCodeAt(FF[MF[21]] / MF[3]) & MF[11]) << MF[87] - FF[MF[21]] % MF[86];
-                   return FF[MF[85]]
+                   var XV, PV;
+                   for (uV(VV[WV[12]] = WV[0], VV[WV[0]] = "", VV[-WV[70]] = -WV[0]); ++VV[-WV[70]] < VV[WV[2]].length;) uV(XV = VV[WV[2]].charCodeAt(VV[-WV[70]]), PV = VV[-WV[70]] + WV[0] < VV[WV[2]].length ? VV[WV[2]].charCodeAt(VV[-WV[70]] + WV[0]) : WV[2]), 55296 <= XV && XV < … [truncated]
+                   return VV[WV[0]]
```

#### 809. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6787-L6788` → after: `L6796-L6798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6796-L6798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6796-L6798) · [Before (L6787-L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6787-L6788)

```diff
-                   for (aF(FF[MF[12]] = MF[2], FF[MF[5]] = ""), FF[MF[21]] = MF[1]; FF[MF[21]] < FF[MF[1]].length * MF[86]; FF[MF[21]] += MF[3]) FF[MF[5]] += String.fromCharCode(FF[MF[1]][FF[MF[21]] >> MF[28]] >>> MF[87] - FF[MF[21]] % MF[86] & MF[11]);
-                   return FF[MF[5]]
+                   for (uV(VV[WV[12]] = WV[0], VV[WV[15]] = Array(VV[WV[2]].length >> WV[1])), VV[WV[1]] = WV[2]; VV[WV[1]] < VV[WV[15]].length; VV[WV[1]]++) VV[WV[15]][VV[WV[1]]] = WV[2];
+                   for (VV[WV[1]] = WV[2]; VV[WV[1]] < VV[WV[2]].length * WV[10]; VV[WV[1]] += WV[10]) VV[WV[15]][VV[WV[1]] >> WV[42]] |= (VV[WV[2]].charCodeAt(VV[WV[1]] / WV[10]) & WV[11]) << WV[82] - VV[WV[1]] % WV[80];
+                   return VV[WV[15]]
```

#### 810. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6792` → after: `L6802-L6803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6802-L6803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6802-L6803) · [Before (L6792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6792)

```diff
-                   return FF[MF[12]] = MF[14], FF[MF[1]] >>> FF[MF[2]] | FF[MF[1]] << MF[86] - FF[MF[2]]
+                   for (uV(VV[WV[12]] = WV[0], VV[-WV[81]] = ""), VV[WV[79]] = WV[2]; VV[WV[79]] < VV[WV[2]].length * WV[80]; VV[WV[79]] += WV[10]) VV[-WV[81]] += String.fromCharCode(VV[WV[2]][VV[WV[79]] >> WV[42]] >>> WV[82] - VV[WV[79]] % WV[80] & WV[11]);
+                   return VV[-WV[81]]
```

#### 811. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6796` → after: `L6807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6807) · [Before (L6796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6796)

```diff
-                   return FF[MF[12]] = MF[14], FF[MF[1]] >>> FF[MF[2]]
+                   return VV[WV[12]] = WV[1], VV[WV[2]] >>> VV[WV[0]] | VV[WV[2]] << WV[80] - VV[WV[0]]
```

#### 812. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6800` → after: `L6811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6811) · [Before (L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6800)

```diff
-                   return FF[MF[12]] = MF[15], FF[MF[1]] & FF[MF[2]] ^ ~FF[MF[1]] & FF[MF[14]]
+                   return VV[WV[12]] = WV[1], VV[WV[2]] >>> VV[WV[0]]
```

#### 813. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6804` → after: `L6815-L6819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6815-L6819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6815-L6819) · [Before (L6804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6804)

```diff
-                   return FF[MF[12]] = MF[15], FF[MF[1]] & FF[MF[2]] ^ FF[MF[1]] & FF[MF[14]] ^ FF[MF[2]] & FF[MF[14]]
+                   return VV[WV[12]] = WV[28], VV[WV[2]] & VV[WV[0]] ^ ~VV[WV[2]] & VV[WV[1]]
+                 }
+ 
+                 function nV(VV, XV, PV) {
+                   return VV & XV ^ VV & PV ^ XV & PV
```

#### 814. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6808` → after: `L6823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6823) · [Before (L6808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6808)

```diff
-                   return CF(FF, MF[14]) ^ CF(FF, MF[37]) ^ CF(FF, 22)
+                   return LV(VV, WV[1]) ^ LV(VV, WV[38]) ^ LV(VV, 22)
```

#### 815. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6812` → after: `L6827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6827) · [Before (L6812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6812)

```diff
-                   return FF[MF[12]] = MF[2], CF(FF[MF[1]], MF[23]) ^ CF(FF[MF[1]], 11) ^ CF(FF[MF[1]], 25)
+                   return VV[WV[12]] = WV[0], LV(VV[WV[2]], WV[22]) ^ LV(VV[WV[2]], WV[108]) ^ LV(VV[WV[2]], WV[81])
```

#### 816. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6815-L6816` → after: `L6830-L6831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6830-L6831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6830-L6831) · [Before (L6815-L6816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6815-L6816)

```diff
-                 function ZF(FF) {
-                   return CF(FF, MF[7]) ^ CF(FF, MF[83]) ^ qF(FF, MF[15])
+                 function CV(...VV) {
+                   return VV[WV[12]] = WV[0], LV(VV[WV[2]], WV[24]) ^ LV(VV[WV[2]], WV[75]) ^ TV(VV[WV[2]], WV[28])
```

#### 817. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6820` → after: `L6835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6835) · [Before (L6820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6820)

```diff
-                   return FF[MF[12]] = MF[2], CF(FF[MF[1]], 17) ^ CF(FF[MF[1]], MF[89]) ^ qF(FF[MF[1]], MF[88])
+                   return VV[WV[12]] = WV[0], LV(VV[WV[2]], 17) ^ LV(VV[WV[2]], WV[84]) ^ TV(VV[WV[2]], WV[83])
```

#### 818. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6825-L6827` → after: `L6840-L6842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6840-L6842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6840-L6842) · [Before (L6825-L6827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6825-L6827)

```diff
-                   for (aF(jF[MF[12]] = MF[14], jF[-MF[91]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), jF[MF[55]] = new Array(MF[90])), aF(jF[MF[1]][jF[MF[2]] >> MF[28]] |= MF[73] << MF[87] - jF[MF[2]] % MF[86], j … [truncated]
-                     for (aF(pF = jF[-MF[91]][MF[1]], HF = jF[-MF[91]][MF[2]], oF = jF[-MF[91]][MF[14]], vF = jF[-MF[91]][MF[15]], WF = jF[-MF[91]][MF[17]], tF = jF[-MF[91]][MF[28]], KF = jF[-MF[91]][MF[23]], zF = jF[-MF[91]][MF[7]]), qF = MF[1]; qF < MF[90]; qF++) aF(jF[MF[55]][q … [truncated]
-                     aF(jF[-MF[91]][MF[1]] = RF(pF, jF[-MF[91]][MF[1]]), jF[-MF[91]][MF[2]] = RF(HF, jF[-MF[91]][MF[2]]), jF[-MF[91]][MF[14]] = RF(oF, jF[-MF[91]][MF[14]]), jF[-MF[91]][MF[15]] = RF(vF, jF[-MF[91]][MF[15]]), jF[-MF[91]][MF[17]] = RF(WF, jF[-MF[91]][MF[17]]), jF[-MF … [truncated]
+                   for (uV(XV[WV[12]] = WV[1], XV[WV[15]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), XV[WV[13]] = new Array(WV[85])), uV(XV[WV[2]][XV[WV[0]] >> WV[42]] |= WV[74] << WV[82] - XV[WV[0]] % WV[80], XV[ … [truncated]
+                     for (uV(PV = XV[WV[15]][WV[2]], tV = XV[WV[15]][WV[0]], pV = XV[WV[15]][WV[1]], fV = XV[WV[15]][WV[28]], IV = XV[WV[15]][WV[9]], SV = XV[WV[15]][WV[42]], gV = XV[WV[15]][WV[22]], jV = XV[WV[15]][WV[24]]), cV = WV[2]; cV < WV[85]; cV++) uV(cV < WV[34] ? XV[WV[1 … [truncated]
+                     uV(XV[WV[15]][WV[2]] = OV(PV, XV[WV[15]][WV[2]]), XV[WV[15]][WV[0]] = OV(tV, XV[WV[15]][WV[0]]), XV[WV[15]][WV[1]] = OV(pV, XV[WV[15]][WV[1]]), XV[WV[15]][WV[28]] = OV(fV, XV[WV[15]][WV[28]]), XV[WV[15]][WV[9]] = OV(IV, XV[WV[15]][WV[9]]), XV[WV[15]][WV[42]] = … [truncated]
```

#### 819. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6829` → after: `L6844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6844) · [Before (L6829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6829)

```diff
-                   return jF[-MF[91]]
+                   return XV[WV[15]]
```

#### 820. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6832-L6834` → after: `L6847-L6848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6847-L6848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6847-L6848) · [Before (L6832-L6834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6832-L6834)

```diff
-                 function RF(FF, jF) {
-                   var pF = (FF & MF[92]) + (jF & MF[92]);
-                   return (FF >> MF[65]) + (jF >> MF[65]) + (pF >> MF[65]) << MF[65] | pF & MF[92]
+                 function OV(...VV) {
+                   return uV(VV[WV[12]] = WV[1], VV[WV[15]] = (VV[WV[2]] & WV[86]) + (VV[WV[0]] & WV[86]), VV[-WV[87]] = (VV[WV[2]] >> WV[34]) + (VV[WV[0]] >> WV[34]) + (VV[WV[15]] >> WV[34])), VV[-WV[87]] << WV[34] | VV[WV[15]] & WV[86]
```

#### 821. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6836-L6841` → after: `L6850-L6851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6850-L6851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6850-L6851) · [Before (L6836-L6841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6836-L6841)

```diff
-                 return aF(FF[MF[12]] = MF[1], FF[MF[21]] = MF[1], FF[MF[60]] = ""), FF[MF[14]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -168 … [truncated]
-                   hex: function(...FF) {
-                     return FF[MF[12]] = MF[2], vF(function(...FF) {
-                       return FF[MF[12]] = MF[2], zF(JF(KF(FF[MF[1]]), FF[MF[1]].length * MF[3]))
-                     }(tF(FF[MF[1]])))
-                   },
+                 return uV(VV[WV[12]] = WV[2], VV[-WV[33]] = WV[2], VV[WV[0]] = ""), VV[WV[4]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680 … [truncated]
+                   hex: PV,
```

#### 822. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6844-L6846` → after: `L6854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6854) · [Before (L6844-L6846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6844-L6846)

```diff
-                   hex_hmac: function(...FF) {
-                     return FF[MF[12]] = MF[14], vF(oF(tF(FF[MF[1]]), tF(FF[MF[2]])))
-                   },
+                   hex_hmac: tV,
```

#### 823. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6850` → after: `L6858-L6940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6858-L6940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6858-L6940) · [Before (L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6850)

```diff
-               }(), console.log(FF[-MF[93]]))
+               }(), console.log(VV[WV[13]]))
+             }(), !tV && (WV[2], IV[WV[8]])()) {
+             function PV(...VV) {
+               for (uV(VV[WV[12]] = WV[0], VV[WV[15]] = '}eKlEfPS6+1.@B#[~R*uo7bavHT9U3%gL5dt2whD:c=Cy(8?AJiM]WQ)kI4/!rm>|FN,jG$0x{YV;_Z"<z^nXsq&`Op', VV[WV[1]] = "" + (VV[WV[2]] || ""), VV[-WV[88]] = VV[WV[1]].length, VV[WV[89]] = [], VV[WV[90]] = WV[2], VV[WV[8]] = WV[2], VV[WV[ … [truncated]
+                 if (VV[WV[31]] = VV[WV[15]].indexOf(VV[WV[1]][VV[WV[74]]]), VV[WV[31]] !== -WV[0])
+                   if (VV[WV[6]] < WV[2]) VV[WV[6]] = VV[WV[31]];
+                   else {
+                     uV(VV[WV[6]] += VV[WV[31]] * WV[33], VV[WV[90]] |= VV[WV[6]] << VV[WV[8]], VV[WV[8]] += (VV[WV[6]] & WV[36]) > WV[37] ? WV[38] : WV[39]);
+                     do {
+                       uV(VV[WV[89]].push(VV[WV[90]] & WV[11]), VV[WV[90]] >>= WV[10], VV[WV[8]] -= WV[10])
+                     } while (VV[WV[8]] > WV[24]);
+                     VV[WV[6]] = -WV[0]
+                   } return VV[WV[6]] > -WV[0] && VV[WV[89]].push((VV[WV[90]] | VV[WV[6]] << VV[WV[8]]) & WV[11]), aV(VV[WV[89]])
+             }
+ 
+             function pV(...VV) {
+ ... (67 more added lines; see GitHub link above)
```

#### 824. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6852` → after: `L6942-L6956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6942-L6956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6942-L6956) · [Before (L6852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6852)

```diff
-             jF(119) in fF && pF();
+ 
+             function XV(XV) {
+               return typeof YV[XV] === WV[16] ? YV[XV] = VV(UV[XV]) : YV[XV]
+             }
+ 
+             function tV(...VV) {
+               uV(VV[WV[12]] = WV[2], VV[WV[106]] = function(...VV) {
+                 if (uV(VV[WV[12]] = WV[0], VV[WV[15]] = VV[WV[2]].length), VV[WV[15]] < WV[1]) return WV[2];
+                 if (uV(VV[WV[1]] = Math.max(...VV[WV[2]]), VV[WV[28]] = Math.min(...VV[WV[2]])), VV[WV[1]] === VV[WV[28]]) return WV[2];
+                 for (uV(VV[WV[14]] = Array(VV[WV[15]] - WV[0]).fill(Number.MAX_SAFE_INTEGER), VV[WV[42]] = Array(VV[WV[15]] - WV[0]).fill(Number.MIN_SAFE_INTEGER), VV[WV[8]] = Math.ceil((VV[WV[1]] - VV[WV[28]]) / (VV[WV[15]] - WV[0])), VV[WV[24]] = WV[2]), VV[WV[30]] = WV[2]; VV[ … [truncated]
+                 for (uV(VV[-WV[109]] = Number.MIN_SAFE_INTEGER, VV[WV[83]] = VV[WV[28]]), VV[WV[108]] = WV[2]; VV[WV[108]] < VV[WV[15]] - WV[0]; VV[WV[108]]++) VV[WV[14]][VV[WV[108]]] === Number.MAX_SAFE_INTEGER && VV[WV[42]][VV[WV[108]]] === Number.MIN_SAFE_INTEGER || uV(VV[-WV[ … [truncated]
+                 return VV[-WV[109]] = Math.max(VV[-WV[109]], VV[WV[1]] - VV[WV[83]]), VV[-WV[109]]
+               }, console.log(VV[WV[106]]))
+             }
+             dV(116) + "v" in zV && tV();
```

#### 825. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6854-L6862` → after: `L6958-L6966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6958-L6966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6958-L6966) · [Before (L6854-L6862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6854-L6862)

```diff
-               12: jF(MF[79]) + "82",
-               14: jF(137),
-               [jF(138)]: jF(139) + jF(MF[42]),
-               [jF(141)]: jF(MF[61]),
-               [jF(143) + jF(144) + "l"]: "5h",
-               [jF(145) + jF(146) + "x"]: jF(147) + jF(148),
-               [jF(149) + jF(150)]: jF(MF[41]) + "yp",
-               [jF(152)]: jF(153) + jF(154),
-               "7b": jF(155) + jF(156)
+               12: dV(117) + "82",
+               14: dV(118),
+               [XV(119)]: XV(120) + XV(121),
+               [XV(122)]: XV(123),
+               [XV(124) + XV(125) + "l"]: "5h",
+               [XV(126) + XV(WV[72]) + "x"]: XV(WV[74]) + XV(129),
+               [XV(130) + XV(131)]: XV(WV[104]) + "yp",
+               [XV(133)]: XV(134) + XV(135),
+               "7b": XV(WV[107]) + XV(WV[65])
```

#### 826. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6864` → after: `L6968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6968) · [Before (L6864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6864)

```diff
-             aF(HF = MF[46], (0, tF[jF(157)])(zF.Ei, oF))
+             uV(PV = WV[47], (WV[2], SV[XV(138)])(jV.Pi, pV))
```

#### 827. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6866-L6867` → after: `L6970-L6991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6970-L6991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6970-L6991) · [Before (L6866-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6866-L6867)

```diff
-         }), 15094), (0, tF[jF(MF[62]) + jF(159)])((() => {
-           HF = MF[56]
+         }), 15683), (WV[2], SV[dV(139) + XV(140)])(((...VV) => {
+           VV[WV[12]] = WV[2],
+             function(VV) {
+               return typeof YV[VV] === WV[16] ? YV[VV] = function(...VV) {
+                 for (uV(VV[WV[12]] = WV[0], VV[WV[15]] = 'DG*&5QY9/JsCreu<Z;m`.+0I,K#2?NRpv{|qa[jbFiU)}AgELMz3(6BW8w_]4=l>x@~1y!%$"7^:THofXSthdkcPnOV', VV[WV[1]] = "" + (VV[WV[2]] || ""), VV[-WV[0]] = VV[WV[1]].length, VV[-WV[101]] = [], VV[WV[49]] = WV[2], VV[WV[8]] = WV[2], VV[ … [truncated]
+                   if (VV[WV[31]] = VV[WV[15]].indexOf(VV[WV[1]][VV[WV[10]]]), VV[WV[31]] !== -WV[0])
+                     if (VV[WV[90]] < WV[2]) VV[WV[90]] = VV[WV[31]];
+                     else {
+                       uV(VV[WV[90]] += VV[WV[31]] * WV[33], VV[WV[49]] |= VV[WV[90]] << VV[WV[8]], VV[WV[8]] += (VV[WV[90]] & WV[36]) > WV[37] ? WV[38] : WV[39]);
+                       do {
+                         uV(VV[-WV[101]].push(VV[WV[49]] & WV[11]), VV[WV[49]] >>= WV[10], VV[WV[8]] -= WV[10])
+                       } while (VV[WV[8]] > WV[24]);
+                       VV[WV[90]] = -WV[0]
+                     } return VV[WV[90]] > -WV[0] && VV[-WV[101]].push((VV[WV[49]] | VV[WV[90]] << VV[WV[8]]) & WV[11]), aV(VV[-WV[101]])
+               }(UV[VV]) : YV[VV]
+             }(141) in zV && function(...VV) {
+ ... (6 more added lines; see GitHub link above)
```

#### 828. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6872` → after: `L6996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6996) · [Before (L6872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6872)

```diff
-   40484: (FF, jF, pF) => {
+   41066: (VV, XV, PV) => {
```

#### 829. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6875-L6879` → after: `L6999-L7001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6999-L7001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6999-L7001) · [Before (L6875-L6879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6875-L6879)

```diff
-       C: () => KF,
-       b: () => gF,
-       f: () => qF,
-       h: () => CF,
-       j: () => sF,
+       d: () => bV,
+       e: () => cV,
+       g: () => ZV,
```

#### 830. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6881` → after: `L7003-L7004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7003-L7004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7003-L7004) · [Before (L6881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6881)

```diff
-       m: () => zF,
+       n: () => SV,
+       p: () => jV,
```

#### 831. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6884-L6885` → after: `L7007-L7009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7007-L7009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7007-L7009) · [Before (L6884-L6885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6884-L6885)

```diff
-       t: () => yF,
-       w: () => iF
+       v: () => nV,
+       w: () => kV,
+       z: () => wV
```

#### 832. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6887-L6890` → after: `L7011-L7014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7011-L7014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7011-L7014) · [Before (L6887-L6890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6887-L6890)

```diff
-     var HF = pF(40489),
-       oF = pF(7759),
-       vF = pF(40492),
-       WF = pF(3118);
+     var tV = PV(41071),
+       pV = PV(7922),
+       fV = PV(41075),
+       IV = PV(3331);
```

#### 833. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6893` → after: `L7017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7017) · [Before (L6893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6893)

```diff
-       return HF.d.includes(FF)
+       return tV.c.includes(VV)
```

#### 834. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6905` → after: `L7029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7029) · [Before (L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6905)

```diff
-       return FF.physicsState.type === oF.o.GLIDER && FF.movementType === oF.l.GLIDING && zF(jF)
+       return VV.physicsState.type === pV.o.GLIDER && VV.movementType === pV.n.GLIDING && jV(XV)
```

#### 835. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6914-L6916` → after: `L7038-L7040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7038-L7040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7038-L7040) · [Before (L6914-L6916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6914-L6916)

```diff
-       const pF = FF.HO.XHF(FF.XE),
-         HF = FF.HO.oHF(FF.XE);
-       return FF.eJ.canAltAction && void 0 !== pF && void 0 !== HF && CF(HF, null === (jF = pF.selectedItem) || void 0 === jF ? void 0 : jF.name) ? (0, vF.b)(pF.inventory) : 0
+       const PV = VV.QE.WtV(VV.GJ),
+         tV = VV.QE.jtV(VV.GJ);
+       return VV.hU.canAltAction && void 0 !== PV && void 0 !== tV && ZV(tV, null === (XV = PV.selectedItem) || void 0 === XV ? void 0 : XV.name) ? (0, fV.b)(PV.inventory) : 0
```

#### 836. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6932` → after: `L7056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7056) · [Before (L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6932)

```diff
-       } = pF, CF = (null !== tF && void 0 !== tF ? tF : []).map((FF => {
+       } = PV, ZV = (null !== SV && void 0 !== SV ? SV : []).map((VV => {
```

#### 837. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6940` → after: `L7064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7064) · [Before (L6940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6940)

```diff
-         food: new Set([...null !== oF && void 0 !== oF ? oF : [], ...null !== vF && void 0 !== vF ? vF : [], ...null !== WF && void 0 !== WF ? WF : [], ...CF]),
+         food: new Set([...null !== pV && void 0 !== pV ? pV : [], ...null !== fV && void 0 !== fV ? fV : [], ...null !== IV && void 0 !== IV ? IV : [], ...ZV]),
```

#### 838. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6942` → after: `L7066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7066) · [Before (L6942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6942)

```diff
-         saddle: KF ? null !== zF && void 0 !== zF ? zF : "Saddle" : null
+         saddle: gV ? null !== jV && void 0 !== jV ? jV : "Saddle" : null
```

#### 839. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6972` → after: `L7096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7096) · [Before (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6972)

```diff
-   40104: (FF, jF, pF) => {
+   40676: (VV, XV, PV) => {
```

#### 840. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6974` → after: `L7098-L7100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7098-L7100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7098-L7100) · [Before (L6974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6974)

```diff
-       d: () => rj,
+       e: () => yX,
+       f: () => xX,
+       g: () => wX,
```

#### 841. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6976` → after: `L7102-L7103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7102-L7103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7102-L7103) · [Before (L6976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6976)

```diff
-       l: () => Zj,
+       k: () => nX,
+       o: () => lX,
```

#### 842. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6978-L6980` → after: `L7105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7105) · [Before (L6978-L6980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6978-L6980)

```diff
-       r: () => yj,
-       s: () => Oj,
-       u: () => jp,
+       t: () => qX,
```

#### 843. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6986` → after: `L7109-L7110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7109-L7110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7109-L7110) · [Before (L6986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6986)

```diff
-       H: () => Yj
+       E: () => hX,
+       G: () => EX
```

#### 844. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6988-L6991` → after: `L7112-L7115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7112-L7115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7112-L7115) · [Before (L6988-L6991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6988-L6991)

```diff
-     var HF = pF(10797),
-       oF = pF(40133);
-     const vF = HF.i.Water.id,
-       WF = HF.i.Ice.id,
+     var tV = PV(11060),
+       pV = PV(40689);
+     const fV = tV.j.Water.id,
+       IV = tV.j.Ice.id,
```

#### 845. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7002-L7018` → after: `L7126-L7142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7126-L7142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7126-L7142) · [Before (L7002-L7018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7002-L7018)

```diff
-       return (null === (jF = HF.i[FF]) || void 0 === jF ? void 0 : jF.meta.rootId) === vF
-     }
-     var zF = pF(40303),
-       CF = pF(182),
-       qF = pF(40307),
-       gF = pF(40323),
-       iF = pF(362),
-       lF = pF(1348),
-       sF = pF(39362),
-       ZF = pF(5619),
-       yF = pF(5654),
-       JF = pF(4678),
-       RF = pF(40113),
-       DF = pF(40182),
-       hF = pF(40122),
-       bF = pF(40185),
- ... (1 more removed lines; see GitHub link above)
+       return (null === (XV = tV.j[VV]) || void 0 === XV ? void 0 : XV.meta.rootId) === fV
+     }
+     var jV = PV(40893),
+       ZV = PV(219),
+       cV = PV(40896),
+       bV = PV(40902),
+       kV = PV(411),
+       LV = PV(1379),
+       TV = PV(39921),
+       wV = PV(5768),
+       nV = PV(5803),
+       eV = PV(4986),
+       sV = PV(40678),
+       YV = PV(40729),
+       UV = PV(40682),
+       CV = PV(40738),
+ ... (1 more added lines; see GitHub link above)
```

#### 846. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7020-L7026` → after: `L7144-L7158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7144-L7158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7144-L7158) · [Before (L7020-L7026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7020-L7026)

```diff
-       XF = pF(2500),
-       QF = pF(40194),
-       mF = pF(38723),
-       IF = pF(38721),
-       MF = pF(40199),
-       TF = pF(2614),
-       LF = pF(23),
+       OV = PV(2691),
+       FV = PV(40742),
+       KV = PV(39215),
+       rV = PV(39210),
+       WV = PV(40751),
+       dV = PV(2824),
+       aV = PV(32),
+       iV = PV(40754),
+       zV = PV(40762),
+       uV = PV(40171),
+       vV = PV(40804),
+       DV = PV(4993),
+       BV = PV(1351),
+       QV = PV(40819),
+       oV = PV(40834),
```

#### 847. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7028-L7037` → after: `L7160-L7161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7160-L7161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7160-L7161) · [Before (L7028-L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7028-L7037)

```diff
-       fF = pF(40204),
-       aF = pF(39583),
-       VF = pF(40241),
-       EF = pF(4687),
-       dF = pF(1324),
-       nF = pF(40252),
-       BF = pF(40264),
-       AF = pF(39619),
-       UF = pF(40173),
-       eF = pF(40326);
+       qV = PV(40727),
+       GV = PV(40910);
```

#### 848. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7040-L7061` → after: `L7164-L7185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7164-L7185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7164-L7185) · [Before (L7040-L7061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7040-L7061)

```diff
-     var wF = pF(39546),
-       cF = pF(39538),
-       uF = pF(40261),
-       rF = pF(39494),
-       kF = pF(39921),
-       PF = pF(39800);
-     var NF = pF(40270),
-       Fj = pF(39499),
-       jj = pF(40224),
-       pj = pF(39661),
-       Hj = pF(39796),
-       oj = pF(39551),
-       vj = pF(39664),
-       Wj = pF(39566),
-       tj = pF(39818),
-       Kj = pF(2511),
- ... (6 more removed lines; see GitHub link above)
+     var RV = PV(40122),
+       MV = PV(40120),
+       AV = PV(40826),
+       yV = PV(40070),
+       xV = PV(40504),
+       HV = PV(40394);
+     var mV = PV(40849),
+       VX = PV(40077),
+       XX = PV(40786),
+       PX = PV(40243),
+       tX = PV(40385),
+       pX = PV(40125),
+       fX = PV(40249),
+       IX = PV(40148),
+       SX = PV(40416),
+       gX = PV(2718),
+ ... (6 more added lines; see GitHub link above)
```

#### 849. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7063-L7067` → after: `L7187-L7191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7187-L7191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7187-L7191) · [Before (L7063-L7067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7063-L7067)

```diff
-         Helmet: pF(40272),
-         Chestplate: pF(40277),
-         Leggings: pF(40284),
-         Boots: pF(40290),
-         Gauntlets: pF(40295)
+         Helmet: PV(40855),
+         Chestplate: PV(40864),
+         Leggings: PV(40872),
+         Boots: PV(40879),
+         Gauntlets: PV(40887)
```

#### 850. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7072-L7074` → after: `L7196-L7198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7196-L7198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7196-L7198) · [Before (L7072-L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7072-L7074)

```diff
-       LF.l.Hq("localBlockMined");
-       const pF = (0, Kj.c)(),
-         zF = pF.QJ(FF[0], FF[1], FF[2]);
+       aV.j.mZ("localBlockMined");
+       const PV = (0, gX.d)(),
+         jV = PV.mY(VV[0], VV[1], VV[2]);
```

#### 851. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7077-L7080` → after: `L7201-L7204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7201-L7204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7201-L7204) · [Before (L7077-L7080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7077-L7080)

```diff
-         qF = null === (jF = HF.i[CF].solid) || void 0 === jF || jF,
-         gF = VF.d.getUniqueColoursForParticleSystem(FF);
-       VF.j.emit(50, {
-         ...(0, qj.c)(FF, HF.i[zF].LZ, .05, .95),
+         cV = null === (XV = tV.j[ZV].solid) || void 0 === XV || XV,
+         bV = vV.b.getUniqueColoursForParticleSystem(VV);
+       vV.f.emit(50, {
+         ...(0, cX.c)(VV, tV.j[jV].Tw, .05, .95),
```

#### 852. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7087-L7089` → after: `L7211-L7213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7211-L7213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7211-L7213) · [Before (L7087-L7089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7087-L7089)

```diff
-       const iF = pF.getClientPredictedOption((0, Kj.g)().XE, "fillBrokenBlocksWithWater") ? function(FF, jF, pF, zF, CF) {
-           const qF = HF.i[CF];
-           if (0 === CF || qF.Ii || CF in oF.c) return 0;
+       const kV = PV.getClientPredictedOption((0, gX.f)().GJ, "fillBrokenBlocksWithWater") ? function(VV, XV, PV, jV, ZV) {
+           const cV = tV.j[ZV];
+           if (0 === ZV || cV.Fk || ZV in pV.e) return 0;
```

#### 853. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7095` → after: `L7219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7219) · [Before (L7095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7095)

```diff
-           return gF || iF ? vF : 0
+           return bV || kV ? fV : 0
```

#### 854. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7098-L7106` → after: `L7222-L7230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7222-L7230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7222-L7230) · [Before (L7098-L7106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7098-L7106)

```diff
-           const pF = (0, Kj.c)().client.inventoryPrediction.record(null);
-           return (0, XF.sendColyMessage)(TF.lg, {
-             AW: 0,
-             Dt: YF().copy([], FF),
-             ht: yj(),
-             bt: !1,
-             Ot: !1,
-             Yt: jF,
-             mW: pF
+           const PV = (0, gX.d)().client.inventoryPrediction.record(null);
+           return (0, OV.sendColyMessage)(dV.wg, {
+             YS: 0,
+             sS: EV().copy([], VV),
+             CS: nX(),
+             lS: !1,
+             OS: !1,
+             FS: XV,
+             bI: PV
```

#### 855. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7110-L7111` → after: `L7234-L7235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7234-L7235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7234-L7235) · [Before (L7110-L7111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7110-L7111)

```diff
-           XE: sF
-         } = (0, Kj.g)();
+           GJ: TV
+         } = (0, gX.f)();
```

#### 856. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7114` → after: `L7238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7238) · [Before (L7114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7114)

```diff
-         const jF = pF.getBlockBreakDrop(sF, zF, null !== (ZF = null === (yF = pF.getInvenHeldItem(sF)) || void 0 === yF ? void 0 : yF.name) && void 0 !== ZF ? ZF : null);
+         const XV = PV.getBlockBreakDrop(TV, jV, null !== (wV = null === (nV = PV.getInvenHeldItem(TV)) || void 0 === nV ? void 0 : nV.name) && void 0 !== wV ? wV : null);
```

#### 857. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7117` → after: `L7241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7241) · [Before (L7117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7117)

```diff
-       pF.PZ(FF[0], FF[1], FF[2], iF), (0, gj.j)(FF[0], FF[1], FF[2]), pF.client.triggerGameCallback("onPlayerChangeBlock", (0, Kj.g)().XE, FF[0], FF[1], FF[2], (0, HF.f)(zF), "Air")
+       PV.Rw(VV[0], VV[1], VV[2], kV), (0, bX.f)(VV[0], VV[1], VV[2]), PV.client.triggerGameCallback("onPlayerChangeBlock", (0, gX.f)().GJ, VV[0], VV[1], VV[2], (0, tV.f)(jV), "Air")
```

#### 858. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7120` → after: `L7244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7244) · [Before (L7120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7120)

```diff
-     const Jj = ["length", 0, 1, 2, 3, "a", 8, 16, 4, "uSgSag", "f", 512, 172, "012345", 233, 190, 197, 15, "b", "d", "c", 110, "e", 6, 176, 73, 1023, 139, 63, 128, 12, 144, 255, 32, 5, 24, 7, 18, 10, 19, 64, 116, 65535, 115, 206, 250, !1, void 0];
+     const eX = ["length", 0, 1, 2, "a", 3, "b", 33554432, 67108864, "c", 122, 127, !1, !0, 4, 5, void 0, 6];
```

#### 859. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7129-L7143` → after: `L7253-L7266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7253-L7266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7253-L7266) · [Before (L7129-L7143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7129-L7143)

```diff
-       const pF = (0, mF.f)((0, zF.d)(FF, jF));
-       IF.b.play(pF, 1)
-     }((...FF) => {
-       FF[Jj[0]] = Jj[1], "tcH1W9N" in Rj && function(...FF) {
-         Dj(FF[Jj[0]] = Jj[1], FF[-Jj[45]] = function(...FF) {
-           function jF(...FF) {
-             return FF[Jj[0]] = Jj[2], tF(vF(CF(FF[Jj[1]])))
-           }
- 
-           function pF(...FF) {
-             return FF[Jj[0]] = Jj[3], tF(WF(CF(FF[Jj[1]]), CF(FF[Jj[2]])))
-           }
- 
-           function HF(...FF) {
-             return FF[Jj[0]] = Jj[3], KF(WF(CF(FF[Jj[1]]), CF(FF[Jj[2]])))
+       const PV = (0, KV.g)((0, jV.e)(VV, XV));
+       rV.c.play(PV, 1)
+     }
+     "w2UDvJK" in sX && function(...VV) {
+       VV[eX[0]] = eX[1];
+       const XV = require("big-integer");
+       YX(VV[eX[6]] = class {
+         static randomPrime(...VV) {
+           VV[eX[0]] = eX[2];
+           const PV = XV.one.shiftLeft(VV[eX[1]] - eX[2]),
+             tV = XV.one.shiftLeft(VV[eX[1]]).prev();
+           for (; eX[13];) {
+             let VV = XV.randBetween(PV, tV);
+             if (VV.isProbablePrime(256)) return VV
```

#### 860. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7145-L7147` → after: `L7268-L7280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7268-L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7268-L7280) · [Before (L7145-L7147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7145-L7147)

```diff
- 
-           function oF(...FF) {
-             return FF[Jj[0]] = Jj[4], zF(WF(CF(FF[Jj[1]]), CF(FF[Jj[2]])), FF[Jj[3]])
+         }
+         static generate(...VV) {
+           VV[eX[0]] = eX[2];
+           const PV = XV(65537);
+           let tV, pV;
+           VV[eX[2]] = eX[16];
+           do {
+             YX(tV = this.randomPrime(VV[eX[1]] / eX[3]), pV = this.randomPrime(VV[eX[1]] / eX[3]), VV[eX[2]] = XV.lcm(tV.prev(), pV.prev()))
+           } while (XV.gcd(PV, VV[eX[2]]).notEquals(eX[2]) || tV.minus(pV).abs().shiftRight(VV[eX[1]] / eX[3] - 100).isZero());
+           return {
+             e: PV,
+             n: tV.multiply(pV),
+             d: PV.modInv(VV[eX[2]])
```

#### 861. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7149-L7151` → after: `L7282-L7300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7282-L7300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7282-L7300) · [Before (L7149-L7151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7149-L7151)

```diff
- 
-           function vF(...FF) {
-             return FF[Jj[0]] = Jj[2], gF(hF(qF(FF[Jj[1]]), FF[Jj[1]].length * Jj[6]))
+         }
+         static encrypt(...VV) {
+           return VV[eX[0]] = eX[5], XV(VV[eX[1]]).modPow(VV[eX[3]], VV[eX[2]])
+         }
+         static decrypt(VV, PV, tV) {
+           return XV(VV).modPow(PV, tV)
+         }
+         static encode(...VV) {
+           VV[eX[0]] = eX[2];
+           const PV = VV[eX[1]].split("").map((VV => VV.charCodeAt())).join("");
+           return XV(PV)
+         }
+         static decode(...VV) {
+           VV[eX[0]] = eX[2];
+           const XV = VV[eX[1]].toString();
+           VV[eX[4]] = "";
+ ... (3 more added lines; see GitHub link above)
```

#### 862. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7154-L7162` → after: `L7311-L7361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7311-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7311-L7361) · [Before (L7154-L7162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7154-L7162)

```diff
-           function WF(...FF) {
-             Dj(FF[Jj[0]] = Jj[3], FF[Jj[5]] = qF(FF[Jj[1]])), FF[Jj[5]].length > Jj[7] && (FF[Jj[5]] = hF(FF[Jj[5]], FF[Jj[1]].length * Jj[6]));
-             var jF = Array(Jj[7]),
-               pF = Array(Jj[7]);
-             for (FF[Jj[4]] = Jj[1]; FF[Jj[4]] < Jj[7]; FF[Jj[4]]++) Dj(jF[FF[Jj[4]]] = 909522486 ^ FF[Jj[5]][FF[Jj[4]]], pF[FF[Jj[4]]] = 1549556828 ^ FF[Jj[5]][FF[Jj[4]]]);
-             return FF[Jj[8]] = hF(jF.concat(qF(FF[Jj[2]])), Jj[11] + FF[Jj[2]].length * Jj[6]), gF(hF(pF.concat(FF[Jj[8]]), function(...FF) {
-               if (FF[Jj[0]] = Jj[4], FF[Jj[1]] === Jj[9] + Jj[10]) return FF[Jj[2]] + FF[Jj[3]]
-             }(Jj[9] + Jj[10], Jj[11], 256)))
-           }
+         function PV(...VV) {
+           switch (VV[eX[0]] = eX[2], ((VV[eX[1]] & eX[7]) !== eX[1]) * eX[2] + (VV[eX[1]] < eX[1]) * eX[3]) {
+             case eX[1]:
+               return [VV[eX[1]] % eX[7], Math.trunc(VV[eX[1]] / eX[8])];
+             case eX[2]:
+               return [VV[eX[1]] % eX[7] - eX[7], Math.trunc(VV[eX[1]] / eX[8]) + eX[2]];
+             case eX[3]:
+               return [((VV[eX[1]] + eX[7]) % eX[7] + eX[7]) % eX[7], Math.round(VV[eX[1]] / eX[8])];
+             case eX[5]:
+               return [VV[eX[1]] % eX[7], Math.trunc(VV[eX[1]] / eX[8])]
+           }
+         }
+         VV[eX[0]] = eX[1], YX(VV[eX[4]] = XV([eX[3], eX[14]]), VV[eX[2]] = XV([eX[2], eX[3]]), VV[eX[9]] = VV[eX[4]] + VV[eX[2]], VV[eX[5]] = VV[eX[9]] - VV[eX[2]], VV[-eX[2]] = VV[eX[5]] * eX[3], VV[eX[10]] = VV[-eX[2]] / eX[3], console.log(PV(VV[eX[9]])), console.log(PV(VV[eX[5 … [truncated]
+       }(), YX(VV[eX[6]] = eX[1], nX = (...XV) => (XV[eX[0]] = eX[1], "OUb00zW" in sX && function(...VV) {
+         YX(VV[eX[0]] = eX[1], VV[eX[6]] = function(...XV) {
+           return YX(XV[eX[0]] = eX[5], XV[eX[4]] = {}), XV[eX[3]].length !== XV[eX[1]].length + XV[eX[2]].length ? eX[12] : VV[eX[11]](XV[eX[1]], XV[eX[2]], XV[eX[3]], eX[1], eX[1], eX[1], XV[eX[4]])
+ ... (35 more added lines; see GitHub link above)
```

#### 863. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7164-L7316` → after: `L7363-L7371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7363-L7371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7363-L7371) · [Before (L7164-L7316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7164-L7316)

```diff
-           function tF(...jF) {
-             jF[Jj[0]] = Jj[2];
-             try {
-               FF[-Jj[12]]
-             } catch (pF) {
-               FF[-Jj[12]] = Jj[1]
-             }
-             for (Dj(jF[Jj[2]] = FF[-Jj[12]] ? Jj[13] + "6789ABCDEF" : Jj[13] + "6789abcdef", jF[-Jj[16]] = "", jF[-Jj[15]] = Jj[47]), jF[-Jj[14]] = Jj[1]; jF[-Jj[14]] < jF[Jj[1]].length; jF[-Jj[14]]++) Dj(jF[-Jj[15]] = jF[Jj[1]].charCodeAt(jF[-Jj[14]]), jF[-Jj[16]] += jF[Jj[2]].c … [truncated]
-             return jF[-Jj[16]]
-           }
- 
-           function KF(...jF) {
-             jF[Jj[0]] = Jj[2];
-             try {
-               FF[Jj[18]]
-             } catch (pF) {
- ... (137 more removed lines; see GitHub link above)
+     function lX(VV, XV) {
+       var PV, tV;
+       const pV = null === (PV = VV.QE.getState(XV, "autoRotate")) || void 0 === PV ? void 0 : PV.heading,
+         fV = null === (tV = VV.QE.CtV(XV)) || void 0 === tV ? void 0 : tV.offset;
+       return void 0 !== pV && fV ? {
+         heading: pV,
+         yOffset: fV[1]
+       } : null
+     }
```

#### 864. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7324` → after: `L7379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7379) · [Before (L7324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7324)

```diff
-       } = FF.HO.getState(jF, "itemState"), zF = (0, xF.d)() * KF, qF = WF.droppedMeshTypeScale * zF;
+       } = VV.QE.getState(XV, "itemState"), jV = (0, iV.b)() * gV, cV = IV.droppedMeshTypeScale * jV;
```

#### 865. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7326` → after: `L7381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7381) · [Before (L7326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7326)

```diff
-       FF.HO.uB(jF, "hidingMeshManager", {
+       VV.QE.mN(XV, "hidingMeshManager", {
```

#### 866. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7332` → after: `L7387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7387) · [Before (L7332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7332)

```diff
-             const tF = FF.mq.fn;
+             const SV = VV.Fc.pN;
```

#### 867. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7334` → after: `L7389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7389) · [Before (L7334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7334)

```diff
-             tF.setEntityId(HF, jF), tF.setScale(HF, qF, qF, qF), tF.gR(HF, !0);
+             SV.setEntityId(tV, XV), SV.setScale(tV, cV, cV, cV), SV.bC(tV, !0);
```

#### 868. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7336` → after: `L7391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7391) · [Before (L7336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7336)

```diff
-               HO: KF
+               QE: gV
```

#### 869. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7338-L7342` → after: `L7393-L7397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7393-L7397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7393-L7397) · [Before (L7338-L7342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7338-L7342)

```diff
-             KF.uB(jF, KF.names.mesh, {
-               jB: HF,
-               xoF: tF.woF(HF, 0),
-               offset: YF().ti(0, null !== (vF = null === pF || void 0 === pF ? void 0 : pF.yOffset) && void 0 !== vF ? vF : WF.droppedMeshOffset * zF + .05 * Math.random(), 0)
-             }), KF.uB(jF, "autoRotate"), pF && (KF.getState(jF, "autoRotate").heading = pF.heading)
+             gV.mN(XV, gV.names.mesh, {
+               ZN: tV,
+               DpV: SV.xpV(tV, 0),
+               offset: EV().pk(0, null !== (fV = null === PV || void 0 === PV ? void 0 : PV.yOffset) && void 0 !== fV ? fV : IV.droppedMeshOffset * jV + .05 * Math.random(), 0)
+             }), gV.mN(XV, "autoRotate"), PV && (gV.getState(XV, "autoRotate").heading = PV.heading)
```

#### 870. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7348` → after: `L7403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7403) · [Before (L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7348)

```diff
-             HO: pF
+             QE: PV
```

#### 871. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7350` → after: `L7405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7405) · [Before (L7350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7350)

```diff
-           pF.HA(jF, pF.names.mesh), pF.HA(jF, "autoRotate")
+           PV.pR(XV, PV.names.mesh), PV.pR(XV, "autoRotate")
```

#### 872. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7353-L7354` → after: `L7408-L7409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7408-L7409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7408-L7409) · [Before (L7353-L7354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7353-L7354)

```diff
-         shadowSize: CF.i.droppedBlockSize,
-         canSee: !1 !== (null === (oF = FF.kZ[FF.XE]) || void 0 === oF || null === (vF = oF[jF]) || void 0 === vF ? void 0 : vF.canSee),
+         shadowSize: ZV.e.droppedBlockSize,
+         canSee: !1 !== (null === (pV = VV.Nw[VV.GJ]) || void 0 === pV || null === (fV = pV[XV]) || void 0 === fV ? void 0 : fV.canSee),
```

#### 873. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7360` → after: `L7415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7415) · [Before (L7360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7360)

```diff
-       (0, Kj.g)().Yl && (FF.pU("aShaderPackItem", 4), FF.vU.aShaderPackItem = Cj.Vector4.FromArray(jF))
+       (0, gX.f)().sL && (VV.bR("aShaderPackItem", 4), VV.uR.aShaderPackItem = ZX.Vector4.FromArray(XV))
```

#### 874. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7372` → after: `L7427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7427) · [Before (L7372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7372)

```diff
-         ...hF.c,
+         ...UV.e,
```

#### 875. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7377` → after: `L7432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7432) · [Before (L7377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7377)

```diff
-         dz: !1,
+         Zg: !1,
```

#### 876. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7383-L7386` → after: `L7438-L7441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7438-L7441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7438-L7441) · [Before (L7383-L7386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7383-L7386)

```diff
-       const oF = (0, Kj.g)();
-       pF && (jF.sideOrientation = Fj.c.ClockWiseSideOrientation);
-       const vF = oF.mq.fn,
-         WF = oF.Yl ? {
+       const pV = (0, gX.f)();
+       PV && (XV.sideOrientation = VX.b.ClockWiseSideOrientation);
+       const fV = pV.Fc.pN,
+         IV = pV.sL ? {
```

#### 877. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7390` → after: `L7445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7445) · [Before (L7390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7390)

```diff
-         Nq: 16,
+         yc: 16,
```

#### 878. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7397` → after: `L7452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7452) · [Before (L7397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7397)

```diff
-       }), vF.setPickableForType(FF, !1), oF.mq.qB(jF), FF
+       }), fV.setPickableForType(VV, !1), pV.Fc.vN(XV), VV
```

#### 879. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7407` → after: `L7462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7462) · [Before (L7407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7407)

```diff
-       const vF = (0, ij.i)(jF, pF),
+       const fV = (0, kX.m)(XV, PV),
```

#### 880. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7411` → after: `L7466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7466) · [Before (L7411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7411)

```diff
-       return oF && (WF.color = (0, rF.j)(vF.positions.length / 3, rF.b)), (0, jj.s)((0, Kj.g)().mq, FF, {
+       return pV && (IV.color = (0, yV.m)(fV.positions.length / 3, yV.d)), (0, XX.m)((0, gX.f)().Fc, VV, {
```

#### 881. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7419` → after: `L7474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7474) · [Before (L7419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7419)

```diff
-       }, (() => new Cj.Vector4(0, 1 - DF.e, 1, DF.e)));
+       }, (() => new ZX.Vector4(0, 1 - YV.c, 1, YV.c)));
```

#### 882. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7422` → after: `L7477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7477) · [Before (L7422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7422)

```diff
-       return !FF || "object" !== typeof FF || Array.isArray(FF) ? null : "animTextures" in FF ? FF : null
+       return !VV || "object" !== typeof VV || Array.isArray(VV) ? null : "animTextures" in VV ? VV : null
```

#### 883. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7427-L7430` → after: `L7482-L7485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7482-L7485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7482-L7485) · [Before (L7427-L7430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7427-L7430)

```diff
-       const HF = `cuboidBlock|${pF.name}|${jF.key}|${(0,kF.g)(FF)}`;
-       if ((0, Kj.g)().mq.fn.hasType(HF)) return HF;
-       const oF = xj(HF, jF, aj, (0, ij.t)(jF, fj));
-       return oF.material = pF, (0, nF.i)(oF), oF.gR(!1), oF.gZ = !1, Ej.set(HF, oF), Tj(HF, oF, FF, Lj)
+       const tV = `cuboidBlock|${PV.name}|${XV.key}|${(0,xV.i)(VV)}`;
+       if ((0, gX.f)().Fc.pN.hasType(tV)) return tV;
+       const pV = iX(tV, XV, uX, (0, kX.x)(XV, zX));
+       return pV.material = PV, (0, QV.h)(pV), pV.bC(!1), pV.AT = !1, DX.set(tV, pV), dX(tV, pV, VV, aX)
```

#### 884. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7435-L7438` → after: `L7490-L7493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7490-L7493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7490-L7493) · [Before (L7435-L7438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7435-L7438)

```diff
-       if (FF.mq.Zs || !(0, DF.i)()) return !0;
-       const jF = RF.c.getBlockAtlasMaterial(FF.mq.TE(), !1, !1),
-         pF = Ej.get(dj(!1, ij.c, jF));
-       return !(pF && !(0, pj.h)(pF)) || function(FF) {
+       if (VV.Fc.ST || !(0, YV.j)()) return !0;
+       const XV = sV.b.getBlockAtlasMaterial(VV.Fc.xJ(), !1, !1),
+         PV = DX.get(BX(!1, kX.d, XV));
+       return !(PV && !(0, PX.e)(PV)) || function(VV) {
```

#### 885. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7440-L7441` → after: `L7495-L7496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7495-L7496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7495-L7496) · [Before (L7440-L7441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7440-L7441)

```diff
-         if (!jF || FF.BX()) return !1;
-         const pF = new((0, PF.c)().SubMesh)(0, 0, 0, 0, 0, FF, void 0, !1, !1),
+         if (!XV || VV.WK()) return !1;
+         const PV = new((0, HV.b)().SubMesh)(0, 0, 0, 0, 0, VV, void 0, !1, !1),
```

#### 886. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7455-L7456` → after: `L7510-L7511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7510-L7511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7510-L7511) · [Before (L7455-L7456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7455-L7456)

```diff
-         FF.once("Mq", (() => {
-           const HF = FF.mq.TE().onAfterRenderObservable;
+         VV.once("rc", (() => {
+           const tV = VV.Fc.xJ().onAfterRenderObservable;
```

#### 887. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7476` → after: `L7531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7531) · [Before (L7476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7476)

```diff
-       return Array.isArray(FF) ? Cj.wl.FromArray(FF) : new Cj.wl(FF, FF, FF)
+       return Array.isArray(VV) ? ZX.hL.FromArray(VV) : new ZX.hL(VV, VV, VV)
```

#### 888. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7481-L7482` → after: `L7536-L7537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7536-L7537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7536-L7537) · [Before (L7481-L7482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7481-L7482)

```diff
-         this.bakeInScaling = void 0, this.name = void 0, this.CZ = void 0, this.weight = void 0, this.heldItemScale = void 0, this.heldItemGlb = void 0, this.stackable = void 0, this.textureInfo = void 0, this.itemTexture = void 0, this.solid = void 0, this.droppedMeshOffset = vo … [truncated]
-         const tF = (0, Kj.c)().iq.metadatas[FF];
+         this.bakeInScaling = void 0, this.name = void 0, this.RT = void 0, this.weight = void 0, this.heldItemScale = void 0, this.heldItemGlb = void 0, this.stackable = void 0, this.textureInfo = void 0, this.itemTexture = void 0, this.solid = void 0, this.droppedMeshOffset = vo … [truncated]
+         const SV = (0, gX.d)().Zc.metadatas[VV];
```

#### 889. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7484` → after: `L7539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7539) · [Before (L7484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7484)

```diff
-         this.bakeInScaling = 1, this.name = FF, this.CZ = jF, this.weight = null !== (pF = tF.weight) && void 0 !== pF ? pF : 1, this.heldItemScale = null !== (HF = tF.heldItemScale) && void 0 !== HF ? HF : 1, this.stackable = null === (oF = tF.stackable) || void 0 === oF || oF,  … [truncated]
+         this.bakeInScaling = 1, this.name = VV, this.RT = XV, this.weight = null !== (PV = SV.weight) && void 0 !== PV ? PV : 1, this.heldItemScale = null !== (tV = SV.heldItemScale) && void 0 !== tV ? tV : 1, this.stackable = null === (pV = SV.stackable) || void 0 === pV || pV,  … [truncated]
```

#### 890. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7486-L7487` → after: `L7541-L7542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7541-L7542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7541-L7542) · [Before (L7486-L7487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7486-L7487)

```diff
-           type: EF.e.ITEM
-         }, this.modelSource = JF.d.getModel(this.modelDefault.name, EF.e.ITEM), this.displayName = FF
+           type: DV.g.ITEM
+         }, this.modelSource = eV.e.getModel(this.modelDefault.name, DV.g.ITEM), this.displayName = VV
```

#### 891. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7510` → after: `L7565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7565) · [Before (L7510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7510)

```diff
-         return (0, kF.g)(FF.flippedWinding)
+         return (0, xV.i)(VV.flippedWinding)
```

#### 892. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7514-L7516` → after: `L7569-L7571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7569-L7571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7569-L7571) · [Before (L7514-L7516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7514-L7516)

```diff
-           const vF = `item|${FF}|${jF}|${pF.uniqueId}`;
-           pF.material || console.error(`${FF} thin base has no material`);
-           const WF = pF.clone(`${FF}ThinBase|${jF}`, null);
+           const fV = `item|${VV}|${XV}|${PV.uniqueId}`;
+           PV.material || console.error(`${VV} thin base has no material`);
+           const IV = PV.clone(`${VV}ThinBase|${XV}`, null);
```

#### 893. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7523` → after: `L7578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7578) · [Before (L7523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7523)

```diff
-         const HF = (0, Kj.g)().mq.fn,
+         const tV = (0, gX.f)().Fc.pN,
```

#### 894. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7525-L7526` → after: `L7580-L7581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7580-L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7580-L7581) · [Before (L7525-L7526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7525-L7526)

```diff
-         if (HF.set(oF, "aLightLevels", Hj.e), HF.set(oF, "aOpacity", 1), (0, Kj.g)().Yl) {
-           const pF = FF.dz ? NF.e.dz : FF.dropped ? NF.e.dropped : 0;
+         if (tV.set(pV, "aLightLevels", tX.b), tV.set(pV, "aOpacity", 1), (0, gX.f)().sL) {
+           const PV = VV.Zg ? mV.c.Zg : VV.dropped ? mV.c.dropped : 0;
```

#### 895. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7535` → after: `L7590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7590) · [Before (L7535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7535)

```diff
-         return [(0, NF.o)(this.QE() | FF, (0, bF.d)(jF)), ...this.shaderPackLocalFrame()]
+         return [(0, mV.j)(this.yJ() | VV, (0, CV.b)(XV)), ...this.shaderPackLocalFrame()]
```

#### 896. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7538-L7539` → after: `L7593-L7594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7593-L7594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7593-L7594) · [Before (L7538-L7539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7538-L7539)

```diff
-         const FF = HF.i[this.name];
-         if (null === FF || void 0 === FF || !FF.blockModelItem) return [fF.e / this.bakeInScaling, 0, 0];
+         const VV = tV.j[this.name];
+         if (null === VV || void 0 === VV || !VV.blockModelItem) return [zV.d / this.bakeInScaling, 0, 0];
```

#### 897. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7545-L7546` → after: `L7600-L7601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7600-L7601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7600-L7601) · [Before (L7545-L7546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7545-L7546)

```diff
-         } = (0, fF.l)((0, fF.o)(FF));
-         return [jF / this.bakeInScaling, pF, (0, NF.k)(oF, vF)]
+         } = (0, zV.h)((0, zV.k)(VV));
+         return [XV / this.bakeInScaling, PV, (0, mV.g)(pV, fV)]
```

#### 898. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7549` → after: `L7604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7604) · [Before (L7549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7549)

```diff
-         (0, Kj.g)().Yl && (FF.vU.aShaderPackItem = Cj.Vector4.FromArray(this.shaderPackItem(jF, pF)))
+         (0, gX.f)().sL && (VV.uR.aShaderPackItem = ZX.Vector4.FromArray(this.shaderPackItem(XV, PV)))
```

#### 899. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7558` → after: `L7613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7613) · [Before (L7558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7558)

```diff
-         const jF = HF.i[this.name],
+         const XV = tV.j[this.name],
```

#### 900. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7560` → after: `L7615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7615) · [Before (L7560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7560)

```diff
-         return pF && jF.blockModelItem ? pF * this.bakeInScaling / (0, fF.i)(jF) : 0
+         return PV && XV.blockModelItem ? PV * this.bakeInScaling / (0, zV.e)(XV) : 0
```

#### 901. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7567-L7569` → after: `L7622-L7624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7622-L7624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7622-L7624) · [Before (L7567-L7569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7567-L7569)

```diff
-         const vF = (0, Kj.g)().mq.fn,
-           WF = null !== (HF = QF.s[jF]) && void 0 !== HF ? HF : QF.s.None;
-         vF.set(FF, "aEnchantmentColour", WF.r, WF.g, WF.b), vF.set(FF, "aEnchantmentSpeed", null !== (oF = iF.pb[jF]) && void 0 !== oF ? oF : iF.pb.None)
+         const fV = (0, gX.f)().Fc.pN,
+           IV = null !== (tV = FV.t[XV]) && void 0 !== tV ? tV : FV.t.None;
+         fV.set(VV, "aEnchantmentColour", IV.r, IV.g, IV.b), fV.set(VV, "aEnchantmentSpeed", null !== (pV = kV.ub[XV]) && void 0 !== pV ? pV : kV.ub.None)
```

#### 902. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7577` → after: `L7632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7632) · [Before (L7577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7577)

```diff
-           pF.vU.aEnchantmentColour = null !== (HF = QF.s[FF]) && void 0 !== HF ? HF : QF.s.None, pF.vU.aEnchantmentSpeed = null !== (oF = iF.pb[FF]) && void 0 !== oF ? oF : iF.pb.None, this._markForShaderPack(pF, lj, FF)
+           PV.uR.aEnchantmentColour = null !== (tV = FV.t[VV]) && void 0 !== tV ? tV : FV.t.None, PV.uR.aEnchantmentSpeed = null !== (pV = kV.ub[VV]) && void 0 !== pV ? pV : kV.ub.None, this._markForShaderPack(PV, LX, VV)
```

#### 903. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7587-L7588` → after: `L7642-L7643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7642-L7643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7642-L7643) · [Before (L7587-L7588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7587-L7588)

```diff
-           const pF = (0, jj.w)((0, Kj.g)().mq, `${this.name}AbstractMeshParent${this._meshCounter++}`);
-           return pF.Xq = ej(FF), this._attachNewMeshInstanceToParent(pF, jF), pF
+           const PV = (0, XX.o)((0, gX.f)().Fc, `${this.name}AbstractMeshParent${this._meshCounter++}`);
+           return PV.Ec = GX(VV), this._attachNewMeshInstanceToParent(PV, XV), PV
```

#### 904. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7591-L7592` → after: `L7646-L7647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7646-L7647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7646-L7647) · [Before (L7591-L7592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7591-L7592)

```diff
-           const pF = (0, jj.w)((0, Kj.g)().mq, `earlyLoaded${this.name}AbstractMeshParent${this._meshParents.length}`);
-           return pF.Xq = ej(FF), this._sourceMeshLoadFailed || this._meshParents.push({
+           const PV = (0, XX.o)((0, gX.f)().Fc, `earlyLoaded${this.name}AbstractMeshParent${this._meshParents.length}`);
+           return PV.Ec = GX(VV), this._sourceMeshLoadFailed || this._meshParents.push({
```

#### 905. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7599` → after: `L7654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7654) · [Before (L7599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7599)

```diff
-         FF.pU("aEnchantmentColour", 3), FF.pU("aEnchantmentSpeed", 1), FF.vU.aEnchantmentColour = (0, QF.l)(0, 0, 0), FF.vU.aEnchantmentSpeed = 0, (0, nF.i)(FF), (0, BF.d)(FF), Xj(FF, this.shaderPackItem(0, void 0))
+         VV.bR("aEnchantmentColour", 3), VV.bR("aEnchantmentSpeed", 1), VV.uR.aEnchantmentColour = (0, FV.l)(0, 0, 0), VV.uR.aEnchantmentSpeed = 0, (0, QV.h)(VV), (0, oV.b)(VV), OX(VV, this.shaderPackItem(0, void 0))
```

#### 906. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7607` → after: `L7662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7662) · [Before (L7607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7607)

```diff
-           const oF = HF === EF.i.BASE64;
+           const pV = tV === DV.k.BASE64;
```

#### 907. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7609` → after: `L7664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7664) · [Before (L7609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7609)

```diff
-             source: oF ? pF : "",
+             source: pV ? PV : "",
```

#### 908. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7623` → after: `L7678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7678) · [Before (L7623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7623)

```diff
-             return FF && JF.d.getModelOverride(FF.name) ? jF(JF.d.getModel(FF.name, FF.type, !0)) : null
+             return VV && eV.e.getModelOverride(VV.name) ? XV(eV.e.getModel(VV.name, VV.type, !0)) : null
```

#### 909. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7636-L7637` → after: `L7691-L7692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7691-L7692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7691-L7692) · [Before (L7636-L7637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7636-L7637)

```diff
-         const WF = (0, jj.q)(vF, !jF, !1);
-         return WF.name = `${this.name}GlbModel`, WF.gZ = !1, (0, rF.e)(WF, this.bakeInScaling), WF
+         const IV = (0, XX.i)(fV, !XV, !1);
+         return IV.name = `${this.name}GlbModel`, IV.AT = !1, (0, yV.i)(IV, this.bakeInScaling), IV
```

#### 910. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7642` → after: `L7697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7697) · [Before (L7642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7642)

```diff
-         this.loadModel(this.CZ, !!jF).then((FF => {
+         this.loadModel(this.RT, !!XV).then((VV => {
```

#### 911. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7645` → after: `L7700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7700) · [Before (L7645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7645)

```diff
-             for (const jF of FF.material.ujF) jF.name = `${this.name}ItemMat`;
+             for (const XV of VV.material.PPV) XV.name = `${this.name}ItemMat`;
```

#### 912. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7647-L7648` → after: `L7702-L7703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7702-L7703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7702-L7703) · [Before (L7647-L7648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7647-L7648)

```diff
-             (0, oj.I)((0, oj.Z)(FF)), (0, wF.d)(FF, (() => {
-               (0, oj.q)((0, oj.Z)(FF), UF.h)
+             (0, pX.E)((0, pX.eb)(VV)), (0, RV.d)(VV, (() => {
+               (0, pX.p)((0, pX.eb)(VV), qV.g)
```

#### 913. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7650` → after: `L7705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7705) · [Before (L7650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7650)

```diff
-           })), FF.gR(!1), this._registerSourceMeshBuffers(FF), (0, uF.e)(FF.material, wF.f), this._sourceMesh = FF;
+           })), VV.bC(!1), this._registerSourceMeshBuffers(VV), (0, AV.e)(VV.material, RV.e), this._sourceMesh = VV;
```

#### 914. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7655` → after: `L7710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7710) · [Before (L7655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7655)

```diff
-             of this._meshParents) jF.BX() || this._attachNewMeshInstanceToParent(jF, HF);
+             of this._meshParents) XV.WK() || this._attachNewMeshInstanceToParent(XV, tV);
```

#### 915. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7676-L7678` → after: `L7731-L7733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7731-L7733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7731-L7733) · [Before (L7676-L7678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7676-L7678)

```diff
-           mq: HF
-         } = (0, Kj.g)();
-         HF.lZ(pF, !1), (0, vj.u)(pF, 0, 0, 0), null === jF || void 0 === jF || jF(FF, pF)
+           Fc: tV
+         } = (0, gX.f)();
+         tV.xT(PV, !1), (0, fX.s)(PV, 0, 0, 0), null === XV || void 0 === XV || XV(VV, PV)
```

#### 916. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7683-L7684` → after: `L7738-L7739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7738-L7739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7738-L7739) · [Before (L7683-L7684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7683-L7684)

```diff
-             const pF = (0, Kj.c)(),
-               HF = pF.iq.metadatas;
+             const PV = (0, gX.d)(),
+               tV = PV.Zc.metadatas;
```

#### 917. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7687` → after: `L7742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7742) · [Before (L7687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7687)

```diff
-               for (const jF in (0, lF.Z)(sF.r)) {
+               for (const XV in (0, LV.S)(TV.v)) {
```

#### 918. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7697` → after: `L7752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7752) · [Before (L7697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7697)

```diff
-             return null !== (jF = Sj.byRoot.get(FF)) && void 0 !== jF ? jF : wj
+             return null !== (XV = NX.byRoot.get(VV)) && void 0 !== XV ? XV : RX
```

#### 919. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7709` → after: `L7764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7764) · [Before (L7709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7709)

```diff
-         const pF = (0, Kj.c)().iq.metadatas[FF];
+         const PV = (0, gX.d)().Zc.metadatas[VV];
```

#### 920. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7714` → after: `L7769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7769) · [Before (L7714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7714)

```diff
-         return null !== (FF = (0, Kj.g)().iq.cFF(this.id)) && void 0 !== FF ? FF : 0
+         return null !== (VV = (0, gX.f)().Zc.mVV(this.id)) && void 0 !== VV ? VV : 0
```

#### 921. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7719-L7720` → after: `L7774-L7775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7774-L7775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7774-L7775) · [Before (L7719-L7720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7719-L7720)

```diff
-         super(FF, jF), this.cuboidShape = ij.c, this.harvestLevel = void 0, this.meshMaterial = void 0, this._sourceMeshGrowing = void 0, this.transTex = void 0, this.texturePerSide = void 0, this.model = void 0, this._shareThinBase = null, this._heldSourceMesh = null;
-         const pF = HF.i[FF];
+         super(VV, XV), this.cuboidShape = kX.d, this.harvestLevel = void 0, this.meshMaterial = void 0, this._sourceMeshGrowing = void 0, this.transTex = void 0, this.texturePerSide = void 0, this.model = void 0, this._shareThinBase = null, this._heldSourceMesh = null;
+         const PV = tV.j[VV];
```

#### 922. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7736` → after: `L7791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7791) · [Before (L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7736)

```diff
-         if (this.usesBlockAtlasMaterial()) HF = RF.c.getBlockAtlasMaterial(FF, this.transTex, null !== (oF = this.unlitStandaloneMesh) && void 0 !== oF && oF);
+         if (this.usesBlockAtlasMaterial()) tV = sV.b.getBlockAtlasMaterial(VV, this.transTex, null !== (pV = this.unlitStandaloneMesh) && void 0 !== pV && pV);
```

#### 923. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7739-L7741` → after: `L7794-L7796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7794-L7796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7794-L7796) · [Before (L7739-L7741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7739-L7741)

```diff
-           HF = (0, cF.d)({
-             name: `${jF}BlockMaterial`,
-             CZ: FF,
+           tV = (0, MV.b)({
+             name: `${XV}BlockMaterial`,
+             RT: VV,
```

#### 924. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7753` → after: `L7808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7808) · [Before (L7753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7753)

```diff
-               (0, AF.b)(FF, !0), (0, oj.I)(FF)
+               (0, hV.d)(VV, !0), (0, pX.E)(VV)
```

#### 925. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7768` → after: `L7823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7823) · [Before (L7768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7768)

```diff
-           dz: !0
+           Zg: !0
```

#### 926. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7773` → after: `L7828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7828) · [Before (L7773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7773)

```diff
-         return this._needsHeldBase(FF) ? `${jF}|held` : jF
+         return this._needsHeldBase(VV) ? `${XV}|held` : XV
```

#### 927. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7776` → after: `L7831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7831) · [Before (L7776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7776)

```diff
-         if (!FF.dz || this._canShareThinBase()) return !1;
+         if (!VV.Zg || this._canShareThinBase()) return !1;
```

#### 928. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7786` → after: `L7841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7841) · [Before (L7786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7786)

```diff
-         return this._shareThinBase ??= this.usesBlockAtlasMaterial() && (0, DF.i)() && null !== (FF = null === (jF = this._perFaceAtlasIdx(!1)) || void 0 === jF ? void 0 : jF.every(Number.isFinite)) && void 0 !== FF && FF, this._shareThinBase
+         return this._shareThinBase ??= this.usesBlockAtlasMaterial() && (0, YV.j)() && null !== (VV = null === (XV = this._perFaceAtlasIdx(!1)) || void 0 === XV ? void 0 : XV.every(Number.isFinite)) && void 0 !== VV && VV, this._shareThinBase
```

#### 929. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7793-L7794` → after: `L7848-L7849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7848-L7849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7848-L7849) · [Before (L7793-L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7793-L7794)

```diff
-         const HF = this._perFaceAtlasIdx(pF.dz),
-           oF = (0, Kj.g)().mq.fn;
+         const tV = this._perFaceAtlasIdx(PV.Zg),
+           pV = (0, gX.f)().Fc.pN;
```

#### 930. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7798` → after: `L7853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7853) · [Before (L7798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7798)

```diff
-         const jF = FF ? SF : GF,
+         const XV = VV ? NV : JV,
```

#### 931. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7805` → after: `L7860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7860) · [Before (L7805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7805)

```diff
-           return jF.map((FF => HF.u[(0, ZF.k)(pF[oF[FF]])]))
+           return XV.map((VV => tV.w[(0, wV.l)(PV[pV[VV]])]))
```

#### 932. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7807` → after: `L7862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7862) · [Before (L7807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7807)

```diff
-         const vF = "string" === typeof pF ? pF : Vj(pF);
+         const fV = "string" === typeof PV ? PV : vX(PV);
```

#### 933. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7809` → after: `L7864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7864) · [Before (L7809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7809)

```diff
-           const FF = HF.u[(0, ZF.k)(vF)];
+           const VV = tV.w[(0, wV.l)(fV)];
```

#### 934. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7825-L7827` → after: `L7880-L7882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7880-L7882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7880-L7882) · [Before (L7825-L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7825-L7827)

```diff
-             mq: oF
-           } = (0, Kj.g)();
-         oF.lZ(HF, !1);
+             Fc: pV
+           } = (0, gX.f)();
+         pV.xT(tV, !1);
```

#### 935. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7829` → after: `L7884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7884) · [Before (L7829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7829)

```diff
-         return (0, vj.u)(HF, 0, 0, 0), HF.Xq.set(vF.x, vF.y, vF.z), HF.vU.aLightLevels === (null === (FF = this._sourceMesh.vU) || void 0 === FF ? void 0 : FF.aLightLevels) && (HF.vU.aLightLevels = (0, Hj.j)()), null === pF || void 0 === pF || pF(HF, HF), HF
+         return (0, fX.s)(tV, 0, 0, 0), tV.Ec.set(fV.x, fV.y, fV.z), tV.uR.aLightLevels === (null === (VV = this._sourceMesh.uR) || void 0 === VV ? void 0 : VV.aLightLevels) && (tV.uR.aLightLevels = (0, tX.p)()), null === PV || void 0 === PV || PV(tV, tV), tV
```

#### 936. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7835` → after: `L7890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7890) · [Before (L7835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7835)

```diff
-           const jF = (0, Kj.g)().mq.TE();
+           const XV = (0, gX.f)().Fc.xJ();
```

#### 937. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7837` → after: `L7892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7892) · [Before (L7837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7837)

```diff
-             materialOverride: RF.c.getBlockAtlasMaterialForGrowing(jF, this.transTex, null !== (FF = this.unlitStandaloneMesh) && void 0 !== FF && FF)
+             materialOverride: sV.b.getBlockAtlasMaterialForGrowing(XV, this.transTex, null !== (VV = this.unlitStandaloneMesh) && void 0 !== VV && VV)
```

#### 938. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7842-L7844` → after: `L7897-L7899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7897-L7899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7897-L7899) · [Before (L7842-L7844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7842-L7844)

```diff
-             mq: pF
-           } = (0, Kj.g)();
-         return pF.lZ(jF, !1), (0, vj.u)(jF, 0, 0, 0), jF
+             Fc: PV
+           } = (0, gX.f)();
+         return PV.xT(XV, !1), (0, fX.s)(XV, 0, 0, 0), XV
```

#### 939. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7849` → after: `L7904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7904) · [Before (L7849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7849)

```diff
-           dz: pF = !1,
+           Zg: PV = !1,
```

#### 940. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7852` → after: `L7907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7907) · [Before (L7852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7852)

```diff
-         } = null !== FF && void 0 !== FF ? FF : {}, vF = [], WF = (0, DF.i)(), tF = this._perFaceAtlasIdx(pF);
+         } = null !== VV && void 0 !== VV ? VV : {}, fV = [], IV = (0, YV.j)(), SV = this._perFaceAtlasIdx(PV);
```

#### 941. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7861-L7863` → after: `L7916-L7918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7916-L7918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7916-L7918) · [Before (L7861-L7863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7861-L7863)

```diff
-         const KF = tF ? (0, ij.t)(HF, tF) : void 0,
-           zF = xj(`${this.name}${pF?"Held":""}Block`, HF, vF, KF, oF);
-         return zF.material = null !== jF && void 0 !== jF ? jF : this.meshMaterial, jF || ((0, nF.i)(zF), (0, BF.d)(zF), Xj(zF, this.shaderPackItem(0, void 0))), zF.gR(!1), zF.gZ = !1, zF
+         const gV = SV ? (0, kX.x)(tV, SV) : void 0,
+           jV = iX(`${this.name}${PV?"Held":""}Block`, tV, fV, gV, pV);
+         return jV.material = null !== XV && void 0 !== XV ? XV : this.meshMaterial, XV || ((0, QV.h)(jV), (0, oV.b)(jV), OX(jV, this.shaderPackItem(0, void 0))), jV.bC(!1), jV.AT = !1, jV
```

#### 942. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7868` → after: `L7923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7923) · [Before (L7868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7868)

```diff
-         super(FF, jF), this.type = "SlabBlock", this.cuboidShape = ij.g
+         super(VV, XV), this.type = "SlabBlock", this.cuboidShape = kX.f
```

#### 943. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7873` → after: `L7928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7928) · [Before (L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7873)

```diff
-         super(FF, jF), this.type = "StairsBlock", this.cuboidShape = ij.h
+         super(VV, XV), this.type = "StairsBlock", this.cuboidShape = kX.i
```

#### 944. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7879-L7881` → after: `L7934-L7936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7934-L7936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7934-L7936) · [Before (L7879-L7881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7879-L7881)

```diff
-         super(FF, jF), this.droppedMeshTypeScale = .8 * CF.i.droppedBlockSize, this.droppedMeshOffset = 1.3 * CF.i.droppedBlockSize, this.bakeInScaling = 1 / 4 * (null !== (pF = this.heldItemScale) && void 0 !== pF ? pF : 1);
-         const oF = HF.i[FF];
-         oF.blockModelItem && (console.assert(void 0 !== oF.blockModel, `If blockModelItem is true blockModel must be defined: Failed for ${FF}`), this.modelDefault = {
+         super(VV, XV), this.droppedMeshTypeScale = .8 * ZV.e.droppedBlockSize, this.droppedMeshOffset = 1.3 * ZV.e.droppedBlockSize, this.bakeInScaling = 1 / 4 * (null !== (PV = this.heldItemScale) && void 0 !== PV ? PV : 1);
+         const pV = tV.j[VV];
+         pV.blockModelItem && (console.assert(void 0 !== pV.blockModel, `If blockModelItem is true blockModel must be defined: Failed for ${VV}`), this.modelDefault = {
```

#### 945. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7883-L7884` → after: `L7938-L7939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7938-L7939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7938-L7939) · [Before (L7883-L7884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7883-L7884)

```diff
-           type: EF.e.BLOCK
-         }, this.modelSource = JF.d.getModel(this.modelDefault.name, EF.e.BLOCK)), this.type = "TwoDBlock"
+           type: DV.g.BLOCK
+         }, this.modelSource = eV.e.getModel(this.modelDefault.name, DV.g.BLOCK)), this.type = "TwoDBlock"
```

#### 946. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7890` → after: `L7945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7945) · [Before (L7890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7890)

```diff
-         super(FF, jF), this.droppedMeshTypeScale = .8 * CF.i.droppedBlockSize, this.droppedMeshOffset = 1.3 * CF.i.droppedBlockSize, this.bakeInScaling = 1 / 4 * (null !== (pF = this.heldItemScale) && void 0 !== pF ? pF : 1), this.type = "TwoDItem"
+         super(VV, XV), this.droppedMeshTypeScale = .8 * ZV.e.droppedBlockSize, this.droppedMeshOffset = 1.3 * ZV.e.droppedBlockSize, this.bakeInScaling = 1 / 4 * (null !== (PV = this.heldItemScale) && void 0 !== PV ? PV : 1), this.type = "TwoDItem"
```

#### 947. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7895` → after: `L7950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7950) · [Before (L7895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7895)

```diff
-         super(FF, jF), this.armourReduction = void 0, this.type = "TwoDArmour", this.armourReduction = sF.n[FF].armourReduction
+         super(VV, XV), this.armourReduction = void 0, this.type = "TwoDArmour", this.armourReduction = TV.q[VV].armourReduction
```

#### 948. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7900` → after: `L7955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7955) · [Before (L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7900)

```diff
-       (0, xF.g)(), Kj.j.itemsClient = pp, Kj.j.blocksClient = Hp, Kj.j.nonBlocksClient = op
+       (0, iV.e)(), gX.j.itemsClient = PP, gX.j.blocksClient = tP, gX.j.nonBlocksClient = pP
```

#### 949. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7909-L7914` → after: `L7964-L7969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7964-L7969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7964-L7969) · [Before (L7909-L7914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7909-L7914)

```diff
-             super(FF, jF), this.gunType = void 0, this.fireRate = void 0, this.fireRateWithHeldTouch = void 0, this.equipDelay = void 0, this.shotPelletCount = void 0, this.msPerRound = void 0, this.cadenceMs = void 0, this.reloadTime = void 0, this.clipSize = void 0, this.reload … [truncated]
-             const KF = sF.n[FF];
-             this.gunType = KF.gunType, this.scopeType = KF.scopeType, this.fireRate = KF.fireRate, this.fireRateWithHeldTouch = KF.fireRateWithHeldTouch, this.equipDelay = KF.equipDelay, this.damage = KF.damage, this.shotPelletCount = KF.shotPelletCount, this.msPerRound = KF.msPe … [truncated]
-             const zF = (0, cF.d)({
-                 name: `${FF}BulletMeshMaterial`,
-                 CZ: jF,
+             super(VV, XV), this.gunType = void 0, this.fireRate = void 0, this.fireRateWithHeldTouch = void 0, this.equipDelay = void 0, this.shotPelletCount = void 0, this.msPerRound = void 0, this.cadenceMs = void 0, this.reloadTime = void 0, this.clipSize = void 0, this.reload … [truncated]
+             const gV = TV.q[VV];
+             this.gunType = gV.gunType, this.scopeType = gV.scopeType, this.fireRate = gV.fireRate, this.fireRateWithHeldTouch = gV.fireRateWithHeldTouch, this.equipDelay = gV.equipDelay, this.damage = gV.damage, this.shotPelletCount = gV.shotPelletCount, this.msPerRound = gV.msPe … [truncated]
+             const jV = (0, MV.b)({
+                 name: `${VV}BulletMeshMaterial`,
+                 RT: XV,
```

#### 950. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7923-L7925` → after: `L7978-L7980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7978-L7980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7978-L7980) · [Before (L7923-L7925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7923-L7925)

```diff
-                 mq: CF
-               } = (0, Kj.g)();
-             this.bulletCasingMesh = (0, jj.s)(CF, `${this.name}BulletCasingMesh`, (0, tj.d)({
+                 Fc: ZV
+               } = (0, gX.f)();
+             this.bulletCasingMesh = (0, XX.m)(ZV, `${this.name}BulletCasingMesh`, (0, SX.e)({
```

#### 951. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7929-L7932` → after: `L7984-L7987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7984-L7987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7984-L7987) · [Before (L7929-L7932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7929-L7932)

```diff
-             })), this.bulletCasingMesh.material = zF, this.bulletCasingMesh.gZ = !1;
-             const qF = (0, cF.d)({
-               name: `${FF}BulletHitBillboard`,
-               CZ: jF,
+             })), this.bulletCasingMesh.material = jV, this.bulletCasingMesh.AT = !1;
+             const cV = (0, MV.b)({
+               name: `${VV}BulletHitBillboard`,
+               RT: XV,
```

#### 952. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7939` → after: `L7994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7994) · [Before (L7939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7939)

```diff
-             this.bulletHitBillboardPlane = (0, jj.s)(CF, `${this.name}BulletHitBillboardPlane`, (0, tj.l)({
+             this.bulletHitBillboardPlane = (0, XX.m)(ZV, `${this.name}BulletHitBillboardPlane`, (0, SX.k)({
```

#### 953. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7942-L7945` → after: `L7997-L8000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R7997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L7997-L8000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L7997-L8000) · [Before (L7942-L7945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7942-L7945)

```diff
-             })), this.bulletHitBillboardPlane.gZ = !1, this.bulletHitBillboardPlane.material = qF;
-             const gF = (0, cF.d)({
-               name: `${FF}BulletMeshMaterial`,
-               CZ: jF,
+             })), this.bulletHitBillboardPlane.AT = !1, this.bulletHitBillboardPlane.material = cV;
+             const bV = (0, MV.b)({
+               name: `${VV}BulletMeshMaterial`,
+               RT: XV,
```

#### 954. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7954` → after: `L8009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8009) · [Before (L7954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7954)

```diff
-             this.movingBulletMesh = (0, jj.s)(CF, `${this.name}MovingBulletMesh`, (0, tj.d)({
+             this.movingBulletMesh = (0, XX.m)(ZV, `${this.name}MovingBulletMesh`, (0, SX.e)({
```

#### 955. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7958` → after: `L8013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8013) · [Before (L7958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7958)

```diff
-             })), this.movingBulletMesh.material = gF, this.movingBulletMesh.gZ = !1, this.bakeInScaling = .19 * this.heldItemScale, this.droppedMeshTypeScale = .1, this.droppedMeshOffset = .5
+             })), this.movingBulletMesh.material = bV, this.movingBulletMesh.AT = !1, this.bakeInScaling = .19 * this.heldItemScale, this.droppedMeshTypeScale = .1, this.droppedMeshOffset = .5
```

#### 956. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7977` → after: `L8032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8032) · [Before (L7977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7977)

```diff
-             super(FF, jF), this.harvests = void 0, this.multiplier = void 0, this.level = void 0, this.type = "TwoDTool", this.harvests = sF.n[FF].harvests, this.multiplier = sF.n[FF].multiplier, this.level = sF.n[FF].level
+             super(VV, XV), this.harvests = void 0, this.multiplier = void 0, this.level = void 0, this.type = "TwoDTool", this.harvests = TV.q[VV].harvests, this.multiplier = TV.q[VV].multiplier, this.level = TV.q[VV].level
```

#### 957. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7984-L7985` → after: `L8039-L8040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8039-L8040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8039-L8040) · [Before (L7984-L7985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7984-L7985)

```diff
-             super(FF, jF), this._armourTint = void 0, this.type = "GrayscaleTwoDArmour", this._armourTint = null !== (pF = (0, yF.d)(FF)) && void 0 !== pF ? pF : [255, 255, 255];
-             const HF = `Wood ${(0,iF.Gb)(FF)}`;
+             super(VV, XV), this._armourTint = void 0, this.type = "GrayscaleTwoDArmour", this._armourTint = null !== (PV = (0, nV.f)(VV)) && void 0 !== PV ? PV : [255, 255, 255];
+             const tV = `Wood ${(0,kV.Mb)(VV)}`;
```

#### 958. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7987-L7988` → after: `L8042-L8043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8042-L8043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8042-L8043) · [Before (L7987-L7988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7987-L7988)

```diff
-               type: EF.i.HTTP,
-               url: this.isCustom ? `${dF.clientSideServerUrls.staticUrl}/models/${(0,iF.Yb)((0,zj.b)().gameNameWithVariation)}/${HF}.glb` : `${dF.clientSideServerUrls.staticUrl}/models/${HF}.glb`
+               type: DV.k.HTTP,
+               url: this.isCustom ? `${BV.clientSideServerUrls.staticUrl}/models/${(0,kV.bc)((0,jX.d)().gameNameWithVariation)}/${tV}.glb` : `${BV.clientSideServerUrls.staticUrl}/models/${tV}.glb`
```

#### 959. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7994` → after: `L8049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8049) · [Before (L7994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7994)

```diff
-               CZ: jF
+               RT: XV
```

#### 960. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L7998-L7999` → after: `L8053-L8054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8053-L8054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8053-L8054) · [Before (L7998-L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L7998-L7999)

```diff
-             } = hF.c;
-             return (0, cF.d)({
+             } = UV.e;
+             return (0, MV.b)({
```

#### 961. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8001` → after: `L8056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8056) · [Before (L8001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8001)

```diff
-               CZ: jF,
+               RT: XV,
```

#### 962. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8005` → after: `L8060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8060) · [Before (L8005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8005)

```diff
-                   url: sj[(0, iF.Gb)(FF)],
+                   url: TX[(0, kV.Mb)(VV)],
```

#### 963. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8008` → after: `L8063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8063) · [Before (L8008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8008)

```diff
-                   samplingMode: Wj.i.nearestNearestMipLinear,
+                   samplingMode: IX.h.nearestNearestMipLinear,
```

#### 964. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8019` → after: `L8074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8074) · [Before (L8019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8019)

```diff
-                 (0, oj.q)(FF, eF.d, {
+                 (0, pX.p)(VV, GV.c, {
```

#### 965. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8026` → after: `L8081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8081) · [Before (L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8026)

```diff
-             super._registerSourceMeshBuffers(FF), FF.pU("aArmourTint", 4), FF.pU("aAtlasIdx1", 1), FF.vU.aArmourTint = (0, QF.r)(...this._armourTint, 0), FF.vU.aAtlasIdx1 = 0
+             super._registerSourceMeshBuffers(VV), VV.bR("aArmourTint", 4), VV.bR("aAtlasIdx1", 1), VV.uR.aArmourTint = (0, FV.q)(...this._armourTint, 0), VV.uR.aAtlasIdx1 = 0
```

#### 966. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8037` → after: `L8092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8092) · [Before (L8037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8037)

```diff
-             const HF = (0, Kj.g)().mq.fn,
+             const tV = (0, gX.f)().Fc.pN,
```

#### 967. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8058` → after: `L8113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8113) · [Before (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8058)

```diff
-       if (FF in HF.i) {
+       if (VV in tV.j) {
```

#### 968. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8060-L8061` → after: `L8115-L8116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8115-L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8115-L8116) · [Before (L8060-L8061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8060-L8061)

```diff
-         const oF = null === (WF = HF.i[FF].model) || void 0 === WF ? void 0 : WF.split("|")[0];
-         vF = HF.i[FF].model || HF.i[FF].twoDBlockItem ? vp[oF] ? new vp[oF](FF, pF) : new Pj(FF, pF) : new uj(FF, pF), Hp[FF] = vF, Hp[jF] = vF
+         const pV = null === (IV = tV.j[VV].model) || void 0 === IV ? void 0 : IV.split("|")[0];
+         fV = tV.j[VV].model || tV.j[VV].twoDBlockItem ? fP[pV] ? new fP[pV](VV, PV) : new HX(VV, PV) : new AX(VV, PV), tP[VV] = fV, tP[XV] = fV
```

#### 969. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8066` → after: `L8121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8121) · [Before (L8066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8066)

```diff
-   40462: (FF, jF, pF) => {
+   41038: (VV, XV, PV) => {
```

#### 970. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8068-L8070` → after: `L8123-L8125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8123-L8125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8123-L8125) · [Before (L8068-L8070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8068-L8070)

```diff
-       e: () => JF,
-       h: () => KF,
-       i: () => yF
+       c: () => eV,
+       f: () => gV,
+       h: () => nV
```

#### 971. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8072-L8076` → after: `L8127-L8131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8127-L8131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8127-L8131) · [Before (L8072-L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8072-L8076)

```diff
-     var HF = pF(39408),
-       oF = pF(39661),
-       vF = pF(40224),
-       WF = pF(39800),
-       tF = pF(39494);
+     var tV = PV(39964),
+       pV = PV(40243),
+       fV = PV(40786),
+       IV = PV(40394),
+       SV = PV(40070);
```

#### 972. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8079` → after: `L8134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8134) · [Before (L8079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8079)

```diff
-         this.modelUrl = FF, this.container = jF, this.adoptedNodes = pF, this.CZ = HF
+         this.modelUrl = VV, this.container = XV, this.adoptedNodes = PV, this.RT = tV
```

#### 973. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8084` → after: `L8139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8139) · [Before (L8084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8084)

```diff
-         if (!oF) throw new Error(`Could not find root node in model: ${HF}`);
+         if (!pV) throw new Error(`Could not find root node in model: ${tV}`);
```

#### 974. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8086` → after: `L8141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8141) · [Before (L8086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8086)

```diff
-         oF.Xq.set(-oF.Xq.x, oF.Xq.y, oF.Xq.z), qF(oF, vF);
+         pV.Ec.set(-pV.Ec.x, pV.Ec.y, pV.Ec.z), cV(pV, fV);
```

#### 975. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8096` → after: `L8151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8151) · [Before (L8096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8096)

```diff
-         return vF.Xq.set(-vF.Xq.x, vF.Xq.y, vF.Xq.z), {
+         return fV.Ec.set(-fV.Ec.x, fV.Ec.y, fV.Ec.z), {
```

#### 976. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8107` → after: `L8162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8162) · [Before (L8107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8107)

```diff
-         if (0 === HF.length) return void console.warn(`Mesh "${pF}" not found in model: ${this.modelUrl}`);
+         if (0 === tV.length) return void console.warn(`Mesh "${PV}" not found in model: ${this.modelUrl}`);
```

#### 977. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8109` → after: `L8164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8164) · [Before (L8109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8109)

```diff
-         if (!oF) throw new Error(`Could not merge the meshes named ${pF} in model: ${this.modelUrl}`);
+         if (!pV) throw new Error(`Could not merge the meshes named ${PV} in model: ${this.modelUrl}`);
```

#### 978. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8123` → after: `L8178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8178) · [Before (L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8123)

```diff
-             const FF = gF(pF, vF, this.CZ),
+             const VV = bV(PV, fV, this.RT),
```

#### 979. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8128` → after: `L8183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8183) · [Before (L8128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8128)

```diff
-         else console.warn(`Node "${pF}" not found in model: ${this.modelUrl}`)
+         else console.warn(`Node "${PV}" not found in model: ${this.modelUrl}`)
```

#### 980. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8138` → after: `L8193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8193) · [Before (L8138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8138)

```diff
-             const FF = "string" === typeof tF ? tF : tF.nodeName;
+             const VV = "string" === typeof SV ? SV : SV.nodeName;
```

#### 981. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8144` → after: `L8199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8199) · [Before (L8144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8144)

```diff
-         if (0 === zF.length) return void console.warn(`No descendant meshes under "${HF}" to merge in model: ${this.modelUrl}`);
+         if (0 === jV.length) return void console.warn(`No descendant meshes under "${tV}" to merge in model: ${this.modelUrl}`);
```

#### 982. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8158` → after: `L8213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8213) · [Before (L8158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8158)

```diff
-         if (!sF) return void console.warn(`Merge failed for "${HF}" in model: ${this.modelUrl}`);
+         if (!TV) return void console.warn(`Merge failed for "${tV}" in model: ${this.modelUrl}`);
```

#### 983. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8164` → after: `L8219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8219) · [Before (L8164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8164)

```diff
-           of gF) null === iF || iF.BX() || (iF.computeWorldMatrix(!0), lF(tF, iF), CF(tF, ZF.multiply(iF.getWorldMatrix().clone().invert())));
+           of bV) null === kV || kV.WK() || (kV.computeWorldMatrix(!0), LV(SV, kV), ZV(SV, wV.multiply(kV.getWorldMatrix().clone().invert())));
```

#### 984. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8174` → after: `L8229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8229) · [Before (L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8174)

```diff
-         return null !== (jF = null !== (pF = this.container.transformNodes.find((jF => jF.name === FF))) && void 0 !== pF ? pF : this.container.meshes.find((jF => jF.name === FF))) && void 0 !== jF ? jF : null
+         return null !== (XV = null !== (PV = this.container.transformNodes.find((XV => XV.name === VV))) && void 0 !== PV ? PV : this.container.meshes.find((XV => XV.name === VV))) && void 0 !== XV ? XV : null
```

#### 985. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8183` → after: `L8238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8238) · [Before (L8183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8183)

```diff
-         for (const jF of [...FF]) jF.BX() || this.adoptedNodes.has(jF) || jF.dispose()
+         for (const XV of [...VV]) XV.WK() || this.adoptedNodes.has(XV) || XV.dispose()
```

#### 986. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8192` → after: `L8247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8247) · [Before (L8192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8192)

```diff
-       const pF = new HF.wl,
+       const PV = new tV.hL,
```

#### 987. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8194-L8195` → after: `L8249-L8250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8249-L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8249-L8250) · [Before (L8194-L8195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8194-L8195)

```diff
-         vF = new HF.wl;
-       jF.decompose(vF, oF, pF), FF.position = pF, FF.rotationQuaternion = oF, FF.Xq = vF
+         fV = new tV.hL;
+       XV.decompose(fV, pV, PV), VV.position = PV, VV.rotationQuaternion = pV, VV.Ec = fV
```

#### 988. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8200` → after: `L8255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8255) · [Before (L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8200)

```diff
-       jF.position = FF.position.clone(), pF ? jF.rotationQuaternion = new HF.Quaternion(pF.x, pF.y, pF.z, pF.w) : jF.rotation = FF.rotation.clone(), jF.Xq = FF.Xq.clone()
+       XV.position = VV.position.clone(), PV ? XV.rotationQuaternion = new tV.Quaternion(PV.x, PV.y, PV.z, PV.w) : XV.rotation = VV.rotation.clone(), XV.Ec = VV.Ec.clone()
```

#### 989. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8204` → after: `L8259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8259) · [Before (L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8204)

```diff
-       return (0, oF.h)(jF) ? (0, vF.w)(jF.mq, FF) : new((0, WF.c)().TransformNode)(FF, pF)
+       return (0, pV.e)(XV) ? (0, fV.o)(XV.Fc, VV) : new((0, IV.b)().TransformNode)(VV, PV)
```

#### 990. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8208` → after: `L8263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8263) · [Before (L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8208)

```diff
-       return (0, oF.h)(FF[0]) ? (0, vF.q)(FF, !1) : (0, tF.q)(FF)
+       return (0, pV.e)(VV[0]) ? (0, fV.i)(VV, !1) : (0, SV.r)(VV)
```

#### 991. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8216` → after: `L8271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8271) · [Before (L8216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8216)

```diff
-       return ["Mesh", "LiteMesh"].includes(FF.getClassName()) && FF.getTotalVertices() > 0 ? FF : null
+       return ["Mesh", "LiteMesh"].includes(VV.getClassName()) && VV.getTotalVertices() > 0 ? VV : null
```

#### 992. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8236` → after: `L8291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8291) · [Before (L8236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8236)

```diff
-   40241: (FF, jF, pF) => {
+   40804: (VV, XV, PV) => {
```

#### 993. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8238` → after: `L8293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8293) · [Before (L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8238)

```diff
-       B: () => YF,
+       b: () => CV,
```

#### 994. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8240-L8243` → after: `L8295-L8298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8295-L8298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8295-L8298) · [Before (L8240-L8243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8240-L8243)

```diff
-       h: () => LF,
-       j: () => mF,
-       l: () => xF,
-       p: () => dF,
+       f: () => KV,
+       i: () => iV,
+       k: () => BV,
+       o: () => FV,
```

#### 995. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8246` → after: `L8301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8301) · [Before (L8246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8246)

```diff
-       w: () => VF,
+       u: () => dV,
```

#### 996. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8249-L8255` → after: `L8304-L8310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8304-L8310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8304-L8310) · [Before (L8249-L8255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8249-L8255)

```diff
-     var HF = pF(3120),
-       oF = pF(10797),
-       vF = pF(182),
-       WF = pF(1371),
-       tF = pF(2197),
-       KF = pF(4678),
-       zF = pF(375),
+     var tV = PV(3333),
+       pV = PV(11060),
+       fV = PV(219),
+       IV = PV(1400),
+       SV = PV(2263),
+       gV = PV(4986),
+       jV = PV(420),
```

#### 997. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8257-L8262` → after: `L8312-L8317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8312-L8317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8312-L8317) · [Before (L8257-L8262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8257-L8262)

```diff
-       qF = pF(2511),
-       gF = pF(40194),
-       iF = pF(39566),
-       lF = pF(39408),
-       sF = pF(654),
-       ZF = pF(40250);
+       cV = PV(2718),
+       bV = PV(40742),
+       kV = PV(40148),
+       LV = PV(39964),
+       TV = PV(674),
+       wV = PV(40811);
```

#### 998. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8266` → after: `L8321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8321) · [Before (L8266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8266)

```diff
-       DF = (0, KF.g)("square_particle"),
+       YV = (0, gV.f)("square_particle"),
```

#### 999. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8270-L8272` → after: `L8325-L8327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8325-L8327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8325-L8327) · [Before (L8270-L8272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8270-L8272)

```diff
-         this.pSystem = void 0, this.startedSystem = !1, this.Lg = void 0, this.boxWidth = .8, this.currentRampColoursBlockId = void 0, this.Lg = FF;
-         const jF = FF.mq.JA("breakingParticles", 430);
-         this.pSystem = jF, jF.texture = (0, iF.s)(FF.mq.TE(), DF), jF.blendMode = HF.g.Standard, this.pSystem.addColorGradient(1, (0, gF.r)(255, 255, 255, hF), (0, gF.r)(255, 255, 255, 1)), this.pSystem.useRampGradients = !0, this.pSystem.addColorRemapGradient(0, hF, 1), this.pSy … [truncated]
+         this.pSystem = void 0, this.startedSystem = !1, this.rb = void 0, this.boxWidth = .8, this.currentRampColoursBlockId = void 0, this.rb = VV;
+         const XV = VV.Fc.gR("breakingParticles", 430);
+         this.pSystem = XV, XV.texture = (0, kV.r)(VV.Fc.xJ(), YV), XV.blendMode = tV.g.Standard, this.pSystem.addColorGradient(1, (0, bV.q)(255, 255, 255, UV), (0, bV.q)(255, 255, 255, 1)), this.pSystem.useRampGradients = !0, this.pSystem.addColorRemapGradient(0, UV, 1), this.pSy … [truncated]
```

#### 1000. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8275-L8276` → after: `L8330-L8331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8330-L8331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8330-L8331) · [Before (L8275-L8276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8275-L8276)

```diff
-         if (!FF || null === this.Lg.TpF) return void(this.startedSystem && (this.pSystem.stop(), this.startedSystem = !1));
-         const jF = this.Lg.TpF,
+         if (!VV || null === this.rb.BPV) return void(this.startedSystem && (this.pSystem.stop(), this.startedSystem = !1));
+         const XV = this.rb.BPV,
```

#### 1001. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8280-L8281` → after: `L8335-L8336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8335-L8336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8335-L8336) · [Before (L8280-L8281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8280-L8281)

```diff
-           } = (0, ZF.c)(jF.position, oF.i[jF.QFF].LZ, 0, this.boxWidth);
-         (0, gF.u)(this.pSystem, pF, HF), this.updateParticleSystemColour();
+           } = (0, wV.c)(XV.position, pV.j[XV.zVV].Tw, 0, this.boxWidth);
+         (0, bV.x)(this.pSystem, PV, tV), this.updateParticleSystemColour();
```

#### 1002. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8284` → after: `L8339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8339) · [Before (L8284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8284)

```diff
-         vF.x = this.Lg.TpF.normal[0] + 1, vF.y = this.Lg.TpF.normal[1] + 1, vF.z = this.Lg.TpF.normal[2] + 1, WF.x = this.Lg.TpF.normal[0] - 1, WF.y = this.Lg.TpF.normal[1] - 1, WF.z = this.Lg.TpF.normal[2] - 1, 0 !== this.Lg.TpF.normal[0] ? (vF.x = this.Lg.TpF.normal[0], WF.x =  … [truncated]
+         fV.x = this.rb.BPV.normal[0] + 1, fV.y = this.rb.BPV.normal[1] + 1, fV.z = this.rb.BPV.normal[2] + 1, IV.x = this.rb.BPV.normal[0] - 1, IV.y = this.rb.BPV.normal[1] - 1, IV.z = this.rb.BPV.normal[2] - 1, 0 !== this.rb.BPV.normal[0] ? (fV.x = this.rb.BPV.normal[0], IV.x =  … [truncated]
```

#### 1003. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8287` → after: `L8342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8342) · [Before (L8287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8287)

```diff
-         const FF = this.Lg.QJ(this.Lg.TpF.position);
+         const VV = this.rb.mY(this.rb.BPV.position);
```

#### 1004. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8289` → after: `L8344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8344) · [Before (L8289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8289)

```diff
-         const jF = bF.getUniqueColoursForParticleSystem(this.Lg.TpF.position);
+         const XV = CV.getUniqueColoursForParticleSystem(this.rb.BPV.position);
```

#### 1005. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8309-L8311` → after: `L8364-L8366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8364-L8366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8364-L8366) · [Before (L8309-L8311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8309-L8311)

```diff
-         const jF = (0, qF.g)().QJ(FF);
-         if (0 !== jF) return KF.d.getAverageColours((0, qF.c)().getMetaInfo(jF).rootName);
-         console.error(new Error(`getPosColourForParticleSystem called on air block ${JSON.stringify(FF)}`).stack)
+         const XV = (0, cV.f)().mY(VV);
+         if (0 !== XV) return gV.e.getAverageColours((0, cV.d)().getMetaInfo(XV).rootName);
+         console.error(new Error(`getPosColourForParticleSystem called on air block ${JSON.stringify(VV)}`).stack)
```

#### 1006. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8314` → after: `L8369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8369) · [Before (L8314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8314)

```diff
-     const OF = (0, KF.g)("generic_2");
+     const lV = (0, gV.f)("generic_2");
```

#### 1007. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8316` → after: `L8371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8371) · [Before (L8316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8316)

```diff
-     const XF = (0, KF.g)("critical_hit");
+     const OV = (0, gV.f)("critical_hit");
```

#### 1008. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8320-L8325` → after: `L8375-L8380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8375-L8380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8375-L8380) · [Before (L8320-L8325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8320-L8325)

```diff
-       const jF = FF.mq.JA("sprintParticles", 50);
-       jF.texture = (0, iF.s)(FF.mq.TE(), OF), jF.blendMode = HF.g.Standard, jF.addColorGradient(0, (0, gF.r)(213, 237, 255, 1), (0, gF.r)(109, 170, 238, 1)), jF.addColorGradient(.2, (0, gF.r)(213, 237, 255, 1), (0, gF.r)(109, 170, 238, 1)), jF.addColorGradient(1, (0, gF.r)(213, 2 … [truncated]
-       jF.minLifeTime = .2, jF.maxLifeTime = .4, jF.minEmitPower = 30, jF.maxEmitPower = 50, jF.emitRate = 5, jF.gravity = new lF.wl(0, -100, 0), jF.minSize = .15, jF.maxSize = .3, jF.addVelocityGradient(0, .075, .15), jF.addVelocityGradient(1, .075, .15), (0, gF.y)(FF, jF), jF.cr … [truncated]
-       const pF = FF.mq.JA("Io", 50);
-       pF.texture = (0, iF.s)(FF.mq.TE(), XF), pF.blendMode = HF.g.Standard, pF.addColorGradient(0, (0, gF.r)(255, 167, 0, 1), (0, gF.r)(255, 103, 0, 1)), pF.addColorGradient(.2, (0, gF.r)(255, 167, 0, 1), (0, gF.r)(255, 103, 0, 1)), pF.addColorGradient(1, (0, gF.r)(255, 167, 0, 0 … [truncated]
-       pF.minLifeTime = .15, pF.maxLifeTime = .3, pF.minEmitPower = 30, pF.maxEmitPower = 50, pF.emitRate = 5, pF.gravity = new lF.wl(0, -100, 0), pF.minSize = .15, pF.maxSize = .3, pF.addVelocityGradient(0, .075, .15), pF.addVelocityGradient(1, .075, .15), (0, gF.y)(FF, pF), pF.c … [truncated]
+       const XV = VV.Fc.gR("sprintParticles", 50);
+       XV.texture = (0, kV.r)(VV.Fc.xJ(), lV), XV.blendMode = tV.g.Standard, XV.addColorGradient(0, (0, bV.q)(213, 237, 255, 1), (0, bV.q)(109, 170, 238, 1)), XV.addColorGradient(.2, (0, bV.q)(213, 237, 255, 1), (0, bV.q)(109, 170, 238, 1)), XV.addColorGradient(1, (0, bV.q)(213, 2 … [truncated]
+       XV.minLifeTime = .2, XV.maxLifeTime = .4, XV.minEmitPower = 30, XV.maxEmitPower = 50, XV.emitRate = 5, XV.gravity = new LV.hL(0, -100, 0), XV.minSize = .15, XV.maxSize = .3, XV.addVelocityGradient(0, .075, .15), XV.addVelocityGradient(1, .075, .15), (0, bV.C)(VV, XV), XV.cr … [truncated]
+       const PV = VV.Fc.gR("Op", 50);
+       PV.texture = (0, kV.r)(VV.Fc.xJ(), OV), PV.blendMode = tV.g.Standard, PV.addColorGradient(0, (0, bV.q)(255, 167, 0, 1), (0, bV.q)(255, 103, 0, 1)), PV.addColorGradient(.2, (0, bV.q)(255, 167, 0, 1), (0, bV.q)(255, 103, 0, 1)), PV.addColorGradient(1, (0, bV.q)(255, 167, 0, 0 … [truncated]
+       PV.minLifeTime = .15, PV.maxLifeTime = .3, PV.minEmitPower = 30, PV.maxEmitPower = 50, PV.emitRate = 5, PV.gravity = new LV.hL(0, -100, 0), PV.minSize = .15, PV.maxSize = .3, PV.addVelocityGradient(0, .075, .15), PV.addVelocityGradient(1, .075, .15), (0, bV.C)(VV, PV), PV.c … [truncated]
```

#### 1009. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8426` → after: `L8481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8481) · [Before (L8426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8426)

```diff
-         this.pSystem = FF, this.maxLifetimeSecs = jF, this.stopTimeout = null, this.started = !1, this.stopAt = 0, this.xl = !1, FF.manualEmitCount = 0
+         this.pSystem = VV, this.maxLifetimeSecs = XV, this.stopTimeout = null, this.started = !1, this.stopAt = 0, this.KL = !1, VV.manualEmitCount = 0
```

#### 1010. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8429` → after: `L8484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8484) · [Before (L8429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8429)

```diff
-         this.xl || (this.pSystem.manualEmitCount = FF, this.started || (this.pSystem.start(), this.started = !0), this.stopAt = performance.now() + 1e3 * this.maxLifetimeSecs, null === this.stopTimeout && this.scheduleStop(1e3 * this.maxLifetimeSecs))
+         this.KL || (this.pSystem.manualEmitCount = VV, this.started || (this.pSystem.start(), this.started = !0), this.stopAt = performance.now() + 1e3 * this.maxLifetimeSecs, null === this.stopTimeout && this.scheduleStop(1e3 * this.maxLifetimeSecs))
```

#### 1011. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8432` → after: `L8487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8487) · [Before (L8432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8432)

```diff
-         this.xl = !0, null !== this.stopTimeout && (clearTimeout(this.stopTimeout), this.stopTimeout = null), this.pSystem.dispose()
+         this.KL = !0, null !== this.stopTimeout && (clearTimeout(this.stopTimeout), this.stopTimeout = null), this.pSystem.dispose()
```

#### 1012. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8444` → after: `L8499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8499) · [Before (L8444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8444)

```diff
-       (0, gF.y)(FF, jF.pSystem), (0, gF.x)(jF.pSystem, pF), jF.emitAmount(HF)
+       (0, bV.C)(VV, XV.pSystem), (0, bV.y)(XV.pSystem, PV), XV.emitAmount(tV)
```

#### 1013. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8446` → after: `L8501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8501) · [Before (L8446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8446)

```diff
-     const fF = (0, oF.l)("Fat Brown Mushroom");
+     const zV = (0, pV.m)("Fat Brown Mushroom");
```

#### 1014. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8450` → after: `L8505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8505) · [Before (L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8450)

```diff
-       VF(FF, jF === fF ? WF.e.BounceBrownMushroom : WF.e.BounceRedMushroom, pF)
+       vV(VV, XV === zV ? IV.h.BounceBrownMushroom : IV.h.BounceRedMushroom, PV)
```

#### 1015. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8454` → after: `L8509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8509) · [Before (L8454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8454)

```diff
-       const HF = jF === WF.e.Bunnyhop || jF === WF.e.JumpPad;
+       const tV = XV === IV.h.Bunnyhop || XV === IV.h.JumpPad;
```

#### 1016. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8456-L8457` → after: `L8511-L8512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8511-L8512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8511-L8512) · [Before (L8456-L8457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8456-L8457)

```diff
-       jF === WF.e.Bunnyhop ? (oF = [213, 237, 255], tF = [109, 170, 238]) : jF === WF.e.BounceRedMushroom ? (oF = [196, 63, 63], tF = [148, 53, 53]) : jF === WF.e.BounceBrownMushroom ? (oF = [186, 132, 91], tF = [153, 107, 72]) : jF === WF.e.BunnyhopBounce ? (oF = [217, 170, 2],  … [truncated]
-       const KF = FF.HO.LJ(FF.XE);
+       XV === IV.h.Bunnyhop ? (pV = [213, 237, 255], SV = [109, 170, 238]) : XV === IV.h.BounceRedMushroom ? (pV = [196, 63, 63], SV = [148, 53, 53]) : XV === IV.h.BounceBrownMushroom ? (pV = [186, 132, 91], SV = [153, 107, 72]) : XV === IV.h.BunnyhopBounce ? (pV = [217, 170, 2],  … [truncated]
+       const gV = VV.QE.jU(VV.GJ);
```

#### 1017. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8460` → after: `L8515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8515) · [Before (L8460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8460)

```diff
-         const FF = 1 === pF[1] ? vF.i.Jy - .4 : 0;
+         const VV = 1 === PV[1] ? fV.e.Ln - .4 : 0;
```

#### 1018. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8468` → after: `L8523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8523) · [Before (L8468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8468)

```diff
-       const qF = HF ? IF : MF;
+       const cV = tV ? rV : WV;
```

#### 1019. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8489` → after: `L8544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8544) · [Before (L8489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8489)

```diff
-         this.Lg = FF, this.cfg = pF, this.pool = [], this.currentIndex = 0;
+         this.rb = VV, this.cfg = PV, this.pool = [], this.currentIndex = 0;
```

#### 1020. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8500` → after: `L8555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8555) · [Before (L8500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8500)

```diff
-         const lF = this.Lg.camera.LJ();
+         const LV = this.rb.camera.jU();
```

#### 1021. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8502` → after: `L8557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8557) · [Before (L8502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8502)

```diff
-         const sF = null !== (pF = jF.hideDist) && void 0 !== pF ? pF : this.cfg.hideDist;
+         const TV = null !== (PV = XV.hideDist) && void 0 !== PV ? PV : this.cfg.hideDist;
```

#### 1022. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8507` → after: `L8562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8562) · [Before (L8507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8507)

```diff
-         (0, gF.u)(DF, JF, RF), DF.minEmitPower = null !== (HF = jF.minEmitPower) && void 0 !== HF ? HF : DF.minEmitPower, DF.maxEmitPower = null !== (oF = jF.maxEmitPower) && void 0 !== oF ? oF : DF.maxEmitPower, DF.minSize = null !== (vF = jF.minSize) && void 0 !== vF ? vF : DF. … [truncated]
+         (0, bV.x)(YV, eV, sV), YV.minEmitPower = null !== (tV = XV.minEmitPower) && void 0 !== tV ? tV : YV.minEmitPower, YV.maxEmitPower = null !== (pV = XV.maxEmitPower) && void 0 !== pV ? pV : YV.maxEmitPower, YV.minSize = null !== (fV = XV.minSize) && void 0 !== fV ? fV : YV. … [truncated]
```

#### 1023. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8511-L8513` → after: `L8566-L8568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8566-L8568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8566-L8568) · [Before (L8511-L8513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8511-L8513)

```diff
-           pF = this.Lg.mq.JA(`particlePool_${FF}`, 50),
-           HF = jF.texture.includes("/") ? jF.texture : (0, KF.g)(jF.texture);
-         pF.texture = (0, iF.s)(this.Lg.mq.TE(), HF), pF.blendMode = jF.blendMode, pF.minLifeTime = jF.minLifeTime, pF.maxLifeTime = jF.maxLifeTime, pF.minEmitPower = jF.minEmitPower, pF.maxEmitPower = jF.maxEmitPower, pF.minSize = jF.minSize, pF.maxSize = jF.maxSize, pF.gravity = … [truncated]
+           PV = this.rb.Fc.gR(`particlePool_${VV}`, 50),
+           tV = XV.texture.includes("/") ? XV.texture : (0, gV.f)(XV.texture);
+         PV.texture = (0, kV.r)(this.rb.Fc.xJ(), tV), PV.blendMode = XV.blendMode, PV.minLifeTime = XV.minLifeTime, PV.maxLifeTime = XV.maxLifeTime, PV.minEmitPower = XV.minEmitPower, PV.maxEmitPower = XV.maxEmitPower, PV.minSize = XV.minSize, PV.maxSize = XV.maxSize, PV.gravity = … [truncated]
```

#### 1024. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8515` → after: `L8570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8570) · [Before (L8515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8515)

```diff
-         this.applyColorGradients(pF, jF.colorGradients), (0, gF.y)(this.Lg, pF), pF.createBoxEmitter(new lF.wl(Math.min(jF.dir1[0], jF.dir2[0]), Math.min(jF.dir1[1], jF.dir2[1]), Math.min(jF.dir1[2], jF.dir2[2])), new lF.wl(Math.max(jF.dir1[0], jF.dir2[0]), Math.max(jF.dir1[1], j … [truncated]
+         this.applyColorGradients(PV, XV.colorGradients), (0, bV.C)(this.rb, PV), PV.createBoxEmitter(new LV.hL(Math.min(XV.dir1[0], XV.dir2[0]), Math.min(XV.dir1[1], XV.dir2[1]), Math.min(XV.dir1[2], XV.dir2[2])), new LV.hL(Math.max(XV.dir1[0], XV.dir2[0]), Math.max(XV.dir1[1], X … [truncated]
```

#### 1025. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8525` → after: `L8580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8580) · [Before (L8525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8525)

```diff
-             const jF = (0, gF.r)(vF.color[0], vF.color[1], vF.color[2], 1);
+             const XV = (0, bV.q)(fV.color[0], fV.color[1], fV.color[2], 1);
```

#### 1026. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8529-L8530` → after: `L8584-L8585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8584-L8585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8584-L8585) · [Before (L8529-L8530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8529-L8530)

```diff
-             const jF = (0, gF.r)(vF.minColor[0], vF.minColor[1], vF.minColor[2], null !== (HF = vF.minColor[3]) && void 0 !== HF ? HF : 1),
-               pF = (0, gF.r)(vF.maxColor[0], vF.maxColor[1], vF.maxColor[2], null !== (oF = vF.maxColor[3]) && void 0 !== oF ? oF : 1);
+             const XV = (0, bV.q)(fV.minColor[0], fV.minColor[1], fV.minColor[2], null !== (tV = fV.minColor[3]) && void 0 !== tV ? tV : 1),
+               PV = (0, bV.q)(fV.maxColor[0], fV.maxColor[1], fV.maxColor[2], null !== (pV = fV.maxColor[3]) && void 0 !== pV ? pV : 1);
```

#### 1027. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8537` → after: `L8592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8592) · [Before (L8537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8537)

```diff
-       if (!(0, sF.P)(jF.hideDist)) {
+       if (!(0, TV.K)(XV.hideDist)) {
```

#### 1028. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8539-L8540` → after: `L8594-L8595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8594-L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8594-L8595) · [Before (L8539-L8540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8539-L8540)

```diff
-         for (let FF = 0; FF < 3; FF++) pF.push((0, tF.z)(jF.pos1[FF], jF.pos2[FF], .5));
-         const HF = FF.HO.LJ(FF.XE),
+         for (let VV = 0; VV < 3; VV++) PV.push((0, SV.u)(XV.pos1[VV], XV.pos2[VV], .5));
+         const tV = VV.QE.jU(VV.GJ),
```

#### 1029. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8547` → after: `L8602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8602) · [Before (L8547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8547)

```diff
-   40113: (FF, jF, pF) => {
+   40678: (VV, XV, PV) => {
```

#### 1030. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8549` → after: `L8604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8604) · [Before (L8549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8549)

```diff
-       c: () => yF
+       b: () => nV
```

#### 1031. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8551-L8563` → after: `L8606-L8618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8606-L8618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8606-L8618) · [Before (L8551-L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8551-L8563)

```diff
-     var HF = pF(39551),
-       oF = pF(40142),
-       vF = pF(40165),
-       WF = pF(39638),
-       tF = pF(40152),
-       KF = pF(40173),
-       zF = pF(4678),
-       CF = pF(40125),
-       qF = pF(40122),
-       gF = pF(39619),
-       iF = pF(39538),
-       lF = pF(39570),
-       sF = pF(2511);
+     var tV = PV(40125),
+       pV = PV(40696),
+       fV = PV(40723),
+       IV = PV(40220),
+       SV = PV(40708),
+       gV = PV(40727),
+       jV = PV(4986),
+       ZV = PV(40686),
+       cV = PV(40682),
+       bV = PV(40202),
+       kV = PV(40120),
+       LV = PV(40154),
+       TV = PV(2718);
```

#### 1032. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8574-L8575` → after: `L8629-L8630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8629-L8630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8629-L8630) · [Before (L8574-L8575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8574-L8575)

```diff
-           ambientLevel: qF.c.ambient,
-           diffuseLevel: qF.c.diffuse
+           ambientLevel: cV.e.ambient,
+           diffuseLevel: cV.e.diffuse
```

#### 1033. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8613-L8615` → after: `L8668-L8670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8668-L8670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8668-L8670) · [Before (L8613-L8615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8613-L8615)

```diff
-         } = (0, iF.d)({
-           name: `${bF}${qF}`,
-           CZ: jF,
+         } = (0, kV.b)({
+           name: `${CV}${cV}`,
+           RT: XV,
```

#### 1034. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8618-L8620` → after: `L8673-L8675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8673-L8675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8673-L8675) · [Before (L8618-L8620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8618-L8620)

```diff
-         ZF && (0, HF.I)(OF);
-         const XF = zF.d.getBlockAtlasArr().map((FF => (0, oF.c)(FF, jF, pF)));
-         if ((0, iF.h)(YF, {
+         wV && (0, tV.E)(lV);
+         const OV = jV.e.getBlockAtlasArr().map((VV => (0, pV.e)(VV, XV, PV)));
+         if ((0, kV.d)(EV, {
```

#### 1035. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8638` → after: `L8693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8693) · [Before (L8638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8638)

```diff
-           }), yF && (0, WF.d)(OF, (0, sF.g)().mq), JF && (0, gF.b)(OF, !0), XF.length > 0) {
+           }), nV && (0, IV.e)(lV, (0, TV.f)().Fc), eV && (0, bV.d)(lV, !0), OV.length > 0) {
```

#### 1036. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8640-L8642` → after: `L8695-L8697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8695-L8697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8695-L8697) · [Before (L8640-L8642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8640-L8642)

```diff
-             urls: zF.d.getBlockAtlasArr(),
-             pixels: zF.d.getBlockAtlasPixels(),
-             layerWidth: zF.d.getBlockAtlasWidth()
+             urls: jV.e.getBlockAtlasArr(),
+             pixels: jV.e.getBlockAtlasPixels(),
+             layerWidth: jV.e.getBlockAtlasWidth()
```

#### 1037. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8644` → after: `L8699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8699) · [Before (L8644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8644)

```diff
-           (0, HF.q)(OF, tF.j, (0, vF.l)(FF, XF, void 0, this.Os(), !1))
+           (0, tV.p)(lV, SV.e, (0, fV.h)(VV, OV, void 0, this.kT(), !1))
```

#### 1038. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8646` → after: `L8701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8701) · [Before (L8646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8646)

```diff
-         return (0, lF.o)(YF), FF[bF] = YF, YF
+         return (0, LV.l)(EV), VV[CV] = EV, EV
```

#### 1039. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8658` → after: `L8713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8713) · [Before (L8658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8658)

```diff
-   40391: (FF, jF, pF) => {
+   40974: (VV, XV, PV) => {
```

#### 1040. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8660` → after: `L8715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8715) · [Before (L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8660)

```diff
-       b: () => EF,
+       c: () => DV,
```

#### 1041. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8663` → after: `L8718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8718) · [Before (L8663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8663)

```diff
-     var HF = pF(39873);
+     var tV = PV(40472);
```

#### 1042. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8684` → after: `L8739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8739) · [Before (L8684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8684)

```diff
-     var WF = pF(39451);
+     var IV = PV(40019);
```

#### 1043. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8712-L8713` → after: `L8767-L8768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8767-L8768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8767-L8768) · [Before (L8712-L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8712-L8713)

```diff
-             HF = Number.isNaN(HF) ? FF : HF, jF += this.childWeights[oF], pF += this.childWeights[oF] * FF
-           } return jF > 0 ? pF / jF : Number.isNaN(HF) ? 0 : HF
+             tV = Number.isNaN(tV) ? VV : tV, XV += this.childWeights[pV], PV += this.childWeights[pV] * VV
+           } return XV > 0 ? PV / XV : Number.isNaN(tV) ? 0 : tV
```

#### 1044. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8725` → after: `L8780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8780) · [Before (L8725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8725)

```diff
-         HF = pF > 0 ? HF / pF : 1 / oF;
+         tV = PV > 0 ? tV / PV : 1 / pV;
```

#### 1045. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8740` → after: `L8795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8795) · [Before (L8740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8740)

```diff
-           const FF = this.gaitPhase + this.restGap() * (0, WF.q)(8 * pF, jF);
+           const VV = this.gaitPhase + this.restGap() * (0, IV.p)(8 * PV, XV);
```

#### 1046. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8757` → after: `L8812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8812) · [Before (L8757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8757)

```diff
-         WF !== (null !== (HF = null === (oF = this.current) || void 0 === oF ? void 0 : oF.state) && void 0 !== HF ? HF : null) && (this.current = null === WF ? null : this.enter(WF, vF)), this.updateWeights(jF, pF)
+         IV !== (null !== (tV = null === (pV = this.current) || void 0 === pV ? void 0 : pV.state) && void 0 !== tV ? tV : null) && (this.current = null === IV ? null : this.enter(IV, fV)), this.updateWeights(XV, PV)
```

#### 1047. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8772` → after: `L8827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8827) · [Before (L8772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8772)

```diff
-           const FF = this.instances.reduce(((FF, jF) => jF !== HF && (FF === HF || jF.weight < FF.weight) ? jF : FF));
+           const VV = this.instances.reduce(((VV, XV) => XV !== tV && (VV === tV || XV.weight < VV.weight) ? XV : VV));
```

#### 1048. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8787` → after: `L8842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8842) · [Before (L8787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8787)

```diff
-         for (const qF of this.instances) qF.weight = qF === HF ? WF : qF.weight * zF, (qF === HF || qF.weight > tF) && (this.instances[CF++] = qF);
+         for (const cV of this.instances) cV.weight = cV === tV ? IV : cV.weight * jV, (cV === tV || cV.weight > SV) && (this.instances[ZV++] = cV);
```

#### 1049. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8794` → after: `L8849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8849) · [Before (L8794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8794)

```diff
-         this.inputs = new Float64Array(HF.i.Count), this.states = [], this.sleptSeconds = 0
+         this.inputs = new Float64Array(tV.f.Count), this.states = [], this.sleptSeconds = 0
```

#### 1050. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8797` → after: `L8852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8852) · [Before (L8797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8797)

```diff
-         for (let pF = 0; pF < HF.i.Count; pF++) this.inputs[pF] = FF[pF];
+         for (let PV = 0; PV < tV.f.Count; PV++) this.inputs[PV] = VV[PV];
```

#### 1051. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8842-L8843` → after: `L8897-L8898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8897-L8898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8897-L8898) · [Before (L8842-L8843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8842-L8843)

```diff
-     var ZF = pF(39829),
-       yF = pF(39881);
+     var wV = PV(40425),
+       nV = PV(40474);
```

#### 1052. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8861` → after: `L8916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8916) · [Before (L8861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8861)

```diff
-         return null !== (jF = this.indexByLowerName.get(FF.toLowerCase())) && void 0 !== jF ? jF : -1
+         return null !== (XV = this.indexByLowerName.get(VV.toLowerCase())) && void 0 !== XV ? XV : -1
```

#### 1053. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8864-L8865` → after: `L8919-L8920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8919-L8920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8919-L8920) · [Before (L8864-L8865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8864-L8865)

```diff
-     var DF = pF(39836),
-       hF = pF(39842);
+     var YV = PV(40438),
+       UV = PV(40453);
```

#### 1054. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8870` → after: `L8925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8925) · [Before (L8870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8870)

```diff
-         this.name = FF, this.clip = jF, this.pool = pF, this.mode = oF, this.mask = vF, this.fadeInSeconds = WF, this.fadeOutSeconds = tF, this.speed = KF, this.elapsed = void 0, this.weight = 0, this.stopping = !1, this.heldInputs = new Float64Array(HF.c.length), this.elapsed =  … [truncated]
+         this.name = VV, this.clip = XV, this.pool = PV, this.mode = pV, this.mask = fV, this.fadeInSeconds = IV, this.fadeOutSeconds = SV, this.speed = gV, this.elapsed = void 0, this.weight = 0, this.stopping = !1, this.heldInputs = new Float64Array(tV.d.length), this.elapsed =  … [truncated]
```

#### 1055. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8878` → after: `L8933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8933) · [Before (L8878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8878)

```diff
-         return FF === hF.g.Once && (pF > 0 ? this.elapsed >= HF : this.elapsed > HF)
+         return VV === UV.i.Once && (PV > 0 ? this.elapsed >= tV : this.elapsed > tV)
```

#### 1056. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8909` → after: `L8964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8964) · [Before (L8909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8909)

```diff
-           pF.elapsed < jF.startDelaySeconds || (pF.weight = pF.fadeInSeconds > 0 ? Math.min(1, pF.weight + FF / pF.fadeInSeconds) : 1, jF.loop === hF.g.Once && pF.weight >= 1 && pF.elapsed >= jF.startDelaySeconds + jF.lengthSeconds - pF.fadeOutSeconds * pF.speed && (pF.stopping = … [truncated]
+           PV.elapsed < XV.startDelaySeconds || (PV.weight = PV.fadeInSeconds > 0 ? Math.min(1, PV.weight + VV / PV.fadeInSeconds) : 1, XV.loop === UV.i.Once && PV.weight >= 1 && PV.elapsed >= XV.startDelaySeconds + XV.lengthSeconds - PV.fadeOutSeconds * PV.speed && (PV.stopping = … [truncated]
```

#### 1057. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8921-L8924` → after: `L8976-L8979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8976-L8979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8976-L8979) · [Before (L8921-L8924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8921-L8924)

```diff
-     var YF = pF(39858),
-       XF = pF(39889),
-       QF = pF(39467),
-       mF = pF(39849);
+     var EV = PV(40462),
+       OV = PV(40478),
+       FV = PV(40032),
+       KV = PV(40460);
```

#### 1058. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8931` → after: `L8986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8986) · [Before (L8931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8931)

```diff
-         this.pose = new QF.f(pF), this.accumulator = new QF.e(pF), this.inputs = new Float64Array(HF.i.Count + jF.filters.length), this.layers = jF.layers.map(((jF, pF) => new zF(jF, FF.layerMasks[pF]))), this.runtimes = jF.pools.map((FF => ({
+         this.pose = new FV.d(PV), this.accumulator = new FV.b(PV), this.inputs = new Float64Array(tV.f.Count + XV.filters.length), this.layers = XV.layers.map(((XV, PV) => new jV(XV, VV.layerMasks[PV]))), this.runtimes = XV.pools.map((VV => ({
```

#### 1059. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8936` → after: `L8991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8991) · [Before (L8936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8936)

```diff
-           return null !== (pF = FF.variables.slots.get(jF.name)) && void 0 !== pF ? pF : -1
+           return null !== (PV = VV.variables.slots.get(XV.name)) && void 0 !== PV ? PV : -1
```

#### 1060. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8940` → after: `L8995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R8995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L8995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L8995) · [Before (L8940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8940)

```diff
-             const vF = HF.c.indexOf(jF.variables[oF].input);
+             const fV = tV.d.indexOf(XV.variables[pV].input);
```

#### 1061. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8952` → after: `L9007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9007) · [Before (L8952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8952)

```diff
-         this.inputs[FF] = Number.isFinite(jF) ? jF : 0
+         this.inputs[VV] = Number.isFinite(XV) ? XV : 0
```

#### 1062. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8970` → after: `L9025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9025) · [Before (L8970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8970)

```diff
-         for (let jF = 0; jF < HF.c.length; jF++) FF.heldInputs[jF] = this.inputs[HF.c[jF]];
+         for (let XV = 0; XV < tV.d.length; XV++) VV.heldInputs[XV] = this.inputs[tV.d[XV]];
```

#### 1063. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8979` → after: `L9034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9034) · [Before (L8979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8979)

```diff
-           tF = (0, YF.k)(this.rigged.binding.pools, FF);
+           SV = (0, EV.h)(this.rigged.binding.pools, VV);
```

#### 1064. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8984` → after: `L9039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9039) · [Before (L8984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8984)

```diff
-         } = tF, CF = xF(pF, 0, 1), qF = (CF > 0 || 0 === WF ? KF.startDelaySeconds + CF * KF.lengthSeconds : 0) + xF(oF, 0, LF) * WF, gF = new bF(IF + KF.id, KF, zF, DF.h.Add, null, vF, vF, WF, qF);
+         } = SV, ZV = iV(PV, 0, 1), cV = (ZV > 0 || 0 === IV ? gV.startDelaySeconds + ZV * gV.lengthSeconds : 0) + iV(pV, 0, aV) * IV, bV = new CV(rV + gV.id, gV, jV, YV.i.Add, null, fV, fV, IV, cV);
```

#### 1065. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8988` → after: `L9043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9043) · [Before (L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8988)

```diff
-         const jF = (0, YF.k)(this.rigged.binding.pools, FF);
+         const XV = (0, EV.h)(this.rigged.binding.pools, VV);
```

#### 1066. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8992` → after: `L9047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9047) · [Before (L8992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L8992)

```diff
-         const jF = (0, YF.k)(this.rigged.binding.pools, FF);
+         const XV = (0, EV.h)(this.rigged.binding.pools, VV);
```

#### 1067. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L9003` → after: `L9058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9058) · [Before (L9003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L9003)

```diff
-         const pF = Math.max(0, Number.isFinite(FF) ? FF : 0);
+         const PV = Math.max(0, Number.isFinite(VV) ? VV : 0);
```

#### 1068. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L9010` → after: `L9065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9065) · [Before (L9010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L9010)

```diff
-         const vF = this.travelBacklog * (0, WF.q)(20, pF);
+         const fV = this.travelBacklog * (0, IV.p)(20, PV);
```

#### 1069. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L9018` → after: `L9073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9073) · [Before (L9018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L9018)

```diff
-               for (let pF = 0; pF < FF.length; pF++) jF[HF.i.Count + pF] = (0, HF.j)(FF[pF], jF)
+               for (let PV = 0; PV < VV.length; PV++) XV[tV.f.Count + PV] = (0, tV.h)(VV[PV], XV)
```

#### 1070. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L9036-L9037` → after: `L9091-L9092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9091-L9092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9091-L9092) · [Before (L9036-L9037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L9036-L9037)

```diff
-               const oF = (0, HF.j)(FF[pF], jF);
-               if (Math.abs(jF[HF.i.Count + pF] - oF) > 1e-6 * Math.max(1, Math.abs(oF))) return !1
+               const pV = (0, tV.h)(VV[PV], XV);
+               if (Math.abs(XV[tV.f.Count + PV] - pV) > 1e-6 * Math.max(1, Math.abs(pV))) return !1
```

#### 1071. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L9050-L9051` → after: `L9105-L9106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9105-L9106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9105-L9106) · [Before (L9050-L9051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L9050-L9051)

```diff
-             tF = (0, HF.j)(vF, this.inputs),
-             KF = HF.i.Count + oF,
+             SV = (0, tV.h)(fV, this.inputs),
+             gV = tV.f.Count + pV,
```

#### 1072. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L9054` → after: `L9109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9109) · [Before (L9054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L9054)

```diff
-           this.inputs[KF] = jF ? tF : zF + (tF - zF) * (0, WF.q)(CF, FF)
+           this.inputs[gV] = XV ? SV : jV + (SV - jV) * (0, IV.p)(ZV, VV)
```

#### 1073. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L9062` → after: `L9117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9117) · [Before (L9062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L9062)

```diff
-           (0, HF.n)(oF, this.inputs, this.ageSeconds, FF, this.travelled);
+           (0, tV.k)(pV, this.inputs, this.ageSeconds, VV, this.travelled);
```

#### 1074. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L9091` → after: `L9146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9146) · [Before (L9091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L9091)

```diff
-         KF && this.accumulator.applyTo(this.pose, FF.weight, vF.mode === DF.h.Override), this.accumulator.clear()
+         gV && this.accumulator.applyTo(this.pose, VV.weight, fV.mode === YV.i.Override), this.accumulator.clear()
```

#### 1075. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L9104` → after: `L9159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9159) · [Before (L9104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L9104)

```diff
-           HF.strideBlocks > 0 ? iF = FF.gaitPhase * vF.lengthSeconds : (FF.elapsed[zF] = gF ? TF(vF, FF.elapsed[zF], pF * KF, CF) : FF.elapsed[zF] + pF * KF, iF = (0, XF.e)(vF, FF.elapsed[zF])), FF.childTimes[zF] = iF, gF && !Number.isNaN(iF) && this.sampleClip(vF, CF, iF, qF, jF … [truncated]
+           tV.strideBlocks > 0 ? kV = VV.gaitPhase * fV.lengthSeconds : (VV.elapsed[jV] = bV ? dV(fV, VV.elapsed[jV], PV * gV, ZV) : VV.elapsed[jV] + PV * gV, kV = (0, OV.d)(fV, VV.elapsed[jV])), VV.childTimes[jV] = kV, bV && !Number.isNaN(kV) && this.sampleClip(fV, ZV, kV, cV, XV … [truncated]
```

#### 1076. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L9116` → after: `L9171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9171) · [Before (L9116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L9116)

```diff
-               oF = (0, XF.e)(HF.clip, HF.elapsed);
+               pV = (0, OV.d)(tV.clip, tV.elapsed);
```

#### 1077. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L9124` → after: `L9179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9179) · [Before (L9124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L9124)

```diff
-           this.accumulator.applyTo(this.pose, 1, FF.mode === DF.h.Override, !0), this.accumulator.clear()
+           this.accumulator.applyTo(this.pose, 1, VV.mode === YV.i.Override, !0), this.accumulator.clear()
```

#### 1078. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L9132` → after: `L9187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9187) · [Before (L9132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L9132)

```diff
-           KF = FF.loop === hF.g.Loop,
+           gV = VV.loop === UV.i.Loop,
```

#### 1079. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L9141` → after: `L9196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9196) · [Before (L9141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L9141)

```diff
-             (0, XF.f)(qF.rotation, pF, KF, jF, CF);
+             (0, OV.g)(cV.rotation, PV, gV, XV, ZV);
```

#### 1080. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L9145` → after: `L9200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9200) · [Before (L9145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L9145)

```diff
-             (0, XF.f)(qF.position, pF, KF, jF, CF);
+             (0, OV.g)(cV.position, PV, gV, XV, ZV);
```

#### 1081. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L9149` → after: `L9204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9204) · [Before (L9149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L9149)

```diff
-             (0, XF.f)(qF.scale, pF, KF, jF, CF);
+             (0, OV.g)(cV.scale, PV, gV, XV, ZV);
```

#### 1082. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L9160` → after: `L9215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9215) · [Before (L9160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L9160)

```diff
-         return pF < 0 ? FF.constant : pF < HF.i.Count ? jF[pF] : this.inputs[pF]
+         return PV < 0 ? VV.constant : PV < tV.f.Count ? XV[PV] : this.inputs[PV]
```

#### 1083. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L9174` → after: `L9229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9229) · [Before (L9174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L9174)

```diff
-           inputs: [...[...HF.g].map((FF => {
+           inputs: [...[...tV.e].map((VV => {
```

#### 1084. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L9183-L9184` → after: `L9238-L9239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9238-L9239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9238-L9239) · [Before (L9183-L9184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L9183-L9184)

```diff
-             raw: (0, HF.j)(FF, this.inputs),
-             value: this.inputs[HF.i.Count + jF]
+             raw: (0, tV.h)(VV, this.inputs),
+             value: this.inputs[tV.f.Count + XV]
```

#### 1085. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L9223` → after: `L9278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9278) · [Before (L9223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L9223)

```diff
-       return Number.isNaN(FF) ? HF : Math.min(pF, Math.max(jF, FF))
+       return Number.isNaN(VV) ? tV : Math.min(PV, Math.max(XV, VV))
```

#### 1086. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L9225-L9226` → after: `L9280-L9281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R9280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L9280-L9281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L9280-L9281) · [Before (L9225-L9226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L9225-L9226)

```diff
-     var fF = pF(39831),
-       aF = pF(4821);
+     var zV = PV(40430),
+       uV = PV(5078);
```
