# Changed — Bundle Modifications Report (Part 067 / 134)

- **Updated at**: `2026-12-02T20:23 JST`
- **Part**: `67 / 134` (**389** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 066](part-066.md) · [Part 068 →](part-068.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/94.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/94.js` (4977 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8)

#### 334. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3207-L3211` → after: `L3257-L3261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3257-L3261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3257-L3261) · [Before (L3207-L3211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3207-L3211)

```diff
-     }, oj.prototype.JA = function(FF, jF) {
-       var pF = this.Zs?.particles;
-       return pF ? pF.JA(FF, jF) : this.LKF.xKF(this, FF, jF)
-     }, oj.prototype.SoF = function() {
-       return this.CZ.bY.length + (this.Zs?.particles?.eKF ?? 0)
+     }, wX.prototype.gR = function(VV, XV) {
+       var PV = this.ST?.particles;
+       return PV ? PV.gR(VV, XV) : this.DgV.BgV(this, VV, XV)
+     }, wX.prototype.ypV = function() {
+       return this.RT.uF.length + (this.ST?.particles?.ygV ?? 0)
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3214` → after: `L3264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3264) · [Before (L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3214)

```diff
-     oj.prototype.lZ = function(FF) {
+     wX.prototype.xT = function(VV) {
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3218` → after: `L3268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3268) · [Before (L3218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3218)

```diff
-       if (FF.metadata || (FF.metadata = new Hj), FF.metadata[Cj]) this.xjF(FF, !0);
+       if (VV.metadata || (VV.metadata = new TX), VV.metadata[lX]) this.QXV(VV, !0);
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3221-L3228` → after: `L3271-L3278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3271-L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3271-L3278) · [Before (L3221-L3228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3221-L3228)

```diff
-           pF || (pF = FF.position.RvF());
-           var oF = this.Lg.ZHF(pF, null, []);
-           FF.position.vq(oF)
-         }
-         jF && (FF.pB(), FF.kl && FF.kl(), FF.ul = !0), FF.gZ = HF;
-         var vF = !AF.i.oB(FF);
-         vF && this.YKF.ZvF(FF, jF, pF), AF.i.ZvF(this, FF), FF.aE.add((() => {
-           vF && this.YKF.zB(FF), FF.metadata[Cj] = !1
+           PV || (PV = VV.position.lfV());
+           var pV = this.rb.YtV(PV, null, []);
+           VV.position.Xc(pV)
+         }
+         XV && (VV.kN(), VV.RL && VV.RL(), VV.JL = !0), VV.AT = tV;
+         var fV = !VX.h.lN(VV);
+         fV && this.WgV.YfV(VV, XV, PV), VX.h.YfV(this, VV), VV.HJ.add((() => {
+           fV && this.WgV.iN(VV), VV.metadata[lX] = !1
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3235` → after: `L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3285) · [Before (L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3235)

```diff
-       return !!(FF.parent || FF.LHF || FF.infiniteDistance || "__root__" === FF.name)
+       return !!(VV.parent || VV.vtV || VV.infiniteDistance || "__root__" === VV.name)
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3239-L3241` → after: `L3289-L3291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3289-L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3289-L3291) · [Before (L3239-L3241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3239-L3241)

```diff
-       (0, eF.o)(FF), FF.LKF.QKF(FF);
-       var jF = FF.Lg.camera.R6(),
-         pF = FF.Lg.rg,
+       (0, PX.p)(VV), VV.DgV.agV(VV);
+       var XV = VV.rb.camera.B3(),
+         PV = VV.rb.Mb,
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3245` → after: `L3295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3295) · [Before (L3245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3245)

```diff
-         WF = FF.Lg.QJ(HF, oF, vF);
+         IV = VV.rb.mY(tV, pV, fV);
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3250-L3254` → after: `L3300-L3304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3300-L3304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3300-L3304) · [Before (L3250-L3254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3250-L3254)

```diff
-       var pF = FF.Lg.eJ.cameraTint;
-       pF && Array.isArray(pF) && pF.length >= 4 ? FF.PzF = !0 : FF.PzF && (FF.PzF = !1, FF.aoF = -1);
-       const HF = jF !== FF.aoF;
-       if (!FF.PzF && HF && 0 !== jF) {
-         const HF = FF.Lg.iq.rFF(jF, 0);
+       var PV = VV.rb.hU.cameraTint;
+       PV && Array.isArray(PV) && PV.length >= 4 ? VV.SZV = !0 : VV.SZV && (VV.SZV = !1, VV.QpV = -1);
+       const tV = XV !== VV.QpV;
+       if (!VV.SZV && tV && 0 !== XV) {
+         const tV = VV.rb.Zc.XXV(XV, 0);
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3256` → after: `L3306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3306) · [Before (L3256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3256)

```diff
-           const jF = FF.Lg.iq.Ts(HF),
+           const XV = VV.rb.Zc.sT(tV),
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3262` → after: `L3312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3312) · [Before (L3262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3262)

```diff
-       FF.aoF = jF, (HF || FF.PzF) && (pF ? (! function(FF, jF) {
+       VV.QpV = XV, (tV || VV.SZV) && (PV ? (! function(VV, XV) {
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3266-L3267` → after: `L3316-L3317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3316-L3317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3316-L3317) · [Before (L3266-L3267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3266-L3267)

```diff
-         } = (0, nF.Z)(FF);
-         jF[0] === pF[0] && jF[1] === pF[1] && jF[2] === pF[2] && jF[3] === HF || ((0, BF.ab)(FF, {
+         } = (0, HV.eb)(VV);
+         XV[0] === PV[0] && XV[1] === PV[1] && XV[2] === PV[2] && XV[3] === tV || ((0, mV.S)(VV, {
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3271` → after: `L3321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3321) · [Before (L3271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3271)

```diff
-       }(FF.BzF, pF), FF.nzF.gR(!0)) : FF.nzF.gR(!1))
+       }(VV.yjV, PV), VV.AjV.bC(!0)) : VV.AjV.bC(!1))
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3273` → after: `L3323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3323) · [Before (L3273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3273)

```diff
-     oj.prototype.xjF = function(FF) {
+     wX.prototype.QXV = function(VV) {
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3276` → after: `L3326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3326) · [Before (L3276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3276)

```diff
-         var pF = this.Zs?.YjF;
+         var PV = this.ST?.rXV;
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3278-L3298` → after: `L3328-L3348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3328-L3348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3328-L3348) · [Before (L3278-L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3278-L3298)

```diff
-       } else FF.metadata[Cj] ? (AF.i.oB(FF) || this.YKF.xjF(FF, jF), AF.i.xjF(this, FF, jF)) : jF && this.lZ(FF)
-     }, oj.prototype.zZ = function() {
-       return this.wzF && performance.now() >= this.czF
-     }, oj.prototype.pCF = function(FF) {
-       this.czF = Math.max(this.czF, performance.now() + FF)
-     }, oj.prototype.sZ = function(FF, jF) {
-       this.uzF.Dq(FF, jF)
-     }, oj.prototype.qZ = function(FF) {
-       this.LKF.qZ(FF)
-     }, oj.prototype.oCF = function(FF) {}, oj.prototype.vCF = function(FF) {}, oj.prototype.WpF = function(FF) {
-       var jF = new oF.wl(FF[0], FF[1], FF[2]);
-       this.CZ.meshes.forEach((FF => {
-         qj(FF) || (FF.position.ZKF(jF), FF.metadata && FF.metadata.EzF && FF.AHF(), FF.rKF && FF.pB())
-       })), this.LKF.EKF(this, FF), this.Zs?.particles?.NjF(FF, this.Lg.rg), AF.i.NjF(this, FF), this.YKF?.NjF(jF)
-     }, oj.prototype.WCF = function(FF, jF) {
-       FF && FF.isEnabled() !== jF && FF.gR(jF)
- ... (5 more removed lines; see GitHub link above)
+       } else VV.metadata[lX] ? (VX.h.lN(VV) || this.WgV.QXV(VV, XV), VX.h.QXV(this, VV, XV)) : XV && this.xT(VV)
+     }, wX.prototype.NT = function() {
+       return this.PZV && performance.now() >= this.tZV
+     }, wX.prototype.cZV = function(VV) {
+       this.tZV = Math.max(this.tZV, performance.now() + VV)
+     }, wX.prototype.HT = function(VV, XV) {
+       this.pZV.sc(VV, XV)
+     }, wX.prototype.MT = function(VV) {
+       this.DgV.MT(VV)
+     }, wX.prototype.bZV = function(VV) {}, wX.prototype.kZV = function(VV) {}, wX.prototype.bPV = function(VV) {
+       var XV = new wV.hL(VV[0], VV[1], VV[2]);
+       this.RT.meshes.forEach((VV => {
+         EX(VV) || (VV.position.UgV(XV), VV.metadata && VV.metadata.RjV && VV.NtV(), VV.PjV && VV.kN())
+       })), this.DgV.qgV(this, VV), this.ST?.particles?.fPV(VV, this.rb.Mb), VX.h.fPV(this, VV), this.WgV?.fPV(XV)
+     }, wX.prototype.LZV = function(VV, XV) {
+       VV && VV.isEnabled() !== XV && VV.bC(XV)
+ ... (5 more added lines; see GitHub link above)
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3302` → after: `L3352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3352) · [Before (L3302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3302)

```diff
-           tF = this.CZ.materials,
+           IV = this.RT.materials,
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3305` → after: `L3355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3355) · [Before (L3305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3305)

```diff
-           FF.ujF ? FF.ujF.forEach((FF => KF.push(FF))) : KF.push(FF)
+           VV.PPV ? VV.PPV.forEach((VV => SV.push(VV))) : SV.push(VV)
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3313` → after: `L3363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3363) · [Before (L3313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3313)

```diff
-         var CF = !!this.Zs?.terrain;
+         var jV = !!this.ST?.terrain;
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3315` → after: `L3365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3365) · [Before (L3315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3315)

```diff
-           if ((FF.BX() && iF(FF, "disposed mesh in scene"), 0 !== FF.DvF().length) && (!CF || !FF.metadata?.[vF.h]))
+           if ((VV.WK() && bV(VV, "disposed mesh in scene"), 0 !== VV.EfV().length) && (!jV || !VV.metadata?.[nV.i]))
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3318-L3319` → after: `L3368-L3369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3368-L3369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3368-L3369) · [Before (L3318-L3319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3318-L3319)

```diff
-             WF += FF.hY ? FF.hY.length : 1;
-             var jF = FF.material.ujF || [FF.material];
+             fV += VV.YF ? VV.YF.length : 1;
+             var XV = VV.material.PPV || [VV.material];
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3329` → after: `L3379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3379) · [Before (L3329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3329)

```diff
-             (FF.material === jF && (pF = !0), FF.material) && ((FF.material.ujF || [FF.material]).includes(jF) && (pF = !0))
+             (VV.material === XV && (PV = !0), VV.material) && ((VV.material.PPV || [VV.material]).includes(XV) && (PV = !0))
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3347` → after: `L3397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3397) · [Before (L3347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3347)

```diff
-     }, oj.prototype.tCF = function() {
+     }, wX.prototype.TZV = function() {
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3349` → after: `L3399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3399) · [Before (L3349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3349)

```diff
-       for (var jF in this.CZ.meshes.forEach((jF => {
+       for (var XV in this.RT.meshes.forEach((XV => {
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3357` → after: `L3407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3407) · [Before (L3357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3357)

```diff
-   39917: (FF, jF, pF) => {
+   40496: (VV, XV, PV) => {
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3369-L3370` → after: `L3419-L3420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3419-L3420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3419-L3420) · [Before (L3369-L3370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3369-L3370)

```diff
-         Kq: oF,
-         HoF: Math.atan2(-pF, vF)
+         fc: pV,
+         SpV: Math.atan2(-PV, fV)
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3374-L3375` → after: `L3424-L3425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3424-L3425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3424-L3425) · [Before (L3374-L3375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3374-L3375)

```diff
-       d: () => HF,
-       h: () => oF
+       e: () => tV,
+       g: () => pV
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3378` → after: `L3428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3428) · [Before (L3378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3378)

```diff
-   40709: (FF, jF, pF) => {
+   41320: (VV, XV, PV) => {
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3380` → after: `L3430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3430) · [Before (L3380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3380)

```diff
-       b: () => RF,
+       c: () => sV,
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3383` → after: `L3433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3433) · [Before (L3383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3383)

```diff
-     var HF = pF(2939),
+     var tV = PV(3181),
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3385-L3388` → after: `L3435-L3438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3435-L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3435-L3438) · [Before (L3385-L3388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3385-L3388)

```diff
-       vF = pF(4197),
-       WF = pF(4171),
-       tF = pF(40718),
-       KF = pF(40721),
+       fV = PV(4502),
+       IV = PV(4476),
+       SV = PV(41325),
+       gV = PV(41334),
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3394` → after: `L3444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3444) · [Before (L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3394)

```diff
-         this.OZ = [], this.ZCF = new vF.e, this.RCF = {
+         this.Sw = [], this.EZV = new fV.f, this.KZV = {
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3397` → after: `L3447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3447) · [Before (L3397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3397)

```diff
-         }, this.DCF = {
+         }, this.rZV = {
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3400` → after: `L3450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3450) · [Before (L3400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3400)

```diff
-         }, this.bCF = {
+         }, this.dZV = {
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3403` → after: `L3453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3453) · [Before (L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3403)

```diff
-         }, this.OCF = !1, this.YCF = null, this.XCF = [], this.mCF = [], this.Fs = new Map, this.ICF = [NaN, NaN, NaN], this.MCF = !1
+         }, this.aZV = !1, this.iZV = null, this.zZV = [], this.uZV = [], this.yL = new Map, this.vZV = [NaN, NaN, NaN], this.DZV = !1
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3405` → after: `L3455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3455) · [Before (L3405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3405)

```diff
-       LCF(FF, jF, pF) {
+       BZV(VV, XV, PV) {
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3408` → after: `L3458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3458) · [Before (L3408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3408)

```diff
-         this.YCF = oF, this.XCF = [];
+         this.iZV = pV, this.zZV = [];
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3411-L3412` → after: `L3461-L3462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3461-L3462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3461-L3462) · [Before (L3411-L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3411-L3412)

```diff
-             for (var CF = -vF; CF <= vF; CF++) oF(tF, KF, CF) && this.XCF.push([tF, KF, CF]);
-         for (var qF of (yF(this.ZCF, HF, pF(HF[0], HF[1])), this.OZ)) qF.FKF = 0
+             for (var ZV = -fV; ZV <= fV; ZV++) pV(SV, gV, ZV) && this.zZV.push([SV, gV, ZV]);
+         for (var cV of (nV(this.EZV, tV, PV(tV[0], tV[1])), this.Sw)) cV.IgV = 0
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3414` → after: `L3464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3464) · [Before (L3414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3414)

```diff
-       SKF(FF, jF) {
+       HgV(VV, XV) {
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3417` → after: `L3467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3467) · [Before (L3417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3417)

```diff
-           var [oF, vF, WF] = jF.NoF(Math.floor(HF[0]), Math.floor(HF[1]), Math.floor(HF[2]));
+           var [pV, fV, IV] = XV.tfV(Math.floor(tV[0]), Math.floor(tV[1]), Math.floor(tV[2]));
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3422` → after: `L3472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3472) · [Before (L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3422)

```diff
-             FKF: 0
+             IgV: 0
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3425` → after: `L3475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3475) · [Before (L3425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3425)

```diff
-         var tF = this.OZ;
+         var SV = this.Sw;
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3429` → after: `L3479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3479) · [Before (L3429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3429)

```diff
-             zF && (KF.FKF = zF.FKF)
+             jV && (gV.IgV = jV.IgV)
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3431-L3432` → after: `L3481-L3482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3481-L3482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3481-L3482) · [Before (L3431-L3432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3431-L3432)

```diff
-           for (var CF of tF) !iF(pF, CF.i, CF.j, CF.k) && this.mCF.length < 16 && this.mCF.push(CF);
-           this.OZ = pF
+           for (var ZV of SV) !kV(PV, ZV.i, ZV.j, ZV.k) && this.uZV.length < 16 && this.uZV.push(ZV);
+           this.Sw = PV
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3436` → after: `L3486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3486) · [Before (L3436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3436)

```diff
-         return this.OZ.length > 0 || this.mCF.length > 0
+         return this.Sw.length > 0 || this.uZV.length > 0
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3438-L3439` → after: `L3488-L3489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3488-L3489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3488-L3489) · [Before (L3438-L3439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3438-L3439)

```diff
-       fCF(FF, jF, pF) {
-         this.OZ.length > 0 && this.Fs.set(FF + "|" + jF + "|" + pF, performance.now() + 5e3)
+       oZV(VV, XV, PV) {
+         this.Sw.length > 0 && this.yL.set(VV + "|" + XV + "|" + PV, performance.now() + 5e3)
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3441-L3442` → after: `L3491-L3492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3491-L3492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3491-L3492) · [Before (L3441-L3442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3441-L3442)

```diff
-       jKF(FF, jF, pF) {
-         if (0 === this.Fs.size) return !1;
+       SgV(VV, XV, PV) {
+         if (0 === this.yL.size) return !1;
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3444-L3445` → after: `L3494-L3495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3494-L3495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3494-L3495) · [Before (L3444-L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3444-L3445)

```diff
-           oF = this.Fs.get(HF);
-         return void 0 !== oF && (performance.now() < oF || (this.Fs.delete(HF), !1))
+           pV = this.yL.get(tV);
+         return void 0 !== pV && (performance.now() < pV || (this.yL.delete(tV), !1))
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3447-L3450` → after: `L3497-L3500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3497-L3500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3497-L3500) · [Before (L3447-L3450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3447-L3450)

```diff
-       sCF(FF) {
-         if (this.OCF) {
-           for (var jF of this.OZ) lF(this.XCF, jF, FF);
-           this.OCF = !1
+       lZV(VV) {
+         if (this.aZV) {
+           for (var XV of this.Sw) LV(this.zZV, XV, VV);
+           this.aZV = !1
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3452-L3453` → after: `L3502-L3503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3502-L3503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3502-L3503) · [Before (L3452-L3453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3452-L3453)

```diff
-         for (var pF of this.mCF) lF(this.XCF, pF, FF);
-         this.mCF.length = 0
+         for (var PV of this.uZV) LV(this.zZV, PV, VV);
+         this.uZV.length = 0
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3455-L3459` → after: `L3505-L3509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3505-L3509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3505-L3509) · [Before (L3455-L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3455-L3459)

```diff
-       hCF(FF, jF, pF, HF) {
-         var oF = this.ICF;
-         jF[0] === oF[0] && jF[1] === oF[1] && jF[2] === oF[2] || (oF[0] = jF[0], oF[1] = jF[1], oF[2] = jF[2], this.Fs.clear()), !pF && this.OZ.length > 0 && !this.MCF && (console.warn("noa: second loading centres set without a chunkRequestArea, so they load chunks however far aw … [truncated]
-         for (var vF = pF || [1 / 0, 1 / 0], WF = this.DCF, tF = this.bCF, KF = 0; KF < 3; KF++) tF.min[KF] = WF.min[KF], tF.max[KF] = WF.max[KF];
-         for (sF(WF, FF, vF, qF, HF), sF(this.RCF, FF, vF, CF, HF), KF = 0; KF < 3; KF++) WF.min[KF] === tF.min[KF] && WF.max[KF] === tF.max[KF] || (this.OCF = !0)
+       WZV(VV, XV, PV, tV) {
+         var pV = this.vZV;
+         XV[0] === pV[0] && XV[1] === pV[1] && XV[2] === pV[2] || (pV[0] = XV[0], pV[1] = XV[1], pV[2] = XV[2], this.yL.clear()), !PV && this.Sw.length > 0 && !this.DZV && (console.warn("noa: second loading centres set without a chunkRequestArea, so they load chunks however far aw … [truncated]
+         for (var fV = PV || [1 / 0, 1 / 0], IV = this.rZV, SV = this.dZV, gV = 0; gV < 3; gV++) SV.min[gV] = IV.min[gV], SV.max[gV] = IV.max[gV];
+         for (TV(IV, VV, fV, cV, tV), TV(this.KZV, VV, fV, ZV, tV), gV = 0; gV < 3; gV++) IV.min[gV] === SV.min[gV] && IV.max[gV] === SV.max[gV] || (this.aZV = !0)
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3462-L3464` → after: `L3512-L3514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3512-L3514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3512-L3514) · [Before (L3462-L3464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3462-L3464)

```diff
-         if (!ZF(this.DCF, FF, jF, pF)) return !1;
-         for (var HF = this.OZ, oF = 0; oF < HF.length; oF++)
-           if (this.YCF(FF - HF[oF].i, jF - HF[oF].j, pF - HF[oF].k)) return !0;
+         if (!wV(this.rZV, VV, XV, PV)) return !1;
+         for (var tV = this.Sw, pV = 0; pV < tV.length; pV++)
+           if (this.iZV(VV - tV[pV].i, XV - tV[pV].j, PV - tV[pV].k)) return !0;
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3467-L3469` → after: `L3517-L3519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3517-L3519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3517-L3519) · [Before (L3467-L3469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3467-L3469)

```diff
-       aCF(FF, jF, pF, HF, oF) {
-         var vF = this.OZ;
-         FF.tL(((FF, WF, tF) => {
+       hZV(VV, XV, PV, tV, pV) {
+         var fV = this.Sw;
+         VV.qB(((VV, IV, SV) => {
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3503-L3508` → after: `L3553-L3558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3553-L3558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3553-L3558) · [Before (L3503-L3508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3503-L3508)

```diff
-       Jq: 32,
-       dJ: [2, 2],
-       vx: [3, 3],
-       WHF: !1,
-       CoF: !1,
-       Ix: null
+       wc: 32,
+       vU: [2, 2],
+       Mq: [3, 3],
+       ctV: !1,
+       wpV: !1,
+       wG: null
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3512-L3514` → after: `L3562-L3564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3562-L3564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3562-L3564) · [Before (L3512-L3514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3512-L3514)

```diff
-         super(), jF = Object.assign({}, JF, jF), this.Lg = FF, this.tHF = !1, this.Ns = !1, this.yq = WF.c, this.CoF = !!jF.CoF, this.Ix = jF.Ix, this.WHF = !!jF.WHF, this.RHF = 50, this.DHF = 50, this.dCF = 3, this.nCF = 2, this.hHF = this.nCF / this.dCF, this.bHF = 3, this.Rq = … [truncated]
-         var pF = this.Rq;
-         this.NoF = AF, this.NCF = UF, this.FqF = eF, this.jqF = GF, 0 === (pF & pF - 1) && (this.pqF = 0 | Math.log2(pF), this.HqF = pF - 1 | 0, this.FqF = SF, this.jqF = wF), this.soF = new Set, this.ZoF = new Set, this.yoF = [], this.JoF = new Set, this.RoF = new Set, this.DoF  … [truncated]
+         super(), XV = Object.assign({}, eV, XV), this.rb = VV, this.btV = !1, this.uT = !1, this.Tc = IV.e, this.wpV = !!XV.wpV, this.wG = XV.wG, this.ctV = !!XV.ctV, this.ltV = 50, this.EtV = 50, this.GZV = 3, this.JZV = 2, this.OtV = this.JZV / this.GZV, this.FtV = 3, this.nc = … [truncated]
+         var PV = this.nc;
+         this.tfV = hV, this.pcV = qV, this.fcV = GV, this.IcV = JV, 0 === (PV & PV - 1) && (this.ScV = 0 | Math.log2(PV), this.gcV = PV - 1 | 0, this.fcV = NV, this.IcV = RV), this.UpV = new Set, this.CpV = new Set, this.lpV = [], this.EpV = new Set, this.OpV = new Set, this.FpV  … [truncated]
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3517-L3519` → after: `L3567-L3569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3567-L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3567-L3569) · [Before (L3517-L3519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3517-L3519)

```diff
-     RF.prototype.WqF = function(FF, jF, pF) {
-       return this.Es.ds(this.FqF(FF), this.FqF(jF), this.FqF(pF))
-     }, RF.prototype.R7 = function() {
+     sV.prototype.ccV = function(VV, XV, PV) {
+       return this.ET.OT(this.fcV(VV), this.fcV(XV), this.fcV(PV))
+     }, sV.prototype.A_ = function() {
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3523-L3525` → after: `L3573-L3575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3573-L3575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3573-L3575) · [Before (L3523-L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3523-L3525)

```diff
-       var HF = this.WqF(FF, jF, pF);
-       return HF ? HF.Fi.get(this.jqF(FF), this.jqF(jF), this.jqF(pF)) : 0
-     }, RF.prototype.N7 = function() {
+       var tV = this.ccV(VV, XV, PV);
+       return tV ? tV.Hb.get(this.IcV(VV), this.IcV(XV), this.IcV(PV)) : 0
+     }, sV.prototype.y_ = function() {
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3529-L3530` → after: `L3579-L3580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3579-L3580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3579-L3580) · [Before (L3529-L3530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3529-L3530)

```diff
-       return !!this.Pg(FF, jF, pF)
-     }, RF.prototype.Pg = function() {
+       return !!this.yb(VV, XV, PV)
+     }, sV.prototype.yb = function() {
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3534` → after: `L3584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3584) · [Before (L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3534)

```diff
-       var HF = this.WqF(FF, jF, pF);
+       var tV = this.ccV(VV, XV, PV);
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3536-L3538` → after: `L3586-L3588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3586-L3588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3586-L3588) · [Before (L3536-L3538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3536-L3538)

```diff
-       const oF = HF.get(this.jqF(FF), this.jqF(jF), this.jqF(pF));
-       return OF(FF, jF, pF, oF, this.Lg.iq.xi(oF), this.Nk, this.XF, this.RP)
-     }, RF.prototype.SFF = function() {
+       const pV = tV.get(this.IcV(VV), this.IcV(XV), this.IcV(PV));
+       return lV(VV, XV, PV, pV, this.rb.Zc.ak(pV), this.Rm, this.OV, this.Am)
+     }, sV.prototype.xVV = function() {
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3542-L3544` → after: `L3592-L3594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3592-L3594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3592-L3594) · [Before (L3542-L3544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3542-L3544)

```diff
-       var HF = this.R7(FF, jF, pF);
-       return this.Lg.iq.SFF(HF)
-     }, RF.prototype.wFF = function() {
+       var tV = this.A_(VV, XV, PV);
+       return this.rb.Zc.xVV(tV)
+     }, sV.prototype.HVV = function() {
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3548-L3550` → after: `L3598-L3600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3598-L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3598-L3600) · [Before (L3548-L3550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3548-L3550)

```diff
-       var HF = this.R7(FF, jF, pF);
-       return this.Lg.iq.wFF(HF)
-     }, RF.prototype.tqF = function() {
+       var tV = this.A_(VV, XV, PV);
+       return this.rb.Zc.HVV(tV)
+     }, sV.prototype.bcV = function() {
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3554-L3556` → after: `L3604-L3606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3604-L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3604-L3606) · [Before (L3554-L3556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3554-L3556)

```diff
-       var HF = this.R7(FF, jF, pF);
-       return this.Lg.iq.uFF(HF)
-     }, RF.prototype.ZN = function() {
+       var tV = this.A_(VV, XV, PV);
+       return this.rb.Zc.VXV(tV)
+     }, sV.prototype.k_ = function() {
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3561-L3563` → after: `L3611-L3613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3611-L3613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3611-L3613) · [Before (L3561-L3563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3561-L3563)

```diff
-       var oF = this.WqF(jF, pF, HF);
-       if (oF) return oF.set(this.jqF(jF), this.jqF(pF), this.jqF(HF), FF)
-     }, RF.prototype.Am = function(FF) {
+       var pV = this.ccV(XV, PV, tV);
+       if (pV) return pV.set(this.IcV(XV), this.IcV(PV), this.IcV(tV), VV)
+     }, sV.prototype.oW = function(VV) {
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3565-L3572` → after: `L3615-L3622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3615-L3622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3615-L3622) · [Before (L3565-L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3565-L3572)

```diff
-       var pF = jF ? jF.yN : (FF, jF, pF, HF) => {
-           this.ZN(HF, FF, jF, pF)
-         },
-         HF = (0, KF.tb)(FF);
-       this.bpF && (0, KF.pb)(FF, KF.jb) >= KF.jb && (HF = this.bpF.Am(this, FF, jF, pF)), HF && (0, KF.vb)(FF, HF, pF)
-     }, RF.prototype.U1 = function(FF, jF, pF) {
-       return !!this.WqF(FF, jF, pF)
-     }, RF.prototype.CqF = function(FF) {
+       var PV = XV ? XV.L_ : (VV, XV, PV, tV) => {
+           this.k_(tV, VV, XV, PV)
+         },
+         tV = (0, gV.mb)(VV);
+       this.WPV && (0, gV.lb)(VV, gV.cb) >= gV.cb && (tV = this.WPV.oW(this, VV, XV, PV)), tV && (0, gV.qb)(VV, tV, PV)
+     }, sV.prototype.m_ = function(VV, XV, PV) {
+       return !!this.ccV(VV, XV, PV)
+     }, sV.prototype.TcV = function(VV) {
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3576` → after: `L3626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3626) · [Before (L3576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3576)

```diff
-             if (this.N7(HF, oF, vF)) return !1;
+             if (this.y_(tV, pV, fV)) return !1;
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3578` → after: `L3628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3628) · [Before (L3578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3578)

```diff
-     }, RF.prototype.TY = function(FF, jF) {
+     }, sV.prototype.mF = function(VV, XV) {
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3581-L3584` → after: `L3631-L3634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3631-L3634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3631-L3634) · [Before (L3581-L3584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3581-L3584)

```diff
-         if (FF.VHF.remove(tF, KF, zF), CF !== FF.Lg.JpF) return dF(FF, pF);
-         if (!FF.DZ.includes(tF, KF, zF)) return dF(FF, pF);
-         if (FF.Ss.includes(tF, KF, zF)) return dF(FF, pF);
-         var qF = FF.ss;
+         if (VV.otV.remove(SV, gV, jV), ZV !== VV.rb.OPV) return BV(VV, PV);
+         if (!VV.tw.includes(SV, gV, jV)) return BV(VV, PV);
+         if (VV.aT.includes(SV, gV, jV)) return BV(VV, PV);
+         var cV = VV.IT;
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3586` → after: `L3636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3636) · [Before (L3586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3586)

```diff
-         var gF = FF.Es.ds(tF, KF, zF);
+         var bV = VV.ET.OT(SV, gV, jV);
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3588` → after: `L3638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3638) · [Before (L3588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3588)

```diff
-           var iF = gF.Fi;
+           var kV = bV.Hb;
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3590` → after: `L3640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3640) · [Before (L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3590)

```diff
-             gF.ls(pF, oF, vF)
+             bV.fT(PV, pV, fV)
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3592` → after: `L3642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3642) · [Before (L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3592)

```diff
-             iF !== pF && qF.release(gF.Fi === pF ? iF : pF)
+             kV !== PV && cV.release(bV.Hb === PV ? kV : PV)
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3595` → after: `L3645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3645) · [Before (L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3595)

```diff
-           var lF = FF.Rq;
+           var LV = VV.nc;
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3597` → after: `L3647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3647) · [Before (L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3597)

```diff
-             gF = new WF.c(FF.Lg, jF, tF, KF, zF, lF, pF, HF, oF, vF)
+             bV = new IV.e(VV.rb, XV, SV, gV, jV, LV, PV, tV, pV, fV)
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3601` → after: `L3651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3651) · [Before (L3601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3601)

```diff
-           FF.Es.hT(tF, KF, zF, gF), qF.Rm(tF, KF, zF, pF), FF.Lg.mq.oCF(gF), FF.emit("chunkAdded", gF)
+           VV.ET.pB(SV, gV, jV, bV), cV.FW(SV, gV, jV, PV), VV.rb.Fc.bZV(bV), VV.emit("chunkAdded", bV)
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3604-L3606` → after: `L3654-L3656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3654-L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3654-L3656) · [Before (L3604-L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3604-L3606)

```diff
-             vF = FF.oqF.get(oF);
-           (void 0 === vF || pF > vF) && FF.oqF.set(oF, pF)
-         })(FF, tF, KF, zF), gF.Ml && function(FF, jF) {
+             fV = VV.jcV.get(pV);
+           (void 0 === fV || PV > fV) && VV.jcV.set(pV, PV)
+         })(VV, SV, gV, jV), bV.EL && function(VV, XV) {
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3608-L3611` → after: `L3658-L3661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3658-L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3658-L3661) · [Before (L3608-L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3608-L3611)

```diff
-             var vF = FF.Es.ds(jF.i + pF, jF.j + HF, jF.k + oF);
-             if (vF && !vF.Ml) {
-               var WF = pF + HF + oF < 0 ? jF : vF;
-               WF.fs = !0, WF.Bs = !0
+             var fV = VV.ET.OT(XV.i + PV, XV.j + tV, XV.k + pV);
+             if (fV && !fV.EL) {
+               var IV = PV + tV + pV < 0 ? XV : fV;
+               IV.CT = !0, IV.KT = !0
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3615-L3618` → after: `L3665-L3668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3665-L3668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3665-L3668) · [Before (L3615-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3615-L3618)

```diff
-         EF(FF, gF), rF(FF, tF, KF, zF, gF), FF.kCF.size > 0 && FF.kCF.delete(tF + "|" + KF + "|" + zF) && gF.Qm(gF.Ml);
-         return Fj("Qq"), !0
-       }(this, FF, jF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : WF.f, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null)
-     }, RF.prototype.yZ = function(FF, jF, pF) {
+         DV(VV, bV), yV(VV, SV, gV, jV, bV), VV.PcV.size > 0 && VV.PcV.delete(SV + "|" + gV + "|" + jV) && bV.dW(bV.EL);
+         return VX("Oc"), !0
+       }(this, VV, XV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : IV.i, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null)
+     }, sV.prototype.Vw = function(VV, XV, PV) {
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3620-L3623` → after: `L3670-L3673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3670-L3673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3670-L3673) · [Before (L3620-L3623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3620-L3623)

```diff
-       if (WF !== this.Lg.JpF) return !1;
-       var tF = this.Es.ds(HF, oF, vF);
-       return !!tF && (this.Lg.vY.ZZ(tF, jF, pF), !0)
-     }, RF.prototype.Xx = function() {
+       if (IV !== this.rb.OPV) return !1;
+       var SV = this.ET.OT(tV, pV, fV);
+       return !!SV && (this.rb.HO.mT(SV, XV, PV), !0)
+     }, sV.prototype.mq = function() {
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3626-L3631` → after: `L3676-L3681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3676-L3681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3676-L3681) · [Before (L3626-L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3626-L3631)

```diff
-       var pF = Array.isArray(FF) ? FF : [FF, FF],
-         HF = Array.isArray(jF) ? jF : [jF, jF];
-       HF[0] < pF[0] + 1 && (HF[0] = pF[0] + 1), HF[1] < pF[1] + 1 && (HF[1] = pF[1] + 1), this.dL = pF, this.oKF = HF, this.BCF = kF(pF[0], pF[1]), this.ACF = kF(HF[0], HF[1]), yF(this.JCF, pF, this.BCF), cF(this, this.JCF, 0, 0, 0, !0), this.PCF.LCF(pF, 1, kF), cF(this, this.PCF … [truncated]
-     }, RF.prototype.poF = function(FF) {
-       this.PCF.SKF(FF, this)
-     }, RF.prototype.qqF = function() {
+       var PV = Array.isArray(VV) ? VV : [VV, VV],
+         tV = Array.isArray(XV) ? XV : [XV, XV];
+       tV[0] < PV[0] + 1 && (tV[0] = PV[0] + 1), tV[1] < PV[1] + 1 && (tV[1] = PV[1] + 1), this.lq = PV, this.ZgV = tV, this.NZV = xV(PV[0], PV[1]), this.RZV = xV(tV[0], tV[1]), nV(this.FZV, PV, this.NZV), MV(this, this.FZV, 0, 0, 0, !0), this.tcV.BZV(PV, 1, xV), MV(this, this.tcV … [truncated]
+     }, sV.prototype.IpV = function(VV) {
+       this.tcV.HgV(VV, this)
+     }, sV.prototype.wcV = function() {
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3635-L3637` → after: `L3685-L3687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3685-L3687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3685-L3687) · [Before (L3635-L3637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3635-L3637)

```diff
-       var [HF, oF, vF] = this.NoF(FF, jF, pF);
-       this.PCF.fCF(HF, oF, vF)
-     }, RF.prototype.uCF = function(FF) {
+       var [tV, pV, fV] = this.tfV(VV, XV, PV);
+       this.tcV.oZV(tV, pV, fV)
+     }, sV.prototype.VcV = function(VV) {
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3639` → after: `L3689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3689) · [Before (L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3639)

```diff
-       this.VHF.remove(jF, pF, HF), oF === this.Lg.JpF && this.DZ.includes(jF, pF, HF) && !this.Es.ds(jF, pF, HF) && (BF(this, jF, pF, HF), this.aHF.remove(jF, pF, HF), this.rCF.set(jF + "|" + pF + "|" + HF, performance.now()))
+       this.otV.remove(XV, PV, tV), pV === this.rb.OPV && this.tw.includes(XV, PV, tV) && !this.ET.OT(XV, PV, tV) && (oV(this, XV, PV, tV), this.QtV.remove(XV, PV, tV), this.XcV.set(XV + "|" + PV + "|" + tV, performance.now()))
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3646-L3648` → after: `L3696-L3698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3696-L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3696-L3698) · [Before (L3646-L3648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3646-L3648)

```diff
-     RF.prototype.gqF = function() {
-       0 !== this.rCF.size && (this.rCF.clear(), this.GCF = 0)
-     }, RF.prototype.iqF = function(FF) {
+     sV.prototype.ncV = function() {
+       0 !== this.XcV.size && (this.XcV.clear(), this.yZV = 0)
+     }, sV.prototype.ecV = function(VV) {
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3650-L3651` → after: `L3700-L3701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3700-L3701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3700-L3701) · [Before (L3650-L3651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3650-L3651)

```diff
-         for (var pF = FF.NoF(jF.base[0], jF.base[1], jF.base[2]), HF = FF.NoF(jF.max[0], jF.max[1], jF.max[2]), oF = 0; oF < 3; oF++) Number.isFinite(jF.base[oF]) || (pF[oF] = jF.base[oF]), Number.isFinite(jF.max[oF]) || (HF[oF] = jF.max[oF]);
-         FF.DZ.forEach((jF => {
+         for (var PV = VV.tfV(XV.base[0], XV.base[1], XV.base[2]), tV = VV.tfV(XV.max[0], XV.max[1], XV.max[2]), pV = 0; pV < 3; pV++) Number.isFinite(XV.base[pV]) || (PV[pV] = XV.base[pV]), Number.isFinite(XV.max[pV]) || (tV[pV] = XV.max[pV]);
+         VV.tw.forEach((XV => {
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3653` → after: `L3703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3703) · [Before (L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3653)

```diff
-           oF < pF[0] || oF > HF[0] || vF < pF[1] || vF > HF[1] || WF < pF[2] || WF > HF[2] || (FF.ws.add(oF, vF, WF), FF.Ss.remove(oF, vF, WF), FF.aHF.remove(oF, vF, WF), VF(FF, oF, vF, WF))
+           pV < PV[0] || pV > tV[0] || fV < PV[1] || fV > tV[1] || IV < PV[2] || IV > tV[2] || (VV.iT.add(pV, fV, IV), VV.aT.remove(pV, fV, IV), VV.QtV.remove(pV, fV, IV), vV(VV, pV, fV, IV))
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3656` → after: `L3706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3706) · [Before (L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3656)

```diff
-         FF.GCF = 0
+         VV.yZV = 0
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3658` → after: `L3708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3708) · [Before (L3658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3658)

```diff
-     }, RF.prototype.qoF = function() {
+     }, sV.prototype.npV = function() {
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3662-L3665` → after: `L3712-L3715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3712-L3715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3712-L3715) · [Before (L3662-L3665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3662-L3665)

```diff
-       if (!this.CoF) throw hF;
-       var [HF, oF, vF] = this.NoF(FF, jF, pF);
-       TF(this, HF, oF, vF), this.DZ.add(HF, oF, vF), this.aHF.add(HF, oF, vF)
-     }, RF.prototype.loF = function() {
+       if (!this.wpV) throw UV;
+       var [tV, pV, fV] = this.tfV(VV, XV, PV);
+       dV(this, tV, pV, fV), this.tw.add(tV, pV, fV), this.QtV.add(tV, pV, fV)
+     }, sV.prototype.YpV = function() {
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3669-L3672` → after: `L3719-L3722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3719-L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3719-L3722) · [Before (L3669-L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3669-L3672)

```diff
-       var [HF, oF, vF] = this.NoF(FF, jF, pF);
-       this.Ss.add(HF, oF, vF), this.aHF.remove(HF, oF, vF), VF(this, HF, oF, vF), this.VHF.remove(HF, oF, vF);
-       for (var WF = HF + "|" + oF + "|" + vF, tF = !!this.Es.ds(HF, oF, vF) || this.kCF.has(WF); !fF(this););
-       tF && this.kCF.add(WF), this.GCF = 0
+       var [tV, pV, fV] = this.tfV(VV, XV, PV);
+       this.aT.add(tV, pV, fV), this.QtV.remove(tV, pV, fV), vV(this, tV, pV, fV), this.otV.remove(tV, pV, fV);
+       for (var IV = tV + "|" + pV + "|" + fV, SV = !!this.ET.OT(tV, pV, fV) || this.PcV.has(IV); !zV(this););
+       SV && this.PcV.add(IV), this.yZV = 0
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3692` → after: `L3742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3742) · [Before (L3692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3692)

```diff
-       const qF = `${FF}|${jF}|${pF}`;
+       const cV = `${VV}|${XV}|${PV}`;
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3699` → after: `L3749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3749) · [Before (L3699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3699)

```diff
-       return WF.has(HF) ? CF : (tF.has(HF), !CF)
+       return IV.has(tV) ? ZV : (SV.has(tV), !ZV)
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3703` → after: `L3753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3753) · [Before (L3703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3703)

```diff
-       let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.Lg.entities.LJ(FF.Lg.XE);
+       let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV.rb.entities.jU(VV.rb.GJ);
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3705` → after: `L3755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3755) · [Before (L3705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3705)

```diff
-       return FF.NoF(Math.floor(pF), Math.floor(HF), Math.floor(oF))
+       return VV.tfV(Math.floor(PV), Math.floor(tV), Math.floor(pV))
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3707-L3709` → after: `L3757-L3759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3757-L3759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3757-L3759) · [Before (L3707-L3709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3707-L3709)

```diff
-     RF.prototype.BpF = function(FF, jF, pF) {
-       return this.Lg.eJ.canChange ? YF(FF, jF, pF, this.R7(FF, jF, pF), this.JoF, this.soF, this.RoF, this.ZoF, this.DoF, this.yoF, !1) : YF(FF, jF, pF, this.R7(FF, jF, pF), this.soF, this.JoF, this.ZoF, this.RoF, this.yoF, this.DoF, !0)
-     }, RF.prototype.Mq = function() {
+     sV.prototype.RPV = function(VV, XV, PV) {
+       return this.rb.hU.canChange ? EV(VV, XV, PV, this.A_(VV, XV, PV), this.EpV, this.UpV, this.OpV, this.CpV, this.FpV, this.lpV, !1) : EV(VV, XV, PV, this.A_(VV, XV, PV), this.UpV, this.EpV, this.CpV, this.OpV, this.lpV, this.FpV, !0)
+     }, sV.prototype.rc = function() {
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3711` → after: `L3761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3761) · [Before (L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3711)

```diff
-         jF = this.Lg.entities.LJ(this.Lg.XE),
+         XV = this.rb.entities.jU(this.rb.GJ),
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3713-L3714` → after: `L3763-L3764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3763-L3764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3763-L3764) · [Before (L3713-L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3713-L3714)

```diff
-         vF = this.eCF;
-       if ((pF !== vF[0] || HF !== vF[1] || oF !== vF[2]) && (this.emit("playerEnteredChunk", pF, HF, oF), this.eCF = [pF, HF, oF], this.GCF = 0, this.gqF()), this.rCF.size > 0 && function(FF, jF) {
+         fV = this.AZV;
+       if ((PV !== fV[0] || tV !== fV[1] || pV !== fV[2]) && (this.emit("playerEnteredChunk", PV, tV, pV), this.AZV = [PV, tV, pV], this.yZV = 0, this.ncV()), this.XcV.size > 0 && function(VV, XV) {
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3716-L3721` → after: `L3766-L3771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3766-L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3766-L3771) · [Before (L3716-L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3716-L3721)

```diff
-           FF.rCF.forEach(((HF, oF) => {
-             jF - HF >= 1e3 && (FF.rCF.delete(oF), pF = !0)
-           })), pF && (FF.GCF = 0)
-         }(this, FF), this.UCF !== this.Lg.JpF && (this.rCF.clear(), this.CoF || (this.zoF(), this.GCF = 0, fF(this)), this.UCF = this.Lg.JpF), NF("start"), Fj("start"), this.CoF || (this.PCF.isActive() && (this.PCF.hCF(jF, [pF, HF, oF], this.Ix, this.Rq), function(FF, jF, pF, HF) … [truncated]
-           var oF = FF.ACF,
-             vF = FF.PCF,
+           VV.XcV.forEach(((tV, pV) => {
+             XV - tV >= 1e3 && (VV.XcV.delete(pV), PV = !0)
+           })), PV && (VV.yZV = 0)
+         }(this, VV), this.MZV !== this.rb.OPV && (this.XcV.clear(), this.wpV || (this.TpV(), this.yZV = 0, zV(this)), this.MZV = this.rb.OPV), mV("start"), VX("start"), this.wpV || (this.tcV.isActive() && (this.tcV.WZV(XV, [PV, tV, pV], this.wG, this.nc), function(VV, XV, PV, tV) … [truncated]
+           var pV = VV.RZV,
+             fV = VV.tcV,
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3723-L3725` → after: `L3773-L3775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3773-L3775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3773-L3775) · [Before (L3723-L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3723-L3725)

```diff
-           vF.sCF(((tF, KF, zF) => {
-             FF.DZ.includes(tF, KF, zF) && !FF.Ss.includes(tF, KF, zF) && (oF(tF - jF, KF - pF, zF - HF) || vF.tq(tF, KF, zF) || (FF.Ss.add(tF, KF, zF), FF.aHF.remove(tF, KF, zF), VF(FF, tF, KF, zF), WF = !0))
-           })), WF && cF(FF, FF.Ss, jF, pF, HF)
+           fV.lZV(((SV, gV, jV) => {
+             VV.tw.includes(SV, gV, jV) && !VV.aT.includes(SV, gV, jV) && (pV(SV - XV, gV - PV, jV - tV) || fV.tc(SV, gV, jV) || (VV.aT.add(SV, gV, jV), VV.QtV.remove(SV, gV, jV), vV(VV, SV, gV, jV), IV = !0))
+           })), IV && MV(VV, VV.aT, XV, PV, tV)
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3727-L3729` → after: `L3777-L3779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3777-L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3777-L3779) · [Before (L3727-L3729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3727-L3729)

```diff
-           var oF = FF.ACF,
-             vF = FF.Ss,
-             WF = vF.count() + FF.ws.count(),
+           var pV = VV.RZV,
+             fV = VV.aT,
+             IV = fV.count() + VV.iT.count(),
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3732` → after: `L3782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3782) · [Before (L3732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3732)

```diff
-           var KF = FF.DZ.zq;
+           var gV = VV.tw.Ic;
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3735` → after: `L3785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3785) · [Before (L3735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3735)

```diff
-             var gF = KF[FF.wCF++ % KF.length],
+             var bV = gV[VV.HZV++ % gV.length],
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3739` → after: `L3789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3789) · [Before (L3739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3739)

```diff
-             if (!vF.includes(iF, lF, sF) && (!oF(iF - jF, lF - pF, sF - HF) && !FF.PCF.tq(iF, lF, sF) && (FF.Ss.add(iF, lF, sF), FF.aHF.remove(iF, lF, sF), VF(FF, iF, lF, sF), CF = !0, ++WF > tF))) break
+             if (!fV.includes(kV, LV, TV) && (!pV(kV - XV, LV - PV, TV - tV) && !VV.tcV.tc(kV, LV, TV) && (VV.aT.add(kV, LV, TV), VV.QtV.remove(kV, LV, TV), vV(VV, kV, LV, TV), ZV = !0, ++IV > SV))) break
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3741` → after: `L3791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3791) · [Before (L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3741)

```diff
-           FF.wCF = FF.wCF % KF.length, CF && cF(FF, vF, jF, pF, HF)
+           VV.HZV = VV.HZV % gV.length, ZV && MV(VV, fV, XV, PV, tV)
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3743` → after: `L3793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3793) · [Before (L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3743)

```diff
-           var oF = FF.aHF;
+           var pV = VV.QtV;
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3745` → after: `L3795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3795) · [Before (L3745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3745)

```diff
-           for (var vF = FF.PCF, WF = vF.OZ, tF = 0; tF < WF.length && oF.count() < QF; tF++) {
+           for (var fV = VV.tcV, IV = fV.Sw, SV = 0; SV < IV.length && pV.count() < FV; SV++) {
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3747` → after: `L3797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3797) · [Before (L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3747)

```diff
-             KF.FKF = mF(FF, vF.ZCF.zq, KF.FKF, KF.i, KF.j, KF.k, vF.RCF)
+             gV.IgV = KV(VV, fV.EZV.Ic, gV.IgV, gV.i, gV.j, gV.k, fV.KZV)
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3749-L3751` → after: `L3799-L3801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3799-L3801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3799-L3801) · [Before (L3749-L3751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3749-L3751)

```diff
-           oF.count() < QF && (FF.GCF = mF(FF, FF.JCF.zq, FF.GCF, jF, pF, HF, null));
-           vF.aCF(oF, uF, jF, pF, HF)
-         }(this, pF, HF, oF), NF("addQueue")), this.Lg.vY.Gs(), this.VCF > 0) this.VCF--;
+           pV.count() < FV && (VV.yZV = KV(VV, VV.FZV.Ic, VV.yZV, XV, PV, tV, null));
+           fV.hZV(pV, AV, XV, PV, tV)
+         }(this, PV, tV, pV), mV("addQueue")), this.rb.HO.dT(), this.qZV > 0) this.qZV--;
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3756` → after: `L3806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3806) · [Before (L3756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3756)

```diff
-             pF = FF.EHF.count() + FF.dHF.count() + FF.nHF.count();
+             PV = VV.htV.count() + VV.qtV.count() + VV.GtV.count();
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3758` → after: `L3808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3808) · [Before (L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3758)

```diff
-           var HF = FF.DZ.zq;
+           var tV = VV.tw.Ic;
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3761` → after: `L3811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3811) · [Before (L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3761)

```diff
-             var WF = HF[FF.cCF++ % HF.length],
+             var IV = tV[VV.mZV++ % tV.length],
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3765` → after: `L3815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3815) · [Before (L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3765)

```diff
-               CF = FF.Es.ds(tF, KF, zF);
+               ZV = VV.ET.OT(SV, gV, jV);
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3769` → after: `L3819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3819) · [Before (L3769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3769)

```diff
-           FF.cCF %= HF.length
+           VV.mZV %= tV.length
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3772` → after: `L3822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3822) · [Before (L3772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3772)

```diff
-           KF = WF + this.vqF;
+           gV = IV + this.ZcV;
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3776` → after: `L3826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3826) · [Before (L3776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3776)

```diff
-         this.vqF -= FF, this.vqF <= 0 ? (this.VCF = this.dCF - 1, this.vqF = this.nCF) : this.vqF = Math.min(this.vqF + this.hHF, this.nCF)
+         this.ZcV -= VV, this.ZcV <= 0 ? (this.qZV = this.GZV - 1, this.ZcV = this.JZV) : this.ZcV = Math.min(this.ZcV + this.OtV, this.JZV)
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3778-L3779` → after: `L3828-L3829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3828-L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3828-L3829) · [Before (L3778-L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3778-L3779)

```diff
-       var gF = this.Es.ds(pF, HF, oF);
-       this.tHF = !!gF, Fj("end", this), NF("end")
+       var bV = this.ET.OT(PV, tV, pV);
+       this.btV = !!bV, VX("end", this), mV("end")
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3782` → after: `L3832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3832) · [Before (L3782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3782)

```diff
-         jF = FF + this.bHF,
+         XV = VV + this.FtV,
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3784` → after: `L3834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3834) · [Before (L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3784)

```diff
-       this.Lg.vY.ns(jF, pF, HF, oF);
+       this.rb.HO.FT(XV, PV, tV, pV);
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3789` → after: `L3839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3839) · [Before (L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3789)

```diff
-     }, RF.prototype.doF = function() {
+     }, sV.prototype.qpV = function() {
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3793-L3796` → after: `L3843-L3846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3843-L3846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3843-L3846) · [Before (L3793-L3796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3793-L3796)

```diff
-       var [HF, oF, vF] = this.NoF(FF, jF, pF);
-       return this.Es.ds(HF, oF, vF)
-     }, RF.prototype.Vs = function(FF, jF) {
-       this.Lg.vY.Cs(FF), EF(this, FF, jF)
+       var [tV, pV, fV] = this.tfV(VV, XV, PV);
+       return this.ET.OT(tV, pV, fV)
+     }, sV.prototype.lT = function(VV, XV) {
+       this.rb.HO.PT(VV), DV(this, VV, XV)
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3806` → after: `L3856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3856) · [Before (L3806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3806)

```diff
-         if (IF(FF, HF, oF, vF, qF, gF, iF, WF), FF.aHF.count() >= QF) break
+         if (rV(VV, tV, pV, fV, cV, bV, kV, IV), VV.QtV.count() >= FV) break
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3814` → after: `L3864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3864) · [Before (L3814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3814)

```diff
-         oF && !ZF(oF, jF, pF, HF) || FF.DZ.includes(jF, pF, HF) || FF.rCF.size > 0 && FF.rCF.has(jF + "|" + pF + "|" + HF) || oF && FF.PCF.jKF(jF, pF, HF) || (TF(FF, jF, pF, HF), FF.DZ.add(jF, pF, HF), FF.aHF.add(jF, pF, HF, !0))
+         pV && !wV(pV, XV, PV, tV) || VV.tw.includes(XV, PV, tV) || VV.XcV.size > 0 && VV.XcV.has(XV + "|" + PV + "|" + tV) || pV && VV.tcV.SgV(XV, PV, tV) || (dV(VV, XV, PV, tV), VV.tw.add(XV, PV, tV), VV.QtV.add(XV, PV, tV, !0))
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3818` → after: `L3868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3868) · [Before (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3818)

```diff
-       var oF = FF.DZ.aT(jF, pF, HF);
+       var pV = VV.tw.lB(XV, PV, tV);
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3821` → after: `L3871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3871) · [Before (L3821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3821)

```diff
-         vF === jF && WF === pF && tF === HF || (FF.aHF.remove(vF, WF, tF), FF.VHF.remove(vF, WF, tF), FF.ws.remove(vF, WF, tF), BF(FF, vF, WF, tF))
+         fV === XV && IV === PV && SV === tV || (VV.QtV.remove(fV, IV, SV), VV.otV.remove(fV, IV, SV), VV.iT.remove(fV, IV, SV), oV(VV, fV, IV, SV))
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3827-L3832` → after: `L3877-L3882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3877-L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3877-L3882) · [Before (L3827-L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3827-L3832)

```diff
-       var jF = FF.aHF;
-       if (jF.hq()) return !0;
-       var pF = FF.VHF.count(),
-         HF = FF.EHF.count();
-       if (pF >= FF.RHF) return !0;
-       if (HF >= FF.DHF) return !0;
+       var XV = VV.QtV;
+       if (XV.Yc()) return !0;
+       var PV = VV.otV.count(),
+         tV = VV.htV.count();
+       if (PV >= VV.ltV) return !0;
+       if (tV >= VV.EtV) return !0;
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3835-L3837` → after: `L3885-L3887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3885-L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3885-L3887) · [Before (L3835-L3837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3835-L3837)

```diff
-         var oF = FF.Rq,
-           vF = FF.ss.lqF(),
-           WF = FF.Lg.JpF,
+         var pV = VV.nc,
+           fV = VV.IT.scV(),
+           IV = VV.rb.OPV,
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3842-L3845` → after: `L3892-L3895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3892-L3895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3892-L3895) · [Before (L3842-L3845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3842-L3845)

```diff
-           qF = FF.VHF.aT(jF, pF, HF);
-         !qF || qF[0] === jF && qF[1] === pF && qF[2] === HF || FF.VHF.remove(qF[0], qF[1], qF[2]);
-         FF.VHF.add(jF, pF, HF), FF.emit("worldDataNeeded", tF, vF, KF, zF, CF, WF), Fj("request")
-       }(FF, oF, vF, WF), jF.hq()
+           cV = VV.otV.lB(XV, PV, tV);
+         !cV || cV[0] === XV && cV[1] === PV && cV[2] === tV || VV.otV.remove(cV[0], cV[1], cV[2]);
+         VV.otV.add(XV, PV, tV), VV.emit("worldDataNeeded", SV, fV, gV, jV, ZV, IV), VX("request")
+       }(VV, pV, fV, IV), XV.Yc()
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3849-L3850` → after: `L3899-L3900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3899-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3899-L3900) · [Before (L3849-L3850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3849-L3850)

```diff
-       var jF = FF.ws;
-       if (jF.hq() && (jF = FF.Ss), jF.hq()) return !0;
+       var XV = VV.iT;
+       if (XV.Yc() && (XV = VV.aT), XV.Yc()) return !0;
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3852` → after: `L3902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3902) · [Before (L3852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3852)

```diff
-       return BF(FF, pF, HF, oF), jF.hq()
+       return oV(VV, PV, tV, pV), XV.Yc()
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3856` → after: `L3906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3906) · [Before (L3856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3856)

```diff
-       var pF = FF.nHF.zq,
+       var PV = VV.GtV.Ic,
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3858-L3861` → after: `L3908-L3911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3908-L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3908-L3911) · [Before (L3858-L3861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3858-L3861)

```diff
-         oF = HF ? FF.Es.ds(HF[0], HF[1], HF[2]) : null;
-       if (FF.Lg.vY.Ms(!(oF && oF.gs))) return !0;
-       var vF = FF.nHF;
-       if (vF.hq() && (vF = FF.dHF), vF.hq() && !jF && (vF = FF.EHF), vF.hq()) return !0;
+         pV = tV ? VV.ET.OT(tV[0], tV[1], tV[2]) : null;
+       if (VV.rb.HO.eT(!(pV && pV.pT))) return !0;
+       var fV = VV.GtV;
+       if (fV.Yc() && (fV = VV.qtV), fV.Yc() && !XV && (fV = VV.htV), fV.Yc()) return !0;
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3863-L3864` → after: `L3913-L3914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3913-L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3913-L3914) · [Before (L3863-L3864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3863-L3864)

```diff
-       if (!FF.Ss.includes(WF, tF, KF)) {
-         var zF = FF.Es.ds(WF, tF, KF);
+       if (!VV.aT.includes(IV, SV, gV)) {
+         var jV = VV.ET.OT(IV, SV, gV);
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3866` → after: `L3916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3916) · [Before (L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3866)

```diff
-           VF(FF, jF.i, jF.j, jF.k), jF.pM(), Fj("mesh")
+           vV(VV, XV.i, XV.j, XV.k), XV.bD(), VX("mesh")
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3872` → after: `L3922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3922) · [Before (L3872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3872)

```diff
-       FF.EHF.remove(jF, pF, HF), FF.dHF.remove(jF, pF, HF), FF.nHF.remove(jF, pF, HF)
+       VV.htV.remove(XV, PV, tV), VV.qtV.remove(XV, PV, tV), VV.GtV.remove(XV, PV, tV)
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3876-L3882` → after: `L3926-L3932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3926-L3932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3926-L3932) · [Before (L3876-L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3876-L3882)

```diff
-       if (!jF.fs && !jF.FQ) return !1;
-       if (FF.nHF.includes(jF.i, jF.j, jF.k)) return !1;
-       if (pF) return FF.EHF.remove(jF.i, jF.j, jF.k), FF.dHF.remove(jF.i, jF.j, jF.k), FF.nHF.add(jF.i, jF.j, jF.k), !0;
-       if (FF.EHF.includes(jF.i, jF.j, jF.k)) return !1;
-       if (FF.dHF.includes(jF.i, jF.j, jF.k)) return !1;
-       var HF = 26 === jF.Wm ? FF.dHF : FF.EHF;
-       if (HF.add(jF.i, jF.j, jF.k), FF.SCF++, FF.SCF > 20) {
+       if (!XV.CT && !XV.NK) return !1;
+       if (VV.GtV.includes(XV.i, XV.j, XV.k)) return !1;
+       if (PV) return VV.htV.remove(XV.i, XV.j, XV.k), VV.qtV.remove(XV.i, XV.j, XV.k), VV.GtV.add(XV.i, XV.j, XV.k), !0;
+       if (VV.htV.includes(XV.i, XV.j, XV.k)) return !1;
+       if (VV.qtV.includes(XV.i, XV.j, XV.k)) return !1;
+       var tV = 26 === XV.jW ? VV.qtV : VV.htV;
+       if (tV.add(XV.i, XV.j, XV.k), VV.xZV++, VV.xZV > 20) {
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3884` → after: `L3934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3934) · [Before (L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3884)

```diff
-         FF.PCF.aCF(HF, uF, oF, vF, WF), FF.SCF = 0
+         VV.tcV.hZV(tV, AV, pV, fV, IV), VV.xZV = 0
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3890` → after: `L3940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3940) · [Before (L3890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3890)

```diff
-       return FF.ss.release(jF), !1
+       return VV.IT.release(XV), !1
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3892-L3894` → after: `L3942-L3944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3942-L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3942-L3944) · [Before (L3892-L3894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3892-L3894)

```diff
-     RF.prototype.zoF = function() {
-       for (this.ws.wT(this.DZ), this.Ss.empty(), this.aHF.empty(), this.EHF.empty(), this.dHF.empty(), this.nHF.empty(), this.oqF.clear(), this.rCF.clear(), this.kCF.clear(), this.Ns = !1; !fF(this););
-       this.GCF = 0
+     sV.prototype.TpV = function() {
+       for (this.iT.oB(this.tw), this.aT.empty(), this.QtV.empty(), this.htV.empty(), this.qtV.empty(), this.GtV.empty(), this.jcV.clear(), this.XcV.clear(), this.PcV.clear(), this.uT = !1; !zV(this););
+       this.yZV = 0
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3906` → after: `L3956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3956) · [Before (L3906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3906)

```diff
-       var oF = FF.Es.ds(jF, pF, HF);
+       var pV = VV.ET.OT(XV, PV, tV);
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3908-L3909` → after: `L3958-L3959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3958-L3959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3958-L3959) · [Before (L3908-L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3908-L3909)

```diff
-         var vF = oF.Fi;
-         FF.emit("chunkBeingRemoved", oF.cl, oF.Fi, oF.EX), FF.Lg.mq.vCF(oF), oF.dispose(), FF.ss.release(vF), Fj("dispose"), rF(FF, jF, pF, HF, null)
+         var fV = pV.Hb;
+         VV.emit("chunkBeingRemoved", pV.qL, pV.Hb, pV.rK), VV.rb.Fc.kZV(pV), pV.dispose(), VV.IT.release(fV), VX("dispose"), yV(VV, XV, PV, tV, null)
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3911` → after: `L3961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3961) · [Before (L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3911)

```diff
-       FF.Es.XT(jF, pF, HF), FF.DZ.remove(jF, pF, HF), FF.kCF.size > 0 && FF.kCF.delete(jF + "|" + pF + "|" + HF), FF.Ss.remove(jF, pF, HF), VF(FF, jF, pF, HF),
+       VV.ET.YB(XV, PV, tV), VV.tw.remove(XV, PV, tV), VV.PcV.size > 0 && VV.PcV.delete(XV + "|" + PV + "|" + tV), VV.aT.remove(XV, PV, tV), vV(VV, XV, PV, tV),
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3914` → after: `L3964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3964) · [Before (L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3914)

```diff
-             vF = FF.oqF.get(oF);
+             fV = VV.jcV.get(pV);
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3918` → after: `L3968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3968) · [Before (L3918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3918)

```diff
-           FF.DZ.zq.forEach((function(FF) {
+           VV.tw.Ic.forEach((function(VV) {
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3920-L3921` → after: `L3970-L3971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3970-L3971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3970-L3971) · [Before (L3920-L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3920-L3921)

```diff
-           })), null !== WF ? FF.oqF.set(oF, WF) : FF.oqF.delete(oF)
-         }(FF, jF, pF, HF), FF.Lg.IpF()
+           })), null !== IV ? VV.jcV.set(pV, IV) : VV.jcV.delete(pV)
+         }(VV, XV, PV, tV), VV.rb.vPV()
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3925` → after: `L3975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3975) · [Before (L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3925)

```diff
-       return [this.FqF(FF), this.FqF(jF), this.FqF(pF)]
+       return [this.fcV(VV), this.fcV(XV), this.fcV(PV)]
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3929` → after: `L3979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3979) · [Before (L3929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3929)

```diff
-       return [this.jqF(FF), this.jqF(jF), this.jqF(pF)]
+       return [this.IcV(VV), this.IcV(XV), this.IcV(PV)]
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3933` → after: `L3983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3983) · [Before (L3933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3933)

```diff
-       return 0 | Math.floor(FF / this.Rq)
+       return 0 | Math.floor(VV / this.nc)
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3937` → after: `L3987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3987) · [Before (L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3937)

```diff
-       var jF = this.Rq,
+       var XV = this.nc,
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3943` → after: `L3993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3993) · [Before (L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3943)

```diff
-       return FF >> this.pqF
+       return VV >> this.ScV
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3947` → after: `L3997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R3997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L3997) · [Before (L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3947)

```diff
-       return FF & this.HqF
+       return VV & this.gcV
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3952` → after: `L4002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4002) · [Before (L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3952)

```diff
-       void 0 === pF && ([pF, HF, oF] = XF(FF)), jF.tL(((FF, jF, vF) => uF(pF - FF, HF - jF, oF - vF)), vF)
+       void 0 === PV && ([PV, tV, pV] = OV(VV)), XV.qB(((VV, XV, fV) => AV(PV - VV, tV - XV, pV - fV)), fV)
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3957` → after: `L4007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4007) · [Before (L3957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3957)

```diff
-       for (var vF = !oF || oF && !oF.Ml, WF = -1; WF <= 1; WF++)
+       for (var fV = !pV || pV && !pV.EL, IV = -1; IV <= 1; IV++)
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3961` → after: `L4011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4011) · [Before (L3961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3961)

```diff
-               var zF = FF.Es.ds(jF + WF, pF + tF, HF + KF);
+               var jV = VV.ET.OT(XV + IV, PV + SV, tV + gV);
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3963-L3965` → after: `L4013-L4015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4013-L4015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4013-L4015) · [Before (L3963-L3965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3963-L3965)

```diff
-                 vF && (zF.fs = !0, zF.Bs = !0, FF.Lg.vY.Cs(zF)), oF && !oF.fl.get(WF, tF, KF) && (oF.Wm++, oF.fl.set(WF, tF, KF, zF));
-                 var CF = zF.fl.get(-WF, -tF, -KF);
-                 oF && !CF && (zF.Wm++, zF.fl.set(-WF, -tF, -KF, oF), 26 === zF.Wm && EF(FF, zF)), !oF && CF && (zF.Wm--, zF.fl.set(-WF, -tF, -KF, null))
+                 fV && (jV.CT = !0, jV.KT = !0, VV.rb.HO.PT(jV)), pV && !pV.rL.get(IV, SV, gV) && (pV.jW++, pV.rL.set(IV, SV, gV, jV));
+                 var ZV = jV.rL.get(-IV, -SV, -gV);
+                 pV && !ZV && (jV.jW++, jV.rL.set(-IV, -SV, -gV, pV), 26 === jV.jW && DV(VV, jV)), !pV && ZV && (jV.jW--, jV.rL.set(-IV, -SV, -gV, null))
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3973` → after: `L4023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4023) · [Before (L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3973)

```diff
-       return FF === jF ? (FF, jF, HF) => FF * FF + jF * jF + HF * HF <= pF : FF > jF ? (FF, HF, oF) => !(Math.abs(HF) > jF) && FF * FF + HF * HF + oF * oF <= pF : (FF, jF, oF) => {
+       return VV === XV ? (VV, XV, tV) => VV * VV + XV * XV + tV * tV <= PV : VV > XV ? (VV, tV, pV) => !(Math.abs(tV) > XV) && VV * VV + tV * tV + pV * pV <= PV : (VV, XV, pV) => {
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3986-L3987` → after: `L4036-L4037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4036-L4037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4036-L4037) · [Before (L3986-L3987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3986-L3987)

```diff
-         var pF = FF.Es.ds(jF[0], jF[1], jF[2]);
-         pF && (WF++, KF.push(pF.JZ), pF.Xl && oF++, pF.Ml && vF++, 26 === pF.Wm && tF++)
+         var PV = VV.ET.OT(XV[0], XV[1], XV[2]);
+         PV && (IV++, gV.push(PV.Xw), PV.YL && pV++, PV.EL && fV++, 26 === PV.jW && SV++)
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L3998` → after: `L4048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4048) · [Before (L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L3998)

```diff
-     RF.prototype.al = function(FF, jF) {
+     sV.prototype.WL = function(VV, XV) {
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4000-L4003` → after: `L4050-L4053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4050-L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4050-L4053) · [Before (L4000-L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4000-L4003)

```diff
-         HF = this.oqF.get(pF);
-       return void 0 !== HF ? HF : null
-     }, RF.prototype.qq = function() {
-       console.log("World report - playerChunkLoaded: ", this.tHF), PF(this, "  known:     ", this.DZ.zq, !0), PF(this, "  to request:", this.aHF.zq, 0), PF(this, "  to remove: ", this.Ss.zq, 0), PF(this, "  invalid:   ", this.ws.zq, 0), PF(this, "  creating:  ", this.VHF.zq, 0),  … [truncated]
+         tV = this.jcV.get(PV);
+       return void 0 !== tV ? tV : null
+     }, sV.prototype.gc = function() {
+       console.log("World report - playerChunkLoaded: ", this.btV), HV(this, "  known:     ", this.tw.Ic, !0), HV(this, "  to request:", this.QtV.Ic, 0), HV(this, "  to remove: ", this.aT.Ic, 0), HV(this, "  invalid:   ", this.iT.Ic, 0), HV(this, "  creating:  ", this.otV.Ic, 0),  … [truncated]
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4005` → after: `L4055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4055) · [Before (L4005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4005)

```diff
-     var NF = (0, vF.m)(0, "world ticks:", 1),
+     var mV = (0, fV.l)(0, "world ticks:", 1),
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4008` → after: `L4058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4058) · [Before (L4008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4008)

```diff
-   39023: (FF, jF, pF) => {
+   39559: (VV, XV, PV) => {
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4010-L4011` → after: `L4060-L4061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4060-L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4060-L4061) · [Before (L4010-L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4010-L4011)

```diff
-       d: () => sF,
-       g: () => bF
+       c: () => TV,
+       f: () => CV
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4013-L4025` → after: `L4063-L4075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4063-L4075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4063-L4075) · [Before (L4013-L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4013-L4025)

```diff
-     pF(35998);
-     var HF = pF(51),
-       oF = pF(1659),
-       vF = pF(2223),
-       WF = pF(2259),
-       tF = pF(20),
-       KF = pF(3549),
-       zF = pF(39029),
-       CF = pF(39031),
-       qF = pF(35989),
-       gF = pF(35996),
-       iF = pF(36010),
-       lF = pF(1429);
+     PV(36391);
+     var tV = PV(70),
+       pV = PV(1728),
+       fV = PV(2298),
+       IV = PV(2337),
+       SV = PV(24),
+       gV = PV(3727),
+       jV = PV(39564),
+       ZV = PV(39571),
+       cV = PV(36374),
+       bV = PV(36385),
+       kV = PV(36406),
+       LV = PV(1452);
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4034-L4035` → after: `L4084-L4085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4084-L4085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4084-L4085) · [Before (L4034-L4035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4034-L4035)

```diff
-       } = (0, tF.p)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), JF = (0, KF.h)("gunshotOrigin"), RF = (0, HF.useRef)(null), DF = (0, HF.useRef)(!1), [hF, OF] = (0, HF.useState)(ZF);
-       (0, oF.h)("cameraZoomSet", OF), (0, HF.useEffect)((() => {
+       } = (0, SV.k)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), eV = (0, gV.k)("gunshotOrigin"), sV = (0, tV.useRef)(null), YV = (0, tV.useRef)(!1), [UV, lV] = (0, tV.useState)(wV);
+       (0, pV.f)("cameraZoomSet", lV), (0, tV.useEffect)((() => {
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4040` → after: `L4090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4090) · [Before (L4040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4040)

```diff
-         mF = (0, iF.h)(),
+         KV = (0, kV.e)(),
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4044` → after: `L4094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4094) · [Before (L4044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4044)

```diff
-       (0, HF.useEffect)((() => (0, CF.e)("crosshairAccuracy", bF)), []), (0, oF.h)("mouseState", (FF => {
+       (0, tV.useEffect)((() => (0, ZV.e)("crosshairAccuracy", CV)), []), (0, pV.f)("mouseState", (VV => {
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4048` → after: `L4098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4098) · [Before (L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4048)

```diff
-         DF.current = jF, RF.current && (RF.current.style.transform = (0, gF.h)(jF, IF.current.growOnClick)), "shapes" === IF.current.style && TF(jF)
+         YV.current = XV, sV.current && (sV.current.style.transform = (0, bV.e)(XV, rV.current.growOnClick)), "shapes" === rV.current.style && dV(XV)
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4050-L4051` → after: `L4100-L4101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4100-L4101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4100-L4101) · [Before (L4050-L4051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4050-L4051)

```diff
-       const LF = (0, qF.f)(jF, pF.touchActionButtons);
-       return (null !== (FF = (0, zF.e)(yF, sF)) && void 0 !== FF ? FF : (0, zF.i)(YF, hF > 1, LF, JF)) ? "movement" === vF || "cursor" === vF ? null : (0, lF.jsxs)(lF.Fragment, {
+       const aV = (0, cV.e)(XV, PV.touchActionButtons);
+       return (null !== (VV = (0, jV.c)(nV, TV)) && void 0 !== VV ? VV : (0, jV.e)(EV, UV > 1, aV, eV)) ? "movement" === fV || "cursor" === fV ? null : (0, LV.jsxs)(LV.Fragment, {
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4053` → after: `L4103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4103) · [Before (L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4053)

```diff
-           custom: mF.forGuns && "shapes" === mF.style ? mF : null,
+           custom: KV.forGuns && "shapes" === KV.style ? KV : null,
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4055` → after: `L4105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4105) · [Before (L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4055)

```diff
-         }), !QF && (0, lF.jsx)(gF.e, {
+         }), !FV && (0, LV.jsx)(bV.c, {
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4059` → after: `L4109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4109) · [Before (L4059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4059)

```diff
-           pressed: "shapes" === mF.style ? MF : DF.current
+           pressed: "shapes" === KV.style ? WV : YV.current
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4090` → after: `L4140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4140) · [Before (L4090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4090)

```diff
-       return ((0, zF.h)(FF) - (0, zF.h)(0)) * window.innerHeight / 100
+       return ((0, jV.d)(VV) - (0, jV.d)(0)) * window.innerHeight / 100
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4096-L4097` → after: `L4146-L4147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4146-L4147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4146-L4147) · [Before (L4096-L4097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4096-L4097)

```diff
-         const jF = `${(0,zF.h)(FF)}vh`;
-         yF[0].current.style.transform = `translateX(calc(0px - ${jF}))`, yF[1].current.style.transform = `translateX(calc(0px + ${jF}))`, yF[2].current.style.transform = `translateY(calc(0px - ${jF}))`, yF[3].current.style.transform = `translateY(calc(0px + ${jF}))`
+         const XV = `${(0,jV.d)(VV)}vh`;
+         nV[0].current.style.transform = `translateX(calc(0px - ${XV}))`, nV[1].current.style.transform = `translateX(calc(0px + ${XV}))`, nV[2].current.style.transform = `translateY(calc(0px - ${XV}))`, nV[3].current.style.transform = `translateY(calc(0px + ${XV}))`
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4099` → after: `L4149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4149) · [Before (L4099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4099)

```diff
-       JF.current && (JF.current.style.filter = `blur(${Math.round(FF/10)}px)`)
+       eV.current && (eV.current.style.filter = `blur(${Math.round(VV/10)}px)`)
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4136` → after: `L4186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4186) · [Before (L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4136)

```diff
-           children: [jF && (0, lF.jsx)(gF.e, {
+           children: [XV && (0, LV.jsx)(bV.c, {
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4183` → after: `L4233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4233) · [Before (L4183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4183)

```diff
-   35996: (FF, jF, pF) => {
+   36385: (VV, XV, PV) => {
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4185-L4186` → after: `L4235-L4236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4235-L4236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4235-L4236) · [Before (L4185-L4186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4185-L4186)

```diff
-       e: () => sF,
-       h: () => lF
+       c: () => TV,
+       e: () => LV
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4188-L4189` → after: `L4238-L4239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4238-L4239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4238-L4239) · [Before (L4188-L4189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4188-L4189)

```diff
-     pF(35998);
-     var HF = pF(1233),
+     PV(36391);
+     var tV = PV(1250),
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4191-L4192` → after: `L4241-L4242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4241-L4242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4241-L4242) · [Before (L4191-L4192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4191-L4192)

```diff
-       vF = pF(51),
-       WF = pF(35993);
+       fV = PV(70),
+       IV = PV(36379);
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4270` → after: `L4320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4320) · [Before (L4270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4270)

```diff
-         outlines: KF > 0 ? iF : [],
+         outlines: gV > 0 ? kV : [],
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4294` → after: `L4344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4344) · [Before (L4294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4294)

```diff
-     var gF = pF(1429);
+     var bV = PV(1452);
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4298` → after: `L4348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4348) · [Before (L4298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4298)

```diff
-       return FF && jF ? `scale(${iF})` : "scale(1)"
+       return VV && XV ? `scale(${kV})` : "scale(1)"
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4312` → after: `L4362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4362) · [Before (L4312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4312)

```diff
-       if (FF.color !== WF.e.color && (pF.color = (0, WF.i)(FF.color)), FF.opacity !== WF.e.opacity && (pF.opacity = FF.opacity / 100), FF.outline !== WF.e.outline || FF.outlineColor !== WF.e.outlineColor) {
+       if (VV.color !== IV.f.color && (PV.color = (0, IV.l)(VV.color)), VV.opacity !== IV.f.opacity && (PV.opacity = VV.opacity / 100), VV.outline !== IV.f.outline || VV.outlineColor !== IV.f.outlineColor) {
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4314-L4315` → after: `L4364-L4365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4364-L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4364-L4365) · [Before (L4314-L4315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4314-L4315)

```diff
-           HF = (0, WF.i)(FF.outlineColor);
-         pF.textShadow = jF > 0 ? `-${jF}px 0 ${HF}, 0 ${jF}px ${HF}, ${jF}px 0 ${HF}, 0 -${jF}px ${HF}` : "none"
+           tV = (0, IV.l)(VV.outlineColor);
+         PV.textShadow = XV > 0 ? `-${XV}px 0 ${tV}, 0 ${XV}px ${tV}, ${XV}px 0 ${tV}, 0 -${XV}px ${tV}` : "none"
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4317` → after: `L4367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4367) · [Before (L4317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4317)

```diff
-       if (FF.size !== WF.e.size) {
+       if (VV.size !== IV.f.size) {
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4319` → after: `L4369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4369) · [Before (L4319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4319)

```diff
-         pF.fontSize = jF ? `calc(max(1.3rem, 18px) * ${HF})` : `calc(1.3rem * ${HF})`, pF.marginTop = `-${ZF}em`, pF.transformOrigin = `50% calc(50% + ${ZF}em)`
+         PV.fontSize = XV ? `calc(max(1.3rem, 18px) * ${tV})` : `calc(1.3rem * ${tV})`, PV.marginTop = `-${wV}em`, PV.transformOrigin = `50% calc(50% + ${wV}em)`
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4369` → after: `L4419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4419) · [Before (L4369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4369)

```diff
-         background: FF.filled ? pF : void 0
+         background: VV.filled ? PV : void 0
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4424` → after: `L4474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4474) · [Before (L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4424)

```diff
-               pF((jF => jF.dpr === HF && jF.box.left === FF.left && jF.box.top === FF.top && jF.box.width === FF.width && jF.box.height === FF.height ? jF : {
+               PV((XV => XV.dpr === tV && XV.box.left === VV.left && XV.box.top === VV.top && XV.box.width === VV.width && XV.box.height === VV.height ? XV : {
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4443` → after: `L4493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4493) · [Before (L4443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4443)

```diff
-       const yF = KF(jF, sF, tF && jF.growOnClick ? iF : 1),
+       const nV = gV(XV, TV, SV && XV.growOnClick ? kV : 1),
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4452-L4453` → after: `L4502-L4503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4502-L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4502-L4503) · [Before (L4452-L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4452-L4453)

```diff
-         RF = (0, WF.i)(jF.color),
-         bF = (0, WF.i)(jF.outlineColor),
+         sV = (0, IV.l)(XV.color),
+         CV = (0, IV.l)(XV.outlineColor),
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4471` → after: `L4521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4521) · [Before (L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4471)

```diff
-       const QF = null !== zF && void 0 !== zF ? zF : XF.current;
+       const FV = null !== jV && void 0 !== jV ? jV : OV.current;
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4495` → after: `L4545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4545) · [Before (L4495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4495)

```diff
-             }, `o${jF}`))), yF.ring && (0, gF.jsx)("div", {
+             }, `o${XV}`))), nV.ring && (0, bV.jsx)("div", {
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4502` → after: `L4552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4552) · [Before (L4502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4502)

```diff
-             }, `f${jF}`)))]
+             }, `f${XV}`)))]
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4508` → after: `L4558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4558) · [Before (L4508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4508)

```diff
-   36006: (FF, jF, pF) => {
+   36399: (VV, XV, PV) => {
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4510-L4511` → after: `L4560-L4561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4560-L4561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4560-L4561) · [Before (L4510-L4511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4510-L4511)

```diff
-       c: () => CF,
-       f: () => ZF,
+       b: () => ZV,
+       e: () => wV,
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4514` → after: `L4564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4564) · [Before (L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4514)

```diff
-     var HF = pF(35993);
+     var tV = PV(36379);
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4551` → after: `L4601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4601) · [Before (L4551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4551)

```diff
-         const jF = (0, HF.g)(oF, FF[oF]);
+         const XV = (0, tV.j)(pV, VV[pV]);
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4558-L4559` → after: `L4608-L4609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4608-L4609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4608-L4609) · [Before (L4558-L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4558-L4559)

```diff
-         } = HF.c[oF];
-         pF.push(Math.round(((0, HF.g)(oF, FF[oF]) - jF) / vF))
+         } = tV.d[pV];
+         PV.push(Math.round(((0, tV.j)(pV, VV[pV]) - XV) / fV))
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4571` → after: `L4621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4621) · [Before (L4571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4571)

```diff
-       for (const jF of FF.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${zF}})`, "gi"))) {
+       for (const XV of VV.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${jV}})`, "gi"))) {
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4582` → after: `L4632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4632) · [Before (L4582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4582)

```diff
-           ...HF.e,
+           ...tV.f,
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4594-L4595` → after: `L4644-L4645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4644-L4645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4644-L4645) · [Before (L4594-L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4594-L4595)

```diff
-         } = HF.c[vF];
-         pF[vF] = (0, HF.g)(vF, jF + FF[oF] * WF), oF++
+         } = tV.d[fV];
+         PV[fV] = (0, tV.j)(fV, XV + VV[pV] * IV), pV++
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4600` → after: `L4650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4650) · [Before (L4600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4600)

```diff
-   35993: (FF, jF, pF) => {
+   36379: (VV, XV, PV) => {
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4602-L4609` → after: `L4652-L4659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4652-L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4652-L4659) · [Before (L4602-L4609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4602-L4609)

```diff
-       c: () => HF,
-       e: () => oF,
-       g: () => vF,
-       i: () => zF,
-       k: () => KF,
-       n: () => CF,
-       q: () => tF,
-       t: () => WF
+       d: () => tV,
+       f: () => pV,
+       j: () => fV,
+       l: () => jV,
+       p: () => gV,
+       s: () => ZV,
+       v: () => SV,
+       z: () => IV
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4697` → after: `L4747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4747) · [Before (L4697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4697)

```diff
-       const KF = (null !== (pF = String(tF).split(".")[1]) && void 0 !== pF ? pF : "").length,
+       const gV = (null !== (PV = String(SV).split(".")[1]) && void 0 !== PV ? PV : "").length,
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4720` → after: `L4770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4770) · [Before (L4720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4720)

```diff
-       return `#${FF.toString(16).padStart(6,"0")}`
+       return `#${VV.toString(16).padStart(6,"0")}`
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4728` → after: `L4778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4778) · [Before (L4728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4728)

```diff
-   36010: (FF, jF, pF) => {
+   36406: (VV, XV, PV) => {
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4730-L4731` → after: `L4780-L4781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4780-L4781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4780-L4781) · [Before (L4730-L4731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4730-L4731)

```diff
-       e: () => qF,
-       h: () => gF
+       c: () => cV,
+       e: () => bV
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4733-L4736` → after: `L4783-L4786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4783-L4786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4783-L4786) · [Before (L4733-L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4733-L4736)

```diff
-     var HF = pF(51),
-       oF = pF(29),
-       vF = pF(36006),
-       WF = pF(35993);
+     var tV = PV(70),
+       pV = PV(42),
+       fV = PV(36399),
+       IV = PV(36379);
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4744-L4745` → after: `L4794-L4795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4794-L4795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4794-L4795) · [Before (L4744-L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4744-L4745)

```diff
-         const jF = oF.j.getItem(tF);
-         KF = null !== (FF = "string" === typeof jF ? (0, vF.f)(jF) : null) && void 0 !== FF ? FF : WF.e
+         const XV = pV.l.getItem(SV);
+         gV = null !== (VV = "string" === typeof XV ? (0, fV.e)(XV) : null) && void 0 !== VV ? VV : IV.f
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4751` → after: `L4801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4801) · [Before (L4751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4751)

```diff
-       KF = FF, (0, WF.k)(FF) ? oF.j.removeItem(tF) : oF.j.setItem(tF, (0, vF.i)(FF));
+       gV = VV, (0, IV.p)(VV) ? pV.l.removeItem(SV) : pV.l.setItem(SV, (0, fV.i)(VV));
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4768` → after: `L4818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4818) · [Before (L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4768)

```diff
-   40373: (FF, jF, pF) => {
+   40949: (VV, XV, PV) => {
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4770-L4771` → after: `L4820-L4821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4820-L4821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4820-L4821) · [Before (L4770-L4771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4770-L4771)

```diff
-       d: () => zF,
-       h: () => HF,
+       c: () => jV,
+       e: () => tV,
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4774-L4775` → after: `L4824-L4825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4824-L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4824-L4825) · [Before (L4774-L4775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4774-L4775)

```diff
-       n: () => WF,
-       r: () => vF
+       m: () => IV,
+       q: () => fV
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4802` → after: `L4852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4852) · [Before (L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4802)

```diff
-   5912: (FF, jF, pF) => {
+   6071: (VV, XV, PV) => {
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4806-L4809` → after: `L4856-L4859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4856-L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4856-L4859) · [Before (L4806-L4809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4806-L4809)

```diff
-     var HF = pF(20),
-       oF = pF(23),
-       vF = pF(1433),
-       WF = pF(4155);
+     var tV = PV(24),
+       pV = PV(32),
+       fV = PV(1458),
+       IV = PV(4265);
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4814` → after: `L4864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4864) · [Before (L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4814)

```diff
-       return "visible" === document.visibilityState && "inGame" === HF.e.get("gameState") && (0, vF.o)()
+       return "visible" === document.visibilityState && "inGame" === tV.b.get("gameState") && (0, fV.v)()
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4818` → after: `L4868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4868) · [Before (L4818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4818)

```diff
-       (0, WF.u)() || function(FF, jF, pF) {
+       (0, IV.s)() || function(VV, XV, PV) {
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4825` → after: `L4875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4875) · [Before (L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4825)

```diff
-           FF(`saved for the player after ${tF/1e3} s of play`), (0, WF.H)(), oF.l.Hq("chat", {
+           VV(`saved for the player after ${SV/1e3} s of play`), (0, IV.E)(), pV.j.mZ("chat", {
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4837` → after: `L4887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4887) · [Before (L4837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4837)

```diff
-   35872: (FF, jF, pF) => {
+   36265: (VV, XV, PV) => {
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4846` → after: `L4896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4896) · [Before (L4846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4846)

```diff
-       c: () => oF,
+       b: () => pV,
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4850` → after: `L4900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4900) · [Before (L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4850)

```diff
-   40266: (FF, jF, pF) => {
+   40836: (VV, XV, PV) => {
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4852` → after: `L4902-L4903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4902-L4903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4902-L4903) · [Before (L4852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4852)

```diff
-       e: () => zF,
+       c: () => jV,
+       d: () => ZV,
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4854-L4856` → after: `L4905-L4906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4905-L4906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4905-L4906) · [Before (L4854-L4856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4854-L4856)

```diff
-       j: () => DF,
-       n: () => RF,
-       q: () => JF
+       h: () => sV,
+       k: () => eV
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4858-L4860` → after: `L4908-L4910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4908-L4910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4908-L4910) · [Before (L4858-L4860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4858-L4860)

```diff
-     var HF = pF(5912),
-       oF = pF(35872),
-       vF = pF(4155);
+     var tV = PV(6071),
+       pV = PV(36265),
+       fV = PV(4265);
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4862` → after: `L4912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4912) · [Before (L4862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4862)

```diff
-       tF = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "Nq", "jobMs"];
+       SV = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "yc", "jobMs"];
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4870` → after: `L4920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4920) · [Before (L4870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4870)

```diff
-       return `${FF},${jF},${pF}`
+       return `${VV},${XV},${PV}`
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4878` → after: `L4928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4928) · [Before (L4878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4878)

```diff
-         const HF = null !== (pF = this.pending.get(FF)) && void 0 !== pF ? pF : [];
+         const tV = null !== (PV = this.pending.get(VV)) && void 0 !== PV ? PV : [];
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4893` → after: `L4943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4943) · [Before (L4893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4893)

```diff
-           Nq: oF,
+           yc: pV,
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4896` → after: `L4946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4946) · [Before (L4896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4896)

```diff
-         for (const KF of null !== (tF = this.pending.get(FF)) && void 0 !== tF ? tF : []) {
+         for (const gV of null !== (SV = this.pending.get(VV)) && void 0 !== SV ? SV : []) {
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4910` → after: `L4960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4960) · [Before (L4910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4910)

```diff
-         for (const oF of null !== (HF = this.pending.get(FF)) && void 0 !== HF ? HF : []) {
+         for (const pV of null !== (tV = this.pending.get(VV)) && void 0 !== tV ? tV : []) {
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4925` → after: `L4975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4975) · [Before (L4925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4925)

```diff
-           Nq: 0,
+           yc: 0,
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4947` → after: `L4997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L4997) · [Before (L4947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4947)

```diff
-           Nq: pF.Nq,
+           yc: PV.yc,
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4950` → after: `L5000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5000) · [Before (L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4950)

```diff
-         if (this.edits[this.nextEdit] = oF, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(oF.totalMs), this.qq(1), oF.totalMs < 100 || ++this.outliers > 5) return;
+         if (this.edits[this.nextEdit] = pV, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(pV.totalMs), this.gc(1), pV.totalMs < 100 || ++this.outliers > 5) return;
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4952` → after: `L5002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5002) · [Before (L4952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4952)

```diff
-         (0, vF.m)("remesh", `slow edit (${FF}) shown in ${WF(oF.totalMs)} ms: slot ${WF(oF.slotMs)}, worker ${WF(oF.workerMs)} (${oF.ahead} ahead, ${oF.inFlight}/${oF.Nq} in flight; job ${WF(oF.jobMs)}), apply ${WF(oF.applyMs)}`)
+         (0, fV.i)("remesh", `slow edit (${VV}) shown in ${IV(pV.totalMs)} ms: slot ${IV(pV.slotMs)}, worker ${IV(pV.workerMs)} (${pV.ahead} ahead, ${pV.inFlight}/${pV.yc} in flight; job ${IV(pV.jobMs)}), apply ${IV(pV.applyMs)}`)
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4958` → after: `L5008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5008) · [Before (L4958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4958)

```diff
-           this.gaveUp += HF.length - jF.length, this.qq(HF.length - jF.length), jF.length > 0 ? this.pending.set(pF, jF) : this.pending.delete(pF)
+           this.gaveUp += tV.length - XV.length, this.gc(tV.length - XV.length), XV.length > 0 ? this.pending.set(PV, XV) : this.pending.delete(PV)
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4965` → after: `L5015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5015) · [Before (L4965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4965)

```diff
-           (0, vF.m)("remesh", `${Math.round(this.frames/jF)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,oF.d)(FF,.5))} max ${Math.round((0,oF … [truncated]
+           (0, fV.i)("remesh", `${Math.round(this.frames/XV)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,pV.d)(VV,.5))} max ${Math.round((0,pV … [truncated]
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4972` → after: `L5022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5022) · [Before (L4972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4972)

```diff
-           return `${FF}: p50 ${Math.round((0,oF.d)(jF,.5))} p90 ${Math.round((0,oF.d)(jF,.9))} max ${Math.round((0,oF.d)(jF,1))}`
+           return `${VV}: p50 ${Math.round((0,pV.d)(XV,.5))} p90 ${Math.round((0,pV.d)(XV,.9))} max ${Math.round((0,pV.d)(XV,1))}`
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4983` → after: `L5033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5033) · [Before (L4983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4983)

```diff
-         this.log = FF, this.Lg = jF
+         this.log = VV, this.rb = XV
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4986-L4987` → after: `L5036-L5037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5036-L5037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5036-L5037) · [Before (L4986-L4987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L4986-L4987)

```diff
-         const [HF, oF, vF] = this.Lg.fq.NoF(FF, jF, pF), WF = this.Lg.fq.Es.ds(HF, oF, vF);
-         WF && WF.fs && this.log.edit(CF(HF, oF, vF), performance.now())
+         const [tV, pV, fV] = this.rb.uc.tfV(VV, XV, PV), IV = this.rb.uc.ET.OT(tV, pV, fV);
+         IV && IV.CT && this.log.edit(ZV(tV, pV, fV), performance.now())
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5015` → after: `L5065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5065) · [Before (L5015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5015)

```diff
-       return iF = FF, (0, vF.l)("remesh", (() => FF.dump())), (0, vF.e)("remeshStats", (() => {
+       return kV = VV, (0, fV.e)("remesh", (() => VV.dump())), (0, fV.c)("remeshStats", (() => {
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5018` → after: `L5068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5068) · [Before (L5018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5018)

```diff
-         (0, vF.m)("remesh", FF)
+         (0, fV.i)("remesh", VV)
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5024` → after: `L5074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5074) · [Before (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5024)

```diff
-       ZF = new gF(jF, FF), FF.vY.meshProbe = ZF, FF.on("beforeRender", (() => {
+       wV = new bV(XV, VV), VV.HO.meshProbe = wV, VV.on("beforeRender", (() => {
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5034` → after: `L5084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5084) · [Before (L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5034)

```diff
-   40505: (FF, jF, pF) => {
+   41084: (VV, XV, PV) => {
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5036` → after: `L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5086) · [Before (L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5036)

```diff
-       b: () => CF
+       e: () => ZV
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5038-L5044` → after: `L5088-L5094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5088-L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5088-L5094) · [Before (L5038-L5044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5038-L5044)

```diff
-     var HF = pF(40508),
-       oF = pF(40323),
-       vF = pF(2500),
-       WF = pF(2614),
-       tF = pF(38721),
-       KF = pF(2511),
-       zF = pF(40496);
+     var tV = PV(41092),
+       pV = PV(40902),
+       fV = PV(2691),
+       IV = PV(2824),
+       SV = PV(39210),
+       gV = PV(2718),
+       jV = PV(41078);
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5050-L5054` → after: `L5100-L5104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5100-L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5100-L5104) · [Before (L5050-L5054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5050-L5054)

```diff
-         const FF = (0, KF.c)().client.inventoryPrediction.record(zF.e.swap(jF, pF));
-         (0, vF.sendColyMessage)(WF.rj, {
-           DC: jF,
-           hC: pF,
-           mW: FF
+         const VV = (0, gV.d)().client.inventoryPrediction.record(jV.b.swap(XV, PV));
+         (0, fV.sendColyMessage)(IV.Nj, {
+           TI: XV,
+           wI: PV,
+           bI: VV
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5056-L5058` → after: `L5106-L5108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5106-L5108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5106-L5108) · [Before (L5056-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5056-L5058)

```diff
-         const oF = HF.e.getSlotArmourType(jF),
-           CF = HF.e.getSlotArmourType(pF);
-         (oF || CF) && tF.b.play("equip_leather1", 1).rate(.9 + .3 * Math.random())
+         const pV = tV.b.getSlotArmourType(XV),
+           ZV = tV.b.getSlotArmourType(PV);
+         (pV || ZV) && SV.c.play("equip_leather1", 1).rate(.9 + .3 * Math.random())
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5062-L5063` → after: `L5112-L5113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5112-L5113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5112-L5113) · [Before (L5062-L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5062-L5063)

```diff
-       if (HF && !(0, KF.g)().HO.SHF(FF.Lg.XE).isAlive) return !1;
-       if (jF >= FF.playerInventory.numSlots && !FF.jp && !FF.inCreative) return !1;
+       if (tV && !(0, gV.f)().QE.ytV(VV.rb.GJ).isAlive) return !1;
+       if (XV >= VV.playerInventory.numSlots && !VV.PP && !VV.inCreative) return !1;
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5065` → after: `L5115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5115) · [Before (L5065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5065)

```diff
-       if (null !== tF && void 0 !== tF && tF.amount && tF.amount <= 0) return console.error(new Error(`Found item ${tF.name} with non-positive amount ${tF.amount}`).stack), !1;
+       if (null !== SV && void 0 !== SV && SV.amount && SV.amount <= 0) return console.error(new Error(`Found item ${SV.name} with non-positive amount ${SV.amount}`).stack), !1;
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5067-L5068` → after: `L5117-L5118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5117-L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5117-L5118) · [Before (L5067-L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5067-L5068)

```diff
-       if (jF < FF.playerInventory.numSlots ? CF = FF.playerInventory.removeItem(jF, pF) : FF.jp ? CF = FF.jp.removeItem(jF - FF.playerInventory.numSlots, pF) : (console.assert(FF.inCreative, "Must be in creative to get here"), CF = !0), !CF) return !1;
-       const qF = (0, KF.c)().client.inventoryPrediction.record(zF.e.remove(jF, pF, tF.name));
+       if (XV < VV.playerInventory.numSlots ? ZV = VV.playerInventory.removeItem(XV, PV) : VV.PP ? ZV = VV.PP.removeItem(XV - VV.playerInventory.numSlots, PV) : (console.assert(VV.inCreative, "Must be in creative to get here"), ZV = !0), !ZV) return !1;
+       const cV = (0, gV.d)().client.inventoryPrediction.record(jV.b.remove(XV, PV, SV.name));
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5072-L5079` → after: `L5122-L5129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5122-L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5122-L5129) · [Before (L5072-L5079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5072-L5079)

```diff
-           Lg: HF
-         } = FF, zF = null !== (gF = HF.SpF) && void 0 !== gF ? gF : HF.camera.jFF(), CF = [zF[0], zF[1], zF[2]];
-         (0, vF.sendColyMessage)(WF.Xg, {
-           rC: jF,
-           kC: tF.typeObj.id,
-           PC: pF,
-           mW: qF,
-           NC: CF
+           rb: tV
+         } = VV, jV = null !== (bV = tV.xPV) && void 0 !== bV ? bV : tV.camera.SVV(), ZV = [jV[0], jV[1], jV[2]];
+         (0, fV.sendColyMessage)(IV.kh, {
+           qZ: XV,
+           GZ: SV.typeObj.id,
+           JZ: PV,
+           bI: cV,
+           NZ: ZV
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5081-L5090` → after: `L5131-L5140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5131-L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5131-L5140) · [Before (L5081-L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5081-L5090)

```diff
-         const iF = (0, KF.c)(),
-           lF = (0, oF.l)(CF);
-         lF && iF.getClientPredictedOption(HF.XE, "predictDroppedItems") && iF.client.itemDropPrediction.predictPlayerDrop(qF, tF.typeObj.id, pF, tF.attributes, iF.getLifeformEyePos(HF.XE, !1), lF), FF.Lg.HO.YHF(FF.Lg.XE).setArmsAreSwinging();
-         const sF = (0, KF.g)().HO.cHF(FF.Lg.XE);
-         sF.hasSwingAnimation() && sF.trySwingBlock(Date.now()), (0, KF.c)().client.triggerGameCallback("onPlayerDropItem", FF.Lg.XE, tF.name, pF, jF)
-       } else(0, vF.sendColyMessage)(WF.Ui, {
-         Ut: jF,
-         et: tF.typeObj.id,
-         Gt: pF,
-         mW: qF
+         const kV = (0, gV.d)(),
+           LV = (0, pV.i)(ZV);
+         LV && kV.getClientPredictedOption(tV.GJ, "predictDroppedItems") && kV.client.itemDropPrediction.predictPlayerDrop(cV, SV.typeObj.id, PV, SV.attributes, kV.getLifeformEyePos(tV.GJ, !1), LV), VV.rb.QE.rtV(VV.rb.GJ).setArmsAreSwinging();
+         const TV = (0, gV.f)().QE.HtV(VV.rb.GJ);
+         TV.hasSwingAnimation() && TV.trySwingBlock(Date.now()), (0, gV.d)().client.triggerGameCallback("onPlayerDropItem", VV.rb.GJ, SV.name, PV, XV)
+       } else(0, fV.sendColyMessage)(IV.ej, {
+         GS: XV,
+         NS: SV.typeObj.id,
+         RS: PV,
+         bI: cV
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5097-L5102` → after: `L5147-L5152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5147-L5152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5147-L5152) · [Before (L5097-L5102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5097-L5102)

```diff
-         const FF = (0, KF.c)().client.inventoryPrediction.record(zF.e.moveWithAmount(jF, pF, HF));
-         (0, vF.sendColyMessage)(WF.Oh, {
-           jt: jF,
-           Ht: pF,
-           ot: HF,
-           mW: FF
+         const VV = (0, gV.d)().client.inventoryPrediction.record(jV.b.moveWithAmount(XV, PV, tV));
+         (0, fV.sendColyMessage)(IV.bi, {
+           yZ: XV,
+           xZ: PV,
+           HZ: tV,
+           bI: VV
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5112-L5118` → after: `L5162-L5168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5162-L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5162-L5168) · [Before (L5112-L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5112-L5118)

```diff
-         const FF = (0, KF.c)().client.inventoryPrediction.record(zF.e.moveIntoIdxs(jF, pF, HF, CF));
-         (0, vF.sendColyMessage)(WF.Sh, {
-           uW: jF,
-           rW: pF,
-           kW: HF,
-           PW: CF,
-           mW: FF
+         const VV = (0, gV.d)().client.inventoryPrediction.record(jV.b.moveIntoIdxs(XV, PV, tV, ZV));
+         (0, fV.sendColyMessage)(IV.ei, {
+           RI: XV,
+           MI: PV,
+           AI: tV,
+           yI: ZV,
+           bI: VV
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5124` → after: `L5174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5174) · [Before (L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5124)

```diff
-   40194: (FF, jF, pF) => {
+   40742: (VV, XV, PV) => {
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5130-L5132` → after: `L5181-L5182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5181-L5182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5181-L5182) · [Before (L5130-L5132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5130-L5132)

```diff
-       r: () => tF,
-       s: () => vF,
-       u: () => iF,
+       q: () => SV,
+       t: () => fV,
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5136-L5137` → after: `L5186-L5187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5186-L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5186-L5187) · [Before (L5136-L5137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5136-L5137)

```diff
-     var HF = pF(654),
-       oF = pF(39503);
+     var tV = PV(674),
+       pV = PV(40082);
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5152` → after: `L5202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5202) · [Before (L5152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5152)

```diff
-       return new oF.b(FF / 255, jF / 255, pF / 255, HF)
+       return new pV.c(VV / 255, XV / 255, PV / 255, tV)
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5164` → after: `L5214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5214) · [Before (L5164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5164)

```diff
-       if ((0, HF.P)(jF.uo) || (FF.direction1._x = jF.uo[0], FF.direction1._y = jF.uo[1], FF.direction1._z = jF.uo[2]), (0, HF.P)(jF.ro) || (FF.direction2._x = jF.ro[0], FF.direction2._y = jF.ro[1], FF.direction2._z = jF.ro[2]), (0, HF.P)(jF.ko) || (FF.minSize = jF.ko), (0, HF.P)( … [truncated]
+       if ((0, tV.K)(XV.Gp) || (VV.direction1._x = XV.Gp[0], VV.direction1._y = XV.Gp[1], VV.direction1._z = XV.Gp[2]), (0, tV.K)(XV.Jp) || (VV.direction2._x = XV.Jp[0], VV.direction2._y = XV.Jp[1], VV.direction2._z = XV.Jp[2]), (0, tV.K)(XV.Np) || (VV.minSize = XV.Np), (0, tV.K)( … [truncated]
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5166-L5167` → after: `L5216-L5217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5216-L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5216-L5217) · [Before (L5166-L5167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5166-L5167)

```diff
-         const HF = jF.jv,
-           oF = null !== (pF = FF.getColorGradients()) && void 0 !== pF ? pF : [];
+         const tV = XV.Ap,
+           pV = null !== (PV = VV.getColorGradients()) && void 0 !== PV ? PV : [];
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5175` → after: `L5225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5225) · [Before (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5175)

```diff
-       if (!(0, HF.P)(jF.Fv)) {
+       if (!(0, tV.K)(XV.Mp)) {
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5177` → after: `L5227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5227) · [Before (L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5177)

```diff
-         jF.Fv && !pF ? FF.start() : !jF.Fv && pF && FF.stop()
+         XV.Mp && !PV ? VV.start() : !XV.Mp && PV && VV.stop()
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5182` → after: `L5232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5232) · [Before (L5182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5182)

```diff
-       const pF = FF.rg;
+       const PV = VV.Mb;
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5195` → after: `L5245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5245) · [Before (L5195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5195)

```diff
-   40356: (FF, jF, pF) => {
+   40933: (VV, XV, PV) => {
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5197` → after: `L5247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5247) · [Before (L5197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5197)

```diff
-       e: () => gF
+       c: () => bV
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5199-L5201` → after: `L5249-L5251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5249-L5251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5249-L5251) · [Before (L5199-L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5199-L5201)

```diff
-     var HF = pF(40125),
-       oF = pF(654),
-       vF = pF(375),
+     var tV = PV(40686),
+       pV = PV(674),
+       fV = PV(420),
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5203-L5206` → after: `L5253-L5256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5253-L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5253-L5256) · [Before (L5203-L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5203-L5206)

```diff
-       tF = pF(39664),
-       KF = pF(2500),
-       zF = pF(40358),
-       CF = pF(2511);
+       SV = PV(40249),
+       gV = PV(2691),
+       jV = PV(40938),
+       ZV = PV(2718);
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5209` → after: `L5259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5259) · [Before (L5209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5209)

```diff
-       return `${FF}|${jF}|${pF}`
+       return `${VV}|${XV}|${PV}`
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5213` → after: `L5263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5263) · [Before (L5213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5213)

```diff
-         this.mF = new Map
+         this.KV = new Map
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5221-L5222` → after: `L5271-L5272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5271-L5272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5271-L5272) · [Before (L5221-L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5221-L5222)

```diff
-         if (0 === this.mF.size) return !1;
-         const HF = this.mF.get(qF(FF, jF, pF));
+         if (0 === this.KV.size) return !1;
+         const tV = this.KV.get(cV(VV, XV, PV));
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5229` → after: `L5279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5279) · [Before (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5229)

```diff
-           of this.mF.values()) FF(jF[0], jF[1], jF[2])
+           of this.KV.values()) VV(XV[0], XV[1], XV[2])
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5236` → after: `L5286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5286) · [Before (L5236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5236)

```diff
-         0 !== this.mF.size && !1 === (null === (HF = this.mF.get(qF(FF, jF, pF))) || void 0 === HF ? void 0 : HF.confirmed) && this.remove(FF, jF, pF)
+         0 !== this.KV.size && !1 === (null === (tV = this.KV.get(cV(VV, XV, PV))) || void 0 === tV ? void 0 : tV.confirmed) && this.remove(VV, XV, PV)
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5240-L5241` → after: `L5290-L5291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5290-L5291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5290-L5291) · [Before (L5240-L5241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5240-L5241)

```diff
-           mF: jF,
-           xF: pF
+           KV: XV,
+           iV: PV
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5245-L5248` → after: `L5295-L5298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5295-L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5295-L5298) · [Before (L5245-L5248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5245-L5248)

```diff
-             IF: HF,
-             MF: oF,
-             TF: vF,
-             LF: WF
+             rV: tV,
+             WV: pV,
+             dV: fV,
+             aV: IV
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5253` → after: `L5303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5303) · [Before (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5253)

```diff
-         if (0 === this.mF.size) return;
+         if (0 === this.KV.size) return;
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5255-L5256` → after: `L5305-L5306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5305-L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5305-L5306) · [Before (L5255-L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5255-L5256)

```diff
-           oF = this.mF.get(HF);
-         oF && (this.mF.delete(HF), (0, CF.g)().HO.deleteEntity(oF.eId))
+           pV = this.KV.get(tV);
+         pV && (this.KV.delete(tV), (0, ZV.f)().QE.deleteEntity(pV.eId))
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5259-L5260` → after: `L5309-L5310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5309-L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5309-L5310) · [Before (L5259-L5260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5259-L5260)

```diff
-         if (0 === this.mF.size) return;
-         const HF = this.mF.get(qF(FF, jF, pF));
+         if (0 === this.KV.size) return;
+         const tV = this.KV.get(cV(VV, XV, PV));
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5264-L5266` → after: `L5314-L5316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5314-L5316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5314-L5316) · [Before (L5264-L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5264-L5266)

```diff
-         if (0 !== this.mF.size)
-           for (const HF of [...this.mF.values()]) {
-             const [vF, WF, tF] = (0, oF.eb)(HF.pos);
+         if (0 !== this.KV.size)
+           for (const tV of [...this.KV.values()]) {
+             const [fV, IV, SV] = (0, pV._)(tV.pos);
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5271-L5272` → after: `L5321-L5322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5321-L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5321-L5322) · [Before (L5271-L5272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5271-L5272)

```diff
-         if (0 !== this.mF.size)
-           for (const jF of [...this.mF.values()]) null === jF.disposeAt ? FF > jF.landsAtMs + 500 && (console.warn(`Growing block at ${jF.pos.join(",")} never finished, removing its visual`), this.remove(jF.pos[0], jF.pos[1], jF.pos[2])) : FF >= jF.disposeAt && this.remove(jF.pos … [truncated]
+         if (0 !== this.KV.size)
+           for (const XV of [...this.KV.values()]) null === XV.disposeAt ? VV > XV.landsAtMs + 500 && (console.warn(`Growing block at ${XV.pos.join(",")} never finished, removing its visual`), this.remove(XV.pos[0], XV.pos[1], XV.pos[2])) : VV >= XV.disposeAt && this.remove(XV.pos … [truncated]
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5275` → after: `L5325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5325) · [Before (L5275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5275)

```diff
-         const KF = (0, CF.g)(),
+         const gV = (0, ZV.f)(),
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5282` → after: `L5332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5332) · [Before (L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5282)

```diff
-           sF = this.mF.get(lF);
+           TV = this.KV.get(LV);
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5285-L5286` → after: `L5335-L5336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5335-L5336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5335-L5336) · [Before (L5285-L5286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5285-L5286)

```diff
-           const FF = KF.HO.getState(sF.eId, "growingBlock"),
-             jF = (0, HF.y)(FF, iF, gF);
+           const VV = gV.QE.getState(TV.eId, "growingBlock"),
+             XV = (0, tV.w)(VV, kV, bV);
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5289` → after: `L5339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5339) · [Before (L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5289)

```diff
-         if (WF().gt(KF.HO.LJ(KF.XE), FF) > 64) return;
+         if (IV().FI(gV.QE.jU(gV.GJ), VV) > 64) return;
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5294` → after: `L5344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5344) · [Before (L5294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5294)

```diff
-             Xq: ZF.Xq.clone()
+             Ec: wV.Ec.clone()
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5298-L5300` → after: `L5348-L5350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5348-L5350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5348-L5350) · [Before (L5298-L5300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5298-L5300)

```diff
-         ZF.rotation.set(yF.rotation.x, yF.rotation.y, yF.rotation.z), (0, tF.u)(ZF, 0, 0, 0);
-         const RF = KF.HO.add([FF[0], FF[1], FF[2]], 1, 1);
-         KF.HO.uB(RF, KF.HO.names.mesh, {
+         wV.rotation.set(nV.rotation.x, nV.rotation.y, nV.rotation.z), (0, SV.s)(wV, 0, 0, 0);
+         const sV = gV.QE.add([VV[0], VV[1], VV[2]], 1, 1);
+         gV.QE.mN(sV, gV.QE.names.mesh, {
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5304` → after: `L5354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5354) · [Before (L5304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5304)

```diff
-         const DF = KF.iq.Vk(jF),
+         const YV = gV.Zc.Jm(XV),
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5306` → after: `L5356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5356) · [Before (L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5306)

```diff
-         KF.HO.uB(RF, "growingBlock", {
+         gV.QE.mN(sV, "growingBlock", {
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5310` → after: `L5360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5360) · [Before (L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5310)

```diff
-         }), this.mF.set(lF, {
+         }), this.KV.set(LV, {
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5312` → after: `L5362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5362) · [Before (L5312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5312)

```diff
-           Qt: jF,
+           rS: XV,
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5320` → after: `L5370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5370) · [Before (L5320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5320)

```diff
-         for (const FF of [...this.mF.values()]) this.remove(FF.pos[0], FF.pos[1], FF.pos[2])
+         for (const VV of [...this.KV.values()]) this.remove(VV.pos[0], VV.pos[1], VV.pos[2])
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5324` → after: `L5374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5374) · [Before (L5324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5324)

```diff
-   40481: (FF, jF, pF) => {
+   41060: (VV, XV, PV) => {
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5328-L5342` → after: `L5378-L5392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5378-L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5378-L5392) · [Before (L5328-L5342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5328-L5342)

```diff
-     var HF = pF(182),
-       oF = pF(1371),
-       vF = pF(3120),
-       WF = pF(40533),
-       tF = pF(646),
-       KF = pF(362),
-       zF = pF(10797),
-       CF = pF(40522),
-       qF = pF(10833),
-       gF = pF(40094);
-     var iF = pF(40469),
-       lF = pF(39898),
-       sF = pF(40484),
-       ZF = pF(2511),
-       yF = pF(375),
+     var tV = PV(219),
+       pV = PV(1400),
+       fV = PV(3333),
+       IV = PV(41125),
+       SV = PV(672),
+       gV = PV(411),
+       jV = PV(11060),
+       ZV = PV(41108),
+       cV = PV(11089),
+       bV = PV(40665);
+     var kV = PV(41052),
+       LV = PV(40481),
+       TV = PV(41066),
+       wV = PV(2718),
+       nV = PV(420),
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5344-L5350` → after: `L5394-L5400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5394-L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5394-L5400) · [Before (L5344-L5350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5344-L5350)

```diff
-       RF = pF(2500),
-       DF = pF(2614),
-       hF = pF(38721),
-       bF = pF(38723),
-       OF = pF(23),
-       YF = pF(40536),
-       XF = pF(39362);
+       sV = PV(2691),
+       YV = PV(2824),
+       UV = PV(39210),
+       CV = PV(39215),
+       lV = PV(32),
+       EV = PV(41130),
+       OV = PV(39921);
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5352` → after: `L5402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5402) · [Before (L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5352)

```diff
-         let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XF.b;
+         let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : OV.c;
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5354` → after: `L5404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5404) · [Before (L5354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5354)

```diff
-           vF = (0, KF.Hb)(pF),
+           fV = (0, gV.Pb)(PV),
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5361` → after: `L5411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5411) · [Before (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5361)

```diff
-         const gF = zF.i[FF].id,
+         const bV = jV.j[VV].id,
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5385` → after: `L5435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5435) · [Before (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5385)

```diff
-         let vF = (0, KF.Hb)(pF);
+         let fV = (0, gV.Pb)(PV);
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5387` → after: `L5437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5437) · [Before (L5387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5387)

```diff
-         const WF = (0, KF.Rb)(vF);
+         const IV = (0, gV.Sb)(fV);
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5396` → after: `L5446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5446) · [Before (L5396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5396)

```diff
-         const qF = zF.i[FF].id,
+         const cV = jV.j[VV].id,
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5398` → after: `L5448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5448) · [Before (L5398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5398)

```diff
-           iF = zF.i[`Maple Ladder${gF}`].id,
+           kV = jV.j[`Maple Ladder${bV}`].id,
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5423` → after: `L5473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5473) · [Before (L5423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5423)

```diff
-               vF = zF.i[FF].id;
+               fV = jV.j[VV].id;
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5444-L5445` → after: `L5494-L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5494-L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5494-L5495) · [Before (L5444-L5445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5444-L5445)

```diff
-         ...KF.Uc.reduce(((FF, jF) => (FF[`${jF} Popup Tower`] = {
-           block: `${jF} Wool`,
+         ...gV.Zc.reduce(((VV, XV) => (VV[`${XV} Popup Tower`] = {
+           block: `${XV} Wool`,
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5460` → after: `L5510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5510) · [Before (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5460)

```diff
-     var LF = pF(40496);
+     var aV = PV(41078);
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5463` → after: `L5513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5513) · [Before (L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5463)

```diff
-         JF().copy(xF, FF.aZ), xF[1] = 0, JF().set(FF.Hk, 0, 0, 0), JF().set(FF.zk, 0, 0, 0), JF().copy(FF.aZ, xF)
+         eV().copy(iV, VV.sw), iV[1] = 0, eV().set(VV.DH, 0, 0, 0), eV().set(VV.mH, 0, 0, 0), eV().copy(VV.sw, iV)
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5467` → after: `L5517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5517) · [Before (L5467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5467)

```diff
-         const jF = FF.HO.oN(FF.XE);
+         const XV = VV.QE.p_(VV.GJ);
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5472` → after: `L5522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5522) · [Before (L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5472)

```diff
-         const pF = FF.HO.oN(FF.XE);
+         const PV = VV.QE.p_(VV.GJ);
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5474` → after: `L5524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5524) · [Before (L5474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5474)

```diff
-         const HF = null !== (jF = FF.SpF) && void 0 !== jF ? jF : FF.camera.jFF();
+         const tV = null !== (XV = VV.xPV) && void 0 !== XV ? XV : VV.camera.SVV();
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5485-L5488` → after: `L5535-L5538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5535-L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5535-L5538) · [Before (L5485-L5488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5485-L5488)

```diff
-             const vF = (0, ZF.c)(),
-               WF = HF.HO.LJ(HF.XE);
-             if (!vF.posSatisfiesModifyConstraints(HF.XE, ...WF)) return !1;
-             const tF = null !== (oF = HF.SpF) && void 0 !== oF ? oF : HF.camera.jFF(),
+             const fV = (0, wV.d)(),
+               IV = tV.QE.jU(tV.GJ);
+             if (!fV.posSatisfiesModifyConstraints(tV.GJ, ...IV)) return !1;
+             const SV = null !== (pV = tV.xPV) && void 0 !== pV ? pV : tV.camera.SVV(),
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5491` → after: `L5541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5541) · [Before (L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5491)

```diff
-             const CF = vF.getItemStat(HF.XE, FF, "bridgeLength"),
+             const ZV = fV.getItemStat(tV.GJ, VV, "bridgeLength"),
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5497-L5504` → after: `L5547-L5554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5547-L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5547-L5554) · [Before (L5497-L5504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5497-L5504)

```diff
-               of qF) vF.PZ(FF[0], FF[1], FF[2], zF.i[jF].id);
-             const gF = vF.QHF(HF.XE).getSelectedSlotIndex(),
-               iF = vF.client.inventoryPrediction.predict(LF.e.remove(gF, 1, FF));
-             return (0, RF.sendColyMessage)(DF.$g, {
-               nt: KF,
-               Bt: jF,
-               zW: tF,
-               mW: iF
+               of cV) fV.Rw(VV[0], VV[1], VV[2], jV.j[XV].id);
+             const bV = fV.dtV(tV.GJ).getSelectedSlotIndex(),
+               kV = fV.client.inventoryPrediction.predict(aV.b.remove(bV, 1, VV));
+             return (0, sV.sendColyMessage)(YV.qh, {
+               DI: gV,
+               BI: XV,
+               jI: SV,
+               bI: kV
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5510-L5519` → after: `L5560-L5569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5560-L5569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5560-L5569) · [Before (L5510-L5519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5510-L5519)

```diff
-     var VF = pF(40492),
-       EF = pF(40519),
-       dF = pF(40489),
-       nF = pF(39268),
-       BF = pF(10916),
-       AF = pF(39993),
-       UF = pF(1281),
-       eF = pF(95),
-       GF = pF(40505);
-     const SF = atob("NmVwamJrYjh5c2o="),
+     var vV = PV(41075),
+       DV = PV(41104),
+       BV = PV(41071),
+       QV = PV(39828),
+       oV = PV(11138),
+       hV = PV(40575),
+       qV = PV(1309),
+       GV = PV(121),
+       JV = PV(41084);
+     const NV = atob("OW44Z2VmcmM3Z3U="),
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5521-L5525` → after: `L5571-L5575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5571-L5575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5571-L5575) · [Before (L5521-L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5521-L5525)

```diff
-       cF = (0, zF.l)("Air"),
-       uF = (0, zF.l)("Fat Cactus"),
-       rF = (0, zF.l)("Fat Cactus|Growing"),
-       kF = (0, zF.l)("Dry Fat Cactus"),
-       PF = (0, zF.l)("Obsidian"),
+       MV = (0, jV.m)("Air"),
+       AV = (0, jV.m)("Fat Cactus"),
+       yV = (0, jV.m)("Fat Cactus|Growing"),
+       xV = (0, jV.m)("Dry Fat Cactus"),
+       HV = (0, jV.m)("Obsidian"),
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5560-L5562` → after: `L5610-L5612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5610-L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5610-L5612) · [Before (L5560-L5562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5560-L5562)

```diff
-         this.heldItemCls = FF, this.hitEId = jF, this.distanceTravelled = pF, this.tW = HF, this.targetBlock = oF, this.nD = vF, this.Lg = void 0, this.bloxd = void 0, this.inven = void 0, this.selectedSlot = void 0, this.tryPutDownFluid = (FF, jF, pF) => {
-           if (this.bloxd.QJ(...FF) === jF && this.bloxd.canUseBucketAtPos(this.Lg.XE, ...FF)) {
-             if (!zF.i[pF].Ii && !this.bloxd.playerCanChangePos(this.Lg.XE, ...FF)) return {
+         this.heldItemCls = VV, this.hitEId = XV, this.distanceTravelled = PV, this.SI = tV, this.targetBlock = pV, this.OE = fV, this.rb = void 0, this.bloxd = void 0, this.inven = void 0, this.selectedSlot = void 0, this.tryPutDownFluid = (VV, XV, PV) => {
+           if (this.bloxd.mY(...VV) === XV && this.bloxd.canUseBucketAtPos(this.rb.GJ, ...VV)) {
+             if (!jV.j[PV].Fk && !this.bloxd.playerCanChangePos(this.rb.GJ, ...VV)) return {
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5566-L5571` → after: `L5616-L5621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5616-L5621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5616-L5621) · [Before (L5566-L5571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5566-L5571)

```diff
-             (0, ZF.c)().PZ(...FF, pF);
-             const jF = this.bloxd.client.inventoryPrediction.predict(this.Lg.eJ.creative ? null : LF.e.replace(this.selectedSlot, this.nD.name, "Bucket", {}));
-             return (0, RF.sendColyMessage)(DF.mi, {
-               IW: FF,
-               mW: jF
-             }), hF.b.play((0, bF.f)("bucketEmpty"), 1), {
+             (0, wV.d)().Rw(...VV, PV);
+             const XV = this.bloxd.client.inventoryPrediction.predict(this.rb.hU.creative ? null : aV.b.replace(this.selectedSlot, this.OE.name, "Bucket", {}));
+             return (0, sV.sendColyMessage)(YV.yi, {
+               Sg: VV,
+               bI: XV
+             }), UV.c.play((0, CV.g)("bucketEmpty"), 1), {
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5580` → after: `L5630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5630) · [Before (L5580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5580)

```diff
-         }, this.Lg = (0, ZF.g)(), this.bloxd = (0, ZF.c)(), this.inven = this.Lg.HO.QHF(this.Lg.XE), this.selectedSlot = this.inven.getSelectedSlotIndex()
+         }, this.rb = (0, wV.f)(), this.bloxd = (0, wV.d)(), this.inven = this.rb.QE.dtV(this.rb.GJ), this.selectedSlot = this.inven.getSelectedSlotIndex()
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5608` → after: `L5658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5658) · [Before (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5608)

```diff
-         return this.sendAltAction(DF.fg), {
+         return this.sendAltAction(YV.jg), {
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5615-L5617` → after: `L5665-L5667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5665-L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5665-L5667) · [Before (L5615-L5617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5615-L5617)

```diff
-         this.Lg.epF && (FF = [...this.Lg.epF], this.Lg.B3(FF, FF));
-         const jF = (FF ? this.Lg.camera.Q_ : 0) + this.bloxd.getBlockReach(this.Lg.XE);
-         return this.Lg.pickBlock(FF, this.Lg.SpF, jF, (FF => 0 !== FF))
+         this.rb.yPV && (VV = [...this.rb.yPV], this.rb.tVV(VV, VV));
+         const XV = (VV ? this.rb.camera.K8 : 0) + this.bloxd.getBlockReach(this.rb.GJ);
+         return this.rb.pickBlock(VV, this.rb.xPV, XV, (VV => 0 !== VV))
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5620-L5621` → after: `L5670-L5671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5670-L5671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5670-L5671) · [Before (L5620-L5621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5620-L5621)

```diff
-         if (this.hitEId || !this.nD) return;
-         const FF = EF.k[this.nD.name];
+         if (this.hitEId || !this.OE) return;
+         const VV = DV.n[this.OE.name];
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5624-L5628` → after: `L5674-L5678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5674-L5678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5674-L5678) · [Before (L5624-L5628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5624-L5628)

```diff
-         if (!jF || !(0, EF.j)(FF, jF.QFF)) return;
-         const pF = this.bloxd.client.inventoryPrediction.predict(this.Lg.eJ.creative ? null : LF.e.replace(this.selectedSlot, this.nD.name, "Air"));
-         return (0, RF.sendColyMessage)(DF.gi, {
-           MW: jF.position,
-           mW: pF
+         if (!XV || !(0, DV.j)(VV, XV.zVV)) return;
+         const PV = this.bloxd.client.inventoryPrediction.predict(this.rb.hU.creative ? null : aV.b.replace(this.selectedSlot, this.OE.name, "Air"));
+         return (0, sV.sendColyMessage)(YV.ui, {
+           rI: XV.position,
+           bI: PV
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5636` → after: `L5686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5686) · [Before (L5636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5636)

```diff
-         if (this.hitEId || !wF.includes(null === (FF = this.nD) || void 0 === FF ? void 0 : FF.name)) return;
+         if (this.hitEId || !RV.includes(null === (VV = this.OE) || void 0 === VV ? void 0 : VV.name)) return;
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5640` → after: `L5690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5690) · [Before (L5640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5640)

```diff
-             const jF = (0, gF.r)(FF);
+             const XV = (0, bV.p)(VV);
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5642` → after: `L5692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5692) · [Before (L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5642)

```diff
-           }(pF.QFF),
+           }(PV.zVV),
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5646` → after: `L5696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5696) · [Before (L5646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5646)

```diff
-                 return jF ? (0, gF.n)("placedWater").sourceId : zF.i.Water.id;
+                 return XV ? (0, bV.l)("placedWater").sourceId : jV.j.Water.id;
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5648` → after: `L5698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5698) · [Before (L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5648)

```diff
-                 return jF ? (0, gF.n)("placedLava").sourceId : zF.i.Lava.id;
+                 return XV ? (0, bV.l)("placedLava").sourceId : jV.j.Lava.id;
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5650` → after: `L5700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5700) · [Before (L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5650)

```diff
-                 return zF.i.Water.id;
+                 return jV.j.Water.id;
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5652` → after: `L5702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5702) · [Before (L5652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5652)

```diff
-                 return zF.i.Lava.id;
+                 return jV.j.Lava.id;
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5656-L5660` → after: `L5706-L5710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5706-L5710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5706-L5710) · [Before (L5656-L5660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5656-L5660)

```diff
-           }(this.nD.name, this.bloxd.getClientPredictedOption(this.Lg.XE, "fluidFlow"));
-         if (null !== oF && null === HF && null !== (jF = zF.i[pF.QFF]) && void 0 !== jF && jF.canBePlacedOver) return this.tryPutDownFluid(pF.position, pF.QFF, oF);
-         if (null !== HF && null !== oF) return "lava" === HF && "water" === (0, gF.j)(oF) ? this.tryPutDownFluid(pF.position, pF.QFF, PF) : this.tryPutDownFluid(pF.MZ, cF, oF);
-         if (null !== HF || NF.includes(pF.QFF)) {
-           if ("Bucket" !== this.nD.name && ("Empty Bottle" !== this.nD.name || "water" !== HF)) return;
+           }(this.OE.name, this.bloxd.getClientPredictedOption(this.rb.GJ, "fluidFlow"));
+         if (null !== pV && null === tV && null !== (XV = jV.j[PV.zVV]) && void 0 !== XV && XV.canBePlacedOver) return this.tryPutDownFluid(PV.position, PV.zVV, pV);
+         if (null !== tV && null !== pV) return "lava" === tV && "water" === (0, bV.k)(pV) ? this.tryPutDownFluid(PV.position, PV.zVV, HV) : this.tryPutDownFluid(PV.kw, MV, pV);
+         if (null !== tV || mV.includes(PV.zVV)) {
+           if ("Bucket" !== this.OE.name && ("Empty Bottle" !== this.OE.name || "water" !== tV)) return;
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5662-L5664` → after: `L5712-L5714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5712-L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5712-L5714) · [Before (L5662-L5664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5662-L5664)

```diff
-             jF = (0, KF.qe)("Bucket" === this.nD.name, FF, this.bloxd.playerCanChangePos(this.Lg.XE, ...pF.position), this.bloxd.getClientPredictedOption(this.Lg.XE, "preserveProtectedFluidSources"));
-           if (!jF && !this.bloxd.canUseBucketAtPos(this.Lg.XE, ...pF.position)) return;
-           let oF = pF.QFF,
+             XV = (0, gV.Ge)("Bucket" === this.OE.name, VV, this.bloxd.playerCanChangePos(this.rb.GJ, ...PV.position), this.bloxd.getClientPredictedOption(this.rb.GJ, "preserveProtectedFluidSources"));
+           if (!XV && !this.bloxd.canUseBucketAtPos(this.rb.GJ, ...PV.position)) return;
+           let pV = PV.zVV,
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5672-L5673` → after: `L5722-L5723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5722-L5723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5722-L5723) · [Before (L5672-L5673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5672-L5673)

```diff
-           } = (0, KF.Sb)(this.Lg.eJ.creative, this.nD.name, tF);
-           if ("Bucket" === this.nD.name && (oF = FF ? jF ? pF.QFF : cF : kF, WF = "lava" !== HF ? "Water Bucket" : "Lava Bucket"), CF) {
+           } = (0, gV.Tb)(this.rb.hU.creative, this.OE.name, SV);
+           if ("Bucket" === this.OE.name && (pV = VV ? XV ? PV.zVV : MV : xV, IV = "lava" !== tV ? "Water Bucket" : "Lava Bucket"), ZV) {
```

#### 660. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5680-L5687` → after: `L5730-L5737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5730-L5737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5730-L5737) · [Before (L5680-L5687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5680-L5687)

```diff
-           oF !== pF.QFF && this.bloxd.PZ(...pF.position, oF);
-           const qF = this.bloxd.client.inventoryPrediction.predict(zF ? LF.e.fillContainer(this.selectedSlot, this.nD.name, WF, vF) : null);
-           return (0, RF.sendColyMessage)(DF.Xf, {
-             BW: pF.position,
-             AW: oF,
-             UW: vF,
-             mW: qF
-           }), hF.b.play((0, bF.f)("bucketFill"), 1), {
+           pV !== PV.zVV && this.bloxd.Rw(...PV.position, pV);
+           const cV = this.bloxd.client.inventoryPrediction.predict(jV ? aV.b.fillContainer(this.selectedSlot, this.OE.name, IV, fV) : null);
+           return (0, sV.sendColyMessage)(YV._f, {
+             iZ: PV.position,
+             YS: pV,
+             QS: fV,
+             bI: cV
+           }), UV.c.play((0, CV.g)("bucketFill"), 1), {
```

#### 661. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5694` → after: `L5744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5744) · [Before (L5694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5694)

```diff
-           let FF = null === (vF = this.Lg.QpF) || void 0 === vF ? void 0 : vF.MZ,
+           let VV = null === (fV = this.rb.zPV) || void 0 === fV ? void 0 : fV.kw,
```

#### 662. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5696` → after: `L5746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5746) · [Before (L5696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5696)

```diff
-           if (this.heldItemCls.checkTargetedBlockCanBePlacedOver() && (FF = this.tW, jF = this.targetBlock), FF) return this.tryPutDownFluid(FF, jF, oF)
+           if (this.heldItemCls.checkTargetedBlockCanBePlacedOver() && (VV = this.SI, XV = this.targetBlock), VV) return this.tryPutDownFluid(VV, XV, pV)
```

#### 663. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5700-L5704` → after: `L5750-L5754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5750-L5754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5750-L5754) · [Before (L5700-L5704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5700-L5704)

```diff
-         if (!this.nD) return;
-         if ("Bowl" !== this.nD.name && (!this.nD.name.includes("Bowl of Cranberries") || "Bowl of Cranberries" === this.nD.name)) return;
-         if (this.targetBlock !== (0, zF.l)("Cranberries_stage2")) return;
-         if (!this.bloxd.playerCanChangePos(this.Lg.XE, ...this.tW)) return;
-         const FF = (0, zF.l)("Cranberries_stage1");
+         if (!this.OE) return;
+         if ("Bowl" !== this.OE.name && (!this.OE.name.includes("Bowl of Cranberries") || "Bowl of Cranberries" === this.OE.name)) return;
+         if (this.targetBlock !== (0, jV.m)("Cranberries_stage2")) return;
+         if (!this.bloxd.playerCanChangePos(this.rb.GJ, ...this.SI)) return;
+         const VV = (0, jV.m)("Cranberries_stage1");
```

#### 664. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5706-L5714` → after: `L5756-L5764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5756-L5764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5756-L5764) · [Before (L5706-L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5706-L5714)

```diff
-         if ("Bowl" === this.nD.name && this.nD.amount > 1 && (jF = this.inven.getFreeInventoryPosition(), null === jF)) return;
-         this.bloxd.PZ(...this.tW, FF);
-         const pF = this.bloxd.getBowlItemName("Bowl of Cranberries", this.bloxd.getNumItemsInBowl(this.nD.name) + 1),
-           HF = this.bloxd.client.inventoryPrediction.predict(LF.e.fillContainer(this.selectedSlot, this.nD.name, pF, jF));
-         return (0, RF.sendColyMessage)(DF.ih, {
-           xt: this.tW,
-           AW: FF,
-           UW: jF,
-           mW: HF
+         if ("Bowl" === this.OE.name && this.OE.amount > 1 && (XV = this.inven.getFreeInventoryPosition(), null === XV)) return;
+         this.bloxd.Rw(...this.SI, VV);
+         const PV = this.bloxd.getBowlItemName("Bowl of Cranberries", this.bloxd.getNumItemsInBowl(this.OE.name) + 1),
+           tV = this.bloxd.client.inventoryPrediction.predict(aV.b.fillContainer(this.selectedSlot, this.OE.name, PV, XV));
+         return (0, sV.sendColyMessage)(YV.Ah, {
+           BS: this.SI,
+           YS: VV,
+           QS: XV,
+           bI: tV
```

#### 665. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5723-L5724` → after: `L5773-L5774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5773-L5774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5773-L5774) · [Before (L5723-L5724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5723-L5724)

```diff
-         const pF = null === (FF = this.Lg.HO.BHF(this.hitEId)) || void 0 === FF ? void 0 : FF.lifeformType,
-           HF = (0, sF.w)(null === (jF = this.nD) || void 0 === jF ? void 0 : jF.name, pF, this.distanceTravelled);
+         const PV = null === (VV = this.rb.QE.JtV(this.hitEId)) || void 0 === VV ? void 0 : VV.lifeformType,
+           tV = (0, TV.w)(null === (XV = this.OE) || void 0 === XV ? void 0 : XV.name, PV, this.distanceTravelled);
```

#### 666. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5727` → after: `L5777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5777) · [Before (L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5727)

```diff
-           if (this.nD.amount > 1 && (FF = this.inven.getFreeInventoryPosition(), null === FF)) return {
+           if (this.OE.amount > 1 && (VV = this.inven.getFreeInventoryPosition(), null === VV)) return {
```

#### 667. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5731-L5735` → after: `L5781-L5785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5781-L5785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5781-L5785) · [Before (L5731-L5735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5731-L5735)

```diff
-           const jF = this.bloxd.client.inventoryPrediction.predict(LF.e.fillContainer(this.selectedSlot, "Empty Bottle", "Milk Potion", FF));
-           return (0, RF.sendColyMessage)(DF.eh, {
-             KW: this.hitEId,
-             UW: FF,
-             mW: jF
+           const XV = this.bloxd.client.inventoryPrediction.predict(aV.b.fillContainer(this.selectedSlot, "Empty Bottle", "Milk Potion", VV));
+           return (0, sV.sendColyMessage)(YV.xh, {
+             gI: this.hitEId,
+             QS: VV,
+             bI: XV
```

#### 668. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5741-L5744` → after: `L5791-L5794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5791-L5794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5791-L5794) · [Before (L5741-L5744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5741-L5744)

```diff
-         return "Shear" === HF ? ((0, RF.sendColyMessage)(DF.eh, {
-           KW: this.hitEId,
-           UW: null,
-           mW: this.bloxd.client.inventoryPrediction.predict(null)
+         return "Shear" === tV ? ((0, sV.sendColyMessage)(YV.xh, {
+           gI: this.hitEId,
+           QS: null,
+           bI: this.bloxd.client.inventoryPrediction.predict(null)
```

#### 669. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5753-L5756` → after: `L5803-L5806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5803-L5806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5803-L5806) · [Before (L5753-L5756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5753-L5756)

```diff
-         const pF = null === (FF = this.Lg.HO.BHF(this.hitEId)) || void 0 === FF ? void 0 : FF.lifeformType;
-         if (!tF.m.includes(pF)) return;
-         this.sendAltAction(DF.dg), this.sendAltAction(DF.fg);
-         const HF = (0, sF.j)(pF, null === (jF = this.nD) || void 0 === jF ? void 0 : jF.name);
+         const PV = null === (VV = this.rb.QE.JtV(this.hitEId)) || void 0 === VV ? void 0 : VV.lifeformType;
+         if (!SV.p.includes(PV)) return;
+         this.sendAltAction(YV.gg), this.sendAltAction(YV.jg);
+         const tV = (0, TV.k)(PV, null === (XV = this.OE) || void 0 === XV ? void 0 : XV.name);
```

#### 670. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5764` → after: `L5814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5814) · [Before (L5764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5764)

```diff
-         if ("Name Tag" === (null === (FF = this.nD) || void 0 === FF ? void 0 : FF.name)) {
+         if ("Name Tag" === (null === (VV = this.OE) || void 0 === VV ? void 0 : VV.name)) {
```

#### 671. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5767-L5768` → after: `L5817-L5818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5817-L5818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5817-L5818) · [Before (L5767-L5768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5767-L5768)

```diff
-             const FF = null === (pF = this.Lg.HO.BHF(this.hitEId)) || void 0 === pF ? void 0 : pF.lifeformType;
-             if (tF.m.includes(FF)) return
+             const VV = null === (PV = this.rb.QE.JtV(this.hitEId)) || void 0 === PV ? void 0 : PV.lifeformType;
+             if (SV.p.includes(VV)) return
```

#### 672. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5770` → after: `L5820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5820) · [Before (L5770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5770)

```diff
-           return OF.l.Hq("EditNameTag", null !== (jF = this.nD.attributes.customAttributes.text) && void 0 !== jF ? jF : ""), {
+           return lV.j.mZ("EditNameTag", null !== (XV = this.OE.attributes.customAttributes.text) && void 0 !== XV ? XV : ""), {
```

#### 673. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5778-L5781` → after: `L5828-L5831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5828-L5831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5828-L5831) · [Before (L5778-L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5778-L5781)

```diff
-         if ("Book" === (null === (FF = this.nD) || void 0 === FF ? void 0 : FF.name)) return OF.l.Hq("EditBook", {
-           pages: (0, oF.R)(this.nD.attributes.customAttributes.pages),
-           title: null !== (jF = this.nD.attributes.customDisplayName) && void 0 !== jF ? jF : "Title",
-           isPublished: !!this.nD.attributes.customDescription
+         if ("Book" === (null === (VV = this.OE) || void 0 === VV ? void 0 : VV.name)) return lV.j.mZ("EditBook", {
+           pages: (0, pV.T)(this.OE.attributes.customAttributes.pages),
+           title: null !== (XV = this.OE.attributes.customDisplayName) && void 0 !== XV ? XV : "Title",
+           isPublished: !!this.OE.attributes.customDescription
```

#### 674. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5789` → after: `L5839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5839) · [Before (L5789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5789)

```diff
-         const jF = (0, KF.Gb)(null === (FF = this.nD) || void 0 === FF ? void 0 : FF.name);
+         const XV = (0, gV.Mb)(null === (VV = this.OE) || void 0 === VV ? void 0 : VV.name);
```

#### 675. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5791-L5793` → after: `L5841-L5843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5841-L5843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5841-L5843) · [Before (L5791-L5793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5791-L5793)

```diff
-         const pF = (0, KF.Fb)(jF),
-           HF = this.Lg.HO.mHF(this.Lg.XE);
-         return GF.b.swapPosClient(HF, pF, this.selectedSlot), {
+         const PV = (0, gV.Kb)(XV),
+           tV = this.rb.QE.atV(this.rb.GJ);
+         return JV.e.swapPosClient(tV, PV, this.selectedSlot), {
```

#### 676. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5802-L5804` → after: `L5852-L5854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5852-L5854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5852-L5854) · [Before (L5802-L5804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5802-L5804)

```diff
-           HF = this.bloxd.getItemStat(this.Lg.XE, null === (FF = this.nD) || void 0 === FF ? void 0 : FF.name, "harvests");
-         if (this.bloxd.playerCanChangePos(this.Lg.XE, ...this.tW)) {
-           if ("wood" === HF && KF.Vd.includes(pF)) return this.sendAltAction(DF.ag), (0, ZF.c)().PZ(...this.tW, (0, zF.l)(`Barkless ${pF}`)), {
+           tV = this.bloxd.getItemStat(this.rb.GJ, null === (VV = this.OE) || void 0 === VV ? void 0 : VV.name, "harvests");
+         if (this.bloxd.playerCanChangePos(this.rb.GJ, ...this.SI)) {
+           if ("wood" === tV && gV.je.includes(PV)) return this.sendAltAction(YV.fg), (0, wV.d)().Rw(...this.SI, (0, jV.m)(`Barkless ${PV}`)), {
```

#### 677. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5808-L5810` → after: `L5858-L5860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5858-L5860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5858-L5860) · [Before (L5808-L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5808-L5810)

```diff
-           if ("Shears" === (null === (jF = this.nD) || void 0 === jF ? void 0 : jF.name)) {
-             const FF = KF.oe.get(pF);
-             if (void 0 !== FF) return this.sendAltAction(DF.ag), (0, ZF.c)().PZ(...this.tW, (0, zF.l)(FF)), {
+           if ("Shears" === (null === (XV = this.OE) || void 0 === XV ? void 0 : XV.name)) {
+             const VV = gV.Ce.get(PV);
+             if (void 0 !== VV) return this.sendAltAction(YV.fg), (0, wV.d)().Rw(...this.SI, (0, jV.m)(VV)), {
```

#### 678. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5815` → after: `L5865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5865) · [Before (L5815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5815)

```diff
-           return "cuttable" === HF && KF.zc.includes((0, zF.f)(this.targetBlock)) ? (this.sendAltAction(DF.ag), (0, ZF.c)().PZ(...this.tW, (0, zF.l)("Tilled Soil")), {
+           return "cuttable" === tV && gV.Ec.includes((0, jV.f)(this.targetBlock)) ? (this.sendAltAction(YV.fg), (0, wV.d)().Rw(...this.SI, (0, jV.m)("Tilled Soil")), {
```

#### 679. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5823-L5824` → after: `L5873-L5874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5873-L5874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5873-L5874) · [Before (L5823-L5824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5823-L5824)

```diff
-         if (!TF.includes(null === (FF = this.nD) || void 0 === FF ? void 0 : FF.name)) return;
-         return (null === (jF = null === (pF = aF[this.nD.name]) || void 0 === pF ? void 0 : pF.call(aF, this.Lg)) || void 0 === jF || jF) && this.sendConsumableAltAction(this.Lg.eJ.creative ? null : LF.e.remove(this.selectedSlot, 1, this.nD.name)), {
+         if (!dV.includes(null === (VV = this.OE) || void 0 === VV ? void 0 : VV.name)) return;
+         return (null === (XV = null === (PV = uV[this.OE.name]) || void 0 === PV ? void 0 : PV.call(uV, this.rb)) || void 0 === XV || XV) && this.sendConsumableAltAction(this.rb.hU.creative ? null : aV.b.remove(this.selectedSlot, 1, this.OE.name)), {
```

#### 680. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5832-L5833` → after: `L5882-L5883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5882-L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5882-L5883) · [Before (L5832-L5833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5832-L5833)

```diff
-         const jF = null === (FF = this.Lg.HO.JHF(this.hitEId)) || void 0 === FF ? void 0 : FF.mesh;
-         return (void 0 !== (null === jF || void 0 === jF ? void 0 : jF.name) && EF.s.some((FF => jF.name.includes(FF))) || this.isThinVehicle(this.hitEId)) && this.distanceTravelled < 3 ? (this.sendAltAction(DF.dg), {
+         const XV = null === (VV = this.rb.QE.CtV(this.hitEId)) || void 0 === VV ? void 0 : VV.mesh;
+         return (void 0 !== (null === XV || void 0 === XV ? void 0 : XV.name) && DV.u.some((VV => XV.name.includes(VV))) || this.isThinVehicle(this.hitEId)) && this.distanceTravelled < 3 ? (this.sendAltAction(YV.gg), {
```

#### 681. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5840-L5843` → after: `L5890-L5893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5890-L5893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5890-L5893) · [Before (L5840-L5843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5840-L5843)

```diff
-         if ("number" !== typeof(null === (jF = this.Lg.HO.JHF(FF)) || void 0 === jF ? void 0 : jF.jB)) return !1;
-         const pF = (0, ZF.c)().client.getColyseusEntity(FF),
-           HF = "BloxdBlock" === (null === pF || void 0 === pF ? void 0 : pF.meshKind) ? (0, vF.i)(pF) : null;
-         return "BloxdBlock" === (null === HF || void 0 === HF ? void 0 : HF.type) && EF.s.includes(HF.opts.blockName)
+         if ("number" !== typeof(null === (XV = this.rb.QE.CtV(VV)) || void 0 === XV ? void 0 : XV.ZN)) return !1;
+         const PV = (0, wV.d)().client.getColyseusEntity(VV),
+           tV = "BloxdBlock" === (null === PV || void 0 === PV ? void 0 : PV.meshKind) ? (0, fV.h)(PV) : null;
+         return "BloxdBlock" === (null === tV || void 0 === tV ? void 0 : tV.type) && DV.u.includes(tV.opts.blockName)
```

#### 682. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5846` → after: `L5896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5896) · [Before (L5846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5846)

```diff
-         if ((0, lF.h)(this.hitEId)) return this.sendAltAction(DF.fg), {
+         if ((0, LV.f)(this.hitEId)) return this.sendAltAction(YV.jg), {
```

#### 683. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5855-L5858` → after: `L5905-L5908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5905-L5908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5905-L5908) · [Before (L5855-L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5855-L5858)

```diff
-         const jF = this.Lg.HO.oN(this.Lg.XE),
-           pF = this.Lg.HO.oHF(this.Lg.XE);
-         if ((0, sF.h)(pF, null === (FF = this.nD) || void 0 === FF ? void 0 : FF.name)) {
-           if ((0, sF.f)(pF) > 0) return {
+         const XV = this.rb.QE.p_(this.rb.GJ),
+           PV = this.rb.QE.jtV(this.rb.GJ);
+         if ((0, TV.g)(PV, null === (VV = this.OE) || void 0 === VV ? void 0 : VV.name)) {
+           if ((0, TV.e)(PV) > 0) return {
```

#### 684. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5862` → after: `L5912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5912) · [Before (L5862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5862)

```diff
-           const FF = (0, VF.d)(this.inven);
+           const VV = (0, vV.e)(this.inven);
```

#### 685. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5865-L5867` → after: `L5915-L5917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5915-L5917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5915-L5917) · [Before (L5865-L5867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5865-L5867)

```diff
-             const oF = this.bloxd.client.inventoryPrediction.predict(this.bloxd.getClientPredictedOption(this.Lg.XE, "creative") ? null : LF.e.remove(FF, 1, this.inven.getItemAtIdx(FF).name)),
-               vF = null !== (HF = this.Lg.SpF) && void 0 !== HF ? HF : this.Lg.camera.jFF();
-             this.bloxd.useGliderFuel(this.Lg.XE, vF, KF.d.getFirecrackerBoostMultiplier(this.nD)), this.bloxd.startGliderFuelCooldown(this.Lg.XE, pF, KF.d.getFirecrackerCooldownMultiplier(this.nD));
+             const pV = this.bloxd.client.inventoryPrediction.predict(this.bloxd.getClientPredictedOption(this.rb.GJ, "creative") ? null : aV.b.remove(VV, 1, this.inven.getItemAtIdx(VV).name)),
+               fV = null !== (tV = this.rb.xPV) && void 0 !== tV ? tV : this.rb.camera.SVV();
+             this.bloxd.useGliderFuel(this.rb.GJ, fV, gV.i.getFirecrackerBoostMultiplier(this.OE)), this.bloxd.startGliderFuelCooldown(this.rb.GJ, PV, gV.i.getFirecrackerCooldownMultiplier(this.OE));
```

#### 686. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5869-L5874` → after: `L5919-L5924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5919-L5924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5919-L5924) · [Before (L5869-L5874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5869-L5874)

```diff
-               tF = this.bloxd.getLifeformEyePos(this.Lg.XE, !0);
-             tF[1] += 2, JF().fi(WF, tF, vF, 6), (0, RF.sendColyMessage)(DF.Hj, {
-               Fq: WF,
-               jq: FF,
-               zW: vF,
-               mW: oF
+               SV = this.bloxd.getLifeformEyePos(this.rb.GJ, !0);
+             SV[1] += 2, eV().ck(IV, SV, fV, 6), (0, sV.sendColyMessage)(YV.ck, {
+               kI: IV,
+               LI: VV,
+               jI: fV,
+               bI: pV
```

#### 687. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5876` → after: `L5926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5926) · [Before (L5876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5876)

```diff
-             const zF = 8 * JF().len(jF.aZ);
+             const jV = 8 * eV().len(XV.sw);
```

#### 688. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5880` → after: `L5930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5930) · [Before (L5880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5880)

```diff
-             this.bloxd.client.meshCreator.newSingleBurstParticleSystem(Fj), hF.b.play((0, bF.f)("bow"), 1).rate(.6 + .2 * Math.random())
+             this.bloxd.client.meshCreator.newSingleBurstParticleSystem(VX), UV.c.play((0, CV.g)("bow"), 1).rate(.6 + .2 * Math.random())
```

#### 689. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5892` → after: `L5942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5942) · [Before (L5892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5892)

```diff
-           pF = this.bloxd.playerCanChangePos(this.Lg.XE, ...this.tW);
+           PV = this.bloxd.playerCanChangePos(this.rb.GJ, ...this.SI);
```

#### 690. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5894-L5895` → after: `L5944-L5945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5944-L5945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5944-L5945) · [Before (L5894-L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5894-L5895)

```diff
-         if ("Board" === jF && pF && !iF.singleLineBoardActions.has(null === (oF = this.bloxd.blockDataOwner.getBlockData(...this.tW)) || void 0 === oF ? void 0 : oF.persisted.shared.text.split("\n")[0].toLowerCase())) return OF.l.Hq("EditBoard", {
-           pos: this.tW
+         if ("Board" === XV && PV && !kV.singleLineBoardActions.has(null === (pV = this.bloxd.blockDataOwner.getBlockData(...this.SI)) || void 0 === pV ? void 0 : pV.persisted.shared.text.split("\n")[0].toLowerCase())) return lV.j.mZ("EditBoard", {
+           pos: this.SI
```

#### 691. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5901-L5902` → after: `L5951-L5952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5951-L5952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5951-L5952) · [Before (L5901-L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5901-L5902)

```diff
-         if ((0, CF.g)(this.targetBlock) && pF && !qF.h.includes(null === (FF = this.nD) || void 0 === FF ? void 0 : FF.name) && !this.Lg.HO.YHF(this.Lg.XE).crouching) return OF.l.Hq("EditBoard", {
-           pos: this.tW
+         if ((0, ZV.i)(this.targetBlock) && PV && !cV.g.includes(null === (VV = this.OE) || void 0 === VV ? void 0 : VV.name) && !this.rb.QE.rtV(this.rb.GJ).crouching) return lV.j.mZ("EditBoard", {
+           pos: this.SI
```

#### 692. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5909-L5911` → after: `L5959-L5961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5959-L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5959-L5961) · [Before (L5909-L5911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5909-L5911)

```diff
-           const FF = this.Lg.eJ.canEditCode && pF;
-           return FF || this.Lg.HO.YHF(this.Lg.XE).crouching ? (OF.l.Hq("EditCodeBlock", {
-             pos: this.tW,
+           const VV = this.rb.hU.canEditCode && PV;
+           return VV || this.rb.QE.rtV(this.rb.GJ).crouching ? (lV.j.mZ("EditCodeBlock", {
+             pos: this.SI,
```

#### 693. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5922-L5923` → after: `L5972-L5973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5972-L5973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5972-L5973) · [Before (L5922-L5923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5922-L5923)

```diff
-         if ("Custom Lobby Block" === jF && pF) return OF.l.Hq("EditCustomLobbyBlock", {
-           pos: this.tW
+         if ("Custom Lobby Block" === XV && PV) return lV.j.mZ("EditCustomLobbyBlock", {
+           pos: this.SI
```

#### 694. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5929-L5930` → after: `L5979-L5980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5979-L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5979-L5980) · [Before (L5929-L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5929-L5930)

```diff
-         if ((0, sF.C)(jF, pF)) return OF.l.Hq("OpenIronChest", {
-           pos: this.tW
+         if ((0, TV.A)(XV, PV)) return lV.j.mZ("OpenIronChest", {
+           pos: this.SI
```

#### 695. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5936-L5939` → after: `L5986-L5989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5986-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5986-L5989) · [Before (L5936-L5939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5936-L5939)

```diff
-         const vF = (0, dF.g)(jF);
-         if (vF) return this.Lg.eJ.canCraft ? (OF.l.Hq("toggleMenu", `inventory|${vF.name}`), "Enchanting Table" === vF.name && OF.l.Hq("enchantingTable", {
-           Qt: this.targetBlock,
-           position: this.tW
+         const fV = (0, BV.d)(XV);
+         if (fV) return this.rb.hU.canCraft ? (lV.j.mZ("toggleMenu", `inventory|${fV.name}`), "Enchanting Table" === fV.name && lV.j.mZ("enchantingTable", {
+           rS: this.targetBlock,
+           position: this.SI
```

#### 696. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5948` → after: `L5998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R5998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L5998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L5998) · [Before (L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5948)

```diff
-         if ((0, sF.k)(jF)) return this.sendAltAction(DF.Sf), {
+         if ((0, TV.n)(XV)) return this.sendAltAction(YV.Tf), {
```

#### 697. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5953` → after: `L6003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6003) · [Before (L5953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5953)

```diff
-         if (nF.c.beds.includes(jF)) return this.sendAltAction(DF.fg), {
+         if (QV.e.beds.includes(XV)) return this.sendAltAction(YV.jg), {
```

#### 698. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5958` → after: `L6008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6008) · [Before (L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5958)

```diff
-         if (("Vending Machine" === jF || "_Vending Machine Top" === jF) && this.bloxd.getItemStat(this.Lg.XE, this.targetBlock, "altActionable")) return this.sendAltAction(DF.fg), {
+         if (("Vending Machine" === XV || "_Vending Machine Top" === XV) && this.bloxd.getItemStat(this.rb.GJ, this.targetBlock, "altActionable")) return this.sendAltAction(YV.jg), {
```

#### 699. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5963` → after: `L6013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6013) · [Before (L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5963)

```diff
-         if ((0, BF.g)(jF) && this.bloxd.getItemStat(this.Lg.XE, this.targetBlock, "altActionable")) return this.sendAltAction(DF.fg), {
+         if ((0, oV.h)(XV) && this.bloxd.getItemStat(this.rb.GJ, this.targetBlock, "altActionable")) return this.sendAltAction(YV.jg), {
```

#### 700. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5968` → after: `L6018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6018) · [Before (L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5968)

```diff
-         if ((0, zF.o)((0, zF.f)(this.targetBlock))) {
+         if ((0, jV.q)((0, jV.f)(this.targetBlock))) {
```

#### 701. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5971-L5972` → after: `L6021-L6022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6021-L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6021-L6022) · [Before (L5971-L5972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5971-L5972)

```diff
-           } = (0, ZF.c)().swapDoorTypeOpenClosed(this.Lg.XE, ...this.tW, this.targetBlock);
-           return FF || console.error("swapDoorTypeOpenClosed did not succeed but should always succeed on client"), this.sendAltAction(DF.Uf), {
+           } = (0, wV.d)().swapDoorTypeOpenClosed(this.rb.GJ, ...this.SI, this.targetBlock);
+           return VV || console.error("swapDoorTypeOpenClosed did not succeed but should always succeed on client"), this.sendAltAction(YV.Zf), {
```

#### 702. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5981-L5982` → after: `L6031-L6032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6031-L6032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6031-L6032) · [Before (L5981-L5982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5981-L5982)

```diff
-           if (null !== FF && FF < HF.i.bookshelfBookCount && "Book" === (null === (WF = this.nD) || void 0 === WF ? void 0 : WF.name)) {
-             this.Lg.HO.QHF(this.Lg.XE).setItemSlot(this.selectedSlot, "Air", null)
+           if (null !== VV && VV < tV.e.bookshelfBookCount && "Book" === (null === (IV = this.OE) || void 0 === IV ? void 0 : IV.name)) {
+             this.rb.QE.dtV(this.rb.GJ).setItemSlot(this.selectedSlot, "Air", null)
```

#### 703. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5984` → after: `L6034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6034) · [Before (L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5984)

```diff
-           return this.sendAltAction(DF.Pf), {
+           return this.sendAltAction(YV.Rf), {
```

#### 704. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5991-L5993` → after: `L6041-L6043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6041-L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6041-L6043) · [Before (L5991-L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5991-L5993)

```diff
-           const FF = null === (tF = this.bloxd.blockDataOwner.getBlockData(...this.tW)) || void 0 === tF || null === (KF = tF.persisted) || void 0 === KF ? void 0 : KF.mail;
-           if (void 0 !== FF && FF < HF.i.mailboxBookCount && "Book" === (null === (gF = this.nD) || void 0 === gF ? void 0 : gF.name)) {
-             this.Lg.HO.QHF(this.Lg.XE).setItemSlot(this.selectedSlot, "Air", null)
+           const VV = null === (SV = this.bloxd.blockDataOwner.getBlockData(...this.SI)) || void 0 === SV || null === (gV = SV.persisted) || void 0 === gV ? void 0 : gV.mail;
+           if (void 0 !== VV && VV < tV.e.mailboxBookCount && "Book" === (null === (bV = this.OE) || void 0 === bV ? void 0 : bV.name)) {
+             this.rb.QE.dtV(this.rb.GJ).setItemSlot(this.selectedSlot, "Air", null)
```

#### 705. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L5995` → after: `L6045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6045) · [Before (L5995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L5995)

```diff
-           return this.sendAltAction(DF.Pf), {
+           return this.sendAltAction(YV.Rf), {
```

#### 706. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6004` → after: `L6054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6054) · [Before (L6004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6004)

```diff
-         return "Cranberries_stage2" === FF ? (this.bloxd.PZ(...this.tW, (0, zF.l)("Cranberries_stage1")), this.sendAltAction(DF.Yf), {
+         return "Cranberries_stage2" === VV ? (this.bloxd.Rw(...this.SI, (0, jV.m)("Cranberries_stage1")), this.sendAltAction(YV.cg), {
```

#### 707. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6007` → after: `L6057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6057) · [Before (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6007)

```diff
-         }) : "Cotton_stage3" === FF ? (this.bloxd.PZ(...this.tW, (0, zF.l)("Cotton_stage2")), this.sendAltAction(DF.Yf), {
+         }) : "Cotton_stage3" === VV ? (this.bloxd.Rw(...this.SI, (0, jV.m)("Cotton_stage2")), this.sendAltAction(YV.cg), {
```

#### 708. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6010` → after: `L6060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6060) · [Before (L6010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6010)

```diff
-         }) : this.targetBlock === (0, zF.l)("Chili Pepper Plant|FreshlyGrown") ? (this.bloxd.PZ(...this.tW, (0, zF.l)("Chili Pepper Plant_stage2")), this.sendAltAction(DF.Yf), {
+         }) : this.targetBlock === (0, jV.m)("Chili Pepper Plant|FreshlyGrown") ? (this.bloxd.Rw(...this.SI, (0, jV.m)("Chili Pepper Plant_stage2")), this.sendAltAction(YV.cg), {
```

#### 709. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6013` → after: `L6063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6063) · [Before (L6013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6013)

```diff
-         }) : this.targetBlock === (0, zF.l)("Chili Pepper Plant|Lava|FreshlyGrown") ? (this.bloxd.PZ(...this.tW, (0, zF.l)("Chili Pepper Plant_stage2|Lava")), this.sendAltAction(DF.Yf), {
+         }) : this.targetBlock === (0, jV.m)("Chili Pepper Plant|Lava|FreshlyGrown") ? (this.bloxd.Rw(...this.SI, (0, jV.m)("Chili Pepper Plant_stage2|Lava")), this.sendAltAction(YV.cg), {
```

#### 710. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6016` → after: `L6066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6066) · [Before (L6016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6016)

```diff
-         }) : this.targetBlock === (0, zF.l)("Corn Plant|FreshlyGrown") ? (this.bloxd.PZ(...this.tW, (0, zF.l)("Corn Plant_stage3")), this.sendAltAction(DF.Yf), {
+         }) : this.targetBlock === (0, jV.m)("Corn Plant|FreshlyGrown") ? (this.bloxd.Rw(...this.SI, (0, jV.m)("Corn Plant_stage3")), this.sendAltAction(YV.cg), {
```

#### 711. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6023` → after: `L6073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6073) · [Before (L6023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6023)

```diff
-         if (this.nD) return WF.h.includes(this.nD.name) ? (this.sendConsumableAltAction(null), {
+         if (this.OE) return IV.k.includes(this.OE.name) ? (this.sendConsumableAltAction(null), {
```

#### 712. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6026` → after: `L6076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6076) · [Before (L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6026)

```diff
-         }) : null !== (FF = this.nD) && void 0 !== FF && FF.name.includes("Crossbow Charged") ? (this.sendConsumableAltAction(LF.e.replace(this.selectedSlot, this.nD.name, this.nD.name.split(" Charged")[0])), {
+         }) : null !== (VV = this.OE) && void 0 !== VV && VV.name.includes("Crossbow Charged") ? (this.sendConsumableAltAction(aV.b.replace(this.selectedSlot, this.OE.name, this.OE.name.split(" Charged")[0])), {
```

#### 713. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6032-L6033` → after: `L6082-L6083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6082-L6083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6082-L6083) · [Before (L6032-L6033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6032-L6033)

```diff
-         if (!this.nD) return;
-         const FF = (0, EF.c)(this.nD.name);
+         if (!this.OE) return;
+         const VV = (0, DV.d)(this.OE.name);
```

#### 714. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6036` → after: `L6086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6086) · [Before (L6036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6036)

```diff
-           return this.Lg.HO.oHF(this.Lg.XE).physicsState.type !== FF.physicsState.type && (this.bloxd.useConsumableVehicle(this.nD.name), jF = LF.e.remove(this.selectedSlot, 1, this.nD.name)), this.sendConsumableAltAction(jF), {
+           return this.rb.QE.jtV(this.rb.GJ).physicsState.type !== VV.physicsState.type && (this.bloxd.useConsumableVehicle(this.OE.name), XV = aV.b.remove(this.selectedSlot, 1, this.OE.name)), this.sendConsumableAltAction(XV), {
```

#### 715. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6043` → after: `L6093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6093) · [Before (L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6043)

```diff
-         if (this.targetBlock) return (0, ZF.c)().getItemStat(this.Lg.XE, this.targetBlock, "altActionable") ? (this.sendAltAction(DF.fg), {
+         if (this.targetBlock) return (0, wV.d)().getItemStat(this.rb.GJ, this.targetBlock, "altActionable") ? (this.sendAltAction(YV.jg), {
```

#### 716. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6050` → after: `L6100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6100) · [Before (L6050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6050)

```diff
-         (0, RF.sendColyMessage)(DF.Tf, {
+         (0, sV.sendColyMessage)(YV.Wf, {
```

#### 717. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6052` → after: `L6102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6102) · [Before (L6052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6052)

```diff
-           mW: jF
+           bI: XV
```

#### 718. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6056` → after: `L6106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6106) · [Before (L6056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6056)

```diff
-         (0, RF.sendColyMessage)(FF, this.altActionPayload()), FF === DF.fg && this.triggerClientsideGameCallback()
+         (0, sV.sendColyMessage)(VV, this.altActionPayload()), VV === YV.jg && this.triggerClientsideGameCallback()
```

#### 719. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6061` → after: `L6111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6111) · [Before (L6061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6061)

```diff
-           WF = null !== (FF = null !== (jF = null !== (pF = null !== AF.j && void 0 !== AF.j ? AF.j : UF.b) && void 0 !== pF ? pF : vF) && void 0 !== jF ? jF : eF.currentUrl.c) && void 0 !== FF ? FF : "0";
+           IV = null !== (VV = null !== (XV = null !== (PV = null !== hV.t && void 0 !== hV.t ? hV.t : qV.b) && void 0 !== PV ? PV : fV) && void 0 !== XV ? XV : GV.currentUrl.c) && void 0 !== VV ? VV : "0";
```

#### 720. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6063-L6067` → after: `L6113-L6117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6113-L6117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6113-L6117) · [Before (L6063-L6067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6063-L6067)

```diff
-           tW: null !== (HF = this.tW) && void 0 !== HF ? HF : null,
-           KW: this.hitEId,
-           zW: null !== (oF = this.Lg.SpF) && void 0 !== oF ? oF : this.Lg.camera.jFF(),
-           qW: pj(this.bloxd, this.nD),
-           gW: WF
+           SI: null !== (tV = this.SI) && void 0 !== tV ? tV : null,
+           gI: this.hitEId,
+           jI: null !== (pV = this.rb.xPV) && void 0 !== pV ? pV : this.rb.camera.SVV(),
+           ZI: PX(this.bloxd, this.OE),
+           cI: IV
```

#### 721. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6072` → after: `L6122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6122) · [Before (L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6072)

```diff
-         this.bloxd.client.triggerGameCallback("onPlayerAltAction", this.Lg.XE, null === (FF = this.tW) || void 0 === FF ? void 0 : FF[0], null === (jF = this.tW) || void 0 === jF ? void 0 : jF[1], null === (pF = this.tW) || void 0 === pF ? void 0 : pF[2], this.targetBlock ? (0, z … [truncated]
+         this.bloxd.client.triggerGameCallback("onPlayerAltAction", this.rb.GJ, null === (VV = this.SI) || void 0 === VV ? void 0 : VV[0], null === (XV = this.SI) || void 0 === XV ? void 0 : XV[1], null === (PV = this.SI) || void 0 === PV ? void 0 : PV[2], this.targetBlock ? (0, j … [truncated]
```

#### 722. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6076` → after: `L6126-L6128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R6126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L6126-L6128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L6126-L6128) · [Before (L6076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L6076)

```diff
-     const Hj = ["length", 0, 1, 33554432, 67108864, 2, 30, 40, 192, "f", 138, 3, 4, 101];
+     const tX = ["length", 0, 3, 1, 2, 137, !1, 5, 6, 4, 193, 212, 101, 96, "d", "b", null, void 0, !0, 80, 68, 157, "e", 7, 171, 64, 10, 75, 51, 135, 236, "a"];
+ 
+     function pX() {}
```
