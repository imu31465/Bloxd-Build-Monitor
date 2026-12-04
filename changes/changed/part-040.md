# Changed — Bundle Modifications Report (Part 040 / 235)

- **Updated at**: `2026-12-05T02:36 JST`
- **Part**: `40 / 235` (**399** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 039](part-039.md) · [Part 041 →](part-041.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (tjvbl.ddc90569 → 03psyh.04fd175c · continued)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (4627 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 3817. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25916-L25921` → after: `L25800-L25805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25800-L25805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25800-L25805) · [Before (L25916-L25921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25916-L25921)

```diff
-             if (Rc !== FF.lastMode || JF || !pc(sF, FF.lastAim) || !pc(GF, FF.lastPos) || kF !== FF.lastBlockId || QF !== FF.lastHeld || YF !== FF.lastCrouching || Math.abs(zF - FF.lastZoom) >= Vc || !cF && IF - FF.lastPickAt >= 250) {
-               FF.lastMode = Rc, FF.lastPickAt = IF, XF().copy(FF.lastAim, sF), XF().copy(FF.lastPos, GF), FF.lastBlockId = kF, FF.lastHeld = QF, FF.lastCrouching = YF, FF.lastZoom = zF;
-               const KF = cF ? Qc(sF) : function(FF) {
-                   const cF = (0, Ic.o)(null, FF);
-                   if (null !== cF) return (0, Ic.e)(cF)
-                 }(sF),
+             if (QM !== ss.lastMode || Ds || !WM(as, ss.lastAim) || !WM(Xs, ss.lastPos) || ds !== ss.lastBlockId || os !== ss.lastHeld || Bs !== ss.lastCrouching || Math.abs(Os - ss.lastZoom) >= ZM || !Ms && qs - ss.lastPickAt >= 250) {
+               ss.lastMode = QM, ss.lastPickAt = qs, Ts().copy(ss.lastAim, as), Ts().copy(ss.lastPos, Xs), ss.lastBlockId = ds, ss.lastHeld = os, ss.lastCrouching = Bs, ss.lastZoom = Os;
+               const Ps = Ms ? OM(as) : function(ss) {
+                   const Ms = (0, aM.g)(null, ss);
+                   if (null !== Ms) return (0, aM.b)(Ms)
+                 }(as),
```

#### 3818. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25923` → after: `L25807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25807) · [Before (L25923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25923)

```diff
-               FF.shown === uF && FF.label === (null !== KF && void 0 !== KF ? KF : null) || (FF.shown = uF, FF.label = null !== KF && void 0 !== KF ? KF : null, AF = !0)
+               ss.shown === bs && ss.label === (null !== Ps && void 0 !== Ps ? Ps : null) || (ss.shown = bs, ss.label = null !== Ps && void 0 !== Ps ? Ps : null, Ys = !0)
```

#### 3819. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25927` → after: `L25811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25811) · [Before (L25927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25927)

```diff
-         const GF = null === (cF = KF.fKF) || void 0 === cF ? void 0 : cF.McF;
+         const Xs = null === (Ms = Ps.yPs) || void 0 === Ms ? void 0 : Ms.RMs;
```

#### 3820. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25930` → after: `L25814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25814) · [Before (L25930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25930)

```diff
-           const FF = sF.getMetaInfo(GF),
+           const ss = as.getMetaInfo(Xs),
```

#### 3821. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25932-L25933` → after: `L25816-L25817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25816-L25817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25816-L25817) · [Before (L25932-L25933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25932-L25933)

```diff
-           this.block.prevBlockId !== cF && (this.block.prevClientOptStr = `${FF.rootName}CrosshairText`, this.block.prevBlockId = cF);
-           const IF = null !== (kF = sF.getClientPredictedOption(KF.lN, this.block.prevClientOptStr)) && void 0 !== kF ? kF : sF.getDefaultItemStat(cF, "CrosshairText");
+           this.block.prevBlockId !== Ms && (this.block.prevClientOptStr = `${ss.rootName}CrosshairText`, this.block.prevBlockId = Ms);
+           const qs = null !== (ds = as.getClientPredictedOption(Ps.iN, this.block.prevClientOptStr)) && void 0 !== ds ? ds : as.getDefaultItemStat(Ms, "CrosshairText");
```

#### 3822. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25939` → after: `L25823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25823) · [Before (L25939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25939)

```diff
-               IF = cF.dD.msF(cF.lN).fistItem;
+               qs = Ms.pE.iYs(Ms.iN).fistItem;
```

#### 3823. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25941` → after: `L25825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25825) · [Before (L25941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25941)

```diff
-             const KF = null !== IF.targetedPosition ? cF.kS(IF.targetedPosition) : 0;
+             const Ps = null !== qs.targetedPosition ? Ms.vG(qs.targetedPosition) : 0;
```

#### 3824. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25943-L25946` → after: `L25827-L25830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25827-L25830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25827-L25830) · [Before (L25943-L25946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25943-L25946)

```diff
-             const sF = (0, DF.d)();
-             if (sF.getBlockTypeIsHarvestable(cF.lN, KF)) return null;
-             const AF = null !== (FF = sF.getItemStat(cF.lN, KF, "harvestLevel")) && void 0 !== FF ? FF : 0;
-             return cc.p[AF] ? cc.p[AF] : null
+             const as = (0, Ss.e)();
+             if (as.getBlockTypeIsHarvestable(Ms.iN, Ps)) return null;
+             const Ys = null !== (ss = as.getItemStat(Ms.iN, Ps, "harvestLevel")) && void 0 !== ss ? ss : 0;
+             return PM.q[Ys] ? PM.q[Ys] : null
```

#### 3825. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25949` → after: `L25833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25833) · [Before (L25949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25949)

```diff
-         return this.target = (0, ZF.p)(QF, {
+         return this.target = (0, Ns.q)(os, {
```

#### 3826. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25953` → after: `L25837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25837) · [Before (L25953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25953)

```diff
-           blockText: null !== (IF = this.block.text) && void 0 !== IF ? IF : null,
+           blockText: null !== (qs = this.block.text) && void 0 !== qs ? qs : null,
```

#### 3827. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25962` → after: `L25846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25846) · [Before (L25962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25962)

```diff
-           return null !== (FF = null === (cF = Mc) || void 0 === cF ? void 0 : cF.target) && void 0 !== FF ? FF : tc
+           return null !== (ss = null === (Ms = cM) || void 0 === Ms ? void 0 : Ms.target) && void 0 !== ss ? ss : UM
```

#### 3828. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25967` → after: `L25851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25851) · [Before (L25967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25967)

```diff
-           const IF = (0, oF.S)((() => {
+           const qs = (0, Fs.T)((() => {
```

#### 3829. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25980` → after: `L25864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25864) · [Before (L25980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25980)

```diff
-     var Lc = IF(40162);
+     var HM = qs(40175);
```

#### 3830. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25983` → after: `L25867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25867) · [Before (L25983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25983)

```diff
-       return (0, mF.o)(`otherEntitySettingsClientifiedEId|${(0,DF.h)().lN}|_isAlive`, FF)
+       return (0, es.o)(`otherEntitySettingsClientifiedEId|${(0,Ss.h)().iN}|_isAlive`, ss)
```

#### 3831. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25991-L25992` → after: `L25875-L25876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25875-L25876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25875-L25876) · [Before (L25991-L25992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25991-L25992)

```diff
-               KF = null === (FF = IF.cJ[IF.lN]) || void 0 === FF ? void 0 : FF[IF.lN];
-             return void 0 !== KF && "_isAlive" in KF && (null !== (cF = KF._isAlive) && void 0 !== cF ? cF : Lc.c._isAlive)
+               Ps = null === (ss = qs.hJ[qs.iN]) || void 0 === ss ? void 0 : ss[qs.iN];
+             return void 0 !== Ps && "_isAlive" in Ps && (null !== (Ms = Ps._isAlive) && void 0 !== Ms ? Ms : HM.b._isAlive)
```

#### 3832. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25998` → after: `L25882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25882) · [Before (L25998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L25998)

```diff
-         ironChestOpenRequested: (0, ZF.b)("OpenIronChest", (function(FF) {
+         ironChestOpenRequested: (0, Ns.d)("OpenIronChest", (function(ss) {
```

#### 3833. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26003-L26004` → after: `L25887-L25888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25887-L25888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25887-L25888) · [Before (L26003-L26004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26003-L26004)

```diff
-           const sF = (0, DF.d)(),
-             AF = sF.blockDataOwner.getBlockData(KF[0], KF[1], KF[2]);
+           const as = (0, Ss.e)(),
+             Ys = as.blockDataOwner.getBlockData(Ps[0], Ps[1], Ps[2]);
```

#### 3834. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26008` → after: `L25892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25892) · [Before (L26008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26008)

```diff
-             cachedPasskey: sF.client.ironChestPasskeyCache.getCachedPasskeyForChest(KF)
+             cachedPasskey: as.client.ironChestPasskeyCache.getCachedPasskeyForChest(Ps)
```

#### 3835. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26014-L26015` → after: `L25898-L25899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25898-L25899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25898-L25899) · [Before (L26014-L26015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26014-L26015)

```diff
-               LF: IF,
-               name: sF
+               Is: qs,
+               name: as
```

#### 3836. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26017` → after: `L25901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25901) · [Before (L26017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26017)

```diff
-             (0, KF.h)(IF) && FF(sF)
+             (0, Ps.m)(qs) && ss(as)
```

#### 3837. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26028` → after: `L25912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25912) · [Before (L26028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26028)

```diff
-             eF: IF,
+             Hs: qs,
```

#### 3838. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26030` → after: `L25914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25914) · [Before (L26030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26030)

```diff
-             DF: sF
+             Ks: as
```

#### 3839. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26032` → after: `L25916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25916) · [Before (L26032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26032)

```diff
-           (0, DF.d)().client.gameRecorder.recordFlyingMiddleText(cF, IF, KF, sF)
+           (0, Ss.e)().client.gameRecorder.recordFlyingMiddleText(Ms, qs, Ps, as)
```

#### 3840. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26037-L26038` → after: `L25921-L25922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25921-L25922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25921-L25922) · [Before (L26037-L26038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26037-L26038)

```diff
-         this.inventoryOpen = !1, mF.k.subscribe("DropItemKeyPressed", (FF => {
-           this.inventoryOpen ? mF.k.YG("DropInvenItem", FF) : mF.k.YG("DropHotbarItem", FF)
+         this.inventoryOpen = !1, es.l.subscribe("DropItemKeyPressed", (ss => {
+           this.inventoryOpen ? es.l.ez("DropInvenItem", ss) : es.l.ez("DropHotbarItem", ss)
```

#### 3841. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26045-L26049` → after: `L25929-L25933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25929-L25933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25929-L25933) · [Before (L26045-L26049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26045-L26049)

```diff
-     var Tc = IF(41183),
-       dc = IF(40978),
-       Xc = IF(41195),
-       yc = IF(42272),
-       lc = IF(432);
+     var LM = qs(41244),
+       TM = qs(41027),
+       lM = qs(41257),
+       AM = qs(42354),
+       fM = qs(422);
```

#### 3842. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26053-L26054` → after: `L25937-L25938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25937-L25938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25937-L25938) · [Before (L26053-L26054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26053-L26054)

```diff
-       const IF = (0, DF.d)(),
-         KF = IF.DG.metadatas[FF];
+       const qs = (0, Ss.e)(),
+         Ps = qs.MX.metadatas[ss];
```

#### 3843. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26056` → after: `L25940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25940) · [Before (L26056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26056)

```diff
-       const sF = (0, DF.h)().lN,
+       const as = (0, Ss.h)().iN,
```

#### 3844. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26058` → after: `L25942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25942) · [Before (L26058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26058)

```diff
-           displayName: IF.getItemStat(sF, FF, "displayName")
+           displayName: qs.getItemStat(as, ss, "displayName")
```

#### 3845. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26060` → after: `L25944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25944) · [Before (L26060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26060)

```diff
-         uF = IF.getItemStat(sF, FF, "description");
+         bs = qs.getItemStat(as, ss, "description");
```

#### 3846. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26062` → after: `L25946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25946) · [Before (L26062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26062)

```diff
-       const iF = null === (cF = DF.l.itemsClient[FF]) || void 0 === cF ? void 0 : cF.armourReduction;
+       const gs = null === (Ms = Ss.k.itemsClient[ss]) || void 0 === Ms ? void 0 : Ms.armourReduction;
```

#### 3847. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26073` → after: `L25957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25957) · [Before (L26073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26073)

```diff
-             for (const cF of Object.keys((0, DF.d)().DG.metadatas)) {
+             for (const Ms of Object.keys((0, Ss.e)().MX.metadatas)) {
```

#### 3848. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26078` → after: `L25962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25962) · [Before (L26078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26078)

```diff
-           }(), (0, ZF.q)((FF => {
+           }(), (0, Ns.t)((ss => {
```

#### 3849. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26095-L26096` → after: `L25979-L25980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25979-L25980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25979-L25980) · [Before (L26095-L26096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26095-L26096)

```diff
-               sF = null === FF ? null : (0, ZF.p)(cF[KF], FF);
-             null !== sF && sF !== cF[KF] && (IF ??= {
+               as = null === ss ? null : (0, Ns.q)(Ms[Ps], ss);
+             null !== as && as !== Ms[Ps] && (qs ??= {
```

#### 3850. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26098` → after: `L25982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25982) · [Before (L26098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26098)

```diff
-             }, IF[KF] = sF)
+             }, qs[Ps] = as)
```

#### 3851. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26113` → after: `L25997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L25997) · [Before (L26113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26113)

```diff
-       return FF.dD.MsF(FF.lN) ? FF.dD.fsF(FF.lN) : null
+       return ss.pE.sYs(ss.iN) ? ss.pE.mas(ss.iN) : null
```

#### 3852. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26120` → after: `L26004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26004) · [Before (L26120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26120)

```diff
-         attributes: (0, dc.e)(FF.attributes)
+         attributes: (0, TM.f)(ss.attributes)
```

#### 3853. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26126-L26127` → after: `L26010-L26011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26010-L26011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26010-L26011) · [Before (L26126-L26127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26126-L26127)

```diff
-       if (!FF.uc || null === FF.oc) return null;
-       const cF = [...FF.oc];
+       if (!ss.BM || null === ss.JM) return null;
+       const Ms = [...ss.JM];
```

#### 3854. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26129-L26131` → after: `L26013-L26015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26013-L26015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26013-L26015) · [Before (L26129-L26131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26129-L26131)

```diff
-       if ("Iron" === FF.bc) {
-         var KF, sF, AF;
-         const FF = (0, DF.d)(),
+       if ("Iron" === ss.OM) {
+         var Ps, as, Ys;
+         const ss = (0, Ss.e)(),
```

#### 3855. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26134` → after: `L26018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26018) · [Before (L26134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26134)

```diff
-           Su: [...null !== (KF = FF.client.ironChestPasskeyCache.getCachedPasskeyForChest(cF)) && void 0 !== KF ? KF : [0, 0, 0, 0]]
+           Bb: [...null !== (Ps = ss.client.ironChestPasskeyCache.getCachedPasskeyForChest(Ms)) && void 0 !== Ps ? Ps : [0, 0, 0, 0]]
```

#### 3856. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26136` → after: `L26020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26020) · [Before (L26136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26136)

```diff
-         const iF = null === uF || void 0 === uF || null === (sF = uF.persisted) || void 0 === sF || null === (AF = sF.shared) || void 0 === AF ? void 0 : AF.ownerDbId;
+         const gs = null === bs || void 0 === bs || null === (as = bs.persisted) || void 0 === as || null === (Ys = as.shared) || void 0 === Ys ? void 0 : Ys.ownerDbId;
```

#### 3857. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26140` → after: `L26024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26024) · [Before (L26140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26140)

```diff
-         type: FF.bc,
+         type: ss.OM,
```

#### 3858. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26142` → after: `L26026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26026) · [Before (L26142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26142)

```diff
-         numSlots: FF.uc.numSlots,
+         numSlots: ss.BM.numSlots,
```

#### 3859. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26155` → after: `L26039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26039) · [Before (L26155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26155)

```diff
-       var cF, IF, KF, sF, AF;
+       var Ms, qs, Ps, as, Ys;
```

#### 3860. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26158` → after: `L26042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26042) · [Before (L26158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26158)

```diff
-       const iF = (0, DF.d)(),
+       const gs = (0, Ss.e)(),
```

#### 3861. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26166` → after: `L26050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26050) · [Before (L26166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26166)

```diff
-         displayName: null !== (cF = uF.attributes.customDisplayName) && void 0 !== cF ? cF : iF.getItemStat((0, DF.h)().lN, bF, "displayName"),
+         displayName: null !== (Ms = bs.attributes.customDisplayName) && void 0 !== Ms ? Ms : gs.getItemStat((0, Ss.h)().iN, vs, "displayName"),
```

#### 3862. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26168` → after: `L26052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26052) · [Before (L26168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26168)

```diff
-         clipSize: null !== (IF = null !== (KF = null === (sF = uF.attributes.customAttributes.gunStats) || void 0 === sF ? void 0 : sF.clipSize) && void 0 !== KF ? KF : null === (AF = Sc.b.get(`${bF}GunStats`)) || void 0 === AF ? void 0 : AF.clipSize) && void 0 !== IF ? IF : FF.t … [truncated]
+         clipSize: null !== (qs = null !== (Ps = null === (as = bs.attributes.customAttributes.gunStats) || void 0 === as ? void 0 : as.clipSize) && void 0 !== Ps ? Ps : null === (Ys = GM.d.get(`${vs}GunStats`)) || void 0 === Ys ? void 0 : Ys.clipSize) && void 0 !== qs ? qs : ss.t … [truncated]
```

#### 3863. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26174` → after: `L26058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26058) · [Before (L26174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26174)

```diff
-         inventory: (0, ZF.l)((function() {
+         inventory: (0, Ns.p)((function() {
```

#### 3864. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26185` → after: `L26069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26069) · [Before (L26185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26185)

```diff
-           FF.uc ? cF = FF.uc.items.map(nc) : FF.inCreative && (Zc ??= Xc.c.map((FF => ({
+           ss.BM ? Ms = ss.BM.items.map(NM) : ss.inCreative && (uM ??= lM.b.map((ss => ({
```

#### 3865. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26187` → after: `L26071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26071) · [Before (L26187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26187)

```diff
-             amount: (0, DF.d)().getItemTypeObj(FF).stackable ? 1 : null,
+             amount: (0, Ss.e)().getItemTypeObj(ss).stackable ? 1 : null,
```

#### 3866. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26199-L26200` → after: `L26083-L26084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26083-L26084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26083-L26084) · [Before (L26199-L26200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26199-L26200)

```diff
-         }), [...ZF.d, "chestToggleFromServer", "syncedInvenFromServer", vc], (0, ZF.j)("creative")),
-         hotbar: (0, ZF.l)((function() {
+         }), [...Ns.f, "chestToggleFromServer", "syncedInvenFromServer", Mq], (0, Ns.l)("creative")),
+         hotbar: (0, Ns.p)((function() {
```

#### 3867. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26213` → after: `L26097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26097) · [Before (L26213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26213)

```diff
-         }), [...ZF.d, "localPlayerNewShotsLeft"], (0, ZF.f)("DisplayName", "GunStats")),
+         }), [...Ns.f, "localPlayerNewShotsLeft"], (0, Ns.i)("DisplayName", "GunStats")),
```

#### 3868. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26219-L26220` → after: `L26103-L26104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26103-L26104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26103-L26104) · [Before (L26219-L26220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26219-L26220)

```diff
-               } = (0, DF.d)(), cF = (0, DF.h)().lN, IF = {};
-               for (const sF of Object.keys(cc.m)) FF.getPossibleEnchantments(cF, sF).length > 0 && (IF[sF] = !0);
+               } = (0, Ss.e)(), Ms = (0, Ss.h)().iN, qs = {};
+               for (const as of Object.keys(PM.p)) ss.getPossibleEnchantments(Ms, as).length > 0 && (qs[as] = !0);
```

#### 3869. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26222` → after: `L26106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26106) · [Before (L26222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26222)

```diff
-               for (const sF of Object.keys(yc.i)) KF[sF] = !0;
+               for (const as of Object.keys(AM.h)) Ps[as] = !0;
```

#### 3870. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26233-L26235` → after: `L26117-L26119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26117-L26119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26117-L26119) · [Before (L26233-L26235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26233-L26235)

```diff
-         creativeVisibility: (0, ZF.l)((function() {
-           const FF = (0, DF.d)(),
-             cF = (0, DF.h)().lN,
+         creativeVisibility: (0, Ns.p)((function() {
+           const ss = (0, Ss.e)(),
+             Ms = (0, Ss.h)().iN,
```

#### 3871. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26237-L26239` → after: `L26121-L26123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26121-L26123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26121-L26123) · [Before (L26237-L26239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26237-L26239)

```diff
-           for (const KF of Xc.c) {
-             const sF = FF.getItemStat(cF, KF, "showInCreativeInven");
-             void 0 !== sF && null !== sF && (IF[KF] = sF)
+           for (const Ps of lM.b) {
+             const as = ss.getItemStat(Ms, Ps, "showInCreativeInven");
+             void 0 !== as && null !== as && (qs[Ps] = as)
```

#### 3872. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26242` → after: `L26126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26126) · [Before (L26242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26242)

```diff
-             publicLobby: (0, lc.J)((0, eF.e)().lobbyName),
+             publicLobby: (0, fM.I)((0, cs.e)().lobbyName),
```

#### 3873. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26245` → after: `L26129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26129) · [Before (L26245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26245)

```diff
-         }), ["connectedGameChanged"], (0, ZF.f)("ShowInCreativeInven"))
+         }), ["connectedGameChanged"], (0, Ns.i)("ShowInCreativeInven"))
```

#### 3874. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26252-L26260` → after: `L26136-L26144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26136-L26144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26136-L26144) · [Before (L26252-L26260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26252-L26260)

```diff
-       hotbarSlotRequested: (0, ZF.b)("setSelectedInventorySlotI"),
-       hotbarScrolled: (0, ZF.b)("ScrollInventorySlot"),
-       hotbarDropRequested: (0, ZF.b)("DropHotbarItem"),
-       inventoryDropRequested: (0, ZF.b)("DropInvenItem"),
-       numberKeyPressed: (0, ZF.b)("numkeyPressed"),
-       chestToggled: (0, ZF.b)("chestToggleFromServer"),
-       chestRefreshed: (0, ZF.b)("chestRefreshedFromServer", cI),
-       inventorySynced: (0, ZF.b)("syncedInvenFromServer", cI),
-       enchantingTableOpened: (0, ZF.b)("enchantingTable", (FF => {
+       hotbarSlotRequested: (0, Ns.d)("setSelectedInventorySlotI"),
+       hotbarScrolled: (0, Ns.d)("ScrollInventorySlot"),
+       hotbarDropRequested: (0, Ns.d)("DropHotbarItem"),
+       inventoryDropRequested: (0, Ns.d)("DropInvenItem"),
+       numberKeyPressed: (0, Ns.d)("numkeyPressed"),
+       chestToggled: (0, Ns.d)("chestToggleFromServer"),
+       chestRefreshed: (0, Ns.d)("chestRefreshedFromServer", Pq),
+       inventorySynced: (0, Ns.d)("syncedInvenFromServer", Pq),
+       enchantingTableOpened: (0, Ns.d)("enchantingTable", (ss => {
```

#### 3875. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26263` → after: `L26147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26147) · [Before (L26263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26263)

```diff
-           Ur: IF
+           Jz: qs
```

#### 3876. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26267` → after: `L26151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26151) · [Before (L26267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26267)

```diff
-           blockName: (0, DF.d)().getMetaInfo(IF).rootName
+           blockName: (0, Ss.e)().getMetaInfo(qs).rootName
```

#### 3877. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26274` → after: `L26158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26158) · [Before (L26274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26274)

```diff
-       return FF.dD.fsF(FF.lN)
+       return ss.pE.mas(ss.iN)
```

#### 3878. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26280` → after: `L26164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26164) · [Before (L26280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26280)

```diff
-         cF.dD.psF(cF.lN).setSelectedSlotIndex(FF), IF = FF, (0, aF.sendColyMessage)(uF.zi, IF)
+         Ms.pE.jas(Ms.iN).setSelectedSlotIndex(ss), qs = ss, (0, ns.sendColyMessage)(bs.ni, qs)
```

#### 3879. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26288` → after: `L26172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26172) · [Before (L26288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26288)

```diff
-         return Tc.b.removeItemClient(KI(), cF, IF, KF)
+         return LM.e.removeItemClient(Yq(), Ms, qs, Ps)
```

#### 3880. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26295` → after: `L26179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26179) · [Before (L26295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26295)

```diff
-         return Tc.b.swapPosClient(KI(), cF, IF)
+         return LM.e.swapPosClient(Yq(), Ms, qs)
```

#### 3881. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26303` → after: `L26187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26187) · [Before (L26303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26303)

```diff
-         return Tc.b.movePosWithAmtClient(KI(), cF, IF, KF)
+         return LM.e.movePosWithAmtClient(Yq(), Ms, qs, Ps)
```

#### 3882. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26310` → after: `L26194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26194) · [Before (L26310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26310)

```diff
-           amount: sF
+           amount: as
```

#### 3883. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26312` → after: `L26196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26196) · [Before (L26312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26312)

```diff
-         return Tc.b.moveItemIntoIdxsClient(KI(), IF, KF, cF, sF).primarySlotIdx
+         return LM.e.moveItemIntoIdxsClient(Yq(), qs, Ps, Ms, as).primarySlotIdx
```

#### 3884. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26316-L26318` → after: `L26200-L26202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26200-L26202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26200-L26202) · [Before (L26316-L26318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26316-L26318)

```diff
-         FF = (0, DF.d)().client.inventoryPrediction.predict(hF.b.closeChest()), (0, aF.sendColyMessage)(uF.Xg, {
-           Gu: FF
-         }), mF.k.YG(vc)
+         ss = (0, Ss.e)().client.inventoryPrediction.predict(Cs.b.closeChest()), (0, ns.sendColyMessage)(bs.yg, {
+           Yb: ss
+         }), es.l.ez(Mq)
```

#### 3885. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26326` → after: `L26210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26210) · [Before (L26326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26326)

```diff
-           Su: IF
+           Bb: qs
```

#### 3886. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26329-L26331` → after: `L26213-L26215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26213-L26215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26213-L26215) · [Before (L26329-L26331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26329-L26331)

```diff
-           (0, aF.sendColyMessage)(uF.zg, {
-             Cc: FF,
-             Su: cF
+           (0, ns.sendColyMessage)(bs.eg, {
+             kM: ss,
+             Bb: Ms
```

#### 3887. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26338` → after: `L26222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26222) · [Before (L26338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26338)

```diff
-           Su: IF
+           Bb: qs
```

#### 3888. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26341-L26343` → after: `L26225-L26227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26225-L26227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26225-L26227) · [Before (L26341-L26343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26341-L26343)

```diff
-           (0, aF.sendColyMessage)(uF.Bi, {
-             Cc: FF,
-             Su: cF
+           (0, ns.sendColyMessage)(bs.qi, {
+             kM: ss,
+             Bb: Ms
```

#### 3889. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26351` → after: `L26235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26235) · [Before (L26351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26351)

```diff
-           (0, aF.sendColyMessage)(uF.li, FF)
+           (0, ns.sendColyMessage)(bs.Wh, ss)
```

#### 3890. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26355-L26357` → after: `L26239-L26241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26239-L26241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26239-L26241) · [Before (L26355-L26357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26355-L26357)

```diff
-     var uI = IF(8270),
-       iI = IF(42094),
-       bI = IF(42843);
+     var vq = qs(8157),
+       Fq = qs(42177),
+       zq = qs(42906);
```

#### 3891. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26366` → after: `L26250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26250) · [Before (L26366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26366)

```diff
-           let sF = FF();
+           let as = ss();
```

#### 3892. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26369` → after: `L26253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26253) · [Before (L26369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26369)

```diff
-             cF !== sF && (sF = cF, IF(cF))
+             Ms !== as && (as = Ms, qs(Ms))
```

#### 3893. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26388` → after: `L26272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26272) · [Before (L26388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26388)

```diff
-         health: rc.y,
+         health: dM.r,
```

#### 3894. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26390` → after: `L26274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26274) · [Before (L26390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26390)

```diff
-         heldItemAim: (0, ZF.l)((function() {
+         heldItemAim: (0, Ns.p)((function() {
```

#### 3895. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26393-L26394` → after: `L26277-L26278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26277-L26278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26277-L26278) · [Before (L26393-L26394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26393-L26394)

```diff
-             KF = null === (FF = IF.dD.msF(IF.lN)) || void 0 === FF ? void 0 : FF.pD,
-             sF = null !== (cF = null === KF || void 0 === KF ? void 0 : KF.isGun()) && void 0 !== cF && cF,
+             Ps = null === (ss = qs.pE.iYs(qs.iN)) || void 0 === ss ? void 0 : ss.XE,
+             as = null !== (Ms = null === Ps || void 0 === Ps ? void 0 : Ps.isGun()) && void 0 !== Ms && Ms,
```

#### 3896. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26397-L26398` → after: `L26281-L26282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26281-L26282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26281-L26282) · [Before (L26397-L26398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26397-L26398)

```diff
-             gun: sF,
-             aimable: sF || Boolean((null === AF || void 0 === AF ? void 0 : AF.holdAsAiming) && !AF.hideAimingUI),
+             gun: as,
+             aimable: as || Boolean((null === Ys || void 0 === Ys ? void 0 : Ys.holdAsAiming) && !Ys.hideAimingUI),
```

#### 3897. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26405` → after: `L26289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26289) · [Before (L26405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26405)

```diff
-           return !0 === (null === cF || void 0 === cF || null === (FF = cF.dD.tsF(cF.lN)) || void 0 === FF ? void 0 : FF.crouching)
+           return !0 === (null === Ms || void 0 === Ms || null === (ss = Ms.pE.Vas(Ms.iN)) || void 0 === ss ? void 0 : ss.crouching)
```

#### 3898. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26409` → after: `L26293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26293) · [Before (L26409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26409)

```diff
-           return FF ? (0, oc.b)(FF) : 0
+           return ss ? (0, XM.d)(ss) : 0
```

#### 3899. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26414` → after: `L26298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26298) · [Before (L26414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26414)

```diff
-             return (0, oc.j)(null === (FF = IF.dD.RsF(IF.lN)) || void 0 === FF || null === (cF = FF.selectedItem) || void 0 === cF ? void 0 : cF.name)
+             return (0, XM.r)(null === (ss = qs.pE.ras(qs.iN)) || void 0 === ss || null === (Ms = ss.selectedItem) || void 0 === Ms ? void 0 : Ms.name)
```

#### 3900. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26420-L26423` → after: `L26304-L26307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26304-L26307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26304-L26307) · [Before (L26420-L26423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26420-L26423)

```diff
-             cF = null === FF || void 0 === FF ? void 0 : FF.dD.csF(FF.lN);
-           if (!cF) return (0, rc.u)(!1, !1);
-           const IF = (0, uI.d)(!0 === Sc.b.get("creative"), cF.physicsState.type) && FF.dD.hsF(FF.lN).isAlive;
-           return (0, rc.u)(IF, cF._flying)
+             Ms = null === ss || void 0 === ss ? void 0 : ss.pE.Zas(ss.iN);
+           if (!Ms) return (0, dM.q)(!1, !1);
+           const qs = (0, vq.e)(!0 === GM.d.get("creative"), Ms.physicsState.type) && ss.pE.JYs(ss.iN).isAlive;
+           return (0, dM.q)(qs, Ms._flying)
```

#### 3901. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26427-L26428` → after: `L26311-L26312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26311-L26312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26311-L26312) · [Before (L26427-L26428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26427-L26428)

```diff
-         cosmeticsUpdated: (0, ZF.b)("playerCosmeticsUpdated", (FF => {
-           const cF = (0, DF.h)().yN;
+         cosmeticsUpdated: (0, Ns.d)("playerCosmeticsUpdated", (ss => {
+           const Ms = (0, Ss.h)().oN;
```

#### 3902. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26431-L26433` → after: `L26315-L26317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26315-L26317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26315-L26317) · [Before (L26431-L26433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26431-L26433)

```diff
-               lI: IF,
-               HI: KF,
-               OI: sF
+               yq: qs,
+               Cq: Ps,
+               eq: as
```

#### 3903. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26437-L26438` → after: `L26321-L26322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26321-L26322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26321-L26322) · [Before (L26437-L26438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26437-L26438)

```diff
-               HI: KF,
-               OI: sF
+               Cq: Ps,
+               eq: as
```

#### 3904. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26442` → after: `L26326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26326) · [Before (L26442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26442)

```diff
-         shotDamageToShow: (0, rc.C)((FF => {
+         shotDamageToShow: (0, dM.t)((ss => {
```

#### 3905. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26445` → after: `L26329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26329) · [Before (L26445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26445)

```diff
-           return !0 === (null === (cF = IF.cJ[IF.lN][FF]) || void 0 === cF ? void 0 : cF.showDamageAmounts)
+           return !0 === (null === (Ms = qs.hJ[qs.iN][ss]) || void 0 === Ms ? void 0 : Ms.showDamageAmounts)
```

#### 3906. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26447` → after: `L26331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26331) · [Before (L26447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26447)

```diff
-         boardEditRequested: (0, ZF.b)("EditBoard", (FF => {
+         boardEditRequested: (0, Ns.d)("EditBoard", (ss => {
```

#### 3907. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26455-L26456` → after: `L26339-L26340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26339-L26340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26339-L26340) · [Before (L26455-L26456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26455-L26456)

```diff
-             } = (0, DF.d)();
-             return (0, bI.c)(cF, IF, FF)
+             } = (0, Ss.e)();
+             return (0, zq.d)(Ms, qs, ss)
```

#### 3908. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26465` → after: `L26349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26349) · [Before (L26465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26465)

```diff
-           (0, DF.d)().client.cameraController.applyTemporaryThirdPerson(cF)
+           (0, Ss.e)().client.cameraController.applyTemporaryThirdPerson(Ms)
```

#### 3909. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26468` → after: `L26352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26352) · [Before (L26468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26468)

```diff
-           (0, iI.f)(FF)
+           (0, Fq.h)(ss)
```

#### 3910. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26479` → after: `L26363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26363) · [Before (L26479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26479)

```diff
-           (0, aF.sendColyMessage)(uF.ii, {
+           (0, ns.sendColyMessage)(bs.Sh, {
```

#### 3911. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26488` → after: `L26372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26372) · [Before (L26488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26488)

```diff
-           (0, aF.sendColyMessage)(uF.ch, FF, !0)
+           (0, ns.sendColyMessage)(bs.Eg, ss, !0)
```

#### 3912. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26496-L26499` → after: `L26380-L26383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26380-L26383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26380-L26383) · [Before (L26496-L26499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26496-L26499)

```diff
-         var KF, sF;
-         KF = cF, sF = IF, (0, aF.sendColyMessage)(uF.Bh, {
-           iG: KF,
-           bG: sF
+         var Ps, as;
+         Ps = Ms, as = qs, (0, ns.sendColyMessage)(bs.fh, {
+           Tz: Ps,
+           lz: as
```

#### 3913. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26504` → after: `L26388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26388) · [Before (L26504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26504)

```diff
-           (0, aF.sendColyMessage)(uF.Tf, JSON.stringify(FF))
+           (0, ns.sendColyMessage)(bs.Bf, JSON.stringify(ss))
```

#### 3914. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26510` → after: `L26394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26394) · [Before (L26510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26510)

```diff
-           Ib: IF
+           ug: qs
```

#### 3915. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26512-L26516` → after: `L26396-L26400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26396-L26400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26396-L26400) · [Before (L26512-L26516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26512-L26516)

```diff
-         var KF, sF;
-         KF = cF, sF = IF, (0, aF.sendColyMessage)(uF.jk, {
-           ub: KF,
-           ib: sF,
-           bb: 5
+         var Ps, as;
+         Ps = Ms, as = qs, (0, ns.sendColyMessage)(bs.Sj, {
+           mg: Ps,
+           sv: as,
+           Mv: 5
```

#### 3916. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26522` → after: `L26406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26406) · [Before (L26522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26522)

```diff
-           Ib: IF
+           ug: qs
```

#### 3917. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26525` → after: `L26409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26409) · [Before (L26525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26525)

```diff
-           (0, aF.sendColyMessage)(uF.fk, {
+           (0, ns.sendColyMessage)(bs.Qj, {
```

#### 3918. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26527` → after: `L26411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26411) · [Before (L26527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26527)

```diff
-             Ib: cF
+             ug: Ms
```

#### 3919. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26532-L26534` → after: `L26416-L26418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26416-L26418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26416-L26418) · [Before (L26532-L26534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26532-L26534)

```diff
-     var YI = IF(41090),
-       zI = IF(42016),
-       BI = IF(120);
+     var Jq = qs(41158),
+       iq = qs(42105),
+       Dq = qs(90);
```

#### 3920. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26540` → after: `L26424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26424) · [Before (L26540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26540)

```diff
-         eId: sF,
+         eId: as,
```

#### 3921. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26545` → after: `L26429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26429) · [Before (L26545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26545)

```diff
-       if (!sF) {
+       if (!as) {
```

#### 3922. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26550` → after: `L26434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26434) · [Before (L26550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26550)

```diff
-           lifeformType: null === FF && null !== iF && void 0 !== iF ? iF : null,
+           lifeformType: null === ss && null !== gs && void 0 !== gs ? gs : null,
```

#### 3923. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26556-L26559` → after: `L26440-L26443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26440-L26443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26440-L26443) · [Before (L26556-L26559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26556-L26559)

```diff
-       const bF = (0, DF.d)(),
-         oF = (0, KF.h)(sF),
-         rF = bF.getEntityName(sF, !BI.featureFlags.canSeeRealPlayerNames) || null,
-         GF = bF.getLifeformType(sF);
+       const vs = (0, Ss.e)(),
+         Fs = (0, Ps.m)(as),
+         zs = vs.getEntityName(as, !Dq.featureFlags.canSeeRealPlayerNames) || null,
+         Xs = vs.getLifeformType(as);
```

#### 3924. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26561` → after: `L26445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26445) · [Before (L26561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26561)

```diff
-         id: sF,
+         id: as,
```

#### 3925. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26563-L26564` → after: `L26447-L26448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26447-L26448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26447-L26448) · [Before (L26563-L26564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26563-L26564)

```diff
-         lifeformType: null === rF && null !== (cF = null !== GF && void 0 !== GF ? GF : iF) && void 0 !== cF ? cF : null,
-         colour: uF || (0, zI.j)(sF, "killfeedColour") || (oF ? "#2727f1" : "#912c2c"),
+         lifeformType: null === zs && null !== (Ms = null !== Xs && void 0 !== Xs ? Xs : gs) && void 0 !== Ms ? Ms : null,
+         colour: bs || (0, iq.g)(as, "killfeedColour") || (Fs ? "#2727f1" : "#912c2c"),
```

#### 3926. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26566` → after: `L26450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26450) · [Before (L26566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26566)

```diff
-         realName: "Player" === GF && null !== (IF = bF.getRawEntityName(sF)) && void 0 !== IF ? IF : null
+         realName: "Player" === Xs && null !== (qs = vs.getRawEntityName(as)) && void 0 !== qs ? qs : null
```

#### 3927. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26570` → after: `L26454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26454) · [Before (L26570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26570)

```diff
-         players: (0, ZF.l)((function() {
+         players: (0, Ns.p)((function() {
```

#### 3928. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26572` → after: `L26456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26456) · [Before (L26572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26572)

```diff
-           const cF = (0, DF.d)();
+           const Ms = (0, Ss.e)();
```

#### 3929. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26581` → after: `L26465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26465) · [Before (L26581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26581)

```diff
-             var sF, AF;
+             var as, Ys;
```

#### 3930. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26583` → after: `L26467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26467) · [Before (L26583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26583)

```diff
-               name: null !== (sF = cF.getRawEntityName(uF)) && void 0 !== sF ? sF : null,
+               name: null !== (as = Ms.getRawEntityName(bs)) && void 0 !== as ? as : null,
```

#### 3931. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26585` → after: `L26469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26469) · [Before (L26585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26585)

```diff
-               cosmetics: null !== (AF = YI.d[uF]) && void 0 !== AF ? AF : null
+               cosmetics: null !== (Ys = Jq.e[bs]) && void 0 !== Ys ? Ys : null
```

#### 3932. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26591` → after: `L26475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26475) · [Before (L26591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26591)

```diff
-             localId: null !== (FF = (0, DF.h)().yN) && void 0 !== FF ? FF : null
+             localId: null !== (ss = (0, Ss.h)().oN) && void 0 !== ss ? ss : null
```

#### 3933. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26594` → after: `L26478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26478) · [Before (L26594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26594)

```diff
-         lobbyLeaderboardRows: (0, ZF.l)((function() {
+         lobbyLeaderboardRows: (0, Ns.p)((function() {
```

#### 3934. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26596-L26597` → after: `L26480-L26481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26480-L26481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26480-L26481) · [Before (L26596-L26597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26596-L26597)

```diff
-           for (const uF of null !== (cF = null === (IF = (0, DF.d)()) || void 0 === IF ? void 0 : IF.getPlayerIds()) && void 0 !== cF ? cF : []) {
-             var cF, IF, KF, sF, AF;
+           for (const bs of null !== (Ms = null === (qs = (0, Ss.e)()) || void 0 === qs ? void 0 : qs.getPlayerIds()) && void 0 !== Ms ? Ms : []) {
+             var Ms, qs, Ps, as, Ys;
```

#### 3935. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26599-L26601` → after: `L26483-L26485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26483-L26485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26483-L26485) · [Before (L26599-L26601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26599-L26601)

```diff
-               colour: null !== (KF = (0, zI.j)(uF, "colorInLobbyLeaderboard")) && void 0 !== KF ? KF : null,
-               values: null !== (sF = (0, zI.j)(uF, "lobbyLeaderboardValues")) && void 0 !== sF ? sF : null,
-               tags: null !== (AF = (0, zI.j)(uF, "lobbyLeaderboardTags")) && void 0 !== AF ? AF : null
+               colour: null !== (Ps = (0, iq.g)(bs, "colorInLobbyLeaderboard")) && void 0 !== Ps ? Ps : null,
+               values: null !== (as = (0, iq.g)(bs, "lobbyLeaderboardValues")) && void 0 !== as ? as : null,
+               tags: null !== (Ys = (0, iq.g)(bs, "lobbyLeaderboardTags")) && void 0 !== Ys ? Ys : null
```

#### 3936. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26614` → after: `L26498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26498) · [Before (L26614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26614)

```diff
-                   killerLifeformType: sF,
+                   killerLifeformType: as,
```

#### 3937. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26621` → after: `L26505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26505) · [Before (L26621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26621)

```diff
-                     lifeformType: sF
+                     lifeformType: as
```

#### 3938. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26634` → after: `L26518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26518) · [Before (L26634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26634)

```diff
-                   withItem: sF
+                   withItem: as
```

#### 3939. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26639` → after: `L26523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26523) · [Before (L26639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26639)

```diff
-                   withItem: sF,
+                   withItem: as,
```

#### 3940. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26648` → after: `L26532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26532) · [Before (L26648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26648)

```diff
-         chatReceived: (0, rc.n)((function(FF) {
+         chatReceived: (0, dM.l)((function(ss) {
```

#### 3941. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26650-L26651` → after: `L26534-L26535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26534-L26535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26534-L26535) · [Before (L26650-L26651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26650-L26651)

```diff
-           const KF = (0, DF.d)(),
-             sF = KF.getRawEntityName(FF);
+           const Ps = (0, Ss.e)(),
+             as = Ps.getRawEntityName(ss);
```

#### 3942. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26654-L26656` → after: `L26538-L26540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26538-L26540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26538-L26540) · [Before (L26654-L26656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26654-L26656)

```diff
-             name: null !== sF && void 0 !== sF ? sF : null,
-             local: sF === KF.getRawEntityName((0, DF.h)().lN),
-             profileEffect: null !== (cF = null === (IF = YI.d[FF]) || void 0 === IF ? void 0 : IF.profileEffect) && void 0 !== cF ? cF : null
+             name: null !== as && void 0 !== as ? as : null,
+             local: as === Ps.getRawEntityName((0, Ss.h)().iN),
+             profileEffect: null !== (Ms = null === (qs = Jq.e[ss]) || void 0 === qs ? void 0 : qs.profileEffect) && void 0 !== Ms ? Ms : null
```

#### 3943. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26659` → after: `L26543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26543) · [Before (L26659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26659)

```diff
-         chatRemoved: rc.q
+         chatRemoved: dM.n
```

#### 3944. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26661-L26662` → after: `L26545-L26546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26545-L26546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26545-L26546) · [Before (L26661-L26662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26661-L26662)

```diff
-     var RI = IF(41499),
-       pI = IF(36492);
+     var Qq = qs(41539),
+       Wq = qs(36469);
```

#### 3945. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26666` → after: `L26550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26550) · [Before (L26666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26666)

```diff
-           (0, aF.sendColyMessage)(uF.Kj, FF)
+           (0, ns.sendColyMessage)(bs.yj, ss)
```

#### 3946. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26676` → after: `L26560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26560) · [Before (L26676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26676)

```diff
-           (0, aF.sendColyMessage)(uF.Vh, {
+           (0, ns.sendColyMessage)(bs.Ch, {
```

#### 3947. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26679` → after: `L26563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26563) · [Before (L26679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26679)

```diff
-             shopVersion: Sc.b.get("_shopVersion"),
+             shopVersion: GM.d.get("_shopVersion"),
```

#### 3948. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26689` → after: `L26573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26573) · [Before (L26689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26689)

```diff
-           const cF = (0, RI.m)(pI.d, {
+           const Ms = (0, Qq.k)(Wq.b, {
```

#### 3949. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26692` → after: `L26576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26576) · [Before (L26692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26692)

```diff
-           cF && (0, aF.sendColyMessage)(uF.yh, cF)
+           Ms && (0, ns.sendColyMessage)(bs.dh, Ms)
```

#### 3950. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26697-L26701` → after: `L26581-L26585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26581-L26585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26581-L26585) · [Before (L26697-L26701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26697-L26701)

```diff
-     function MI(FF, cF, IF, KF, sF) {
-       (0, aF.sendColyMessage)(uF.tk, {
-         GG: FF,
-         kG: cF,
-         QG: IF,
+     function cq(ss, Ms, qs, Ps, as) {
+       (0, ns.sendColyMessage)(bs.ek, {
+         Rz: ss,
+         yz: Ms,
+         Cz: qs,
```

#### 3951. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26703` → after: `L26587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26587) · [Before (L26703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26703)

```diff
-         kb: sF
+         Yv: as
```

#### 3952. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26709` → after: `L26593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26593) · [Before (L26709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26709)

```diff
-           FG: cF,
+           pz: Ms,
```

#### 3953. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26718` → after: `L26602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26602) · [Before (L26718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26718)

```diff
-           return mF.k.YG("chat", FF), !1
+           return es.l.ez("chat", ss), !1
```

#### 3954. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26721-L26723` → after: `L26605-L26607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26605-L26607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26605-L26607) · [Before (L26721-L26723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26721-L26723)

```diff
-           (0, aF.sendColyMessage)(uF.Cg, {
-             FG: FF,
-             cG: cF
+           (0, ns.sendColyMessage)(bs.ig, {
+             pz: ss,
+             Kz: Ms
```

#### 3955. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26729-L26730` → after: `L26613-L26614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26613-L26614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26613-L26614) · [Before (L26729-L26730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26729-L26730)

```diff
-         cF = FF, (0, aF.sendColyMessage)(uF.Qh, {
-           cb: cF
+         Ms = ss, (0, ns.sendColyMessage)(bs.vh, {
+           Ng: Ms
```

#### 3956. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26738` → after: `L26622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26622) · [Before (L26738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26738)

```diff
-           policy: sF,
+           policy: as,
```

#### 3957. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26741` → after: `L26625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26625) · [Before (L26741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26741)

```diff
-         MI(cF, IF, KF, sF, AF)
+         cq(Ms, qs, Ps, as, Ys)
```

#### 3958. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26753` → after: `L26637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26637) · [Before (L26753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26753)

```diff
-           (0, aF.sendColyMessage)(uF.xj, FF)
+           (0, ns.sendColyMessage)(bs.lj, ss)
```

#### 3959. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26763` → after: `L26647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26647) · [Before (L26763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26763)

```diff
-           (0, aF.sendColyMessage)("customGame" === FF ? uF.oh : uF.mi, {
+           (0, ns.sendColyMessage)("customGame" === ss ? bs.Og : bs._h, {
```

#### 3960. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26765` → after: `L26649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26649) · [Before (L26765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26765)

```diff
-             kb: IF
+             Yv: qs
```

#### 3961. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26771-L26772` → after: `L26655-L26656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26655-L26656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26655-L26656) · [Before (L26771-L26772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26771-L26772)

```diff
-           (0, aF.sendColyMessage)(uF.Ki, {
-             Mi: FF
+           (0, ns.sendColyMessage)(bs.xi, {
+             ig: ss
```

#### 3962. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26778` → after: `L26662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26662) · [Before (L26778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26778)

```diff
-           (0, aF.sendColyMessage)(uF.nk, FF)
+           (0, ns.sendColyMessage)(bs.Xj, ss)
```

#### 3963. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26782-L26783` → after: `L26666-L26667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26666-L26667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26666-L26667) · [Before (L26782-L26783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26782-L26783)

```diff
-     var DI = IF(42851),
-       LI = IF(3751);
+     var pq = qs(42913),
+       Hq = qs(3811);
```

#### 3964. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26789-L26790` → after: `L26673-L26674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26673-L26674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26673-L26674) · [Before (L26789-L26790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26789-L26790)

```diff
-           Ni: KF,
-           textSize: sF
+           Ag: Ps,
+           textSize: as
```

#### 3965. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26793-L26797` → after: `L26677-L26681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26677-L26681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26677-L26681) · [Before (L26793-L26797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26793-L26797)

```diff
-           (0, aF.sendColyMessage)(uF.kk, {
-             Zi: FF,
-             ji: cF,
-             Ni: IF,
-             wi: KF
+           (0, ns.sendColyMessage)(bs.Tj, {
+             Tg: ss,
+             lg: Ms,
+             Ag: qs,
+             fg: Ps
```

#### 3966. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26799` → after: `L26683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26683) · [Before (L26799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26799)

```diff
-         }(cF, IF, KF, sF)
+         }(Ms, qs, Ps, as)
```

#### 3967. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26807-L26811` → after: `L26691-L26695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26691-L26695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26691-L26695) · [Before (L26807-L26811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26807-L26811)

```diff
-         var sF, AF, iF;
-         sF = cF, AF = IF, iF = KF, (0, aF.sendColyMessage)(uF.mk, {
-           Ai: sF,
-           ui: AF,
-           ii: iF
+         var as, Ys, gs;
+         as = Ms, Ys = qs, gs = Ps, (0, ns.sendColyMessage)(bs.Uj, {
+           sg: as,
+           Mg: Ys,
+           qg: gs
```

#### 3968. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26816` → after: `L26700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26700) · [Before (L26816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26816)

```diff
-           (0, aF.sendColyMessage)(uF.pk, FF)
+           (0, ns.sendColyMessage)(bs.$j, ss)
```

#### 3969. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26824-L26827` → after: `L26708-L26711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26708-L26711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26708-L26711) · [Before (L26824-L26827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26824-L26827)

```diff
-         var KF, sF;
-         KF = cF, sF = (0, DI.b)(IF), (0, aF.sendColyMessage)(uF.Gj, {
-           Ur: sF,
-           Hr: KF
+         var Ps, as;
+         Ps = Ms, as = (0, pq.d)(qs), (0, ns.sendColyMessage)(bs.xj, {
+           Jz: as,
+           Oz: Ps
```

#### 3970. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26832` → after: `L26716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26716) · [Before (L26832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26832)

```diff
-           (0, aF.sendColyMessage)(uF.$g, FF, (0, LI.e)(FF))
+           (0, ns.sendColyMessage)(bs.Bg, ss, (0, Hq.c)(ss))
```

#### 3971. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26836-L26839` → after: `L26720-L26723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26720-L26723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26720-L26723) · [Before (L26836-L26839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26836-L26839)

```diff
-     var xI = IF(40662),
-       aI = IF(40771),
-       qI = IF(42110),
-       PI = IF(41009);
+     var nq = qs(40707),
+       Iq = qs(40821),
+       kq = qs(42191),
+       xq = qs(41062);
```

#### 3972. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26842` → after: `L26726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26726) · [Before (L26842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26842)

```diff
-       var KF, sF;
+       var Ps, as;
```

#### 3973. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26844` → after: `L26728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26728) · [Before (L26844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26844)

```diff
-         bB: AF,
+         mO: Ys,
```

#### 3974. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26846-L26847` → after: `L26730-L26731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26730-L26731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26730-L26731) · [Before (L26846-L26847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26846-L26847)

```diff
-       } = FF.UG, iF = FF.UG.lAF(), bF = cF * (null !== (KF = null === iF || void 0 === iF ? void 0 : iF.renderWidth) && void 0 !== KF ? KF : uF.getRenderWidth()), oF = IF * (null !== (sF = null === iF || void 0 === iF ? void 0 : iF.renderHeight) && void 0 !== sF ? sF : uF.getRend … [truncated]
-       return iF ? (0, PI.d)(iF, bF, oF) : AF.createPickingRay(bF, oF, null, null)
+       } = ss.OX, gs = ss.OX.Fbs(), vs = Ms * (null !== (Ps = null === gs || void 0 === gs ? void 0 : gs.renderWidth) && void 0 !== Ps ? Ps : bs.getRenderWidth()), Fs = qs * (null !== (as = null === gs || void 0 === gs ? void 0 : gs.renderHeight) && void 0 !== as ? as : bs.getRend … [truncated]
+       return gs ? (0, xq.i)(gs, vs, Fs) : Ys.createPickingRay(vs, Fs, null, null)
```

#### 3975. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26849-L26850` → after: `L26733-L26734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26733-L26734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26733-L26734) · [Before (L26849-L26850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26849-L26850)

```diff
-     var dI = IF(41064),
-       XI = IF(42853);
+     var Tq = qs(41141),
+       lq = qs(42919);
```

#### 3976. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26852` → after: `L26736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26736) · [Before (L26852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26852)

```diff
-         fullInventory: (0, ZF.l)((function() {
+         fullInventory: (0, Ns.p)((function() {
```

#### 3977. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26854-L26856` → after: `L26738-L26740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26738-L26740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26738-L26740) · [Before (L26854-L26856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26854-L26856)

```diff
-         }), ["playerInventoryComponentChanged"], (0, ZF.j)("useInventory", "useFullInventory")),
-         freeCamera: (0, ZF.l)((function() {
-           const FF = (0, DF.d)().client.freeCameraController;
+         }), ["playerInventoryComponentChanged"], (0, Ns.l)("useInventory", "useFullInventory")),
+         freeCamera: (0, Ns.p)((function() {
+           const ss = (0, Ss.e)().client.freeCameraController;
```

#### 3978. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26866` → after: `L26750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26750) · [Before (L26866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26866)

```diff
-           return FF.dD.VV(FF.lN)
+           return ss.pE.wG(ss.iN)
```

#### 3979. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26870` → after: `L26754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26754) · [Before (L26870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26870)

```diff
-           return null !== (FF = null === (cF = (0, DF.h)().fKF) || void 0 === cF ? void 0 : cF.position) && void 0 !== FF ? FF : null
+           return null !== (ss = null === (Ms = (0, Ss.h)().yPs) || void 0 === Ms ? void 0 : Ms.position) && void 0 !== ss ? ss : null
```

#### 3980. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26879` → after: `L26763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26763) · [Before (L26879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26879)

```diff
-               origin: sF,
+               origin: as,
```

#### 3981. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26882-L26883` → after: `L26766-L26767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26766-L26767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26766-L26767) · [Before (L26882-L26883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26882-L26883)

```diff
-             uF = [sF.x, sF.y, sF.z];
-           (0, DF.d)().gFF(uF, uF);
+             bs = [as.x, as.y, as.z];
+           (0, Ss.e)().FMs(bs, bs);
```

#### 3982. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26887` → after: `L26771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26771) · [Before (L26887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26887)

```diff
-           return (0, XI.g)(((FF, cF, IF) => (iF = KF.NG.AFF(FF, cF, IF), 0 !== iF)), uF, [AF.x, AF.y, AF.z], XI.c, bF, oF) ? {
+           return (0, lq.e)(((ss, Ms, qs) => (gs = Ps.ZX.Xss(ss, Ms, qs), 0 !== gs)), bs, [Ys.x, Ys.y, Ys.z], lq.b, vs, Fs) ? {
```

#### 3983. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26890` → after: `L26774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26774) · [Before (L26890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26890)

```diff
-             name: (0, sc.f)(iF)
+             name: (0, bM.g)(gs)
```

#### 3984. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26896-L26899` → after: `L26780-L26783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26780-L26783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26780-L26783) · [Before (L26896-L26899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26896-L26899)

```diff
-             dD: sF,
-             lN: AF
-           } = (0, DF.h)(), uF = null === (FF = sF.RsF(AF)) || void 0 === FF ? void 0 : FF.selectedItem;
-           return null !== uF && void 0 !== uF && null !== (cF = uF.attributes) && void 0 !== cF && null !== (IF = cF.customAttributes) && void 0 !== IF && null !== (KF = IF.enchantments) && void 0 !== KF && KF.Momentum ? sF.msF(AF).fistItem.readMomentumBar() : 0
+             pE: as,
+             iN: Ys
+           } = (0, Ss.h)(), bs = null === (ss = as.ras(Ys)) || void 0 === ss ? void 0 : ss.selectedItem;
+           return null !== bs && void 0 !== bs && null !== (Ms = bs.attributes) && void 0 !== Ms && null !== (qs = Ms.customAttributes) && void 0 !== qs && null !== (Ps = qs.enchantments) && void 0 !== Ps && Ps.Momentum ? as.iYs(Ys).fistItem.readMomentumBar() : 0
```

#### 3985. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26901-L26902` → after: `L26785-L26786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26785-L26786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26785-L26786) · [Before (L26901-L26902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26901-L26902)

```diff
-         screenPos: FF => (0, dI.i)((0, DF.h)(), FF),
-         cameraZoom: () => (0, DF.d)().client.cameraController.getZoomDistance(),
+         screenPos: ss => (0, Tq.g)((0, Ss.h)(), ss),
+         cameraZoom: () => (0, Ss.e)().client.cameraController.getZoomDistance(),
```

#### 3986. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26905` → after: `L26789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26789) · [Before (L26905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26905)

```diff
-           return (0, DF.d)().client.freeCameraController.isEnabled() ? FF.dD.VV(FF.camera.RFF) : null
+           return (0, Ss.e)().client.freeCameraController.isEnabled() ? ss.pE.wG(ss.camera.Kss) : null
```

#### 3987. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26909-L26910` → after: `L26793-L26794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26793-L26794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26793-L26794) · [Before (L26909-L26910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26909-L26910)

```diff
-             cF = FF.dD.P_(FF.lN);
-           if (!cF || FF.dD.csF(FF.lN)._flying) return !1;
+             Ms = ss.pE.j_(ss.iN);
+           if (!Ms || ss.pE.Zas(ss.iN)._flying) return !1;
```

#### 3988. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26914` → after: `L26798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26798) · [Before (L26914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26914)

```diff
-           } = FF.dD.fFF(FF.lN), sF = {
+           } = ss.pE.Iss(ss.iN), as = {
```

#### 3989. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26916` → after: `L26800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26800) · [Before (L26916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26916)

```diff
-             TB: cF.TB,
+             WJ: Ms.WJ,
```

#### 3990. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26919` → after: `L26803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26803) · [Before (L26919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26919)

```diff
-           return (0, aI.e)(sF, (0, aI.c)(FF))
+           return (0, Iq.h)(as, (0, Iq.e)(ss))
```

#### 3991. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26923` → after: `L26807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26807) · [Before (L26923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26923)

```diff
-           return (0, xI.i)(FF, FF.lN, !1).map((FF => (0, sc.f)(FF)))
+           return (0, nq.c)(ss, ss.iN, !1).map((ss => (0, bM.g)(ss)))
```

#### 3992. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26928` → after: `L26812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26812) · [Before (L26928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26928)

```diff
-           (0, DF.d)().client.cameraController.setCameraZoom(FF)
+           (0, Ss.e)().client.cameraController.setCameraZoom(ss)
```

#### 3993. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26931` → after: `L26815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26815) · [Before (L26931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26931)

```diff
-           (0, DF.d)().client.freeCameraController.setMovesFly(FF)
+           (0, Ss.e)().client.freeCameraController.setMovesFly(ss)
```

#### 3994. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26934` → after: `L26818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26818) · [Before (L26934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26934)

```diff
-           (0, DF.h)().xKF(FF && {
+           (0, Ss.h)().VPs(ss && {
```

#### 3995. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26940` → after: `L26824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26824) · [Before (L26940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26940)

```diff
-     var OI = IF(42859);
+     var yq = qs(42924);
```

#### 3996. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26944` → after: `L26828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26828) · [Before (L26944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26944)

```diff
-         cF = (0, DF.d)();
+         Ms = (0, Ss.e)();
```

#### 3997. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26948` → after: `L26832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26832) · [Before (L26948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26948)

```diff
-           const IF = null === (cF = FF.dD.fFF(FF.lN)) || void 0 === cF ? void 0 : cF.position;
+           const qs = null === (Ms = ss.pE.Iss(ss.iN)) || void 0 === Ms ? void 0 : Ms.position;
```

#### 3998. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26952-L26953` → after: `L26836-L26837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26836-L26837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26836-L26837) · [Before (L26952-L26953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26952-L26953)

```diff
-           const IF = FF.NG.HAF(cF[0], cF[1], cF[2]);
-           return IF && IF.x === cF[0] && IF.y === cF[1] && IF.z === cF[2] ? (FF, KF, sF) => IF.get(FF - cF[0], KF - cF[1], sF - cF[2]) : null
+           const qs = ss.ZX.zbs(Ms[0], Ms[1], Ms[2]);
+           return qs && qs.x === Ms[0] && qs.y === Ms[1] && qs.z === Ms[2] ? (ss, Ps, as) => qs.get(ss - Ms[0], Ps - Ms[1], as - Ms[2]) : null
```

#### 3999. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26955` → after: `L26839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26839) · [Before (L26955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26955)

```diff
-         blockName: FF => (0, sc.f)(FF),
+         blockName: ss => (0, bM.g)(ss),
```

#### 4000. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26958` → after: `L26842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26842) · [Before (L26958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26958)

```diff
-           const KF = FF.dD.psF(FF.lN);
+           const Ps = ss.pE.jas(ss.iN);
```

#### 4001. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26960` → after: `L26844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26844) · [Before (L26960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26960)

```diff
-             slots: (null !== (cF = null === KF || void 0 === KF ? void 0 : KF.items) && void 0 !== cF ? cF : []).map((FF => FF ? {
+             slots: (null !== (Ms = null === Ps || void 0 === Ps ? void 0 : Ps.items) && void 0 !== Ms ? Ms : []).map((ss => ss ? {
```

#### 4002. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26964` → after: `L26848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26848) · [Before (L26964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26964)

```diff
-             heldSlot: null !== (IF = null === KF || void 0 === KF ? void 0 : KF.getSelectedSlotIndex()) && void 0 !== IF ? IF : 0
+             heldSlot: null !== (qs = null === Ps || void 0 === Ps ? void 0 : Ps.getSelectedSlotIndex()) && void 0 !== qs ? qs : 0
```

#### 4003. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26971-L26972` → after: `L26855-L26856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26855-L26856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26855-L26856) · [Before (L26971-L26972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26971-L26972)

```diff
-             var sF, AF;
-             if (String(uF) === String(FF.lN) || uF === FF.yN) continue;
+             var as, Ys;
+             if (String(bs) === String(ss.iN) || bs === ss.oN) continue;
```

#### 4004. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26974` → after: `L26858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26858) · [Before (L26974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26974)

```diff
-               bF = null === (sF = FF.dD.fFF(uF)) || void 0 === sF ? void 0 : sF.position;
+               vs = null === (as = ss.pE.Iss(bs)) || void 0 === as ? void 0 : as.position;
```

#### 4005. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26978-L26979` → after: `L26862-L26863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26862-L26863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26862-L26863) · [Before (L26978-L26979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26978-L26979)

```diff
-               kind: "Player" === oF ? "player" : "Player" === iF ? null !== oF && void 0 !== oF ? oF : "NPC" : iF,
-               name: null !== (AF = cF.getRawEntityName(uF)) && void 0 !== AF ? AF : null,
+               kind: "Player" === Fs ? "player" : "Player" === gs ? null !== Fs && void 0 !== Fs ? Fs : "NPC" : gs,
+               name: null !== (Ys = Ms.getRawEntityName(bs)) && void 0 !== Ys ? Ys : null,
```

#### 4006. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26987` → after: `L26871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26871) · [Before (L26987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26987)

```diff
-           for (const KF of cF.client.iterateItemIds()) FF.dD.lKF(KF, "itemState") && IF++;
+           for (const Ps of Ms.client.iterateItemIds()) ss.pE.Pas(Ps, "itemState") && qs++;
```

#### 4007. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26993-L26994` → after: `L26877-L26878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26877-L26878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26877-L26878) · [Before (L26993-L26994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26993-L26994)

```diff
-       worldCodeAiChunk: FF => Promise.resolve((0, OI.c)(UI(), FF)),
-       worldCodeAiGameState: () => Promise.resolve((0, OI.g)(UI()))
+       worldCodeAiChunk: ss => Promise.resolve((0, yq.b)(Cq(), ss)),
+       worldCodeAiGameState: () => Promise.resolve((0, yq.f)(Cq()))
```

#### 4008. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L26996-L26999` → after: `L26880-L26883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26880-L26883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26880-L26883) · [Before (L26996-L26999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L26996-L26999)

```diff
-     var mI = IF(36628),
-       nI = IF(10967),
-       ZI = IF(39950),
-       jI = IF(39967);
+     var hq = qs(36582),
+       Nq = qs(10933),
+       uq = qs(39937),
+       Vq = qs(39956);
```

#### 4009. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27007-L27010` → after: `L26891-L26894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26891-L26894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26891-L26894) · [Before (L27007-L27010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27007-L27010)

```diff
-         } catch (sF) {
-           throw sF instanceof jI.g && sF.older ? new Error(nI.b.replayTooOld.text, {
-             cause: sF
-           }) : sF
+         } catch (as) {
+           throw as instanceof Vq.g && as.older ? new Error(Nq.b.replayTooOld.text, {
+             cause: as
+           }) : as
```

#### 4010. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27019` → after: `L26903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26903) · [Before (L27019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27019)

```diff
-         return null === FF ? null : (0, ZI.g)(FF)
+         return null === ss ? null : (0, uq.e)(ss)
```

#### 4011. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27023` → after: `L26907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26907) · [Before (L27023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27023)

```diff
-         return null !== (FF = null === (cF = this.replayer()) || void 0 === cF ? void 0 : cF.getFileHandle()) && void 0 !== FF ? FF : null
+         return null !== (ss = null === (Ms = this.replayer()) || void 0 === Ms ? void 0 : Ms.getFileHandle()) && void 0 !== ss ? ss : null
```

#### 4012. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27032` → after: `L26916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26916) · [Before (L27032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27032)

```diff
-         return null !== (FF = null === (cF = this.replayer()) || void 0 === cF ? void 0 : cF.getRecording()) && void 0 !== FF ? FF : null
+         return null !== (ss = null === (Ms = this.replayer()) || void 0 === Ms ? void 0 : Ms.getRecording()) && void 0 !== ss ? ss : null
```

#### 4013. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27036` → after: `L26920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26920) · [Before (L27036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27036)

```diff
-         return null === (FF = (0, DF.d)().client) || void 0 === FF ? void 0 : FF.gameReplayer
+         return null === (ss = (0, Ss.e)().client) || void 0 === ss ? void 0 : ss.gameReplayer
```

#### 4014. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27039-L27041` → after: `L26923-L26925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26923-L26925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26923-L26925) · [Before (L27039-L27041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27039-L27041)

```diff
-     var wI = IF(2320);
-     var EI = IF(42089),
-       gI = IF(39515);
+     var rq = qs(2395);
+     var jq = qs(42175),
+       mq = qs(39474);
```

#### 4015. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27046` → after: `L26930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26930) · [Before (L27046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27046)

```diff
-       return null === (FF = (0, DF.d)()) || void 0 === FF || null === (cF = FF.client) || void 0 === cF ? void 0 : cF.gameReplayer
+       return null === (ss = (0, Ss.e)()) || void 0 === ss || null === (Ms = ss.client) || void 0 === Ms ? void 0 : Ms.gameReplayer
```

#### 4016. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27051` → after: `L26935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26935) · [Before (L27051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27051)

```diff
-       return null === (FF = (0, DF.d)()) || void 0 === FF || null === (cF = FF.client) || void 0 === cF ? void 0 : cF.gameRecorder
+       return null === (ss = (0, Ss.e)()) || void 0 === ss || null === (Ms = ss.client) || void 0 === Ms ? void 0 : Ms.gameRecorder
```

#### 4017. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27085-L27086` → after: `L26969-L26970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26969-L26970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26969-L26970) · [Before (L27085-L27086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27085-L27086)

```diff
-                 KF = null !== (cF = null === IF || void 0 === IF ? void 0 : IF.getRecording()) && void 0 !== cF ? cF : null;
-               return IF && null !== KF ? (FF = (0, ZF.p)(FF, {
+                 Ps = null !== (Ms = null === qs || void 0 === qs ? void 0 : qs.getRecording()) && void 0 !== Ms ? Ms : null;
+               return qs && null !== Ps ? (ss = (0, Ns.q)(ss, {
```

#### 4018. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27088` → after: `L26972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26972) · [Before (L27088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27088)

```diff
-                 mG: IF.getLastAppliedTickIndex(),
+                 iX: qs.getLastAppliedTickIndex(),
```

#### 4019. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27090` → after: `L26974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26974) · [Before (L27090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27090)

```diff
-                 KJ: KF.meta.KJ,
+                 uJ: Ps.meta.uJ,
```

#### 4020. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27094` → after: `L26978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26978) · [Before (L27094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27094)

```diff
-                 freecam: (0, DF.d)().client.freeCameraController.isEnabled()
+                 freecam: (0, Ss.e)().client.freeCameraController.isEnabled()
```

#### 4021. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27107` → after: `L26991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26991) · [Before (L27107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27107)

```diff
-               sF = !1;
+               as = !1;
```

#### 4022. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27111` → after: `L26995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R26995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L26995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L26995) · [Before (L27111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27111)

```diff
-                 bF = null !== (AF = null === iF || void 0 === iF || null === (uF = iF.getRecording()) || void 0 === uF ? void 0 : uF.editState) && void 0 !== AF ? AF : null;
+                 vs = null !== (Ys = null === gs || void 0 === gs || null === (bs = gs.getRecording()) || void 0 === bs ? void 0 : bs.editState) && void 0 !== Ys ? Ys : null;
```

#### 4023. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27116` → after: `L27000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27000) · [Before (L27116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27116)

```diff
-               return null !== FF && bF === cF && oF === IF && rF === KF && GF === sF || (cF = bF, IF = oF, KF = rF, sF = GF, FF = (0, ZF.p)(FF, {
+               return null !== ss && vs === Ms && Fs === qs && zs === Ps && Xs === as || (Ms = vs, qs = Fs, Ps = zs, as = Xs, ss = (0, Ns.q)(ss, {
```

#### 4024. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27130` → after: `L27014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27014) · [Before (L27130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27130)

```diff
-             let FF = nF.e;
+             let ss = hs.c;
```

#### 4025. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27133-L27138` → after: `L27017-L27022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27017-L27022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27017-L27022) · [Before (L27133-L27138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27133-L27138)

```diff
-               const sF = FK(),
-                 AF = null !== (cF = null === sF || void 0 === sF ? void 0 : sF.getIsRecording()) && void 0 !== cF && cF,
-                 uF = null !== (IF = null === sF || void 0 === sF ? void 0 : sF.getIsClipping()) && void 0 !== IF && IF,
-                 iF = null !== (KF = null === sF || void 0 === sF ? void 0 : sF.getHasClipBuffer()) && void 0 !== KF && KF,
-                 bF = sF && AF ? Math.floor(sF.getRecordingDurationSeconds()) : 0;
-               return FF = (0, ZF.p)(FF, {
+               const as = qP(),
+                 Ys = null !== (Ms = null === as || void 0 === as ? void 0 : as.getIsRecording()) && void 0 !== Ms && Ms,
+                 bs = null !== (qs = null === as || void 0 === as ? void 0 : as.getIsClipping()) && void 0 !== qs && qs,
+                 gs = null !== (Ps = null === as || void 0 === as ? void 0 : as.getHasClipBuffer()) && void 0 !== Ps && Ps,
+                 vs = as && Ys ? Math.floor(as.getRecordingDurationSeconds()) : 0;
+               return ss = (0, Ns.q)(ss, {
```

#### 4026. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27150-L27152` → after: `L27034-L27036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27034-L27036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27034-L27036) · [Before (L27150-L27152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27150-L27152)

```diff
-                     const sF = cF(),
-                       AF = sF.recording || sF.clipping && !sF.hasClipBuffer;
-                     AF && null === IF ? IF = (0, oF.S)(KF) : AF || null === IF || (IF(), IF = null), FF(sF)
+                     const as = Ms(),
+                       Ys = as.recording || as.clipping && !as.hasClipBuffer;
+                     Ys && null === qs ? qs = (0, Fs.T)(Ps) : Ys || null === qs || (qs(), qs = null), ss(as)
```

#### 4027. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27154` → after: `L27038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27038) · [Before (L27154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27154)

```diff
-                   sF = ["gameRecorder|setRecording", "gameRecorder|setClipping", "gameRecorder|clipSettingsChanged"].map((FF => (0, mF.o)(FF, KF)));
+                   as = ["gameRecorder|setRecording", "gameRecorder|setClipping", "gameRecorder|clipSettingsChanged"].map((ss => (0, es.o)(ss, Ps)));
```

#### 4028. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27158` → after: `L27042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27042) · [Before (L27158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27158)

```diff
-                   for (const cF of sF) cF()
+                   for (const Ms of as) Ms()
```

#### 4029. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27163` → after: `L27047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27047) · [Before (L27163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27163)

```diff
-           replayVideoExporting: (0, ZF.l)(EI.c, ["replayViewer|videoExportChanged"])
+           replayVideoExporting: (0, Ns.p)(jq.d, ["replayViewer|videoExportChanged"])
```

#### 4030. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27172-L27173` → after: `L27056-L27057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27056-L27057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27056-L27057) · [Before (L27172-L27173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27172-L27173)

```diff
-           replayUiActionRequested: (0, ZF.b)("replayViewer|uiActionRequested"),
-           replayViewerRequested: (0, ZF.b)("replayViewer|requested")
+           replayUiActionRequested: (0, Ns.d)("replayViewer|uiActionRequested"),
+           replayViewerRequested: (0, Ns.d)("replayViewer|requested")
```

#### 4031. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27194` → after: `L27078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27078) · [Before (L27194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27194)

```diff
-             if ((0, EI.c)()) return;
+             if ((0, jq.d)()) return;
```

#### 4032. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27201` → after: `L27085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27085) · [Before (L27201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27201)

```diff
-               mG: IF,
+               iX: qs,
```

#### 4033. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27244` → after: `L27128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27128) · [Before (L27244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27244)

```diff
-               end: sF
+               end: as
```

#### 4034. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27246` → after: `L27130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27130) · [Before (L27246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27246)

```diff
-             return null !== (cF = null === (IF = vI()) || void 0 === IF ? void 0 : IF.cropToRange(KF, sF)) && void 0 !== cF && cF
+             return null !== (Ms = null === (qs = MP()) || void 0 === qs ? void 0 : qs.cropToRange(Ps, as)) && void 0 !== Ms && Ms
```

#### 4035. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27280` → after: `L27164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27164) · [Before (L27280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27280)

```diff
-               mF.k.YG("replayViewer|openChanged", FF)
+               es.l.ez("replayViewer|openChanged", ss)
```

#### 4036. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27290` → after: `L27174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27174) · [Before (L27290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27290)

```diff
-               0 === cF && 0 === IF || (FF.camera.sFF.dx = cF, FF.camera.sFF.dy = IF, FF.camera.BFF = 1, FF.camera.hFF(!0), FF.camera.BFF = 0)
+               0 === Ms && 0 === qs || (ss.camera.zss.dx = Ms, ss.camera.zss.dy = qs, ss.camera.Wss = 1, ss.camera.MMs(!0), ss.camera.Wss = 0)
```

#### 4037. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27294` → after: `L27178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27178) · [Before (L27294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27294)

```diff
-             (0, DF.d)().client.freeCameraController.setAnalogueMove(FF)
+             (0, Ss.e)().client.freeCameraController.setAnalogueMove(ss)
```

#### 4038. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27299` → after: `L27183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27183) · [Before (L27299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27299)

```diff
-               nu: IF
+               fb: qs
```

#### 4039. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27301` → after: `L27185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27185) · [Before (L27301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27301)

```diff
-             (0, DF.d)().client.freeCameraController.handlefreeCamKeyPress(cF, null, IF)
+             (0, Ss.e)().client.freeCameraController.handlefreeCamKeyPress(Ms, null, qs)
```

#### 4040. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27319` → after: `L27203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27203) · [Before (L27319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27319)

```diff
-             } = (0, DF.h)(), IF = cF.VV(), KF = cF.IcF();
+             } = (0, Ss.h)(), qs = Ms.wG(), Ps = Ms.BMs();
```

#### 4041. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27325` → after: `L27209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27209) · [Before (L27325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27325)

```diff
-           leaveGameReloadsPage: () => (0, DF.d)().client.leaveGameReloadsPage()
+           leaveGameReloadsPage: () => (0, Ss.e)().client.leaveGameReloadsPage()
```

#### 4042. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27330` → after: `L27214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27214) · [Before (L27330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27330)

```diff
-     var uK = IF(39484),
+     var vP = qs(39432),
```

#### 4043. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27332-L27341` → after: `L27216-L27225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27216-L27225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27216-L27225) · [Before (L27332-L27341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27332-L27341)

```diff
-       bK = IF(1186),
-       oK = IF(3736),
-       rK = IF(3740),
-       GK = IF(40739),
-       kK = IF(2240),
-       QK = IF(6491),
-       YK = IF(39632),
-       zK = IF(42082),
-       BK = IF(41370),
-       JK = IF(42103);
+       zP = qs(1200),
+       XP = qs(3785),
+       dP = qs(3793),
+       oP = qs(40787),
+       BP = qs(2326),
+       OP = qs(6492),
+       JP = qs(39567),
+       iP = qs(42167),
+       DP = qs(41425),
+       tP = qs(42185);
```

#### 4044. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27346` → after: `L27230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27230) · [Before (L27346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27346)

```diff
-       return null === (FF = cF.dD.msF(cF.lN)) || void 0 === FF ? void 0 : FF.pD
+       return null === (ss = Ms.pE.iYs(Ms.iN)) || void 0 === ss ? void 0 : ss.XE
```

#### 4045. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27351` → after: `L27235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27235) · [Before (L27351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27351)

```diff
-         inputs: sF
+         inputs: as
```

#### 4046. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27353` → after: `L27237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27237) · [Before (L27353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27353)

```diff
-       if (IF) return void(cF ? sF.down : sF.up).emit(FF, IF);
+       if (qs) return void(Ms ? as.down : as.up).emit(ss, qs);
```

#### 4047. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27355` → after: `L27239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27239) · [Before (L27355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27355)

```diff
-       AF ? null === KF || void 0 === KF || KF.OAF() : null === KF || void 0 === KF || KF.UAF(), (0, zK.n)(AF ? xF.b.UpFireSecondary : xF.b.UpFirePrimary), (0, zK.h)(!1)
+       Ys ? null === Ps || void 0 === Ps || Ps.Xbs() : null === Ps || void 0 === Ps || Ps.dbs(), (0, iP.k)(Ys ? Ks.c.UpFireSecondary : Ks.c.UpFirePrimary), (0, iP.f)(!1)
```

#### 4048. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27359-L27361` → after: `L27243-L27245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27243-L27245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27243-L27245) · [Before (L27359-L27361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27359-L27361)

```diff
-       FF === YK.d.Attack ? VK("primary-fire", cF, KF, IF) : FF === YK.d.Use ? VK("alt-fire", cF, KF, IF) : FF === YK.d.Action1 ? (! function(FF) {
-         (0, aF.sendColyMessage)(uF.ek, FF)
-       }(cF), cF && null !== IF && void 0 !== IF && IF.isGun() && IF.reload(Date.now())) : FF === YK.d.Action2 ? cF ? null === IF || void 0 === IF || IF.touchDownSecondary() : null === IF || void 0 === IF || IF.touchUpSecondary() : cF ? null === IF || void 0 === IF || IF.touchDown … [truncated]
+       ss === JP.c.Attack ? ZP("primary-fire", Ms, Ps, qs) : ss === JP.c.Use ? ZP("alt-fire", Ms, Ps, qs) : ss === JP.c.Action1 ? (! function(ss) {
+         (0, ns.sendColyMessage)(bs.Pj, ss)
+       }(Ms), Ms && null !== qs && void 0 !== qs && qs.isGun() && qs.reload(Date.now())) : ss === JP.c.Action2 ? Ms ? null === qs || void 0 === qs || qs.touchDownSecondary() : null === qs || void 0 === qs || qs.touchUpSecondary() : Ms ? null === qs || void 0 === qs || qs.touchDown … [truncated]
```

#### 4049. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27365` → after: `L27249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27249) · [Before (L27365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27365)

```diff
-       (0, zK.n)(xF.b.DownFireSecondary), (0, zK.n)(xF.b.UpFireSecondary)
+       (0, iP.k)(Ks.c.DownFireSecondary), (0, iP.k)(Ks.c.UpFireSecondary)
```

#### 4050. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27369` → after: `L27253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27253) · [Before (L27369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27369)

```diff
-         this.aimAtCentre = FF, this.touchCodes = new Map, this.pressedItems = new Map, this.interactTouches = new Map, this.boostTouches = new Set, this.attackRepeat = new JK.e, this.queuedBoost = null, this.boostCooldownEnd = 0
+         this.aimAtCentre = ss, this.touchCodes = new Map, this.pressedItems = new Map, this.interactTouches = new Map, this.boostTouches = new Set, this.attackRepeat = new tP.c, this.queuedBoost = null, this.boostCooldownEnd = 0
```

#### 4051. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27377-L27378` → after: `L27261-L27262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27261-L27262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27261-L27262) · [Before (L27377-L27378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27377-L27378)

```diff
-       press(FF, cF, IF, KF, sF) {
-         if (cF === YK.d.Interact) return this.interactTouches.set(FF, {
+       press(ss, Ms, qs, Ps, as) {
+         if (Ms === JP.c.Interact) return this.interactTouches.set(ss, {
```

#### 4052. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27380` → after: `L27264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27264) · [Before (L27380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27380)

```diff
-           startY: sF,
+           startY: as,
```

#### 4053. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27382-L27384` → after: `L27266-L27268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27266-L27268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27266-L27268) · [Before (L27382-L27384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27382-L27384)

```diff
-           qte: QK.c.getCurrentState().isActive
-         }), void(0, zK.h)(!0);
-         if (cF === YK.d.Boost) return this.boostTouches.add(FF), void this.boost();
+           qte: OP.d.getCurrentState().isActive
+         }), void(0, iP.f)(!0);
+         if (Ms === JP.c.Boost) return this.boostTouches.add(ss), void this.boost();
```

#### 4054. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27387` → after: `L27271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27271) · [Before (L27387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27387)

```diff
-           this.pressedItems.set(cF, FF), tK(cF, !0, FF, IF), cF === YK.d.Attack && this.attackRepeat.start()
+           this.pressedItems.set(Ms, ss), UP(Ms, !0, ss, qs), Ms === JP.c.Attack && this.attackRepeat.start()
```

#### 4055. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27395-L27396` → after: `L27279-L27280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27279-L27280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27279-L27280) · [Before (L27395-L27396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27395-L27396)

```diff
-         const sF = this.interactTouches.get(FF);
-         return sF ? (this.move(FF, cF, IF), this.interactTouches.delete(FF), (0, zK.h)(!1), sF.qte || sF.dragged || this.interact(), !0) : this.release(FF, KF)
+         const as = this.interactTouches.get(ss);
+         return as ? (this.move(ss, Ms, qs), this.interactTouches.delete(ss), (0, iP.f)(!1), as.qte || as.dragged || this.interact(), !0) : this.release(ss, Ps)
```

#### 4056. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27399` → after: `L27283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27283) · [Before (L27399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27399)

```diff
-         if (this.interactTouches.delete(FF) || this.boostTouches.delete(FF)) return (0, zK.h)(!1), !0;
+         if (this.interactTouches.delete(ss) || this.boostTouches.delete(ss)) return (0, iP.f)(!1), !0;
```

#### 4057. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27405` → after: `L27289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27289) · [Before (L27405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27405)

```diff
-         return IF === YK.d.Attack && this.attackRepeat.stop(), tK(IF, !1, this.pressedItems.get(IF), cF), this.pressedItems.delete(IF), !0
+         return qs === JP.c.Attack && this.attackRepeat.stop(), UP(qs, !1, this.pressedItems.get(qs), Ms), this.pressedItems.delete(qs), !0
```

#### 4058. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27415-L27416` → after: `L27299-L27300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27299-L27300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27299-L27300) · [Before (L27415-L27416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27415-L27416)

```diff
-         const cF = QK.c.getCurrentState().isActive;
-         (0, zK.h)(!0);
+         const Ms = OP.d.getCurrentState().isActive;
+         (0, iP.f)(!0);
```

#### 4059. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27418-L27421` → after: `L27302-L27305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27302-L27305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27302-L27305) · [Before (L27418-L27421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27418-L27421)

```diff
-         if (cF || 0 === (0, oc.b)(IF)) return;
-         const KF = IF.dD.csF(IF.lN),
-           sF = KF.gliderFuelCooldownEnd;
-         (0, oc.c)(KF) > 0 && (sF === this.boostCooldownEnd || sF === (null === (FF = this.queuedBoost) || void 0 === FF ? void 0 : FF.cooldownEnd)) || (this.dropQueuedBoost(), this.boostOnceCooled(KF))
+         if (Ms || 0 === (0, XM.d)(qs)) return;
+         const Ps = qs.pE.Zas(qs.iN),
+           as = Ps.gliderFuelCooldownEnd;
+         (0, XM.f)(Ps) > 0 && (as === this.boostCooldownEnd || as === (null === (ss = this.queuedBoost) || void 0 === ss ? void 0 : ss.cooldownEnd)) || (this.dropQueuedBoost(), this.boostOnceCooled(Ps))
```

#### 4060. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27424` → after: `L27308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27308) · [Before (L27424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27424)

```diff
-         if ((0, oc.c)(FF) <= 0) return function() {
+         if ((0, XM.f)(ss) <= 0) return function() {
```

#### 4061. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27432-L27434` → after: `L27316-L27318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27316-L27318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27316-L27318) · [Before (L27432-L27434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27432-L27434)

```diff
-               IF = FF.dD.csF(FF.lN);
-             0 !== (0, oc.b)(FF) && IF.gliderFuelCooldownEnd === cF && (this.aimAtCentre(), this.boostOnceCooled(IF))
-           }), (0, oc.c)(FF));
+               qs = ss.pE.Zas(ss.iN);
+             0 !== (0, XM.d)(ss) && qs.gliderFuelCooldownEnd === Ms && (this.aimAtCentre(), this.boostOnceCooled(qs))
+           }), (0, XM.f)(ss));
```

#### 4062. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27445-L27446` → after: `L27329-L27330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27329-L27330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27329-L27330) · [Before (L27445-L27446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27445-L27446)

```diff
-     var fK = IF(39611);
-     var MK = IF(10878);
+     var EP = qs(39556);
+     var cP = qs(10833);
```

#### 4063. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27456` → after: `L27340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27340) · [Before (L27456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27456)

```diff
-       (0, rK.p)(TK), eK ??= mF.k.HJ("leaveGame", (() => {
+       (0, dP.n)(LP), SP ??= es.l.pD("leaveGame", (() => {
```

#### 4064. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27459-L27460` → after: `L27343-L27344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27343-L27344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27343-L27344) · [Before (L27459-L27460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27459-L27460)

```diff
-             eK && (mF.k.unsubscribe(eK), eK = null);
-             DK = !1, dK(!1), UK(!1), (0, rK.p)(null)
+             SP && (es.l.unsubscribe(SP), SP = null);
+             pP = !1, TP(!1), CP(!1), (0, dP.n)(null)
```

#### 4065. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27464-L27466` → after: `L27348-L27350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27348-L27350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27348-L27350) · [Before (L27464-L27466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27464-L27466)

```diff
-     const TK = (FF, cF, IF, KF, sF) => {
-       if (FF === oK.h.UiCapture && 0 !== (cF & oK.x.TouchControls) && (DK = 0 !== (sF & oK.x.TouchControls)), FF === oK.h.UiCapture && 0 !== (cF & oK.x.ScreenshotMode) && dK(0 !== (sF & oK.x.ScreenshotMode)), UK(DK), OK()) switch (FF) {
-         case oK.h.Joystick:
+     const LP = (ss, Ms, qs, Ps, as) => {
+       if (ss === XP.f.UiCapture && 0 !== (Ms & XP.t.TouchControls) && (pP = 0 !== (as & XP.t.TouchControls)), ss === XP.f.UiCapture && 0 !== (Ms & XP.t.ScreenshotMode) && TP(0 !== (as & XP.t.ScreenshotMode)), CP(pP), yP()) switch (ss) {
+         case XP.f.Joystick:
```

#### 4066. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27469` → after: `L27353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27353) · [Before (L27469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27469)

```diff
-         case oK.h.TouchButton:
+         case XP.f.TouchButton:
```

#### 4067. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27473` → after: `L27357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27357) · [Before (L27473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27473)

```diff
-             } = JF.c.get("clientEscMenuOptions");
+             } = Ds.d.get("clientEscMenuOptions");
```

#### 4068. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27475` → after: `L27359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27359) · [Before (L27475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27475)

```diff
-               case oK.t.Jump: {
+               case XP.r.Jump: {
```

#### 4069. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27477-L27478` → after: `L27361-L27362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27361-L27362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27361-L27362) · [Before (L27477-L27478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27477-L27478)

```diff
-                 FF.dD.EsF().touchJump = cF, FF.dD.tsF(FF.lN).jumping = cF;
-                 const KF = FF.dD.csF(FF.lN);
+                 ss.pE.QYs().touchJump = Ms, ss.pE.Vas(ss.iN).jumping = Ms;
+                 const Ps = ss.pE.Zas(ss.iN);
```

#### 4070. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27482` → after: `L27366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27366) · [Before (L27482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27482)

```diff
-               case oK.t.Crouch:
+               case XP.r.Crouch:
```

#### 4071. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27484` → after: `L27368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27368) · [Before (L27484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27484)

```diff
-                   const FF = (0, DF.h)().dD.csF((0, DF.h)().lN);
+                   const ss = (0, Ss.h)().pE.Zas((0, Ss.h)().iN);
```

#### 4072. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27488-L27489` → after: `L27372-L27373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27372-L27373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27372-L27373) · [Before (L27488-L27489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27488-L27489)

```diff
-               case oK.t.Pov:
-                 cF && mF.k.YG("SwapCameraZoom");
+               case XP.r.Pov:
+                 Ms && es.l.ez("SwapCameraZoom");
```

#### 4073. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27491` → after: `L27375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27375) · [Before (L27491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27491)

```diff
-               case oK.t.Zoom:
+               case XP.r.Zoom:
```

#### 4074. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27494-L27496` → after: `L27378-L27380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27378-L27380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27378-L27380) · [Before (L27494-L27496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27494-L27496)

```diff
-               case oK.t.Drop:
-               case oK.t.DropStack:
-                 cF && mF.k.YG("DropItemKeyPressed", FF === oK.t.DropStack);
+               case XP.r.Drop:
+               case XP.r.DropStack:
+                 Ms && es.l.ez("DropItemKeyPressed", ss === XP.r.DropStack);
```

#### 4075. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27498-L27499` → after: `L27382-L27383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27382-L27383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27382-L27383) · [Before (L27498-L27499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27498-L27499)

```diff
-               case oK.t.Fly:
-                 cF && ((0, DF.h)().dD.EsF().toggleFly = !0, IF && aK && yK(xK, !1))
+               case XP.r.Fly:
+                 Ms && ((0, Ss.h)().pE.QYs().toggleFly = !0, qs && IP && AP(nP, !1))
```

#### 4076. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27501` → after: `L27385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27385) · [Before (L27501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27501)

```diff
-           }(cF, 0 !== (sF & rK.e))
+           }(Ms, 0 !== (as & dP.c))
```

#### 4077. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27507` → after: `L27391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27391) · [Before (L27507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27507)

```diff
-       FF !== LK && (LK = FF, null === (cF = (0, DF.h)()) || void 0 === cF || cF.qKF(FF))
+       ss !== HP && (HP = ss, null === (Ms = (0, Ss.h)()) || void 0 === Ms || Ms.rPs(ss))
```

#### 4078. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27511-L27512` → after: `L27395-L27396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27395-L27396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27395-L27396) · [Before (L27511-L27512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27511-L27512)

```diff
-       const IF = (0, DF.h)().dD.EsF();
-       IF.joystickHeading = -iK.d.fastATan2(cF, FF), IF.joyStickMoveVec = {
+       const qs = (0, Ss.h)().pE.QYs();
+       qs.joystickHeading = -FP.e.fastATan2(Ms, ss), qs.joyStickMoveVec = {
```

#### 4079. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27525` → after: `L27409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27409) · [Before (L27525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27525)

```diff
-       FF.dD.EsF().touchCrouch = cF, FF.dD.tsF(FF.lN).setCrouching(cF), (0, GK.updateTouchMoveSpeed)(FF)
+       ss.pE.QYs().touchCrouch = Ms, ss.pE.Vas(ss.iN).setCrouching(Ms), (0, oP.updateTouchMoveSpeed)(ss)
```

#### 4080. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27529` → after: `L27413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27413) · [Before (L27529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27529)

```diff
-       FF !== qK && (qK = FF, (0, DF.d)().client.cameraController.setZoomKeyHeld("touch", FF))
+       ss !== kP && (kP = ss, (0, Ss.e)().client.cameraController.setZoomKeyHeld("touch", ss))
```

#### 4081. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27539-L27540` → after: `L27423-L27424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27423-L27424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27423-L27424) · [Before (L27539-L27540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27539-L27540)

```diff
-       yF.i.setMultiplierType(yF.e, (0, bK.B)(JF.c.get("clientEscMenuOptions")));
-       const cF = (0, DF.h)().dD.EsF();
+       ls.d.setMultiplierType(ls.b, (0, zP.G)(Ds.d.get("clientEscMenuOptions")));
+       const Ms = (0, Ss.h)().pE.QYs();
```

#### 4082. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27544-L27547` → after: `L27428-L27431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27428-L27431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27428-L27431) · [Before (L27544-L27547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27544-L27547)

```diff
-           IF = () => (0, DF.d)().client.scriptedCameraController,
-           KF = () => !bc.e.aimsFromBody(cF) || IF().aimsAtCursor,
-           sF = () => {
-             cF.LJ = (0, DF.d)().getBlockReach(cF.lN), bc.e.aimsFromBody(cF) || (cF.OKF = null, cF.UKF = null)
+           qs = () => (0, Ss.e)().client.scriptedCameraController,
+           Ps = () => !zM.c.aimsFromBody(Ms) || qs().aimsAtCursor,
+           as = () => {
+             Ms.Ji = (0, Ss.e)().getBlockReach(Ms.iN), zM.c.aimsFromBody(Ms) || (Ms.Yas = null, Ms.vas = null)
```

#### 4083. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27550` → after: `L27434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27434) · [Before (L27550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27550)

```diff
-             kF(), sF(), cF.DKF()
+             ds(), as(), Ms.hPs()
```

#### 4084. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27553-L27555` → after: `L27437-L27439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27437-L27439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27437-L27439) · [Before (L27553-L27555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27553-L27555)

```diff
-             const sF = IF();
-             if (sF.aimsAtCursor) return sF.aimAtClientPoint(FF, KF), void cF.DKF();
-             if (bc.e.aimsFromBody(cF)) return;
+             const as = qs();
+             if (as.aimsAtCursor) return as.aimAtClientPoint(ss, Ps), void Ms.hPs();
+             if (zM.c.aimsFromBody(Ms)) return;
```

#### 4085. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27561` → after: `L27445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27445) · [Before (L27561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27561)

```diff
-             cF.OKF = [uF.x, uF.y, uF.z], cF.UKF = [isNaN(iF.x) ? 1 : iF.x, isNaN(iF.y) ? 0 : iF.y, isNaN(iF.z) ? 0 : iF.z];
+             Ms.Yas = [bs.x, bs.y, bs.z], Ms.vas = [isNaN(gs.x) ? 1 : gs.x, isNaN(gs.y) ? 0 : gs.y, isNaN(gs.z) ? 0 : gs.z];
```

#### 4086. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27564-L27568` → after: `L27448-L27452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27448-L27452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27448-L27452) · [Before (L27564-L27568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27564-L27568)

```diff
-             (0, DF.d)().gFF(bF, bF);
-             const rF = (0, DF.d)().getBlockReach(cF.lN),
-               GF = cF.pickBlock(bF, oF, cF.camera.MFF + rF, (FF => 0 !== FF));
-             if (GF && GF.McF && (0, kK.l)((0, DF.d)().getLifeformEyePos(cF.lN, !1), GF.position) < rF) return cF.LJ = cF.camera.MFF + rF, void cF.DKF();
-             cF.LJ = 0
+             (0, Ss.e)().FMs(vs, vs);
+             const zs = (0, Ss.e)().getBlockReach(Ms.iN),
+               Xs = Ms.pickBlock(vs, Fs, Ms.camera.kss + zs, (ss => 0 !== ss));
+             if (Xs && Xs.RMs && (0, BP.k)((0, Ss.e)().getLifeformEyePos(Ms.iN, !1), Xs.position) < zs) return Ms.Ji = Ms.camera.kss + zs, void Ms.hPs();
+             Ms.Ji = 0
```

#### 4087. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27578` → after: `L27462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27462) · [Before (L27578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27578)

```diff
-             GF(), rF && (rF = !1, cF.dD.nsF(cF.lN).UAF())
+             Xs(), zs && (zs = !1, Ms.pE.DYs(Ms.iN).dbs())
```

#### 4088. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27581-L27582` → after: `L27465-L27466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27465-L27466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27465-L27466) · [Before (L27581-L27582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27581-L27582)

```diff
-             var KF, sF;
-             if (bF = FF, IF.qte || AF.nu) return;
+             var Ps, as;
+             if (vs = ss, qs.qte || Ys.fb) return;
```

#### 4089. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27584-L27587` → after: `L27468-L27471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27468-L27471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27468-L27471) · [Before (L27584-L27587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27584-L27587)

```diff
-             const iF = null !== (KF = cF.UKF) && void 0 !== KF ? KF : cF.camera.ccF(),
-               GF = DF.l.localPlayerPickActionHelper.getPickEntityResult(iF);
-             if (!cF.LKF && !GF) return;
-             const kF = null === (sF = cF.LKF) || void 0 === sF ? void 0 : sF.position.join("|");
+             const gs = null !== (Ps = Ms.vas) && void 0 !== Ps ? Ps : Ms.camera.oMs(),
+               Xs = Ss.k.localPlayerPickActionHelper.getPickEntityResult(gs);
+             if (!Ms.NPs && !Xs) return;
+             const ds = null === (as = Ms.NPs) || void 0 === as ? void 0 : as.position.join("|");
```

#### 4090. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27591-L27595` → after: `L27475-L27479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27475-L27479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27475-L27479) · [Before (L27591-L27595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27591-L27595)

```diff
-               const KF = null !== (FF = cF.UKF) && void 0 !== FF ? FF : cF.camera.ccF(),
-                 sF = DF.l.localPlayerPickActionHelper.getPickEntityResult(KF);
-               if (!cF.LKF && !sF) return;
-               const AF = null === (IF = cF.LKF) || void 0 === IF ? void 0 : IF.position.join("|");
-               (kF === AF && kF || GF === sF && GF) && ((0, zK.n)(xF.b.TouchDownLong), cF.dD.nsF(cF.lN).hAF(), rF = !0)
+               const Ps = null !== (ss = Ms.vas) && void 0 !== ss ? ss : Ms.camera.oMs(),
+                 as = Ss.k.localPlayerPickActionHelper.getPickEntityResult(Ps);
+               if (!Ms.NPs && !as) return;
+               const Ys = null === (qs = Ms.NPs) || void 0 === qs ? void 0 : qs.position.join("|");
+               (ds === Ys && ds || Xs === as && Xs) && ((0, iP.k)(Ks.c.TouchDownLong), Ms.pE.DYs(Ms.iN).Obs(), zs = !0)
```

#### 4091. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27599` → after: `L27483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27483) · [Before (L27599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27599)

```diff
-             bF = null, rF = !1, GF(), AF.holds(YK.d.Attack) || AF.holds(YK.d.Use) || (cF.dD.nsF(cF.lN).UAF(), (0, zK.n)(xF.b.UpFirePrimary)), sF()
+             vs = null, zs = !1, Xs(), Ys.holds(JP.c.Attack) || Ys.holds(JP.c.Use) || (Ms.pE.DYs(Ms.iN).dbs(), (0, iP.k)(Ks.c.UpFirePrimary)), as()
```

#### 4092. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27602` → after: `L27486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27486) · [Before (L27602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27602)

```diff
-             AF.release(FF, cF) || iF.delete(FF) && ((0, zK.h)(!1), FF === bF && YF())
+             Ys.release(ss, Ms) || gs.delete(ss) && ((0, iP.f)(!1), ss === vs && Bs())
```

#### 4093. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27627` → after: `L27511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27511) · [Before (L27627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27627)

```diff
-               const GF = YK.g.hitZone(oF, rF);
+               const Xs = JP.h.hitZone(Fs, zs);
```

#### 4094. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27629` → after: `L27513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27513) · [Before (L27629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27629)

```diff
-                 GF.code !== YK.d.Interact && (kF(), sF(), cF.DKF()), AF.press(uF, GF.code, IF, oF, rF);
+                 Xs.code !== JP.c.Interact && (ds(), as(), Ms.hPs()), Ys.press(bs, Xs.code, qs, Fs, zs);
```

#### 4095. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27637` → after: `L27521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27521) · [Before (L27637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27637)

```diff
-                 qte: QK.c.getCurrentState().isActive
+                 qte: OP.d.getCurrentState().isActive
```

#### 4096. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27639` → after: `L27523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27523) · [Before (L27639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27639)

```diff
-               iF.set(uF, YF), (0, zK.h)(!0), null === bF && QF(uF, YF)
+               gs.set(bs, Bs), (0, iP.f)(!0), null === vs && os(bs, Bs)
```

#### 4097. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27647` → after: `L27531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27531) · [Before (L27647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27647)

```diff
-                 clientX: sF,
+                 clientX: as,
```

#### 4098. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27650` → after: `L27534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27534) · [Before (L27650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27650)

```diff
-               AF.move(IF, sF, oF);
+               Ys.move(qs, as, Fs);
```

#### 4099. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27652` → after: `L27536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27536) · [Before (L27652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27652)

```diff
-               rF && (VF(rF, sF, oF), IF === bF && (AF.nu || uF(sF, oF), !KF() && rF.dragged && kF()))
+               zs && (Gs(zs, as, Fs), qs === vs && (Ys.fb || bs(as, Fs), !Ps() && zs.dragged && ds()))
```

#### 4100. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27658` → after: `L27542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27542) · [Before (L27658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27658)

```diff
-                 identifier: sF,
+                 identifier: as,
```

#### 4101. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27662-L27663` → after: `L27546-L27547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27546-L27547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27546-L27547) · [Before (L27662-L27663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27662-L27663)

```diff
-               if (AF.lift(sF, oF, rF, FF)) continue;
-               const GF = iF.get(sF);
+               if (Ys.lift(as, Fs, zs, ss)) continue;
+               const Xs = gs.get(as);
```

#### 4102. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27665-L27666` → after: `L27549-L27550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27549-L27550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27549-L27550) · [Before (L27665-L27666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27665-L27666)

```diff
-               iF.delete(sF), (0, zK.h)(!1), VF(GF, oF, rF);
-               const kF = sF === bF,
+               gs.delete(as), (0, iP.f)(!1), Gs(Xs, Fs, zs);
+               const ds = as === vs,
```

#### 4103. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27668` → after: `L27552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27552) · [Before (L27668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27668)

```diff
-               (QF || kF && !AF.nu) && uF(oF, rF), QF && ((0, zK.n)(xF.b.TouchShort), (0, BK.g)(), cF.dD.nsF(cF.lN).ZAF()), (kF || QF) && YF()
+               (os || ds && !Ys.fb) && bs(Fs, zs), os && ((0, iP.k)(Ks.c.TouchShort), (0, DP.d)(), Ms.pE.DYs(Ms.iN).Dbs()), (ds || os) && Bs()
```

#### 4104. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27682-L27683` → after: `L27566-L27567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27566-L27567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27566-L27567) · [Before (L27682-L27683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27682-L27683)

```diff
-       LK && (0, DF.h)().qKF(!0);
-       const KF = Sc.b.subscribe("canCrouch", (FF => {
+       HP && (0, Ss.h)().rPs(!0);
+       const Ps = GM.d.subscribe("canCrouch", (ss => {
```

#### 4105. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27686` → after: `L27570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27570) · [Before (L27686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27686)

```diff
-         sF = (0, mF.o)(MK.b, (() => {
+         as = (0, es.o)(cP.e, (() => {
```

#### 4106. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27690` → after: `L27574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27574) · [Before (L27690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27690)

```diff
-         IF(), KF(), sF(), XK(0, 0);
+         qs(), Ps(), as(), lP(0, 0);
```

#### 4107. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27692` → after: `L27576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27576) · [Before (L27692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27692)

```diff
-         cF.touchJump = !1, FF.dD.tsF(FF.lN).jumping = !1, yK(!1, !1), HK(!1), cF.isTouchscreen = !1
+         Ms.touchJump = !1, ss.pE.Vas(ss.iN).jumping = !1, AP(!1, !1), RP(!1), Ms.isTouchscreen = !1
```

#### 4108. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27695-L27716` → after: `L27579-L27583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27579-L27583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27579-L27583) · [Before (L27695-L27716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27695-L27716)

```diff
-     var hK, mK;
-     const nK = [2, 0, 1, 8, 3, 54, 186, 7, 5, 196, "d", 255, "length", 30, 145, "e", "undefined", void 0, "b", "c", 199, 63, 6, "fromCodePoint", 12, "push", "a", 80, 132, 19, 9, "g", 91, 122, 46, 8191, 88, 13, 14, 147, 139, 4, "=", ";", " ", 15, 162, 180, 34, 103, 27, 20, "f", "h … [truncated]
- 
-     function ZK(...FF) {
-       return FF[nK[12]] = nK[2], typeof Qs !== nK[16] && Qs ? (new Qs).decode(new Ys(FF[nK[1]])) : typeof zs !== nK[16] && zs ? zs.from(FF[nK[1]]).toString("utf-8") : Vs(FF[nK[1]])
-     }
- 
-     function jK(FF, cF, IF) {
-       if (FF === function(FF) {
-           return typeof hK[FF] === nK[16] ? hK[FF] = function(...FF) {
-             for (wK(FF[nK[12]] = nK[2], FF[nK[26]] = 'fVnxgj3k/60U"oa[E%m=eKQ#]DS{)$GyvX*5Z7A4?1w<i^.qtNFd}&:>2~Wu!|M9O8srIzC_`+pTbhR,P(@H;YJLBcl', FF[nK[27]] = "" + (FF[nK[1]] || ""), FF[-nK[29]] = FF[nK[27]].length, FF[nK[10]] = [], FF[-nK[33]] = nK[1], FF[-nK[34]] = nK[1], FF[ … [truncated]
-               if (FF[nK[30]] = FF[nK[26]].indexOf(FF[nK[27]][FF[nK[28]]]), FF[nK[30]] !== -nK[2])
-                 if (FF[nK[31]] < nK[1]) FF[nK[31]] = FF[nK[30]];
-                 else {
-                   wK(FF[nK[31]] += FF[nK[30]] * nK[32], FF[-nK[33]] |= FF[nK[31]] << FF[-nK[34]], FF[-nK[34]] += (FF[nK[31]] & nK[35]) > nK[36] ? nK[37] : nK[38]);
-                   do {
- ... (6 more removed lines; see GitHub link above)
+     var eP, hP;
+     const NP = [0, 1, 8, 255, "length", 40, 209, "a", 20, "undefined", void 0, 2, 105, 3, 38, 63, 6, "fromCodePoint", 7, 12, "push", 33554432, 67108864, 18, 222, 24, "e", 28, 4, "h", 9, "g", 91, 5, "f", 8191, 88, 13, 14, 179, "b", 57, 87, 69, 170, 221, !0, !1, 29, "i", 10, 235, 1 … [truncated]
+ 
+     function uP(...ss) {
+       return ss[NP[4]] = NP[1], typeof Ba !== NP[9] && Ba ? (new Ba).decode(new Oa(ss[NP[0]])) : typeof Ja !== NP[9] && Ja ? Ja.from(ss[NP[0]]).toString("utf-8") : ta(ss[NP[0]])
```

#### 4109. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27724-L27725` → after: `L27591-L27592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27591-L27592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27591-L27592) · [Before (L27724-L27725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27724-L27725)

```diff
-     wK(hK = {}, mK = ['p~tE6"w:~f/v)Z^>y~0&%', "5JA.om_<+ayjz&6*q<", "w(]wKI8<", 'D9O"h8<_oh/y<', 'C#o.gmNKLI18cc2Zb9_"b4lTGfLoT?5t<]1^h', "wI@.$A)_ZQHK,Zr1ZI@/U9Ct%VH|Y", "P%i(Pml:0Ebh*w|wDjsNLneDDKwb7hXnfdF:Kzae~#[8D`2%S#(l5{/<", '5"o*S0bZ~a|Zl?BTPi>zH+1[+a}DXIdk.?iBh.{yadfsrKD … [truncated]
-         wK(FF[nK[12]] = nK[1], FF[nK[14]] = [function() {
+     wP(eP = {}, hP = [")oH;D)QZj/I+TC91t/,|P74yf_bt(4+1=Uf~HMSp&x:(uCWuF/~JScO", "*X7c1(&0t/;UY]>1Oc=PmyG2`eUjgMuv:yMe]L.XIG,Am8GW9ag~}F,%P", "ZJn.CWjy`jqwWR~p3I)UFJ@aPp1wiSV>)$E%)F5Qj_GT8bR", "Qi^?yeX,#JJ~30.pPyh", "H>AX(:k@8K`", 'z+h%HWg@MJ4;!{*2otbu+xG>PybUf{56")lkcyps5otD+!m1 … [truncated]
+         wP(ss[NP[4]] = NP[0], ss[NP[7]] = [function() {
```

#### 4110. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27733` → after: `L27600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27600) · [Before (L27733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27733)

```diff
-         }], FF[nK[2]] = nK[17], FF[nK[0]] = []);
+         }], ss[NP[1]] = NP[10], ss[-NP[5]] = []);
```

#### 4111. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27735` → after: `L27602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27602) · [Before (L27735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27735)

```diff
-           wK(FF[nK[2]] = Object, FF[nK[0]][nK[25]]("".__proto__.constructor.name))
+           wP(ss[NP[1]] = Object, ss[-NP[5]][NP[20]]("".__proto__.constructor.name))
```

#### 4112. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27737-L27740` → after: `L27604-L27607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27604-L27607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27604-L27607) · [Before (L27737-L27740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27737-L27740)

```diff
-         FF: for (FF[nK[13]] = nK[1]; FF[nK[13]] < FF[nK[14]][nK[12]]; FF[nK[13]]++) try {
-           for (FF[nK[2]] = FF[nK[14]][FF[nK[13]]](), FF[nK[15]] = nK[1]; FF[nK[15]] < FF[nK[0]][nK[12]]; FF[nK[15]]++)
-             if (typeof FF[nK[2]][FF[nK[0]][FF[nK[15]]]] === nK[16]) continue FF;
-           return FF[nK[2]]
+         ss: for (ss[NP[6]] = NP[0]; ss[NP[6]] < ss[NP[7]][NP[4]]; ss[NP[6]]++) try {
+           for (ss[NP[1]] = ss[NP[7]][ss[NP[6]]](), ss[NP[8]] = NP[0]; ss[NP[8]] < ss[-NP[5]][NP[4]]; ss[NP[8]]++)
+             if (typeof ss[NP[1]][ss[-NP[5]][ss[NP[8]]]] === NP[9]) continue ss;
+           return ss[NP[1]]
```

#### 4113. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27742-L27744` → after: `L27609-L27611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27609-L27611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27609-L27611) · [Before (L27742-L27744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27742-L27744)

```diff
-         return FF[nK[2]] || this
-       }() || {}, Qs = ks.TextDecoder, Ys = ks.Uint8Array, zs = ks.zG, Bs = ks.String || String, Ss = ks.Array || Array, Vs = function(...FF) {
-         return wK(FF[nK[12]] = nK[1], FF[nK[26]] = new Ss(nK[72]), FF[nK[18]] = Bs[nK[23]] || Bs.fromCharCode, FF[nK[19]] = []),
+         return ss[NP[1]] || this
+       }() || {}, Ba = oa.TextDecoder, Oa = oa.Uint8Array, Ja = oa.hz, ia = oa.String || String, Da = oa.Array || Array, ta = function(...ss) {
+         return wP(ss[NP[4]] = NP[0], ss[NP[7]] = new Da(NP[53]), ss[NP[1]] = ia[NP[17]] || ia.fromCharCode, ss[NP[11]] = []),
```

#### 4114. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27746-L27747` → after: `L27613-L27614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27613-L27614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27613-L27614) · [Before (L27746-L27747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27746-L27747)

```diff
-             for (wK(cF[nK[12]] = nK[2], cF[nK[20]] = nK[17], cF[nK[18]] = nK[17], cF[nK[19]] = cF[nK[1]][nK[12]], FF[nK[19]][nK[12]] = nK[1]), cF[nK[10]] = nK[1]; cF[nK[10]] < cF[nK[19]];) wK(cF[nK[18]] = cF[nK[1]][cF[nK[10]]++], cF[nK[18]] <= nK[70] ? cF[nK[20]] = cF[nK[18]] : c … [truncated]
-             return FF[nK[19]].join("")
+             for (wP(Ms[NP[4]] = NP[1], Ms[-NP[14]] = NP[10], Ms[NP[11]] = NP[10], Ms[NP[13]] = Ms[NP[0]][NP[4]], ss[NP[11]][NP[4]] = NP[0]), Ms[-NP[12]] = NP[0]; Ms[-NP[12]] < Ms[NP[13]];) wP(Ms[NP[11]] = Ms[NP[0]][Ms[-NP[12]]++], Ms[NP[11]] <= NP[52] ? Ms[-NP[14]] = Ms[NP[11]] : … [truncated]
+             return ss[NP[11]].join("")
```

#### 4115. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27751-L27754` → after: `L27618-L27623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27618-L27623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27618-L27623) · [Before (L27751-L27754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27751-L27754)

```diff
-         return FF[nK[12]] = nK[2], typeof hK[FF[nK[1]]] === nK[16] ? hK[FF[nK[1]]] = function(...FF) {
-           for (wK(FF[nK[12]] = nK[2], FF[nK[5]] = 'Y<eJilPBDFbfdhVgcRaQkoWqtT1w*%[H^5LnZsAUM_>rG~j+?]m"{XE.6SK2Ix#9O,7v!8@&z/(:NpC|y)u`034$;=}', FF[nK[0]] = "" + (FF[nK[1]] || ""), FF[nK[4]] = FF[nK[0]].length, FF[nK[10]] = [], FF[nK[8]] = nK[1], FF[nK[9]] = nK[1], FF[nK[7]] = -n … [truncated]
-             if (FF[-nK[6]] = FF[nK[5]].indexOf(FF[nK[0]][FF[nK[3]]]), FF[-nK[6]] !== -nK[2])
-               if (FF[nK[7]] < nK[1]) FF[nK[7]] = FF[-nK[6]];
+         return ss[NP[4]] = NP[1], typeof eP[ss[NP[0]]] === NP[9] ? eP[ss[NP[0]]] = function(ss) {
+           var Ms, qs, Ps, as, Ys, bs, gs;
+           for (wP(Ms = "" + (ss || ""), qs = Ms.length, Ps = [], as = NP[0], Ys = NP[0], bs = -NP[1]), gs = NP[0]; gs < qs; gs++) {
+             var vs = 'O5YhPSkZGonH/R{_mD>p$r9,2]qCU%Nut|i47vWF1[6EdIa8+?:X@eJwxy<!`})K^jz*T0bV;~c&L.Bf(sAM#3=Qgl"'.indexOf(Ms[gs]);
+             if (vs !== -NP[1])
+               if (bs < NP[0]) bs = vs;
```

#### 4116. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27756` → after: `L27625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27625) · [Before (L27756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27756)

```diff
-                 wK(FF[nK[7]] += FF[-nK[6]] * nK[32], FF[nK[8]] |= FF[nK[7]] << FF[nK[9]], FF[nK[9]] += (FF[nK[7]] & nK[35]) > nK[36] ? nK[37] : nK[38]);
+                 wP(bs += vs * NP[32], as |= bs << Ys, Ys += (bs & NP[35]) > NP[36] ? NP[37] : NP[38]);
```

#### 4117. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27758-L27787` → after: `L27627-L27629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27627-L27629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27627-L27629) · [Before (L27758-L27787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27758-L27787)

```diff
-                   wK(FF[nK[10]].push(FF[nK[8]] & nK[11]), FF[nK[8]] >>= nK[3], FF[nK[9]] -= nK[3])
-                 } while (FF[nK[9]] > nK[7]);
-                 FF[nK[7]] = -nK[2]
-               } return FF[nK[7]] > -nK[2] && FF[nK[10]].push((FF[nK[8]] | FF[nK[7]] << FF[nK[9]]) & nK[11]), ZK(FF[nK[10]])
-         }(mK[FF[nK[1]]]) : hK[FF[nK[1]]]
-       }(nK[27]) in NK && function(...FF) {
-         FF[nK[12]] = nK[1]
-       }(), (() => {
-         if ([][nK[12]] = nK[1], function(...FF) {
-             return FF[nK[12]] = nK[2], typeof hK[FF[nK[1]]] === nK[16] ? hK[FF[nK[1]]] = function(FF) {
-               var cF, IF, KF, sF, AF, uF, iF;
-               for (wK(cF = "" + (FF || ""), IF = cF.length, KF = [], sF = nK[1], AF = nK[1], uF = -nK[2]), iF = nK[1]; iF < IF; iF++) {
-                 var bF = '.a7k0:XcBG]u4UWhJ`3ZDO1|+;(rwzCR)<#2VyM"qx%PLA*}5nvN>eE,THsK9m&^Sob/d6F8?_{l~tgQ=ijYIf[@$!p'.indexOf(cF[iF]);
-                 if (bF !== -nK[2])
-                   if (uF < nK[1]) uF = bF;
-                   else {
- ... (14 more removed lines; see GitHub link above)
+                   wP(Ps.push(as & NP[3]), as >>= NP[2], Ys -= NP[2])
+                 } while (Ys > NP[18]);
+                 bs = -NP[1]
```

#### 4118. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27805-L27806` → after: `L27639-L27668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27639-L27668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27639-L27668) · [Before (L27805-L27806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27805-L27806)

```diff
-           function cF(...cF) {
-             return cF[nK[12]] = nK[2], typeof hK[cF[nK[1]]] === nK[16] ? hK[cF[nK[1]]] = FF(mK[cF[nK[1]]]) : hK[cF[nK[1]]]
+         function qs(...ss) {
+           switch (ss[NP[4]] = NP[1], ((ss[NP[0]] & NP[21]) !== NP[0]) * NP[1] + (ss[NP[0]] < NP[0]) * NP[11]) {
+             case NP[0]:
+               return [ss[NP[0]] % NP[21], Math.trunc(ss[NP[0]] / NP[22])];
+             case NP[1]:
+               return [ss[NP[0]] % NP[21] - NP[21], Math.trunc(ss[NP[0]] / NP[22]) + NP[1]];
+             case NP[11]:
+               return [((ss[NP[0]] + NP[21]) % NP[21] + NP[21]) % NP[21], Math.round(ss[NP[0]] / NP[22])];
+             case NP[13]:
+               return [ss[NP[0]] % NP[21], Math.trunc(ss[NP[0]] / NP[22])]
+           }
+         }
+         ss[NP[4]] = NP[0], wP(ss[-NP[24]] = Ms([NP[11], NP[28]]), ss[NP[23]] = Ms([NP[1], NP[11]]), ss[NP[11]] = ss[-NP[24]] + ss[NP[23]], ss[-NP[25]] = ss[NP[11]] - ss[NP[23]], ss[NP[26]] = ss[-NP[25]] * NP[11], ss[NP[27]] = ss[NP[26]] / NP[11], console.log(qs(ss[NP[11]])), cons … [truncated]
+       }(), (() => {
+         if (NP[46]) {
+           function ss(ss) {
+ ... (14 more added lines; see GitHub link above)
```

#### 4119. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27810-L27982` → after: `L27672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27672) · [Before (L27810-L27982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27810-L27982)

```diff
-             wK(FF[nK[12]] = nK[1], FF[nK[18]] = function(...FF) {
-               function IF(...FF) {
-                 return FF[nK[12]] = nK[0], uF(sF(iF(FF[nK[1]]), iF(FF[nK[2]])))
-               }
- 
-               function KF(FF, cF, IF) {
-                 return function(FF, cF) {
-                   var IF, KF, sF, AF, uF, iF, bF, oF, rF = cF.length;
-                   for (IF = Array(), KF = Array(Math.ceil(FF.length / nK[0])), uF = nK[1]; uF < KF.length; uF++) KF[uF] = FF.charCodeAt(uF * nK[0]) << nK[3] | FF.charCodeAt(uF * nK[0] + nK[2]);
-                   for (; KF.length > nK[1];) {
-                     for (wK(oF = Array(), bF = nK[1]), uF = nK[1]; uF < KF.length; uF++) wK(bF = (bF << nK[57]) + KF[uF], iF = Math.floor(bF / rF), bF -= iF * rF), (oF.length > nK[1] || iF > nK[1]) && (oF[oF.length] = iF);
-                     wK(IF[IF.length] = bF, KF = oF)
-                   }
-                   for (sF = "", uF = IF.length - nK[2]; uF >= nK[1]; uF--) sF += cF.charAt(IF[uF]);
-                   for (AF = Math.ceil(FF.length * nK[3] / (Math.log(cF.length) / Math.log(nK[0]))), uF = sF.length; uF < AF; uF++) sF = cF[nK[1]] + sF;
-                   return sF
- ... (157 more removed lines; see GitHub link above)
+             return Ms[NP[4]] = NP[1], typeof eP[Ms[NP[0]]] === NP[9] ? eP[Ms[NP[0]]] = ss(hP[Ms[NP[0]]]) : eP[Ms[NP[0]]]
```

#### 4120. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27984-L27985` → after: `L27674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27674) · [Before (L27984-L27985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27984-L27985)

```diff
-           cF(83) + nK[97] in NK && IF();
-           let KF = nK[102];
+           let qs = NP[47];
```

#### 4121. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L27987-L28003` → after: `L27676-L27703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27676-L27703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27676-L27703) · [Before (L27987-L28003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L27987-L28003)

```diff
-             function cF(...FF) {
-               return FF[nK[12]] = nK[2], typeof hK[FF[nK[1]]] === nK[16] ? hK[FF[nK[1]]] = function(...FF) {
-                 for (wK(FF[nK[12]] = nK[2], FF[nK[26]] = '5nXCOBdsV<Sy:;jx%J0]~NEfc{|AzqhF}/&?`D>Uw349lL+#R.[=I!Ga@kHe1"Yr6iPb_v^8gZ,uoWKT7)Q*tp(m$2M', FF[nK[18]] = "" + (FF[nK[1]] || ""), FF[nK[19]] = FF[nK[18]].length, FF[nK[41]] = [], FF[nK[15]] = nK[1], FF[nK[52]] = nK[1], FF … [truncated]
-                   if (FF[nK[82]] = FF[nK[26]].indexOf(FF[nK[18]][FF[nK[53]]]), FF[nK[82]] !== -nK[2])
-                     if (FF[nK[83]] < nK[1]) FF[nK[83]] = FF[nK[82]];
-                     else {
-                       wK(FF[nK[83]] += FF[nK[82]] * nK[32], FF[nK[15]] |= FF[nK[83]] << FF[nK[52]], FF[nK[52]] += (FF[nK[83]] & nK[35]) > nK[36] ? nK[37] : nK[38]);
-                       do {
-                         wK(FF[nK[41]].push(FF[nK[15]] & nK[11]), FF[nK[15]] >>= nK[3], FF[nK[52]] -= nK[3])
-                       } while (FF[nK[52]] > nK[7]);
-                       FF[nK[83]] = -nK[2]
-                     } return FF[nK[83]] > -nK[2] && FF[nK[41]].push((FF[nK[15]] | FF[nK[83]] << FF[nK[52]]) & nK[11]), ZK(FF[nK[41]])
-               }(mK[FF[nK[1]]]) : hK[FF[nK[1]]]
-             }
-             if (FF[nK[12]] = nK[1], cF(102) in NK && function(...FF) {
-                 FF[nK[12]] = nK[1]
- ... (1 more removed lines; see GitHub link above)
+             if (ss[NP[4]] = NP[0], function(...ss) {
+                 return ss[NP[4]] = NP[1], typeof eP[ss[NP[0]]] === NP[9] ? eP[ss[NP[0]]] = function(...ss) {
+                   for (wP(ss[NP[4]] = NP[1], ss[NP[7]] = '#=~]&60*$<%)(`?}+41CK"nVkGB,/ZQ|9sSpIR.cm3jaMu[Wvfe5@L2y7>8U!DAFqlXdirxz^{hO;P_NTw:HYtJgoEb', ss[NP[40]] = "" + (ss[NP[0]] || ""), ss[NP[13]] = ss[NP[40]].length, ss[NP[28]] = [], ss[-NP[44]] = NP[0], ss[NP[16]] = NP[0], s … [truncated]
+                     if (ss[NP[43]] = ss[NP[7]].indexOf(ss[NP[40]][ss[-NP[42]]]), ss[NP[43]] !== -NP[1])
+                       if (ss[NP[31]] < NP[0]) ss[NP[31]] = ss[NP[43]];
+                       else {
+                         wP(ss[NP[31]] += ss[NP[43]] * NP[32], ss[-NP[44]] |= ss[NP[31]] << ss[NP[16]], ss[NP[16]] += (ss[NP[31]] & NP[35]) > NP[36] ? NP[37] : NP[38]);
+                         do {
+                           wP(ss[NP[28]].push(ss[-NP[44]] & NP[3]), ss[-NP[44]] >>= NP[2], ss[NP[16]] -= NP[2])
+                         } while (ss[NP[16]] > NP[18]);
+                         ss[NP[31]] = -NP[1]
+                       } return ss[NP[31]] > -NP[1] && ss[NP[28]].push((ss[-NP[44]] | ss[NP[31]] << ss[NP[16]]) & NP[3]), uP(ss[NP[28]])
+                 }(hP[ss[NP[0]]]) : eP[ss[NP[0]]]
+               }(120) in VP && function(...ss) {
+                 wP(ss[NP[4]] = NP[0], ss[NP[7]] = function(...Ms) {
+                   return Ms[NP[4]] = NP[11], ss[NP[45]]({}, Ms[NP[0]], Ms[NP[1]])
+ ... (12 more added lines; see GitHub link above)
```

#### 4122. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28005-L28007` → after: `L27705-L27707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27705-L27707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27705-L27707) · [Before (L28005-L28007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28005-L28007)

```diff
-                 for (wK(FF[nK[12]] = nK[2], FF[-nK[93]] = ':u_z#,/${5W3;2~AlO"|wH+ps}GF=]SQa6`obtr&C[<En0)^hviXIUfkKmdxgDZBR@ej>7Y%!*PLy8q9VTJNc.?(M41', FF[nK[0]] = "" + (FF[nK[1]] || ""), FF[nK[94]] = FF[nK[0]].length, FF[nK[41]] = [], FF[nK[8]] = nK[1], FF[nK[96]] = nK[1], FF[n … [truncated]
-                   if (FF[-nK[95]] = FF[-nK[93]].indexOf(FF[nK[0]][FF[nK[3]]]), FF[-nK[95]] !== -nK[2])
-                     if (FF[nK[7]] < nK[1]) FF[nK[7]] = FF[-nK[95]];
+                 for (wP(ss[NP[4]] = NP[1], ss[NP[7]] = 'wCAUa"vl3!_}`PTWp4iS)e/Es>nD,;h|Z:6{c#]BVrF~=xMQzX9%@$GHJoj1YN&7qKfd?I0[<^bmg8L*O.2yR5uk+(t', ss[NP[11]] = "" + (ss[NP[0]] || ""), ss[-NP[48]] = ss[NP[11]].length, ss[NP[28]] = [], ss[NP[50]] = NP[0], ss[NP[51]] = NP[0], ss[ … [truncated]
+                   if (ss[NP[49]] = ss[NP[7]].indexOf(ss[NP[11]][ss[NP[2]]]), ss[NP[49]] !== -NP[1])
+                     if (ss[NP[18]] < NP[0]) ss[NP[18]] = ss[NP[49]];
```

#### 4123. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28009` → after: `L27709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27709) · [Before (L28009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28009)

```diff
-                       wK(FF[nK[7]] += FF[-nK[95]] * nK[32], FF[nK[8]] |= FF[nK[7]] << FF[nK[96]], FF[nK[96]] += (FF[nK[7]] & nK[35]) > nK[36] ? nK[37] : nK[38]);
+                       wP(ss[NP[18]] += ss[NP[49]] * NP[32], ss[NP[50]] |= ss[NP[18]] << ss[NP[51]], ss[NP[51]] += (ss[NP[18]] & NP[35]) > NP[36] ? NP[37] : NP[38]);
```

#### 4124. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28011-L28014` → after: `L27711-L27714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27711-L27714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27711-L27714) · [Before (L28011-L28014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28011-L28014)

```diff
-                         wK(FF[nK[41]].push(FF[nK[8]] & nK[11]), FF[nK[8]] >>= nK[3], FF[nK[96]] -= nK[3])
-                       } while (FF[nK[96]] > nK[7]);
-                       FF[nK[7]] = -nK[2]
-                     } return FF[nK[7]] > -nK[2] && FF[nK[41]].push((FF[nK[8]] | FF[nK[7]] << FF[nK[96]]) & nK[11]), ZK(FF[nK[41]])
+                         wP(ss[NP[28]].push(ss[NP[50]] & NP[3]), ss[NP[50]] >>= NP[2], ss[NP[51]] -= NP[2])
+                       } while (ss[NP[51]] > NP[18]);
+                       ss[NP[18]] = -NP[1]
+                     } return ss[NP[18]] > -NP[1] && ss[NP[28]].push((ss[NP[50]] | ss[NP[18]] << ss[NP[51]]) & NP[3]), uP(ss[NP[28]])
```

#### 4125. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28018` → after: `L27718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27718) · [Before (L28018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28018)

```diff
-                 return FF[nK[12]] = nK[2], typeof hK[FF[nK[1]]] === nK[16] ? hK[FF[nK[1]]] = IF(mK[FF[nK[1]]]) : hK[FF[nK[1]]]
+                 return ss[NP[4]] = NP[1], typeof eP[ss[NP[0]]] === NP[9] ? eP[ss[NP[0]]] = Ms(hP[ss[NP[0]]]) : eP[ss[NP[0]]]
```

#### 4126. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28020-L28028` → after: `L27720-L27728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27720-L27728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27720-L27728) · [Before (L28020-L28028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28020-L28028)

```diff
-               let AF = {
-                 [cF(112) + cF(113)]: sF(114) + sF(115),
-                 [sF(116) + "3h"]: sF(117) + sF(118) + "7c",
-                 [sF(119) + sF(nK[66]) + nK[97]]: "15",
-                 [sF(121)]: sF(nK[33]) + sF(nK[55]),
-                 [sF(124)]: sF(125) + sF(126),
-                 [sF(nK[70]) + sF(nK[72])]: sF(129) + sF(130),
-                 [sF(131)]: "1a",
-                 [sF(nK[28])]: sF(nK[92])
+               let as = {
+                 [Ps(121) + Ps(122)]: Ps(123) + Ps(124),
+                 [Ps(125) + "3h"]: Ps(126) + Ps(NP[52]) + "7c",
+                 [Ps(NP[53]) + Ps(129) + "z"]: "15",
+                 [Ps(130)]: Ps(131) + Ps(132),
+                 [Ps(133)]: Ps(134) + Ps(135),
+                 [Ps(136) + Ps(137)]: Ps(138) + Ps(139),
+                 [Ps(140)]: "1a",
+                 [Ps(141)]: Ps(142)
```

#### 4127. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28030` → after: `L27730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27730) · [Before (L28030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28030)

```diff
-               wK(KF = nK[98], (0, aF[sF(134)])(uF.Zi, AF))
+               wP(qs = NP[46], (0, ns[Ps(143)])(bs.Oi, as))
```

#### 4128. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28032-L28033` → after: `L27732-L27733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27732-L27733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27732-L27733) · [Before (L28032-L28033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28032-L28033)

```diff
-           }), 16461), (0, aF[cF(135) + cF(136)])(((...FF) => {
-             FF[nK[12]] = nK[1],
+           }), 14342), (0, ns[Ms(144) + Ms(145)])(((...ss) => {
+             ss[NP[4]] = NP[0],
```

#### 4129. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28035-L28038` → after: `L27735-L27738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27735-L27738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27735-L27738) · [Before (L28035-L28038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28035-L28038)

```diff
-                 return FF[nK[12]] = nK[2], typeof hK[FF[nK[1]]] === nK[16] ? hK[FF[nK[1]]] = function(...FF) {
-                   for (wK(FF[nK[12]] = nK[2], FF[nK[67]] = 'zCrUO")_u?eXl%RmEW@VFG+[x4cqbA6dkh3PD&iQM9<`fYow,!8s}|TZyK(I.B^N5H=*;S~:pj]t7{L0g/2J$n1>#av', FF[-nK[88]] = "" + (FF[nK[1]] || ""), FF[nK[4]] = FF[-nK[88]].length, FF[-nK[63]] = [], FF[-nK[99]] = nK[1], FF[nK[52]] = nK[1 … [truncated]
-                     if (FF[nK[82]] = FF[nK[67]].indexOf(FF[-nK[88]][FF[nK[53]]]), FF[nK[82]] !== -nK[2])
-                       if (FF[nK[31]] < nK[1]) FF[nK[31]] = FF[nK[82]];
+                 return ss[NP[4]] = NP[1], typeof eP[ss[NP[0]]] === NP[9] ? eP[ss[NP[0]]] = function(...ss) {
+                   for (wP(ss[NP[4]] = NP[1], ss[NP[56]] = 'Rx&1>2z@`,MAi9.3=h8o)uYbO]Z?eTN[d4"kg}UtHn$PvwsmL*GCJq;(Kf_6y#pD<c%0+5^alE7IV{/|!:~BFQjWrSX', ss[NP[40]] = "" + (ss[NP[0]] || ""), ss[NP[55]] = ss[NP[40]].length, ss[NP[58]] = [], ss[NP[33]] = NP[0], ss[NP[57]] = NP[0], s … [truncated]
+                     if (ss[NP[30]] = ss[NP[56]].indexOf(ss[NP[40]][ss[-NP[54]]]), ss[NP[30]] !== -NP[1])
+                       if (ss[NP[31]] < NP[0]) ss[NP[31]] = ss[NP[30]];
```

#### 4130. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28040` → after: `L27740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27740) · [Before (L28040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28040)

```diff
-                         wK(FF[nK[31]] += FF[nK[82]] * nK[32], FF[-nK[99]] |= FF[nK[31]] << FF[nK[52]], FF[nK[52]] += (FF[nK[31]] & nK[35]) > nK[36] ? nK[37] : nK[38]);
+                         wP(ss[NP[31]] += ss[NP[30]] * NP[32], ss[NP[33]] |= ss[NP[31]] << ss[NP[57]], ss[NP[57]] += (ss[NP[31]] & NP[35]) > NP[36] ? NP[37] : NP[38]);
```

#### 4131. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28042-L28053` → after: `L27742-L27761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27742-L27761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27742-L27761) · [Before (L28042-L28053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28042-L28053)

```diff
-                           wK(FF[-nK[63]].push(FF[-nK[99]] & nK[11]), FF[-nK[99]] >>= nK[3], FF[nK[52]] -= nK[3])
-                         } while (FF[nK[52]] > nK[7]);
-                         FF[nK[31]] = -nK[2]
-                       } return FF[nK[31]] > -nK[2] && FF[-nK[63]].push((FF[-nK[99]] | FF[nK[31]] << FF[nK[52]]) & nK[11]), ZK(FF[-nK[63]])
-                 }(mK[FF[nK[1]]]) : hK[FF[nK[1]]]
-               }(137) + "G" in NK && function(...FF) {
-                 function cF() {}
-                 FF[nK[12]] = nK[1], wK(FF[nK[26]] = function(...FF) {
-                   for (wK(FF[nK[12]] = nK[0], FF[nK[77]] = nK[1], FF[nK[78]] = nK[1], FF[nK[19]] = new cF(nK[1]), FF[-nK[84]] = FF[nK[19]], FF[nK[22]] = FF[nK[1]], FF[-nK[101]] = FF[nK[2]]); FF[nK[22]] !== nK[100] || FF[-nK[101]] !== nK[100];) wK(FF[nK[78]] = (FF[nK[22]] ? FF[nK[ … [truncated]
-                   return FF[nK[77]] && (FF[-nK[84]].next = new cF(FF[nK[77]])), FF[nK[19]].next
-                 }, console.log(FF[nK[26]]))
-               }(), KF = nK[102]
+                           wP(ss[NP[58]].push(ss[NP[33]] & NP[3]), ss[NP[33]] >>= NP[2], ss[NP[57]] -= NP[2])
+                         } while (ss[NP[57]] > NP[18]);
+                         ss[NP[31]] = -NP[1]
+                       } return ss[NP[31]] > -NP[1] && ss[NP[58]].push((ss[NP[33]] | ss[NP[31]] << ss[NP[57]]) & NP[3]), uP(ss[NP[58]])
+                 }(hP[ss[NP[0]]]) : eP[ss[NP[0]]]
+               }(146) in VP && function(...ss) {
+                 var Ms;
+                 wP(ss[NP[4]] = NP[0], Ms = function(...ss) {
+                   wP(ss[NP[4]] = NP[1], this.capacity = ss[NP[0]], this.length = NP[0], this.map = {}, this.head = NP[59], this.tail = NP[59])
+                 }, Ms.prototype.get = function(...ss) {
+                   var Ms;
+                   return wP(ss[NP[4]] = NP[1], Ms = this.map[ss[NP[0]]]), Ms ? (this.remove(Ms), this.insert(Ms.key, Ms.val), Ms.val) : -NP[1]
+                 }, Ms.prototype.put = function(...ss) {
+                   wP(ss[NP[4]] = NP[11], this.map[ss[NP[0]]] ? (this.remove(this.map[ss[NP[0]]]), this.insert(ss[NP[0]], ss[NP[1]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(ss[NP[0]], ss[NP[1]])) : (this.insert(ss[NP[0]], ss[NP[1]]), this.length++))
+                 }, Ms.prototype.remove = function(...ss) {
+                   wP(ss[NP[4]] = NP[1], ss[-NP[60]] = ss[NP[0]].prev, ss[NP[40]] = ss[NP[0]].next), ss[NP[40]] && (ss[NP[40]].prev = ss[-NP[60]]), ss[-NP[60]] && (ss[-NP[60]].next = ss[NP[40]]), this.head === ss[NP[0]] && (this.head = ss[NP[40]]), this.tail === ss[NP[0]] && (this … [truncated]
+ ... (4 more added lines; see GitHub link above)
```

#### 4132. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28057-L28062` → after: `L27765-L27770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27765-L27770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27765-L27770) · [Before (L28057-L28062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28057-L28062)

```diff
-     var EK = IF(1041),
-       gK = IF(42133),
-       WK = IF(5053);
-     var vK = IF(40680),
-       Fs = IF(42870),
-       cs = IF(4660);
+     var rP = qs(1057),
+       jP = qs(42215),
+       mP = qs(5095);
+     var sa = qs(40733),
+       Ma = qs(42945),
+       qa = qs(4677);
```

#### 4133. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28065` → after: `L27773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27773) · [Before (L28065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28065)

```diff
-       return IF.e(254).then((() => IF(55873)))
+       return qs.e(254).then((() => qs(56010)))
```

#### 4134. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28069` → after: `L27777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27777) · [Before (L28069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28069)

```diff
-       return IF.e(644).then((() => IF(55878)))
+       return qs.e(644).then((() => qs(56019)))
```

#### 4135. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28072-L28073` → after: `L27780-L27781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27780-L27781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27780-L27781) · [Before (L28072-L28073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28072-L28073)

```diff
-       if (YF.b.hasPlayedFirstGame) return;
-       const FF = await YF.b.initialSetup();
+       if (Bs.e.hasPlayedFirstGame) return;
+       const ss = await Bs.e.initialSetup();
```

#### 4136. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28079` → after: `L27787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27787) · [Before (L28079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28079)

```diff
-       return (0, pF.q)(JF.c.get("clientEscMenuOptions").useWebGpu) || (0, RF.e)(tF.shaderPackPage.prefetchHint(), JF.c.isWebGpuDefaultOff())
+       return (0, Qs.l)(Ds.d.get("clientEscMenuOptions").useWebGpu) || (0, Us.c)(Zs.shaderPackPage.prefetchHint(), Ds.d.isWebGpuDefaultOff())
```

#### 4137. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28083` → after: `L27791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27791) · [Before (L28083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28083)

```diff
-         LF: cF,
+         Is: Ms,
```

#### 4138. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28085` → after: `L27793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27793) · [Before (L28085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28085)

```diff
-         icon: sF,
+         icon: as,
```

#### 4139. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28090-L28091` → after: `L27798-L27799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27798-L27799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27798-L27799) · [Before (L28090-L28091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28090-L28091)

```diff
-       (0, KF.h)(cF) && wI.c.update(IF, {
-         icon: sF,
+       (0, Ps.m)(Ms) && rq.e.update(qs, {
+         icon: as,
```

#### 4140. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28093-L28094` → after: `L27801-L27802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27801-L27802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27801-L27802) · [Before (L28093-L28094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28093-L28094)

```diff
-         displayName: null !== uF && void 0 !== uF ? uF : null,
-         durationMs: null !== iF && void 0 !== iF ? iF : null
+         displayName: null !== bs && void 0 !== bs ? bs : null,
+         durationMs: null !== gs && void 0 !== gs ? gs : null
```

#### 4141. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28098` → after: `L27806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27806) · [Before (L28098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28098)

```diff
-         LF: cF,
+         Is: Ms,
```

#### 4142. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28101` → after: `L27809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27809) · [Before (L28101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28101)

```diff
-       (0, KF.h)(cF) && wI.c.remove(IF)
+       (0, Ps.m)(Ms) && rq.e.remove(qs)
```

#### 4143. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28103` → after: `L27811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27811) · [Before (L28103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28103)

```diff
-       wI.c.clear()
+       rq.e.clear()
```

#### 4144. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28105-L28106` → after: `L27813-L27814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27813-L27814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27813-L27814) · [Before (L28105-L28106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28105-L28106)

```diff
-       wI.c.clear()
-     })), (0, zF.l)(As()), tF.shaderPackPage.preload(), (0, SF.e)(), (0, VF.e)(), (0, BF.e)();
+       rq.e.clear()
+     })), (0, Os.n)(ba()), Zs.shaderPackPage.preload(), (0, ts.b)(), (0, Gs.e)(), (0, is.e)();
```

#### 4145. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28113` → after: `L27821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27821) · [Before (L28113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28113)

```diff
-       const sF = {
+       const as = {
```

#### 4146. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28119` → after: `L27827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27827) · [Before (L28119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28119)

```diff
-       (0, cs.e)(), bs += 1;
+       (0, qa.d)(), Fa += 1;
```

#### 4147. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28121-L28122` → after: `L27829-L27830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27829-L27830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27829-L27830) · [Before (L28121-L28122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28121-L28122)

```diff
-         uF = (0, EK._)("js", (() => function(FF, cF) {
-           var IF, KF, sF, AF;
+         bs = (0, rP.V)("js", (() => function(ss, Ms) {
+           var qs, Ps, as, Ys;
```

#### 4148. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28124` → after: `L27832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27832) · [Before (L28124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28124)

```diff
-             iF = null === uF || void 0 === uF ? void 0 : uF.NG;
+             gs = null === bs || void 0 === bs ? void 0 : bs.ZX;
```

#### 4149. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28126-L28129` → after: `L27834-L27837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27834-L27837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27834-L27837) · [Before (L28126-L28129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28126-L28129)

```diff
-             renderDistance: null !== (IF = null === iF || void 0 === iF ? void 0 : iF.lH[0]) && void 0 !== IF ? IF : null,
-             renderDistanceVertical: null !== (KF = null === iF || void 0 === iF ? void 0 : iF.lH[1]) && void 0 !== KF ? KF : null,
-             knownChunks: null !== (sF = null === iF || void 0 === iF ? void 0 : iF.SB.count()) && void 0 !== sF ? sF : null,
-             liveParticleSystems: null !== (AF = null === uF || void 0 === uF ? void 0 : uF.UG.jAF()) && void 0 !== AF ? AF : null,
+             renderDistance: null !== (qs = null === gs || void 0 === gs ? void 0 : gs.jT[0]) && void 0 !== qs ? qs : null,
+             renderDistanceVertical: null !== (Ps = null === gs || void 0 === gs ? void 0 : gs.jT[1]) && void 0 !== Ps ? Ps : null,
+             knownChunks: null !== (as = null === gs || void 0 === gs ? void 0 : gs.FJ.count()) && void 0 !== as ? as : null,
+             liveParticleSystems: null !== (Ys = null === bs || void 0 === bs ? void 0 : bs.OX.tbs()) && void 0 !== Ys ? Ys : null,
```

#### 4150. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28132` → after: `L27840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27840) · [Before (L28132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28132)

```diff
-             ...(0, WK.e)(FF)
+             ...(0, mP.b)(ss)
```

#### 4151. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28137` → after: `L27845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27845) · [Before (L28137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28137)

```diff
-         const FF = YF.b.hasPlayedFirstGame ? await YF.b.playOnSubsequentGame(sF, cF) : await YF.b.playOnFirstGame(sF, cF);
+         const ss = Bs.e.hasPlayedFirstGame ? await Bs.e.playOnSubsequentGame(as, Ms) : await Bs.e.playOnFirstGame(as, Ms);
```

#### 4152. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28145` → after: `L27853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27853) · [Before (L28145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28145)

```diff
-       (0, fF.m)(), (0, zF.k)(As()), (0, MF.e)();
+       (0, Ws.n)(), (0, Os.l)(ba()), (0, Es.d)();
```

#### 4153. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28148` → after: `L27856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27856) · [Before (L28148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28148)

```diff
-       return (0, Fs.e)(KF) && vK.h.ensureWorker(), us(...cF)
+       return (0, Ma.c)(Ps) && sa.g.ensureWorker(), ga(...Ms)
```

#### 4154. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28150-L28151` → after: `L27858-L27859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27858-L27859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27858-L27859) · [Before (L28150-L28151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28150-L28151)

```diff
-     mF.k.subscribe("appManagerUpdated|gameState", (FF => {
-       "landingPage" === FF && vK.h.stopWorker()
+     es.l.subscribe("appManagerUpdated|gameState", (ss => {
+       "landingPage" === ss && sa.g.stopWorker()
```

#### 4155. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28161` → after: `L27869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27869) · [Before (L28161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28161)

```diff
-     const ts = [0, 1, 8, 255, "length", "undefined", 2, void 0, "c", 4, "a", 63, 6, "fromCodePoint", 7, 12, "push", 208, null, 114, "i", "g", 91, 242, 8191, 88, 13, 14, !1, "b", 120, 136, 144, 5, 127, 128, 130, 131, 123, 237, 9, "e", 3, "j", 101, 211, "d", 132, 44, 62, 246, "mV", … [truncated]
+     const Ga = [1, 25, 0, 8, 3, 141, 119, 5, 95, 4, 255, "length", "undefined", "a", void 0, 83, "d", 2, 63, 6, "fromCodePoint", 7, 12, "push", 88, 91, 92, 93, 85, 8191, 13, 14, "e", "b", 229, 46, "i", 122, 172, null, 209, "h", "c", 9, "g", 193, "eZ", "j", "pE", "Iss", "f", 210,  … [truncated]
```

#### 4156. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28164-L28169` → after: `L27872-L27875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27872-L27875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27872-L27875) · [Before (L28164-L28169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28164-L28169)

```diff
-       return FF[ts[4]] = ts[1], typeof rs[FF[ts[0]]] === ts[5] ? rs[FF[ts[0]]] = function(FF) {
-         var cF, IF, KF, sF, AF, uF, iF;
-         for (Ps(cF = "" + (FF || ""), IF = cF.length, KF = [], sF = ts[0], AF = ts[0], uF = -ts[1]), iF = ts[0]; iF < IF; iF++) {
-           var bF = 'Wz:Tv3ui5m!%[/B|g#2N_(J874sA~oqy9Z6<bFQXtrk+VH].;,&d`I@h=nCxKLl*?SeM{GwU1Ra">f}P^0)YOEp$jDc'.indexOf(cF[iF]);
-           if (bF !== -ts[1])
-             if (uF < ts[0]) uF = bF;
+       return ss[Ga[11]] = Ga[0], typeof Xa[ss[Ga[2]]] === Ga[12] ? Xa[ss[Ga[2]]] = function(...ss) {
+         for (Ia(ss[Ga[11]] = Ga[0], ss[Ga[0]] = ':[u9y7!>*_6$%a5(q<tdMmzD,`^|OHXG4eBb]CxhS+"0pJN~VokcYW2Q#AKP3l;ETj/.rgviw8)ZnFI}&sf@1=UR?{L', ss[Ga[1]] = "" + (ss[Ga[2]] || ""), ss[Ga[4]] = ss[Ga[1]].length, ss[Ga[9]] = [], ss[Ga[7]] = Ga[2], ss[-Ga[8]] = Ga[2], ss[-Ga[6]] = -Ga … [truncated]
+           if (ss[-Ga[5]] = ss[Ga[0]].indexOf(ss[Ga[1]][ss[Ga[3]]]), ss[-Ga[5]] !== -Ga[0])
+             if (ss[-Ga[6]] < Ga[2]) ss[-Ga[6]] = ss[-Ga[5]];
```

#### 4157. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28171` → after: `L27877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27877) · [Before (L28171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28171)

```diff
-               Ps(uF += bF * ts[22], sF |= uF << AF, AF += (uF & ts[24]) > ts[25] ? ts[26] : ts[27]);
+               Ia(ss[-Ga[6]] += ss[-Ga[5]] * Ga[25], ss[Ga[7]] |= ss[-Ga[6]] << ss[-Ga[8]], ss[-Ga[8]] += (ss[-Ga[6]] & Ga[29]) > Ga[24] ? Ga[30] : Ga[31]);
```

#### 4158. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28173-L28179` → after: `L27879-L27883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27879-L27883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27879-L27883) · [Before (L28173-L28179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28173-L28179)

```diff
-                 Ps(KF.push(sF & ts[3]), sF >>= ts[2], AF -= ts[2])
-               } while (AF > ts[14]);
-               uF = -ts[1]
-             }
-         }
-         return uF > -ts[1] && KF.push((sF | uF << AF) & ts[3]), ps(KF)
-       }(Gs[FF[ts[0]]]) : rs[FF[ts[0]]]
+                 Ia(ss[Ga[9]].push(ss[Ga[7]] & Ga[10]), ss[Ga[7]] >>= Ga[3], ss[-Ga[8]] -= Ga[3])
+               } while (ss[-Ga[8]] > Ga[21]);
+               ss[-Ga[6]] = -Ga[0]
+             } return ss[-Ga[6]] > -Ga[0] && ss[Ga[9]].push((ss[Ga[7]] | ss[-Ga[6]] << ss[-Ga[8]]) & Ga[10]), Ua(ss[Ga[9]])
+       }(da[ss[Ga[2]]]) : Xa[ss[Ga[2]]]
```

#### 4159. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28183` → after: `L27887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27887) · [Before (L28183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28183)

```diff
-       return FF[ts[4]] = ts[1], typeof Qs !== ts[5] && Qs ? (new Qs).decode(new Ys(FF[ts[0]])) : typeof zs !== ts[5] && zs ? zs.from(FF[ts[0]]).toString("utf-8") : Vs(FF[ts[0]])
+       return ss[Ga[11]] = Ga[0], typeof Ba !== Ga[12] && Ba ? (new Ba).decode(new Oa(ss[Ga[2]])) : typeof Ja !== Ga[12] && Ja ? Ja.from(ss[Ga[2]]).toString("utf-8") : ta(ss[Ga[2]])
```

#### 4160. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28187` → after: `L27891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27891) · [Before (L28187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28187)

```diff
-     Ps(rs = {}, Gs = ["Jd]i7Yr*Sn(;5XuQyK`f.d*z}IU*&,d6Rdlh/", "[n{I`)4i+#y!<BF4M~B`+d/i,KIv[Tyq*@x9/>W", "`@^m_tMn]%y_3KKq3n}va0c]K#|87.fNrluhnfa7|2%{e4/X|z", "{~bf4YzGkl6!w0)~H83y[hzIf%", "5]`oF{E8@N02!0%4OX)52", 'Xs$~&dm"V=Y|w/ts_aLi&,v2a#fzyB267ayRA', "htP`bLxzZKJ>!&TyCtSd=CI … [truncated]
+     Ia(Xa = {}, da = ["l;:2#EI%_jWn&yVBH39kT3SK72H<}^tBz_8c6g4]l$g8:i%", 'v;972FjbL$Km|^;,"cWOjQK,&(Nm?~A+Y_(e@x~~3$R4r(/,e3%>', "RPOGGIN%}3/&P@^HMAd6OS<d0*mBI`r<VcfFd@kXf2?4[", "X3iy#K),l#arQP!tj9JQ8nUS:%=)&&ndPCzQfnvU]2q}Vqgtu3{!})$+N#2", 'ocLF};cd:t8b"o.<CrV|xo4YG(rvhiL"=`a>5' … [truncated]
```

#### 4161. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28199` → after: `L27903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27903) · [Before (L28199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28199)

```diff
-         Ps(FF = Object, cF[ts[16]]("".__proto__.constructor.name))
+         Ia(ss = Object, Ms[Ga[23]]("".__proto__.constructor.name))
```

#### 4162. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28201-L28204` → after: `L27905-L27908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27905-L27908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27905-L27908) · [Before (L28201-L28204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28201-L28204)

```diff
-       FF: for (IF = ts[0]; IF < KF[ts[4]]; IF++) try {
-         var sF;
-         for (FF = KF[IF](), sF = ts[0]; sF < cF[ts[4]]; sF++)
-           if (typeof FF[cF[sF]] === ts[5]) continue FF;
+       ss: for (qs = Ga[2]; qs < Ps[Ga[11]]; qs++) try {
+         var as;
+         for (ss = Ps[qs](), as = Ga[2]; as < Ms[Ga[11]]; as++)
+           if (typeof ss[Ms[as]] === Ga[12]) continue ss;
```

#### 4163. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28208-L28209` → after: `L27912-L27913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27912-L27913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27912-L27913) · [Before (L28208-L28209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28208-L28209)

```diff
-     }() || {}, Qs = ks.TextDecoder, Ys = ks.Uint8Array, zs = ks.zG, Bs = ks.String || String, Ss = ks.Array || Array, Vs = function(...FF) {
-       return Ps(FF[ts[4]] = ts[0], FF[-ts[17]] = new Ss(ts[35]), FF[ts[8]] = Bs[ts[13]] || Bs.fromCharCode, FF[ts[6]] = []),
+     }() || {}, Ba = oa.TextDecoder, Oa = oa.Uint8Array, Ja = oa.hz, ia = oa.String || String, Da = oa.Array || Array, ta = function(...ss) {
+       return Ia(ss[Ga[11]] = Ga[2], ss[Ga[13]] = new Da(Ga[59]), ss[Ga[0]] = ia[Ga[20]] || ia.fromCharCode, ss[-Ga[15]] = []),
```

#### 4164. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28211-L28237` → after: `L27915-L27926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27915-L27926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27915-L27926) · [Before (L28211-L28237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28211-L28237)

```diff
-           for (Ps(cF[ts[4]] = ts[1], cF[ts[10]] = ts[7], cF[ts[6]] = ts[7], cF[ts[8]] = cF[ts[0]][ts[4]], FF[ts[6]][ts[4]] = ts[0]), cF[ts[9]] = ts[0]; cF[ts[9]] < cF[ts[8]];) Ps(cF[ts[6]] = cF[ts[0]][cF[ts[9]]++], cF[ts[6]] <= ts[34] ? cF[ts[10]] = cF[ts[6]] : cF[ts[6]] <= 223 ? … [truncated]
-           return FF[ts[6]].join("")
-         }
-     }()), Rs(113) in fs && function() {
-       var FF = function(...FF) {
-         Ps(FF[ts[4]] = ts[1], this.capacity = FF[ts[0]], this.length = ts[0], this.map = {}, this.head = ts[18], this.tail = ts[18])
-       };
-       Ps(FF.prototype.get = function(...FF) {
-         var cF;
-         return Ps(FF[ts[4]] = ts[1], cF = this.map[FF[ts[0]]]), cF ? (this.remove(cF), this.insert(cF.key, cF.val), cF.val) : -ts[1]
-       }, FF.prototype.put = function(...FF) {
-         Ps(FF[ts[4]] = ts[6], this.map[FF[ts[0]]] ? (this.remove(this.map[FF[ts[0]]]), this.insert(FF[ts[0]], FF[ts[1]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(FF[ts[0]], FF[ts[1]])) : (this.insert(FF[ts[0]], FF[ts[1]]), this.length++))
-       }, FF.prototype.remove = function(FF) {
-         var cF, IF = FF.prev;
-         (cF = FF.next) && (cF.prev = IF), IF && (IF.next = cF), this.head === FF && (this.head = cF), this.tail === FF && (this.tail = IF), delete this.map[FF.key]
-       }, FF.prototype.insert = function(...FF) {
- ... (11 more removed lines; see GitHub link above)
+           for (Ia(Ms[Ga[11]] = Ga[0], Ms[Ga[13]] = Ga[14], Ms[Ga[17]] = Ga[14], Ms[Ga[4]] = Ms[Ga[2]][Ga[11]], ss[-Ga[15]][Ga[11]] = Ga[2]), Ms[Ga[16]] = Ga[2]; Ms[Ga[16]] < Ms[Ga[4]];) Ia(Ms[Ga[17]] = Ms[Ga[2]][Ms[Ga[16]]++], Ms[Ga[17]] <= Ga[58] ? Ms[Ga[13]] = Ms[Ga[17]] : Ms[G … [truncated]
+           return ss[-Ga[15]].join("")
+         }
+     }());
+     const Wa = atob(Za(82) + Za(Ga[15]) + Za(84) + "Vy"),
+       Ea = atob(Za(Ga[28]) + Za(86) + Za(87)),
+       ca = atob(Za(Ga[24]) + Za(89) + Za(90) + "Q="),
+       Sa = atob(Za(Ga[25]) + Za(Ga[26]) + Za(Ga[27])),
+       pa = atob(Za(94) + Za(Ga[26]) + Za(Ga[27])),
+       Ha = atob(Za(Ga[28]) + Za(Ga[8])),
+       Ka = atob(Za(96) + "g="),
+       na = atob(Za(97) + "h0");
```

#### 4165. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28242-L28244` → after: `L27931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27931) · [Before (L28242-L28244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28242-L28244)

```diff
-     setInterval((() => {
-       var FF;
- 
+     setInterval(((...ss) => {
```

#### 4166. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28246-L28249` → after: `L27933-L27938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27933-L27938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27933-L27938) · [Before (L28246-L28249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28246-L28249)

```diff
-         return FF[ts[4]] = ts[1], typeof rs[FF[ts[0]]] === ts[5] ? rs[FF[ts[0]]] = function(...FF) {
-           for (Ps(FF[ts[4]] = ts[1], FF[ts[39]] = '&uy:}5<?zKjv%r~CSwUTP(B|Y$/FoR[sx2AL`Ne1dg3^l,QncpZ=7;I0WmH>Vt.MOqhDb4E)+6#fJi8{*G]!X9a_"@k', FF[ts[29]] = "" + (FF[ts[0]] || ""), FF[ts[8]] = FF[ts[29]].length, FF[ts[9]] = [], FF[ts[41]] = ts[0], FF[ts[12]] = ts[0], FF[ts[21]]  … [truncated]
-             if (FF[ts[40]] = FF[ts[39]].indexOf(FF[ts[29]][FF[ts[2]]]), FF[ts[40]] !== -ts[1])
-               if (FF[ts[21]] < ts[0]) FF[ts[21]] = FF[ts[40]];
+         return ss[Ga[11]] = Ga[0], typeof Xa[ss[Ga[2]]] === Ga[12] ? Xa[ss[Ga[2]]] = function(ss) {
+           var Ms, qs, Ps, as, Ys, bs, gs;
+           for (Ia(Ms = "" + (ss || ""), qs = Ms.length, Ps = [], as = Ga[2], Ys = Ga[2], bs = -Ga[0]), gs = Ga[2]; gs < qs; gs++) {
+             var vs = 'iGp2_yr$n|?uNQB.Cx`(kJb:;V/K[]hLtR3)X,YS9qo=H7ads}W5*j&Ov"lFTU<+D>IM!w0AE6mP~g@1f4#^e%Z{zc8'.indexOf(Ms[gs]);
+             if (vs !== -Ga[0])
+               if (bs < Ga[2]) bs = vs;
```

#### 4167. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28251` → after: `L27940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27940) · [Before (L28251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28251)

```diff
-                 Ps(FF[ts[21]] += FF[ts[40]] * ts[22], FF[ts[41]] |= FF[ts[21]] << FF[ts[12]], FF[ts[12]] += (FF[ts[21]] & ts[24]) > ts[25] ? ts[26] : ts[27]);
+                 Ia(bs += vs * Ga[25], as |= bs << Ys, Ys += (bs & Ga[29]) > Ga[24] ? Ga[30] : Ga[31]);
```

#### 4168. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28253-L28257` → after: `L27942-L27948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27942-L27948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27942-L27948) · [Before (L28253-L28257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28253-L28257)

```diff
-                   Ps(FF[ts[9]].push(FF[ts[41]] & ts[3]), FF[ts[41]] >>= ts[2], FF[ts[12]] -= ts[2])
-                 } while (FF[ts[12]] > ts[14]);
-                 FF[ts[21]] = -ts[1]
-               } return FF[ts[21]] > -ts[1] && FF[ts[9]].push((FF[ts[41]] | FF[ts[21]] << FF[ts[12]]) & ts[3]), ps(FF[ts[9]])
-         }(Gs[FF[ts[0]]]) : rs[FF[ts[0]]]
+                   Ia(Ps.push(as & Ga[10]), as >>= Ga[3], Ys -= Ga[3])
+                 } while (Ys > Ga[21]);
+                 bs = -Ga[0]
+               }
+           }
+           return bs > -Ga[0] && Ps.push((as | bs << Ys) & Ga[10]), Ua(Ps)
+         }(da[ss[Ga[2]]]) : Xa[ss[Ga[2]]]
```

#### 4169. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28260-L28262` → after: `L27952-L27954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27952-L27954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27952-L27954) · [Before (L28260-L28262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28260-L28262)

```diff
-         [Rs(ts[31]) + cF(137)]: IF, [cF(138) + cF(139) + cF(140) + cF(141)]: sF, [cF(142) + cF(143)]: iF
-       } = (ts[0], eF[ts[41]])();
-       if (!(ts[0], DF[ts[46]])() || IF === ts[18]) {
+         [Ms(98) + Ms(99)]: qs, [Ms(100) + Ms(101) + Ms(102)]: as, [Ms(103) + Ms(104)]: gs
+       } = (0, cs[Ga[32]])();
+       if (!(0, Ss[Ga[32]])() || qs === Ga[39]) {
```

#### 4170. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28264-L28266` → after: `L27956-L27958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27956-L27958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27956-L27958) · [Before (L28264-L28266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28264-L28266)

```diff
-           for (Ps(FF[ts[4]] = ts[1], FF[ts[10]] = 'u!b`kr[_A)]X%"h:>zLM1BvpfR;iUxg@Fq{yje=89J724}Wcm&YaSKdV?+Z*T$CH5|sw6GI/^0D,E<.N3#~O(PnQlto', FF[ts[6]] = "" + (FF[ts[0]] || ""), FF[ts[42]] = FF[ts[6]].length, FF[ts[9]] = [], FF[-ts[45]] = ts[0], FF[ts[12]] = ts[0], FF[ts[44]]  … [truncated]
-             if (FF[ts[43]] = FF[ts[10]].indexOf(FF[ts[6]][FF[ts[2]]]), FF[ts[43]] !== -ts[1])
-               if (FF[ts[44]] < ts[0]) FF[ts[44]] = FF[ts[43]];
+           for (Ia(ss[Ga[11]] = Ga[0], ss[-Ga[35]] = '16`^%~=8*><x.(;0/#|]twC7apFjqRBh":V$snlLvzfD?Mc9Q+&yUkOieW4)A@g5Ho2IJG,!PYZ3b}Sr[{dNXEmTu_K', ss[Ga[33]] = "" + (ss[Ga[2]] || ""), ss[Ga[4]] = ss[Ga[33]].length, ss[-Ga[38]] = [], ss[-Ga[37]] = Ga[2], ss[Ga[19]] = Ga[2], ss[Ga[ … [truncated]
+             if (ss[Ga[36]] = ss[-Ga[35]].indexOf(ss[Ga[33]][ss[-Ga[34]]]), ss[Ga[36]] !== -Ga[0])
+               if (ss[Ga[21]] < Ga[2]) ss[Ga[21]] = ss[Ga[36]];
```

#### 4171. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28268` → after: `L27960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27960) · [Before (L28268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28268)

```diff
-                 Ps(FF[ts[44]] += FF[ts[43]] * ts[22], FF[-ts[45]] |= FF[ts[44]] << FF[ts[12]], FF[ts[12]] += (FF[ts[44]] & ts[24]) > ts[25] ? ts[26] : ts[27]);
+                 Ia(ss[Ga[21]] += ss[Ga[36]] * Ga[25], ss[-Ga[37]] |= ss[Ga[21]] << ss[Ga[19]], ss[Ga[19]] += (ss[Ga[21]] & Ga[29]) > Ga[24] ? Ga[30] : Ga[31]);
```

#### 4172. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28270-L28273` → after: `L27962-L27965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27962-L27965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27962-L27965) · [Before (L28270-L28273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28270-L28273)

```diff
-                   Ps(FF[ts[9]].push(FF[-ts[45]] & ts[3]), FF[-ts[45]] >>= ts[2], FF[ts[12]] -= ts[2])
-                 } while (FF[ts[12]] > ts[14]);
-                 FF[ts[44]] = -ts[1]
-               } return FF[ts[44]] > -ts[1] && FF[ts[9]].push((FF[-ts[45]] | FF[ts[44]] << FF[ts[12]]) & ts[3]), ps(FF[ts[9]])
+                   Ia(ss[-Ga[38]].push(ss[-Ga[37]] & Ga[10]), ss[-Ga[37]] >>= Ga[3], ss[Ga[19]] -= Ga[3])
+                 } while (ss[Ga[19]] > Ga[21]);
+                 ss[Ga[21]] = -Ga[0]
+               } return ss[Ga[21]] > -Ga[0] && ss[-Ga[38]].push((ss[-Ga[37]] | ss[Ga[21]] << ss[Ga[19]]) & Ga[10]), Ua(ss[-Ga[38]])
```

#### 4173. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28277` → after: `L27969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27969) · [Before (L28277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28277)

```diff
-           return FF[ts[4]] = ts[1], typeof rs[FF[ts[0]]] === ts[5] ? rs[FF[ts[0]]] = GF(Gs[FF[ts[0]]]) : rs[FF[ts[0]]]
+           return ss[Ga[11]] = Ga[0], typeof Xa[ss[Ga[2]]] === Ga[12] ? Xa[ss[Ga[2]]] = Xs(da[ss[Ga[2]]]) : Xa[ss[Ga[2]]]
```

#### 4174. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28281` → after: `L27973-L27986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27973-L27986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27973-L27986) · [Before (L28281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28281)

```diff
-           FF[ts[4]] = ts[0]
+           Ia(ss[Ga[11]] = Ga[2], ss[Ga[13]] = function(ss) {
+             var Ms, qs, Ps, as, Ys = ss.length;
+             for (Ia(Ms = [], qs = Ga[2], Ps = Ga[2], ss.sort(((ss, Ms) => ss - Ms))), as = Ga[2]; as < Ys; as++)
+               if (!(as > Ga[2] && ss[as] === ss[as - Ga[0]]))
+                 for (Ia(qs = as + Ga[0], Ps = Ys - Ga[0]); qs < Ps;)
+                   if (ss[as] + ss[qs] + ss[Ps] < Ga[2]) qs++;
+                   else if (ss[as] + ss[qs] + ss[Ps] > Ga[2]) Ps--;
+             else {
+               for (Ms.push([ss[as], ss[qs], ss[Ps]]); qs < Ps && ss[qs] === ss[qs + Ga[0]];) qs++;
+               for (; qs < Ps && ss[Ps] === ss[Ps - Ga[0]];) Ps--;
+               Ia(qs++, Ps--)
+             }
+             return Ms
+           }, console.log(ss[Ga[13]]))
```

#### 4175. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28283` → after: `L27988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27988) · [Before (L28283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28283)

```diff
-         return void(kF(ts[32]) in fs && YF())
+         return void(ds(105) + "1" in Qa && Bs())
```

#### 4176. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28285-L28286` → after: `L27990-L27991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27990-L27991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27990-L27991) · [Before (L28285-L28286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28285-L28286)

```diff
-       const bF = (ts[0], DF[ts[46]])()[cF(145)][cF(146)]();
-       if (bF === ts[18]) {
+       const vs = (0, Ss[Ga[32]])()[Ms(106)][Ms(107)]();
+       if (vs === Ga[39]) {
```

#### 4177. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28288-L28322` → after: `L27993-L28044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R27993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L27993-L28044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L27993-L28044) · [Before (L28288-L28322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28288-L28322)

```diff
-           function cF(...FF) {
-             return FF[ts[4]] = ts[1], typeof rs[FF[ts[0]]] === ts[5] ? rs[FF[ts[0]]] = function(...FF) {
-               for (Ps(FF[ts[4]] = ts[1], FF[ts[47]] = 'w9AD$!VKOvtpqX2,}fozR=r@3?/i)ge[xMW7ISk"Lb0d(aG^UH{Pu.m;J<&F5_6BsC]jZ8y+`4#*~>|NYQ1E:cTnlh%', FF[-ts[32]] = "" + (FF[ts[0]] || ""), FF[ts[42]] = FF[-ts[32]].length, FF[ts[46]] = [], FF[ts[49]] = ts[0], FF[ts[12]] = ts[0], FF[ … [truncated]
-                 if (FF[ts[48]] = FF[ts[47]].indexOf(FF[-ts[32]][FF[ts[15]]]), FF[ts[48]] !== -ts[1])
-                   if (FF[ts[21]] < ts[0]) FF[ts[21]] = FF[ts[48]];
-                   else {
-                     Ps(FF[ts[21]] += FF[ts[48]] * ts[22], FF[ts[49]] |= FF[ts[21]] << FF[ts[12]], FF[ts[12]] += (FF[ts[21]] & ts[24]) > ts[25] ? ts[26] : ts[27]);
-                     do {
-                       Ps(FF[ts[46]].push(FF[ts[49]] & ts[3]), FF[ts[49]] >>= ts[2], FF[ts[12]] -= ts[2])
-                     } while (FF[ts[12]] > ts[14]);
-                     FF[ts[21]] = -ts[1]
-                   } return FF[ts[21]] > -ts[1] && FF[ts[46]].push((FF[ts[49]] | FF[ts[21]] << FF[ts[12]]) & ts[3]), ps(FF[ts[46]])
-             }(Gs[FF[ts[0]]]) : rs[FF[ts[0]]]
-           }
-           FF[ts[4]] = ts[0], Ps(FF[ts[50]] = cF(148) + cF(149) + cF(150) + cF(151) + cF(152) + cF(153) + "om", FF[-ts[38]] = cF(154) + cF(155) + cF(156) + cF(157) + "?", FF[ts[8]] = cF(158) + cF(159) + cF(160) + cF(161) + cF(162) + cF(163), FF[ts[50]].match(FF[-ts[38]] + FF[ts[8] … [truncated]
-         }
- ... (19 more removed lines; see GitHub link above)
+           for (Ia(ss[Ga[11]] = Ga[0], ss[Ga[13]] = 'z1=u3|F@EeiA}[*>;dKZ:B&]TOk%!LCVxq,PYb_`HD6Ns+MJm?Sf<v.Gy~aw"7l0Rtg#{r^4o(phU25c$IjQ89nX)W/', ss[-Ga[40]] = "" + (ss[Ga[2]] || ""), ss[Ga[42]] = ss[-Ga[40]].length, ss[Ga[9]] = [], ss[Ga[7]] = Ga[2], ss[-Ga[45]] = Ga[2], ss[Ga[4 … [truncated]
+             if (ss[Ga[43]] = ss[Ga[13]].indexOf(ss[-Ga[40]][ss[Ga[41]]]), ss[Ga[43]] !== -Ga[0])
+               if (ss[Ga[44]] < Ga[2]) ss[Ga[44]] = ss[Ga[43]];
+               else {
+                 Ia(ss[Ga[44]] += ss[Ga[43]] * Ga[25], ss[Ga[7]] |= ss[Ga[44]] << ss[-Ga[45]], ss[-Ga[45]] += (ss[Ga[44]] & Ga[29]) > Ga[24] ? Ga[30] : Ga[31]);
+                 do {
+                   Ia(ss[Ga[9]].push(ss[Ga[7]] & Ga[10]), ss[Ga[7]] >>= Ga[3], ss[-Ga[45]] -= Ga[3])
+                 } while (ss[-Ga[45]] > Ga[21]);
+                 ss[Ga[44]] = -Ga[0]
+               } return ss[Ga[44]] > -Ga[0] && ss[Ga[9]].push((ss[Ga[7]] | ss[Ga[44]] << ss[-Ga[45]]) & Ga[10]), Ua(ss[Ga[9]])
+         }
+ 
+         function is(...ss) {
+           return ss[Ga[11]] = Ga[0], typeof Xa[ss[Ga[2]]] === Ga[12] ? Xa[ss[Ga[2]]] = Os(da[ss[Ga[2]]]) : Xa[ss[Ga[2]]]
+         }
+ 
+ ... (36 more added lines; see GitHub link above)
```

#### 4178. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28324-L28330` → after: `L28046-L28052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28046-L28052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28046-L28052) · [Before (L28324-L28330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28324-L28330)

```diff
-         [cF(179) + "s"]: ts[42]
-       })[cF(180)](((...FF) => {
-         FF[ts[4]] = ts[1], console[function(...FF) {
-           return FF[ts[4]] = ts[1], typeof rs[FF[ts[0]]] === ts[5] ? rs[FF[ts[0]]] = function(...FF) {
-             for (Ps(FF[ts[4]] = ts[1], FF[ts[17]] = 'U4eEAVaOlu2Nt7h{vy]/=_#B%3,d~HD6r:L^k$>QficSI|Kw5zWYqP(<.gnRJF*CM1Z&}`8ojb+9@X"?;sT0)[xGmp!', FF[ts[6]] = "" + (FF[ts[0]] || ""), FF[ts[42]] = FF[ts[6]].length, FF[-ts[58]] = [], FF[-ts[57]] = ts[0], FF[ts[55]] = ts[0], FF[ts[1 … [truncated]
-               if (FF[-ts[56]] = FF[ts[17]].indexOf(FF[ts[6]][FF[ts[2]]]), FF[-ts[56]] !== -ts[1])
-                 if (FF[ts[14]] < ts[0]) FF[ts[14]] = FF[-ts[56]];
+         [Ms(124) + "s"]: Ga[4]
+       })[Ms(125)](((...ss) => {
+         function Ms(ss) {
+           return typeof Xa[ss] === Ga[12] ? Xa[ss] = function(...ss) {
+             for (Ia(ss[Ga[11]] = Ga[0], ss[Ga[0]] = '{[v:%_9;(<uEOg@lZ.5>!+bX7rqH#xzDS3?*nJ6}sK1wGdjVWMP]ypB=8`NT~Ce"mL2tF|0RA$UIQY4,)a/ockf^&ih', ss[Ga[17]] = "" + (ss[Ga[2]] || ""), ss[Ga[42]] = ss[Ga[17]].length, ss[Ga[16]] = [], ss[-Ga[51]] = Ga[2], ss[Ga[50]] = Ga[2], ss[Ga[ … [truncated]
+               if (ss[Ga[36]] = ss[Ga[0]].indexOf(ss[Ga[17]][ss[Ga[41]]]), ss[Ga[36]] !== -Ga[0])
+                 if (ss[Ga[21]] < Ga[2]) ss[Ga[21]] = ss[Ga[36]];
```

#### 4179. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28332` → after: `L28054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28054) · [Before (L28332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28332)

```diff
-                   Ps(FF[ts[14]] += FF[-ts[56]] * ts[22], FF[-ts[57]] |= FF[ts[14]] << FF[ts[55]], FF[ts[55]] += (FF[ts[14]] & ts[24]) > ts[25] ? ts[26] : ts[27]);
+                   Ia(ss[Ga[21]] += ss[Ga[36]] * Ga[25], ss[-Ga[51]] |= ss[Ga[21]] << ss[Ga[50]], ss[Ga[50]] += (ss[Ga[21]] & Ga[29]) > Ga[24] ? Ga[30] : Ga[31]);
```

#### 4180. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28334-L28339` → after: `L28056-L28064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28056-L28064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28056-L28064) · [Before (L28334-L28339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28334-L28339)

```diff
-                     Ps(FF[-ts[58]].push(FF[-ts[57]] & ts[3]), FF[-ts[57]] >>= ts[2], FF[ts[55]] -= ts[2])
-                   } while (FF[ts[55]] > ts[14]);
-                   FF[ts[14]] = -ts[1]
-                 } return FF[ts[14]] > -ts[1] && FF[-ts[58]].push((FF[-ts[57]] | FF[ts[14]] << FF[ts[55]]) & ts[3]), ps(FF[-ts[58]])
-           }(Gs[FF[ts[0]]]) : rs[FF[ts[0]]]
-         }(181)](FF[ts[0]])
+                     Ia(ss[Ga[16]].push(ss[-Ga[51]] & Ga[10]), ss[-Ga[51]] >>= Ga[3], ss[Ga[50]] -= Ga[3])
+                   } while (ss[Ga[50]] > Ga[21]);
+                   ss[Ga[21]] = -Ga[0]
+                 } return ss[Ga[21]] > -Ga[0] && ss[Ga[16]].push((ss[-Ga[51]] | ss[Ga[21]] << ss[Ga[50]]) & Ga[10]), Ua(ss[Ga[16]])
+           }(da[ss]) : Xa[ss]
+         }
+         ss[Ga[11]] = Ga[0], Ms(126) in Qa && function(...ss) {
+           ss[Ga[11]] = Ga[2]
+         }(), console[Ms(129)](ss[Ga[2]])
```

#### 4181. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28343` → after: `L28068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28068) · [Before (L28343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28343)

```diff
-   42207: (FF, cF, IF) => {
+   42292: (ss, Ms, qs) => {
```

#### 4182. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28345` → after: `L28070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28070) · [Before (L28345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28345)

```diff
-       d: () => uF
+       b: () => bs
```

#### 4183. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28347-L28349` → after: `L28072-L28074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28072-L28074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28072-L28074) · [Before (L28347-L28349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28347-L28349)

```diff
-     var KF = IF(440),
-       sF = IF(810),
-       AF = IF(49);
+     var Ps = qs(436),
+       as = qs(830),
+       Ys = qs(36);
```

#### 4184. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28352` → after: `L28077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28077) · [Before (L28352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28352)

```diff
-       AF.g.setItem(KF.Ub, AF.g.getItem(KF.Ub) + 1), (0, sF.is99NightsCrazyGamesBundle)() && AF.g.setItem(KF.Sb, AF.g.getItem(KF.Sb) + 1)
+       Ys.h.setItem(Ps.Sb, Ys.h.getItem(Ps.Sb) + 1), (0, as.is99NightsCrazyGamesBundle)() && Ys.h.setItem(Ps.Ob, Ys.h.getItem(Ps.Ob) + 1)
```

#### 4185. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28355` → after: `L28080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28080) · [Before (L28355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28355)

```diff
-   42221: (FF, cF, IF) => {
+   42307: (ss, Ms, qs) => {
```

#### 4186. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28357` → after: `L28082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28082) · [Before (L28357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28357)

```diff
-       c: () => AF
+       d: () => Ys
```

#### 4187. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28359-L28360` → after: `L28084-L28085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28084-L28085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28084-L28085) · [Before (L28359-L28360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28359-L28360)

```diff
-     var KF = IF(34),
-       sF = IF(2266);
+     var Ps = qs(28),
+       as = qs(2348);
```

#### 4188. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28364-L28366` → after: `L28089-L28091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28089-L28091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28089-L28091) · [Before (L28364-L28366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28364-L28366)

```diff
-       const AF = (0, sF.l)(null !== (cF = null === (IF = sF.u.toggleFreeCam) || void 0 === IF ? void 0 : IF[0]) && void 0 !== cF ? cF : null);
-       KF.k.YG("showBottomMessage", {
-         message: `Free Camera ${FF?"Enabled":"Disabled"}${AF?` - Press ${AF} to toggle`:""}`,
+       const Ys = (0, as.q)(null !== (Ms = null === (qs = as.z.toggleFreeCam) || void 0 === qs ? void 0 : qs[0]) && void 0 !== Ms ? Ms : null);
+       Ps.l.ez("showBottomMessage", {
+         message: `Free Camera ${ss?"Enabled":"Disabled"}${Ys?` - Press ${Ys} to toggle`:""}`,
```

#### 4189. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28372` → after: `L28097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28097) · [Before (L28372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28372)

```diff
-   8246: (FF, cF, IF) => {
+   8138: (ss, Ms, qs) => {
```

#### 4190. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28374` → after: `L28099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28099) · [Before (L28374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28374)

```diff
-       d: () => sF
+       c: () => as
```

#### 4191. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28380` → after: `L28105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28105) · [Before (L28380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28380)

```diff
-     function sF(FF) {
+     function as(ss) {
```

#### 4192. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28389` → after: `L28114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28114) · [Before (L28389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28389)

```diff
-   38825: (FF, cF, IF) => {
+   38767: (ss, Ms, qs) => {
```

#### 4193. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28391-L28392` → after: `L28116-L28117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28116-L28117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28116-L28117) · [Before (L28391-L28392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28391-L28392)

```diff
-       c: () => sF,
-       g: () => uF
+       e: () => as,
+       i: () => bs
```

#### 4194. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28394` → after: `L28119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28119) · [Before (L28394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28394)

```diff
-     var KF = IF(9839);
+     var Ps = qs(9728);
```

#### 4195. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28396` → after: `L28121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28121) · [Before (L28396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28396)

```diff
-     function sF(FF) {
+     function as(ss) {
```

#### 4196. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28401` → after: `L28126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28126) · [Before (L28401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28401)

```diff
-         path: "string" === typeof KF ? KF : KF.join(" ")
+         path: "string" === typeof Ps ? Ps : Ps.join(" ")
```

#### 4197. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28405` → after: `L28130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28130) · [Before (L28405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28405)

```diff
-       ["trophy", sF(KF.c)]
+       ["trophy", as(Ps.f)]
```

#### 4198. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28410` → after: `L28135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28135) · [Before (L28410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28410)

```diff
-       return null !== (cF = AF.get(FF)) && void 0 !== cF ? cF : null
+       return null !== (Ms = Ys.get(ss)) && void 0 !== Ms ? Ms : null
```

#### 4199. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28413` → after: `L28138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28138) · [Before (L28413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28413)

```diff
-   42859: (FF, cF, IF) => {
+   42924: (ss, Ms, qs) => {
```

#### 4200. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28415-L28416` → after: `L28140-L28141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28140-L28141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28140-L28141) · [Before (L28415-L28416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28415-L28416)

```diff
-       c: () => GF,
-       g: () => kF
+       b: () => Xs,
+       f: () => ds
```

#### 4201. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28418-L28419` → after: `L28143-L28144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28143-L28144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28143-L28144) · [Before (L28418-L28419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28418-L28419)

```diff
-     var KF = IF(879),
-       sF = IF(42861);
+     var Ps = qs(902),
+       as = qs(42933);
```

#### 4202. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28427` → after: `L28152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28152) · [Before (L28427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28427)

```diff
-       return null === FF.amount || 1 === FF.amount ? FF.name : `${FF.amount} ${FF.name}`
+       return null === ss.amount || 1 === ss.amount ? ss.name : `${ss.amount} ${ss.name}`
```

#### 4203. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28429-L28431` → after: `L28154-L28156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28154-L28156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28154-L28156) · [Before (L28429-L28431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28429-L28431)

```diff
-     var bF = IF(42866),
-       oF = IF(2331),
-       rF = IF(1582);
+     var vs = qs(42941),
+       Fs = qs(2402),
+       zs = qs(1654);
```

#### 4204. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28434` → after: `L28159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28159) · [Before (L28434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28434)

```diff
-       if (!FF) return bF.e;
+       if (!ss) return vs.c;
```

#### 4205. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28437-L28438` → after: `L28162-L28163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28162-L28163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28162-L28163) · [Before (L28437-L28438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28437-L28438)

```diff
-       const AF = KF.g.qG,
-         uF = (0, sF.f)(null !== cF && void 0 !== cF ? cF : IF, AF),
+       const Ys = Ps.f.bX,
+         bs = (0, as.f)(null !== Ms && void 0 !== Ms ? Ms : qs, Ys),
```

#### 4206. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28440-L28443` → after: `L28165-L28168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28165-L28168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28165-L28168) · [Before (L28440-L28443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28440-L28443)

```diff
-       return iF ? (0, sF.d)(uF, AF, ((cF, IF, KF) => {
-         const sF = iF(cF, IF, KF);
-         return 0 === sF ? null : FF.blockName(sF).split("|")[0]
-       }), IF) : `The chunk from ${uF.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${IF.map(Math.floor).join(" ")}.`
+       return gs ? (0, as.c)(bs, Ys, ((Ms, qs, Ps) => {
+         const as = gs(Ms, qs, Ps);
+         return 0 === as ? null : ss.blockName(as).split("|")[0]
+       }), qs) : `The chunk from ${bs.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${qs.map(Math.floor).join(" ")}.`
```

#### 4207. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28448-L28450` → after: `L28173-L28175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28173-L28175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28173-L28175) · [Before (L28448-L28450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28448-L28450)

```diff
-       if (!FF) return bF.h;
-       const sF = FF.playerFeet();
-       if (!sF) return "The player isn't in the world yet, so nothing in it can be seen.";
+       if (!ss) return vs.e;
+       const as = ss.playerFeet();
+       if (!as) return "The player isn't in the world yet, so nothing in it can be seen.";
```

#### 4208. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28457-L28459` → after: `L28182-L28184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28182-L28184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28182-L28184) · [Before (L28457-L28459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28457-L28459)

```diff
-         null !== FF.game && cF.push(`Game: ${FF.game}.`);
-         const IF = null === FF.health ? "" : `, health ${Math.round(FF.health)}${null===FF.maxHealth?"":` of ${Math.round(FF.maxHealth)}`}`;
-         cF.push(`The player (the creator) stands at ${uF(FF.position)}${IF}, ${FF.creative?"in":"not in"} creative mode.`);
+         null !== ss.game && Ms.push(`Game: ${ss.game}.`);
+         const qs = null === ss.health ? "" : `, health ${Math.round(ss.health)}${null===ss.maxHealth?"":` of ${Math.round(ss.maxHealth)}`}`;
+         Ms.push(`The player (the creator) stands at ${bs(ss.position)}${qs}, ${ss.creative?"in":"not in"} creative mode.`);
```

#### 4209. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28461-L28463` → after: `L28186-L28188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28186-L28188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28186-L28188) · [Before (L28461-L28463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28461-L28463)

```diff
-         cF.push(KF ? `Holding (slot ${FF.heldSlot}): ${iF(KF)}.` : `Holding nothing (slot ${FF.heldSlot} is empty).`);
-         const sF = FF.slots.flatMap(((FF, cF) => FF ? [`slot ${cF}: ${iF(FF)}`] : []));
-         cF.push(sF.length > 0 ? `Inventory: ${sF.join(", ")}.` : "Inventory: empty.");
+         Ms.push(Ps ? `Holding (slot ${ss.heldSlot}): ${gs(Ps)}.` : `Holding nothing (slot ${ss.heldSlot} is empty).`);
+         const as = ss.slots.flatMap(((ss, Ms) => ss ? [`slot ${Ms}: ${gs(ss)}`] : []));
+         Ms.push(as.length > 0 ? `Inventory: ${as.join(", ")}.` : "Inventory: empty.");
```

#### 4210. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28470` → after: `L28195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28195) · [Before (L28470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28470)

```diff
-             const IF = "player" === FF.kind ? `player "${FF.name||"?"}"` : FF.name && FF.name !== FF.kind ? `${FF.kind} "${FF.name}"` : FF.kind,
+             const qs = "player" === ss.kind ? `player "${ss.name||"?"}"` : ss.name && ss.name !== ss.kind ? `${ss.kind} "${ss.name}"` : ss.kind,
```

#### 4211. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28472` → after: `L28197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28197) · [Before (L28472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28472)

```diff
-             cF.push(`- ${IF} at ${uF(FF.position)}, ${KF} block${1===KF?"":"s"} away`)
+             Ms.push(`- ${qs} at ${bs(ss.position)}, ${Ps} block${1===Ps?"":"s"} away`)
```

#### 4212. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28474` → after: `L28199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28199) · [Before (L28474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28474)

```diff
-           oF.length > AF && cF.push(`- and ${oF.length-AF} more further away`)
+           Fs.length > Ys && Ms.push(`- and ${Fs.length-Ys} more further away`)
```

#### 4213. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28476` → after: `L28201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28201) · [Before (L28476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28476)

```diff
-         return FF.droppedItems > 0 && cF.push(`${FF.droppedItems} dropped item${1===FF.droppedItems?" is":"s are"} on the ground nearby.`), cF.join("\n")
+         return ss.droppedItems > 0 && Ms.push(`${ss.droppedItems} dropped item${1===ss.droppedItems?" is":"s are"} on the ground nearby.`), Ms.join("\n")
```

#### 4214. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28478-L28482` → after: `L28203-L28207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28203-L28207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28203-L28207) · [Before (L28478-L28482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28478-L28482)

```diff
-         game: null !== (cF = (0, rF.e)().gameNameWithVariation) && void 0 !== cF ? cF : null,
-         position: sF,
-         health: null !== (IF = oF.b.get("_health")) && void 0 !== IF ? IF : null,
-         maxHealth: null !== (KF = oF.b.get("_totalMaxHealth")) && void 0 !== KF ? KF : null,
-         creative: !0 === oF.b.get("creative"),
+         game: null !== (Ms = (0, zs.e)().gameNameWithVariation) && void 0 !== Ms ? Ms : null,
+         position: as,
+         health: null !== (qs = Fs.d.get("_health")) && void 0 !== qs ? qs : null,
+         maxHealth: null !== (Ps = Fs.d.get("_totalMaxHealth")) && void 0 !== Ps ? Ps : null,
+         creative: !0 === Fs.d.get("creative"),
```

#### 4215. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L28490` → after: `L28215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R28215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L28215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/119.js#L28215) · [Before (L28490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/119.js#L28490)

```diff
-   42870: (FF, cF, IF) => {
+   42945: (ss, Ms, qs) => {
```
