# Changed — Bundle Modifications Report (Part 096 / 156)

- **Updated at**: `2026-11-29T13:25 JST`
- **Part**: `96 / 156` (**402** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 095](part-095.md) · [Part 097 →](part-097.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/90.js` (75ii39.2d2d305d → rsoc6a.fa9d956b · continued)

- **File**: `bundles/bloxd.io/chunks/js/90.js` (4821 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20)

#### 1366. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11094-L11097` → after: `L10850-L10853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10850-L10853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10850-L10853) · [Before (L11094-L11097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11094-L11097)

```diff
-               eJ = this.bloxd.getItemStat(this.mS.Yk, this.getHeldName(), "chargeStages"),
-               sJ = null !== (cJ = this.bloxd.getItemStat(this.mS.Yk, this.getHeldName(), "minChargeStateToUse")) && void 0 !== cJ ? cJ : 1,
-               nJ = this.bloxd.ncJ(this.mS.Yk),
-               WJ = this.typeObj.chargeTime * hJ.f.getQuickChargeMultiplier(nJ.getItemAtIdx(this.inInvenIdx)),
+               fX = this.bloxd.getItemStat(this.Hh.kF, this.getHeldName(), "chargeStages"),
+               aX = null !== (CX = this.bloxd.getItemStat(this.Hh.kF, this.getHeldName(), "minChargeStateToUse")) && void 0 !== CX ? CX : 1,
+               nX = this.bloxd.KRX(this.Hh.kF),
+               AX = this.typeObj.chargeTime * dX.h.getQuickChargeMultiplier(nX.getItemAtIdx(this.inInvenIdx)),
```

#### 1367. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11106-L11109` → after: `L10862-L10865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10862-L10865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10862-L10865) · [Before (L11106-L11109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11106-L11109)

```diff
-         (0, PJ.sendColyMessage)(rJ.Dh, {
-           Ai: JJ,
-           bi: ZJ,
-           wW: eJ
+         (0, oX.sendColyMessage)(HX.Qg, {
+           Sc: XX,
+           zc: RX,
+           hA: fX
```

#### 1368. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11113` → after: `L10869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10869) · [Before (L11113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11113)

```diff
-         this.sendFinishCharging(!0, JJ, iZ.b.eat(this.mS.Yk, this.inInvenIdx, this.typeObj.name)), RZ.c.play("burp", 1).rate(.9 + .2 * Math.random())
+         this.sendFinishCharging(!0, XX, cR.e.eat(this.Hh.kF, this.inInvenIdx, this.typeObj.name)), PR.d.play("burp", 1).rate(.9 + .2 * Math.random())
```

#### 1369. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11117` → after: `L10873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10873) · [Before (L11117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11117)

```diff
-         const ZJ = this.bloxd.ncJ(this.mS.Yk);
+         const RX = this.bloxd.KRX(this.Hh.kF);
```

#### 1370. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11123` → after: `L10879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10879) · [Before (L11123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11123)

```diff
-         const ZJ = this.bloxd.ncJ(this.mS.Yk);
+         const RX = this.bloxd.KRX(this.Hh.kF);
```

#### 1371. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11126` → after: `L10882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10882) · [Before (L11126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11126)

```diff
-           const eJ = 1 === JJ ? this.typeObj.meta.rootName : `${this.typeObj.meta.rootName}|meta|charging${JJ}`,
+           const fX = 1 === XX ? this.typeObj.meta.rootName : `${this.typeObj.meta.rootName}|meta|charging${XX}`,
```

#### 1372. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11134` → after: `L10890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10890) · [Before (L11134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11134)

```diff
-         super(JJ, ZJ, cJ, eJ, sJ), this.inInvenIdx = void 0, this.inUse = void 0, this.dir = void 0, this.DW = void 0, this.firstPersonPosOffset = new gJ.Jt(.1, 0, .15), this.firstPersonRotation = new gJ.Jt(0, -Math.PI / 2, Math.PI / 7)
+         super(XX, RX, CX, fX, aX), this.inInvenIdx = void 0, this.inUse = void 0, this.dir = void 0, this.yA = void 0, this.firstPersonPosOffset = new eX.tG(.1, 0, .15), this.firstPersonRotation = new eX.tG(0, -Math.PI / 2, Math.PI / 7)
```

#### 1373. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11137` → after: `L10893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10893) · [Before (L11137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11137)

```diff
-         super.selected(JJ), this.heldItemState.EY === this.mS.Yk && (this.inInvenIdx = this.bloxd.ncJ(this.mS.Yk).getSelectedSlotIndex(), this.inUse = !0)
+         super.selected(XX), this.heldItemState.Wy === this.Hh.kF && (this.inInvenIdx = this.bloxd.KRX(this.Hh.kF).getSelectedSlotIndex(), this.inUse = !0)
```

#### 1374. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11140` → after: `L10896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10896) · [Before (L11140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11140)

```diff
-         if (super.rh(JJ, ZJ), this.heldItemState.EY === this.mS.Yk && (this.inInvenIdx = this.bloxd.ncJ(this.mS.Yk).getSelectedSlotIndex(), this.inUse)) {
+         if (super.Id(XX, RX), this.heldItemState.Wy === this.Hh.kF && (this.inInvenIdx = this.bloxd.KRX(this.Hh.kF).getSelectedSlotIndex(), this.inUse)) {
```

#### 1375. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11142` → after: `L10898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10898) · [Before (L11142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11142)

```diff
-           let JJ = null !== (cJ = this.mS.aE.ncJ(this.mS.Yk).getItemAtSelectedSlot().attributes.customAttributes.target) && void 0 !== cJ ? cJ : this.mS.Iw.compassTarget;
+           let XX = null !== (CX = this.Hh.PJ.KRX(this.Hh.kF).getItemAtSelectedSlot().attributes.customAttributes.target) && void 0 !== CX ? CX : this.Hh.UW.compassTarget;
```

#### 1376. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11144-L11145` → after: `L10900-L10901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10900-L10901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10900-L10901) · [Before (L11144-L11145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11144-L11145)

```diff
-             if (!this.mS.aE.AcJ(JJ)) return;
-             JJ = this.mS.aE.vI(JJ)
+             if (!this.Hh.PJ.aCX(XX)) return;
+             XX = this.Hh.PJ.iW(XX)
```

#### 1377. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11147` → after: `L10903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10903) · [Before (L11147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11147)

```diff
-           const ZJ = this.mS.aE.wT(this.heldItemState.EY),
+           const RX = this.Hh.PJ.ZH(this.heldItemState.Wy),
```

#### 1378. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11149-L11150` → after: `L10905-L10906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10905-L10906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10905-L10906) · [Before (L11149-L11150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11149-L11150)

```diff
-             WJ = null !== (eJ = this.mS.bZJ) && void 0 !== eJ ? eJ : this.mS.camera.B5();
-           this.mS.Z5(ZJ, nJ);
+             AX = null !== (fX = this.Hh.aRX) && void 0 !== fX ? fX : this.Hh.camera.sH();
+           this.Hh.lH(RX, nX);
```

#### 1379. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11153-L11154` → after: `L10909-L10910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10909-L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10909-L10910) · [Before (L11153-L11154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11153-L11154)

```diff
-           let xJ = ((0, hJ.Pb)(PJ) - (0, hJ.Pb)(WJ)) * (180 / Math.PI) - 15;
-           xJ = xJ < 0 ? 360 + xJ : xJ, this.dir = Math.abs(Math.round(xJ / 30) + 6) % 12 + 1, this.updateItemToStage(this.dir)
+           let iX = ((0, dX.Wb)(oX) - (0, dX.Wb)(AX)) * (180 / Math.PI) - 15;
+           iX = iX < 0 ? 360 + iX : iX, this.dir = Math.abs(Math.round(iX / 30) + 6) % 12 + 1, this.updateItemToStage(this.dir)
```

#### 1380. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11158` → after: `L10914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10914) · [Before (L11158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11158)

```diff
-         const ZJ = this.bloxd.ncJ(this.mS.Yk);
+         const RX = this.bloxd.KRX(this.Hh.kF);
```

#### 1381. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11161` → after: `L10917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10917) · [Before (L11161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11161)

```diff
-           const eJ = 1 === JJ ? this.typeObj.meta.rootName : `${this.typeObj.meta.rootName}|meta|dir${JJ}`,
+           const fX = 1 === XX ? this.typeObj.meta.rootName : `${this.typeObj.meta.rootName}|meta|dir${XX}`,
```

#### 1382. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11167-L11168` → after: `L10923-L10924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10923-L10924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10923-L10924) · [Before (L11167-L11168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11167-L11168)

```diff
-     var IZ = cJ(38734),
-       wZ = cJ(186);
+     var uR = CX(38692),
+       jR = CX(210);
```

#### 1383. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11171` → after: `L10927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10927) · [Before (L11171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11171)

```diff
-       return void 0 !== JJ && null !== JJ && JJ > 0 ? JJ : void 0
+       return void 0 !== XX && null !== XX && XX > 0 ? XX : void 0
```

#### 1384. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11177` → after: `L10933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10933) · [Before (L11177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11177)

```diff
-     const bZ = 1e3 / wZ.h.clientTicksPerSecond / 2,
+     const WR = 1e3 / jR.d.clientTicksPerSecond / 2,
```

#### 1385. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11195` → after: `L10951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10951) · [Before (L11195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11195)

```diff
-         const eJ = this.restart ? JJ : function(JJ, ZJ, cJ, eJ, sJ) {
+         const fX = this.restart ? XX : function(XX, RX, CX, fX, aX) {
```

#### 1386. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11204-L11210` → after: `L10960-L10966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10960-L10966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10960-L10966) · [Before (L11204-L11210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11204-L11210)

```diff
-     var aZ = cJ(3034),
-       vZ = cJ(39475),
-       zZ = cJ(39510),
-       QZ = cJ(37888),
-       VZ = cJ(98),
-       GZ = cJ(39924),
-       kZ = cJ(640);
+     var pR = CX(3047),
+       BR = CX(39513),
+       VR = CX(39549),
+       MR = CX(37839),
+       UR = CX(123),
+       FR = CX(39934),
+       xR = CX(685);
```

#### 1387. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11213` → after: `L10969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10969) · [Before (L11213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11213)

```diff
-         this.mS = void 0, this.gunTypeObj = void 0, this.Pc = void 0, this.mS = JJ, this.gunTypeObj = ZJ, this.Pc = cJ
+         this.Hh = void 0, this.gunTypeObj = void 0, this.cC = void 0, this.Hh = XX, this.gunTypeObj = RX, this.cC = CX
```

#### 1388. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11217-L11218` → after: `L10973-L10974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10973-L10974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10973-L10974) · [Before (L11217-L11218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11217-L11218)

```diff
-         if (this.Pc !== this.mS.Yk) return;
-         const cJ = null === (ZJ = (0, RJ.e)().aE.ncJ(this.Pc)) || void 0 === ZJ ? void 0 : ZJ.getItemAtSelectedSlot();
+         if (this.cC !== this.Hh.kF) return;
+         const CX = null === (RX = (0, PX.f)().PJ.KRX(this.cC)) || void 0 === RX ? void 0 : RX.getItemAtSelectedSlot();
```

#### 1389. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11222` → after: `L10978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10978) · [Before (L11222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11222)

```diff
-           if (!(0, kZ.G)(null === ZJ || void 0 === ZJ ? void 0 : ZJ[JJ])) return ZJ[JJ]
+           if (!(0, xR.E)(null === RX || void 0 === RX ? void 0 : RX[XX])) return RX[XX]
```

#### 1390. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11226` → after: `L10982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10982) · [Before (L11226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11226)

```diff
-         } = (0, RJ.c)().getMetaInfo(this.gunTypeObj.name), nJ = (0, RJ.c)().getItemStat(this.Pc, sJ, "gunStats");
+         } = (0, PX.c)().getMetaInfo(this.gunTypeObj.name), nX = (0, PX.c)().getItemStat(this.cC, aX, "gunStats");
```

#### 1391. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11230` → after: `L10986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10986) · [Before (L11230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11230)

```diff
-         if (this.Pc === this.mS.Yk) {
+         if (this.cC === this.Hh.kF) {
```

#### 1392. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11232` → after: `L10988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10988) · [Before (L11232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11232)

```diff
-           return null !== ZJ && void 0 !== ZJ ? ZJ : (0, RJ.c)().getItemStat(this.Pc, this.gunTypeObj.name, JJ)
+           return null !== RX && void 0 !== RX ? RX : (0, PX.c)().getItemStat(this.cC, this.gunTypeObj.name, XX)
```

#### 1393. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11242` → after: `L10998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R10998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L10998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L10998) · [Before (L11242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11242)

```diff
-             PJ = null !== WJ && void 0 !== WJ ? WJ : sJ,
+             oX = null !== AX && void 0 !== AX ? AX : aX,
```

#### 1394. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11244` → after: `L11000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11000) · [Before (L11244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11244)

```diff
-             FJ = void 0 === xJ ? PJ : 60 / xJ * 1e3,
+             LX = void 0 === iX ? oX : 60 / iX * 1e3,
```

#### 1395. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11246-L11247` → after: `L11002-L11003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11002-L11003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11002-L11003) · [Before (L11246-L11247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11246-L11247)

```diff
-             hJ = null !== (cJ = null !== (eJ = null !== iJ && void 0 !== iJ ? iJ : WJ) && void 0 !== eJ ? eJ : JJ.cadenceMs) && void 0 !== cJ ? cJ : sJ,
-             SJ = void 0 !== (RJ = ZJ.equipDelay) && null !== RJ && RJ >= 0 ? RJ : void 0;
+             dX = null !== (CX = null !== (fX = null !== cX && void 0 !== cX ? cX : AX) && void 0 !== fX ? fX : XX.cadenceMs) && void 0 !== CX ? CX : aX,
+             hX = void 0 !== (PX = RX.equipDelay) && null !== PX && PX >= 0 ? PX : void 0;
```

#### 1396. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11249` → after: `L11005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11005) · [Before (L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11249)

```diff
-           const CJ = ZJ => null !== SJ && void 0 !== SJ ? SJ : ZJ || void 0 !== iJ ? void 0 : JJ.equipDelay;
+           const GX = RX => null !== hX && void 0 !== hX ? hX : RX || void 0 !== cX ? void 0 : XX.equipDelay;
```

#### 1397. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11275` → after: `L11031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11031) · [Before (L11275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11275)

```diff
-             firstShotDue: void 0 === sJ ? eJ + AZ(JJ, ZJ) + bZ : cJ + Math.max(sJ, bZ),
+             firstShotDue: void 0 === aX ? fX + zR(XX, RX) + WR : CX + Math.max(aX, WR),
```

#### 1398. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11282` → after: `L11038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11038) · [Before (L11282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11282)

```diff
-         return (0, kZ.G)(JJ) ? this.gunTypeObj.burstCount : JJ
+         return (0, xR.E)(XX) ? this.gunTypeObj.burstCount : XX
```

#### 1399. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11287` → after: `L11043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11043) · [Before (L11287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11287)

```diff
-         return (0, kZ.G)(ZJ) ? null !== (JJ = this.gunTypeObj.burstDelay) && void 0 !== JJ ? JJ : 0 : ZJ
+         return (0, xR.E)(RX) ? null !== (XX = this.gunTypeObj.burstDelay) && void 0 !== XX ? XX : 0 : RX
```

#### 1400. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11291` → after: `L11047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11047) · [Before (L11291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11291)

```diff
-         return (0, kZ.G)(JJ) ? this.gunTypeObj.keepScopeOnShot : JJ
+         return (0, xR.E)(XX) ? this.gunTypeObj.keepScopeOnShot : XX
```

#### 1401. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11320-L11321` → after: `L11076-L11077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11076-L11077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11076-L11077) · [Before (L11320-L11321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11320-L11321)

```diff
-     var YZ = cJ(38203),
-       uZ = cJ(39116);
+     var mR = CX(38151),
+       vR = CX(39106);
```

#### 1402. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11325` → after: `L11081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11081) · [Before (L11325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11325)

```diff
-         this.mS = void 0, this.gunStats = void 0, this.hasVerticalInaccuracy = void 0, this.currInacc = void 0, this.nonMoveInacc = void 0, this.currMoveInacc = void 0, this.prevBroadcastedInacc = void 0, this.ticksSinceBroadcast = void 0, this.lastTick = void 0, this.isAiming =  … [truncated]
+         this.Hh = void 0, this.gunStats = void 0, this.hasVerticalInaccuracy = void 0, this.currInacc = void 0, this.nonMoveInacc = void 0, this.currMoveInacc = void 0, this.prevBroadcastedInacc = void 0, this.ticksSinceBroadcast = void 0, this.lastTick = void 0, this.isAiming =  … [truncated]
```

#### 1403. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11350-L11354` → after: `L11106-L11110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11106-L11110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11106-L11110) · [Before (L11350-L11354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11350-L11354)

```diff
-         const sJ = this.mS.aE.PD(this.mS.Yk),
-           nJ = (sJ.Kg[0] ** 2 + sJ.Kg[2] ** 2) ** .5,
-           WJ = Math.max(this.mS.Iw.runningSpeed, this.mS.Iw.walkingSpeed) * this.mS.aE.ecJ(this.mS.Yk).speedMultiplier.getTotalMultipliedVal(),
-           PJ = eJ.inaccuracyStanding + nJ / WJ * eJ.inaccuracyMovement + eJ.yVelocityInaccuracy * Math.abs(sJ.Kg[1]);
-         0 === WJ || (PJ >= this.currMoveInacc ? this.currMoveInacc = PJ : this.currMoveInacc = this.decreaseInacc(this.currMoveInacc, PJ, cJ)), 0 !== this.nonMoveInacc && (this.nonMoveInacc = this.decreaseInacc(this.nonMoveInacc, 0, cJ));
+         const aX = this.Hh.PJ.Iq(this.Hh.kF),
+           nX = (aX.Ue[0] ** 2 + aX.Ue[2] ** 2) ** .5,
+           AX = Math.max(this.Hh.UW.runningSpeed, this.Hh.UW.walkingSpeed) * this.Hh.PJ.mRX(this.Hh.kF).speedMultiplier.getTotalMultipliedVal(),
+           oX = fX.inaccuracyStanding + nX / AX * fX.inaccuracyMovement + fX.yVelocityInaccuracy * Math.abs(aX.Ue[1]);
+         0 === AX || (oX >= this.currMoveInacc ? this.currMoveInacc = oX : this.currMoveInacc = this.decreaseInacc(this.currMoveInacc, oX, CX)), 0 !== this.nonMoveInacc && (this.nonMoveInacc = this.decreaseInacc(this.nonMoveInacc, 0, CX));
```

#### 1404. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11357` → after: `L11113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11113) · [Before (L11357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11357)

```diff
-         (++this.ticksSinceBroadcast >= 6 && FJ > .5 || FJ > 10) && ((0, YZ.i)(xJ), this.prevBroadcastedInacc = xJ, this.ticksSinceBroadcast = 0), this.currInacc = xJ, this.lastTick = ZJ, ZJ - this.lastShot > this.gunStats.getCadenceMs() + 100 && (this.bulletsShot = 0)
+         (++this.ticksSinceBroadcast >= 6 && LX > .5 || LX > 10) && ((0, mR.g)(iX), this.prevBroadcastedInacc = iX, this.ticksSinceBroadcast = 0), this.currInacc = iX, this.lastTick = RX, RX - this.lastShot > this.gunStats.getCadenceMs() + 100 && (this.bulletsShot = 0)
```

#### 1405. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11361` → after: `L11117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11117) · [Before (L11361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11361)

```diff
-         return eJ < .05 ? ZJ : Math.max(JJ - cJ * this.gunStats.getStat("recoveryRate") * eJ, ZJ)
+         return fX < .05 ? RX : Math.max(XX - CX * this.gunStats.getStat("recoveryRate") * fX, RX)
```

#### 1406. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11364` → after: `L11120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11120) · [Before (L11364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11364)

```diff
-         const ZJ = this.currInacc * CZ.f,
+         const RX = this.currInacc * GR.k,
```

#### 1407. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11366-L11368` → after: `L11122-L11124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11122-L11124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11122-L11124) · [Before (L11366-L11368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11366-L11368)

```diff
-             Lh: cJ,
-             dcJ: eJ
-           } = (0, uZ.i)(JJ),
+             jd: CX,
+             NCX: fX
+           } = (0, vR.f)(XX),
```

#### 1408. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11371` → after: `L11127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11127) · [Before (L11371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11371)

```diff
-         return (0, uZ.e)(cJ + sJ, eJ + nJ)
+         return (0, vR.c)(CX + aX, fX + nX)
```

#### 1409. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11374-L11377` → after: `L11130-L11133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11130-L11133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11130-L11133) · [Before (L11374-L11377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11374-L11377)

```diff
-     var KZ = cJ(39123),
-       lZ = cJ(39405),
-       NZ = cJ(39026),
-       yZ = cJ(38857);
+     var qR = CX(39110),
+       lR = CX(39419),
+       YR = CX(39019),
+       DR = CX(38821);
```

#### 1410. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11380-L11382` → after: `L11136-L11138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11136-L11138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11136-L11138) · [Before (L11380-L11382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11380-L11382)

```diff
-       rZ = new gJ.Jt(0, .6, .5),
-       mZ = new gJ.Jt(0, .5 * -Math.PI, Math.PI),
-       fZ = new gJ.Jt(.12, .12, .12),
+       HR = new eX.tG(0, .6, .5),
+       sR = new eX.tG(0, .5 * -Math.PI, Math.PI),
+       OR = new eX.tG(.12, .12, .12),
```

#### 1411. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11385` → after: `L11141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11141) · [Before (L11385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11385)

```diff
-     class TZ extends CJ.d {
+     class tR extends GX.b {
```

#### 1412. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11387-L11389` → after: `L11143-L11145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11143-L11145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11143-L11145) · [Before (L11387-L11389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11387-L11389)

```diff
-         super(JJ, ZJ, cJ, sJ), this.breakingItem = void 0, this.firing = void 0, this.burstRemaining = void 0, this.burstSchedule = void 0, this.wasFiringLastTick = void 0, this.didShootLastTick = void 0, this.attemptAiming = void 0, this.aiming = void 0, this.fireSchedule = void … [truncated]
-         const nJ = this.mS.Dh.rM();
-         if (this.heldItemState.EY === this.mS.Yk) {
+         super(XX, RX, CX, aX), this.breakingItem = void 0, this.firing = void 0, this.burstRemaining = void 0, this.burstSchedule = void 0, this.wasFiringLastTick = void 0, this.didShootLastTick = void 0, this.attemptAiming = void 0, this.aiming = void 0, this.fireSchedule = void … [truncated]
+         const nX = this.Hh.Yd.Bx();
+         if (this.heldItemState.Wy === this.Hh.kF) {
```

#### 1413. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11391` → after: `L11147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11147) · [Before (L11391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11391)

```diff
-           this.bulletBlockedBillboardMat = (0, IZ.b)({
+           this.bulletBlockedBillboardMat = (0, uR.d)({
```

#### 1414. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11393` → after: `L11149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11149) · [Before (L11393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11393)

```diff
-             hg: nJ,
+             fe: nX,
```

#### 1415. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11401` → after: `L11157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11157) · [Before (L11401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11401)

```diff
-           }).mirror, this.bulletBlockedBillboardPlane = (0, lZ.m)(JJ.Dh, "bulletBlockedBillboardPlane", (0, NZ.j)({
+           }).mirror, this.bulletBlockedBillboardPlane = (0, lR.p)(XX.Yd, "bulletBlockedBillboardPlane", (0, YR.i)({
```

#### 1416. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11404` → after: `L11160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11160) · [Before (L11404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11404)

```diff
-           })), this.bulletBlockedBillboardPlane.material = this.bulletBlockedBillboardMat, this.bulletBlockedBillboardPlane.Xw(!1), JJ.Dh.tg(this.bulletBlockedBillboardPlane, !1), this.ticksSinceAttackBlockedBillboardUpdate = 0
+           })), this.bulletBlockedBillboardPlane.material = this.bulletBlockedBillboardMat, this.bulletBlockedBillboardPlane.OW(!1), XX.Yd.oe(this.bulletBlockedBillboardPlane, !1), this.ticksSinceAttackBlockedBillboardUpdate = 0
```

#### 1417. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11410` → after: `L11166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11166) · [Before (L11410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11410)

```diff
-         super.selected(JJ), this.breakingItem.reset(), this.breakingItem.selected(JJ), this.gunTypeObj = JJ, this.gunStats = new dZ(this.mS, JJ, this.heldItemState.EY), this.heldItemState.EY === this.mS.Yk && this.preloadSounds(), this.firing = !1, this.burstRemaining = 0, this.b … [truncated]
+         super.selected(XX), this.breakingItem.reset(), this.breakingItem.selected(XX), this.gunTypeObj = XX, this.gunStats = new yR(this.Hh, XX, this.heldItemState.Wy), this.heldItemState.Wy === this.Hh.kF && this.preloadSounds(), this.firing = !1, this.burstRemaining = 0, this.b … [truncated]
```

#### 1418. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11413` → after: `L11169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11169) · [Before (L11413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11413)

```diff
-           sJ = (null !== (ZJ = this.lastShots.get(this.gunTypeObj.name)) && void 0 !== ZJ ? ZJ : -1 / 0) + this.gunStats.getIntervalMs(cJ) / 1.2 + bZ,
+           aX = (null !== (RX = this.lastShots.get(this.gunTypeObj.name)) && void 0 !== RX ? RX : -1 / 0) + this.gunStats.getIntervalMs(CX) / 1.2 + WR,
```

#### 1419. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11415` → after: `L11171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11171) · [Before (L11415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11415)

```diff
-         this.fireSchedule = new HZ(EZ), this.pressedAt = 0, this.wasDueLastTick = !1, this.fireSchedule.arm(nJ), this.soundLastRoundFired = eJ.soundLastRoundFired, this.aimChangeTime = 0, this.reloadStartTime = 0, this.firstPersonGunMeshScaling = .055, this.smallMuzzleFlashScale  … [truncated]
+         this.fireSchedule = new JR(ZR), this.pressedAt = 0, this.wasDueLastTick = !1, this.fireSchedule.arm(nX), this.soundLastRoundFired = fX.soundLastRoundFired, this.aimChangeTime = 0, this.reloadStartTime = 0, this.firstPersonGunMeshScaling = .055, this.smallMuzzleFlashScale  … [truncated]
```

#### 1420. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11420` → after: `L11176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11176) · [Before (L11420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11420)

```diff
-         })), this.cachedZoomLevel = this.mS.camera.PU, this.inaccuracyCalculator = null, this.heldItemState.EY === this.mS.Yk && (this.inaccuracyCalculator = new OZ(this.mS, JJ, this.gunStats), this.mS.camera.jU.o4(this.gunStats.getStat("kickbackDecreaseRate"))), this.lastGunShot … [truncated]
+         })), this.cachedZoomLevel = this.Hh.camera.yI, this.inaccuracyCalculator = null, this.heldItemState.Wy === this.Hh.kF && (this.inaccuracyCalculator = new KR(this.Hh, XX, this.gunStats), this.Hh.camera.Xw.U3(this.gunStats.getStat("kickbackDecreaseRate"))), this.lastGunShot … [truncated]
```

#### 1421. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11424` → after: `L11180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11180) · [Before (L11424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11424)

```diff
-         this.muzzleParticleEmitter && !this.muzzleParticleEmitter.uH() || (null === (JJ = this.muzzleParticleSystem) || void 0 === JJ || JJ.dispose(), this.createMuzzleEmitter())
+         this.muzzleParticleEmitter && !this.muzzleParticleEmitter.mp() || (null === (XX = this.muzzleParticleSystem) || void 0 === XX || XX.dispose(), this.createMuzzleEmitter())
```

#### 1422. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11470-L11471` → after: `L11226-L11227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11226-L11227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11226-L11227) · [Before (L11470-L11471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11470-L11471)

```diff
-         (super.reset(), this.aiming && this.bloxd.client.cameraController.setCameraZoomNoValidation(this.cachedZoomLevel), this.firing = !1, this.burstRemaining = 0, this.burstSchedule = new HZ(EZ), this.aiming = !1, this.attemptAiming = !1, this.fireSchedule = new HZ(EZ), this.p … [truncated]
-         SJ.j.unsubscribe(this.networkedPlayerShotSub), null === (JJ = this.bulletBlockedBillboardPlane) || void 0 === JJ || JJ.Xw(!1);
+         (super.reset(), this.aiming && this.bloxd.client.cameraController.setCameraZoomNoValidation(this.cachedZoomLevel), this.firing = !1, this.burstRemaining = 0, this.burstSchedule = new JR(ZR), this.aiming = !1, this.attemptAiming = !1, this.fireSchedule = new JR(ZR), this.p … [truncated]
+         hX.j.unsubscribe(this.networkedPlayerShotSub), null === (XX = this.bulletBlockedBillboardPlane) || void 0 === XX || XX.OW(!1);
```

#### 1423. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11480` → after: `L11236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11236) · [Before (L11480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11480)

```diff
-         null !== JJ && this.muzzleParticleEmitter && this.mS.Dh.ZY.detachTransformNodeIfFound(this.muzzleParticleEmitter, JJ, 0), super.releaseThirdPersonThinObject()
+         null !== XX && this.muzzleParticleEmitter && this.Hh.Yd.Hx.detachTransformNodeIfFound(this.muzzleParticleEmitter, XX, 0), super.releaseThirdPersonThinObject()
```

#### 1424. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11486` → after: `L11242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11242) · [Before (L11486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11486)

```diff
-       qeJ() {
+       rCX() {
```

#### 1425. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11492-L11493` → after: `L11248-L11249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11248-L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11248-L11249) · [Before (L11492-L11493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11492-L11493)

```diff
-       teJ() {
-         return this.breakingItem.teJ(), this.firing = !1, {
+       gCX() {
+         return this.breakingItem.gCX(), this.firing = !1, {
```

#### 1426. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11498` → after: `L11254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11254) · [Before (L11498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11498)

```diff
-       ZiJ() {
+       gLX() {
```

#### 1427. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11500` → after: `L11256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11256) · [Before (L11500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11500)

```diff
-         return JJ.tookAction ? JJ : (this.secondaryHeld = !0, this.updateAttemptAiming(), {
+         return XX.tookAction ? XX : (this.secondaryHeld = !0, this.updateAttemptAiming(), {
```

#### 1428. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11505` → after: `L11261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11261) · [Before (L11505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11505)

```diff
-       CeJ() {
+       OCX() {
```

#### 1429. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11526-L11527` → after: `L11282-L11283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11282-L11283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11282-L11283) · [Before (L11526-L11527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11526-L11527)

```diff
-       geJ() {
-         return this.breakingItem.geJ(), !0
+       ECX() {
+         return this.breakingItem.ECX(), !0
```

#### 1430. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11552` → after: `L11308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11308) · [Before (L11552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11552)

```diff
-         eJ && this.lastShots.set(this.gunTypeObj.name, ZJ), !this.firing || this.gunStats.getStat("autoFireWithMouse") || cJ || (this.firing = !1), this.heldItemState.EY === this.mS.Yk && (0 !== this.mS.camera.hU ? this.updateAttackBlockedBillboard() : this.bulletBlockedBillboard … [truncated]
+         fX && this.lastShots.set(this.gunTypeObj.name, RX), !this.firing || this.gunStats.getStat("autoFireWithMouse") || CX || (this.firing = !1), this.heldItemState.Wy === this.Hh.kF && (0 !== this.Hh.camera.mI ? this.updateAttackBlockedBillboard() : this.bulletBlockedBillboard … [truncated]
```

#### 1431. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11560` → after: `L11316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11316) · [Before (L11560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11560)

```diff
-         eJ > 0 ? "sniper" === sJ && GZ.g.setMultiplierType("sniperScope", 1 / (1 + 5 * eJ)) : "sniper" === sJ && GZ.g.removeMultiplier("sniperScope");
+         fX > 0 ? "sniper" === aX && FR.e.setMultiplierType("sniperScope", 1 / (1 + 5 * fX)) : "sniper" === aX && FR.e.removeMultiplier("sniperScope");
```

#### 1432. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11564` → after: `L11320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11320) · [Before (L11564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11564)

```diff
-           this.mS.Dh.uxJ(this.mesh, !JJ && this.heldItemState._visible)
+           this.Hh.Yd.MiX(this.mesh, !XX && this.heldItemState._visible)
```

#### 1433. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11569` → after: `L11325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11325) · [Before (L11569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11569)

```diff
-         this.aimChangeTime = performance.now(), SJ.j.ph("aimingOverlay", this.gunStats.getStat("scopeType")), this.mS.aE.QcJ().canRunCombinator.setBooleanType("canRunBecauseNotAiming", !1), this.cachedZoomLevel = this.bloxd.client.cameraController.getZoomDistance(), this.bloxd.cl … [truncated]
+         this.aimChangeTime = performance.now(), hX.j.ed("aimingOverlay", this.gunStats.getStat("scopeType")), this.Hh.PJ.dCX().canRunCombinator.setBooleanType("canRunBecauseNotAiming", !1), this.cachedZoomLevel = this.bloxd.client.cameraController.getZoomDistance(), this.bloxd.cl … [truncated]
```

#### 1434. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11572` → after: `L11328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11328) · [Before (L11572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11572)

```diff
-         this.aimChangeTime = performance.now(), SJ.j.ph("aimingOverlay", "none"), this.mS.aE.QcJ().canRunCombinator.setBooleanType("canRunBecauseNotAiming", !0), this.bloxd.client.cameraController.setCameraZoomNoValidation(this.cachedZoomLevel)
+         this.aimChangeTime = performance.now(), hX.j.ed("aimingOverlay", "none"), this.Hh.PJ.dCX().canRunCombinator.setBooleanType("canRunBecauseNotAiming", !0), this.bloxd.client.cameraController.setCameraZoomNoValidation(this.cachedZoomLevel)
```

#### 1435. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11581` → after: `L11337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11337) · [Before (L11581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11581)

```diff
-         if (this.updateMuzzleFlashFromRenderTick(), !this.mS.Dh.Wg) return;
+         if (this.updateMuzzleFlashFromRenderTick(), !this.Hh.Yd.EN) return;
```

#### 1436. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11583` → after: `L11339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11339) · [Before (L11583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11583)

```diff
-         null !== ZJ && this.mS.Dh.ZY.getActuallyVisible(ZJ) && this._updateHeldMeshLighting()
+         null !== RX && this.Hh.Yd.Hx.getActuallyVisible(RX) && this._updateHeldMeshLighting()
```

#### 1437. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11589` → after: `L11345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11345) · [Before (L11589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11589)

```diff
-         this.muzzleParticleEmitter && !(0, yZ.d)(this.muzzleParticleEmitter) && null !== this.liveThirdPersonThinObjectId() && (this.muzzleParticleEmitter.position._isDirty = !0)
+         this.muzzleParticleEmitter && !(0, DR.h)(this.muzzleParticleEmitter) && null !== this.liveThirdPersonThinObjectId() && (this.muzzleParticleEmitter.position._isDirty = !0)
```

#### 1438. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11594` → after: `L11350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11350) · [Before (L11594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11594)

```diff
-       oFJ() {
+       sLX() {
```

#### 1439. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11598` → after: `L11354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11354) · [Before (L11598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11598)

```diff
-           return this.mesh.Nh.set(JJ, JJ, JJ), this.mesh.rotation.set(0, .5 * Math.PI, 0), this.mesh.parent = this.mS.Dh.camera, (0, pJ.o)(this.mesh, 0, 0, 0), this.ensureMuzzleEmitter(), this.muzzleParticleEmitter.parent = this.mesh, this.placeMuzzleEmitter(JJ, JJ, JJ), void thi … [truncated]
+           return this.mesh.qd.set(XX, XX, XX), this.mesh.rotation.set(0, .5 * Math.PI, 0), this.mesh.parent = this.Hh.Yd.camera, (0, bX.m)(this.mesh, 0, 0, 0), this.ensureMuzzleEmitter(), this.muzzleParticleEmitter.parent = this.mesh, this.placeMuzzleEmitter(XX, XX, XX), void thi … [truncated]
```

#### 1440. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11600` → after: `L11356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11356) · [Before (L11600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11600)

```diff
-         this.mS.Dh.uxJ(this.mesh, !1);
+         this.Hh.Yd.MiX(this.mesh, !1);
```

#### 1441. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11604` → after: `L11360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11360) · [Before (L11604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11604)

```diff
-           return void(null !== JJ && this.mS.Dh.ZY.setVisibility(JJ, !1))
+           return void(null !== XX && this.Hh.Yd.Hx.setVisibility(XX, !1))
```

#### 1442. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11614` → after: `L11370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11370) · [Before (L11614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11614)

```diff
-         if ("arm" === JJ) return void(0, qJ.g)(this.typeObj, ZJ.itemOffset, this.thirdPersonPose);
+         if ("arm" === XX) return void(0, QX.e)(this.typeObj, RX.itemOffset, this.thirdPersonPose);
```

#### 1443. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11618` → after: `L11374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11374) · [Before (L11618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11618)

```diff
-           Nh: PJ
+           qd: oX
```

#### 1444. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11620` → after: `L11376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11376) · [Before (L11620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11620)

```diff
-         this.thirdPersonPose.usesQuaternion = !1, PJ.yV(fZ);
+         this.thirdPersonPose.usesQuaternion = !1, oX.YV(OR);
```

#### 1445. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11622-L11624` → after: `L11378-L11380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11378-L11380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11378-L11380) · [Before (L11622-L11624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11622-L11624)

```diff
-           FJ = rZ.x + (null !== (cJ = null === xJ || void 0 === xJ ? void 0 : xJ[0]) && void 0 !== cJ ? cJ : 0),
-           iJ = rZ.y + (null !== (eJ = null === xJ || void 0 === xJ ? void 0 : xJ[1]) && void 0 !== eJ ? eJ : 0),
-           hJ = rZ.z + (null !== (sJ = null === xJ || void 0 === xJ ? void 0 : xJ[2]) && void 0 !== sJ ? sJ : 0),
+           LX = HR.x + (null !== (CX = null === iX || void 0 === iX ? void 0 : iX[0]) && void 0 !== CX ? CX : 0),
+           cX = HR.y + (null !== (fX = null === iX || void 0 === iX ? void 0 : iX[1]) && void 0 !== fX ? fX : 0),
+           dX = HR.z + (null !== (aX = null === iX || void 0 === iX ? void 0 : iX[2]) && void 0 !== aX ? aX : 0),
```

#### 1446. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11628-L11629` → after: `L11384-L11385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11384-L11385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11384-L11385) · [Before (L11628-L11629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11628-L11629)

```diff
-           gJ.Jt.TransformCoordinatesFromFloatsToRef(FJ, iJ, hJ, JJ, nJ), WJ.VJJ(mZ.x + SJ[0], mZ.y + SJ[1], mZ.z + SJ[2])
-         } else nJ.VJJ(FJ, iJ, hJ), WJ.VJJ(mZ.x, mZ.y, mZ.z)
+           eX.tG.TransformCoordinatesFromFloatsToRef(LX, cX, dX, XX, nX), AX.LXX(sR.x + hX[0], sR.y + hX[1], sR.z + hX[2])
+         } else nX.LXX(LX, cX, dX), AX.LXX(sR.x, sR.y, sR.z)
```

#### 1447. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11635` → after: `L11391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11391) · [Before (L11635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11635)

```diff
-         const ZJ = this.mS.Dh.ZY;
+         const RX = this.Hh.Yd.Hx;
```

#### 1448. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11638` → after: `L11394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11394) · [Before (L11638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11638)

```diff
-           Nh: cJ
+           qd: CX
```

#### 1449. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11640` → after: `L11396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11396) · [Before (L11640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11640)

```diff
-         this.placeMuzzleEmitter(cJ.x, this.heldPoseScaleY(), cJ.z, KZ.c)
+         this.placeMuzzleEmitter(CX.x, this.heldPoseScaleY(), CX.z, qR.d)
```

#### 1450. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11649` → after: `L11405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11405) · [Before (L11649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11649)

```diff
-         sJ.Nh.set(WJ / Math.abs(JJ), WJ / Math.abs(ZJ), WJ / Math.abs(cJ))
+         aX.qd.set(AX / Math.abs(XX), AX / Math.abs(RX), AX / Math.abs(CX))
```

#### 1451. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11656` → after: `L11412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11412) · [Before (L11656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11656)

```diff
-         if (console.assert(this.heldItemState.EY === this.mS.Yk, "fireBulletLocal should only be called for local player."), this.reloading) return !1;
+         if (console.assert(this.heldItemState.Wy === this.Hh.kF, "fireBulletLocal should only be called for local player."), this.reloading) return !1;
```

#### 1452. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11658` → after: `L11414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11414) · [Before (L11658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11658)

```diff
-         const cJ = this.mS.aE.ncJ(this.mS.Yk),
+         const CX = this.Hh.PJ.KRX(this.Hh.kF),
```

#### 1453. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11660-L11661` → after: `L11416-L11417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11416-L11417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11416-L11417) · [Before (L11660-L11661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11660-L11661)

```diff
-           sJ = (0, RJ.c)().client.inventoryPrediction.predict(iZ.b.shoot(cJ.getSelectedSlotIndex(), eJ.name)),
-           nJ = null !== (ZJ = this.gunStats.getStat("shotPelletCount")) && void 0 !== ZJ ? ZJ : 1;
+           aX = (0, PX.c)().client.inventoryPrediction.predict(cR.e.shoot(CX.getSelectedSlotIndex(), fX.name)),
+           nX = null !== (RX = this.gunStats.getStat("shotPelletCount")) && void 0 !== RX ? RX : 1;
```

#### 1454. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11677` → after: `L11433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11433) · [Before (L11677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11677)

```diff
-               lW: hJ,
+               UA: dX,
```

#### 1455. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11682` → after: `L11438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11438) · [Before (L11682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11682)

```diff
-             IJ = null !== (qJ = wZ.h.lifeformMeshToBodyPart[RJ]) && void 0 !== qJ ? qJ : SJ;
+             uX = null !== (QX = jR.d.lifeformMeshToBodyPart[PX]) && void 0 !== QX ? QX : hX;
```

#### 1456. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11684` → after: `L11440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11440) · [Before (L11684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11684)

```diff
-           const wJ = eJ === zZ.c.HIT_ENTITY && (null === (jJ = this.mS.fY[this.mS.Yk][sJ]) || void 0 === jJ ? void 0 : jJ.canAttack) && !this.mS.fY[this.mS.Yk][sJ]._invincible;
+           const jX = fX === VR.d.HIT_ENTITY && (null === (TX = this.Hh.Wk[this.Hh.kF][aX]) || void 0 === TX ? void 0 : TX.canAttack) && !this.Hh.Wk[this.Hh.kF][aX]._invincible;
```

#### 1457. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11686-L11687` → after: `L11442-L11443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11442-L11443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11442-L11443) · [Before (L11686-L11687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11686-L11687)

```diff
-             lW: hJ,
-             NW: PJ,
+             UA: dX,
+             FA: oX,
```

#### 1458. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11689-L11690` → after: `L11445-L11446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11445-L11446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11445-L11446) · [Before (L11689-L11690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11689-L11690)

```diff
-               Pc: sJ,
-               yW: IJ
+               cC: aX,
+               xA: uX
```

#### 1459. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11692-L11693` → after: `L11448-L11449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11448-L11449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11448-L11449) · [Before (L11692-L11693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11692-L11693)

```diff
-               Pc: null,
-               yW: null
+               cC: null,
+               xA: null
```

#### 1460. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11696` → after: `L11452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11452) · [Before (L11696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11696)

```diff
-         }(0, RJ.c)().client.gameRecorder.recordBulletShot(this.heldItemState.EY, xJ);
+         }(0, PX.c)().client.gameRecorder.recordBulletShot(this.heldItemState.Wy, iX);
```

#### 1461. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11698-L11702` → after: `L11454-L11458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11454-L11458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11454-L11458) · [Before (L11698-L11702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11698-L11702)

```diff
-           MW: eJ.name,
-           YW: (0, RJ.c)().client.getMsgHandler().seJ.state.tickCounter,
-           uW: iJ,
-           OW: WJ,
-           wW: sJ
+           JA: fX.name,
+           pA: (0, PX.c)().client.getMsgHandler().vCX.state.tickCounter,
+           BA: cX,
+           VA: AX,
+           hA: aX
```

#### 1462. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11704` → after: `L11460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11460) · [Before (L11704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11704)

```diff
-         if ((0, PJ.sendColyMessage)(rJ.Uj, IJ), CJ) {
+         if ((0, oX.sendColyMessage)(HX.fj, uX), GX) {
```

#### 1463. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11706` → after: `L11462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11462) · [Before (L11706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11706)

```diff
-           const JJ = this.mS.Iw,
+           const XX = this.Hh.UW,
```

#### 1464. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11708-L11712` → after: `L11464-L11468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11464-L11468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11464-L11468) · [Before (L11708-L11712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11708-L11712)

```diff
-             cJ = null !== (wJ = null === (LJ = eJ.attributes.customAttributes) || void 0 === LJ ? void 0 : LJ.enchantments) && void 0 !== wJ ? wJ : {},
-             sJ = ZJ.getEffectLevel(this.mS.Yk, "Damage"),
-             nJ = ZJ.getEffectLevel(this.mS.Yk, "Rested Damage"),
-             PJ = null !== (AJ = cJ.Damage) && void 0 !== AJ ? AJ : 0,
-             xJ = null !== (bJ = cJ["Critical Damage"]) && void 0 !== bJ ? bJ : 0;
+             CX = null !== (jX = null === (SX = fX.attributes.customAttributes) || void 0 === SX ? void 0 : SX.enchantments) && void 0 !== jX ? jX : {},
+             aX = RX.getEffectLevel(this.Hh.kF, "Damage"),
+             nX = RX.getEffectLevel(this.Hh.kF, "Rested Damage"),
+             oX = null !== (zX = CX.Damage) && void 0 !== zX ? zX : 0,
+             iX = null !== (WX = CX["Critical Damage"]) && void 0 !== WX ? WX : 0;
```

#### 1465. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11714-L11715` → after: `L11470-L11471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11470-L11471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11470-L11471) · [Before (L11714-L11715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11714-L11715)

```diff
-               Pc: eJ,
-               yW: iJ
+               cC: fX,
+               xA: cX
```

#### 1466. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11719` → after: `L11475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11475) · [Before (L11719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11719)

```diff
-             const cJ = this.mS.fY[this.mS.Yk][eJ];
+             const CX = this.Hh.Wk[this.Hh.kF][fX];
```

#### 1467. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11724` → after: `L11480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11480) · [Before (L11724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11724)

```diff
-             RJ = (0, hJ.u)(RJ, sJ, nJ, PJ), "Head" === iJ && xJ > 0 && (RJ *= 1 + .08 * xJ);
+             PX = (0, dX.v)(PX, aX, nX, oX), "Head" === cX && iX > 0 && (PX *= 1 + .08 * iX);
```

#### 1468. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11726` → after: `L11482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11482) · [Before (L11726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11726)

```diff
-               tJ = (0, hJ.O)(cJ._armourReductionSum, cJ._protectionEnchantSum, ZJ.getEffectLevel(eJ, "Damage Reduction"), ZJ.getEffectLevel(eJ, "Weakness"), cJ._receivingDamageMultiplier),
+               NX = (0, dX.$)(CX._armourReductionSum, CX._protectionEnchantSum, RX.getEffectLevel(fX, "Damage Reduction"), RX.getEffectLevel(fX, "Weakness"), CX._receivingDamageMultiplier),
```

#### 1469. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11728` → after: `L11484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11484) · [Before (L11728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11728)

```diff
-             SJ.j.ph("shotPlayer", {
+             hX.j.ed("shotPlayer", {
```

#### 1470. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11735-L11736` → after: `L11491-L11492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11491-L11492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11491-L11492) · [Before (L11735-L11736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11735-L11736)

```diff
-           SJ.j.ph("localGunHitmarker", {
-             vZ: tJ
+           hX.j.ed("localGunHitmarker", {
+             MR: NX
```

#### 1471. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11739` → after: `L11495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11495) · [Before (L11739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11739)

```diff
-         SJ.j.ph("localPlayerNewShotsLeft", eJ.attributes.customAttributes.shotsLeft);
+         hX.j.ed("localPlayerNewShotsLeft", fX.attributes.customAttributes.shotsLeft);
```

#### 1472. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11745` → after: `L11501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11501) · [Before (L11745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11745)

```diff
-         return this.inaccuracyCalculator.shot(JJ), this.mS.camera.jU.add(zJ), 0 === this.getShotsLeftCount() && this.reload(JJ), !0
+         return this.inaccuracyCalculator.shot(XX), this.Hh.camera.Xw.add(VX), 0 === this.getShotsLeftCount() && this.reload(XX), !0
```

#### 1473. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11757-L11758` → after: `L11513-L11514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11513-L11514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11513-L11514) · [Before (L11757-L11758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11757-L11758)

```diff
-           aE: PJ
-         } = this.mS, xJ = this.bloxd.aT(this.heldItemState.EY), FJ = this.pickActionHelper.pickWeaponRaycast(JJ, ZJ, this.bulletReachDistance, {
+           PJ: oX
+         } = this.Hh, iX = this.bloxd.UH(this.heldItemState.Wy), LX = this.pickActionHelper.pickWeaponRaycast(XX, RX, this.bulletReachDistance, {
```

#### 1474. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11764` → after: `L11520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11520) · [Before (L11764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11764)

```diff
-           yN: RJ,
+           jK: PX,
```

#### 1475. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11766-L11767` → after: `L11522-L11523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11522-L11523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11522-L11523) · [Before (L11766-L11767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11766-L11767)

```diff
-         } = FJ, tJ = null !== (nJ = FJ.globalRayOrigin) && void 0 !== nJ ? nJ : sJ().copy(DZ, this.bloxd.getLifeformEyePos(this.heldItemState.EY, !1)), gJ = null !== (WJ = FJ.distanceTravelled) && void 0 !== WJ ? WJ : this.bulletReachDistance, pJ = sJ().pg(BZ, tJ, ZJ, 2.5 * xJ),  … [truncated]
-         PJ.aY(qJ, "hidingMeshManager", {
+         } = LX, NX = null !== (nX = LX.globalRayOrigin) && void 0 !== nX ? nX : aX().copy(IR, this.bloxd.getLifeformEyePos(this.heldItemState.Wy, !1)), eX = null !== (AX = LX.distanceTravelled) && void 0 !== AX ? AX : this.bulletReachDistance, bX = aX().gd(wR, NX, RX, 2.5 * iX),  … [truncated]
+         oX.Uy(QX, "hidingMeshManager", {
```

#### 1476. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11770` → after: `L11526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11526) · [Before (L11770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11770)

```diff
-             PJ.aY(qJ, PJ.names.mesh, {
+             oX.Uy(QX, oX.names.mesh, {
```

#### 1477. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11772` → after: `L11528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11528) · [Before (L11772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11772)

```diff
-               OPJ: !0
+               poX: !0
```

#### 1478. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11776` → after: `L11532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11532) · [Before (L11776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11776)

```diff
-             PJ.vY(qJ, PJ.names.mesh)
+             oX.Fy(QX, oX.names.mesh)
```

#### 1479. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11781-L11782` → after: `L11537-L11538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11537-L11538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11537-L11538) · [Before (L11781-L11782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11781-L11782)

```diff
-           Ch: "bullet"
-         }), PJ.aY(qJ, "bullet", {
+           Gd: "bullet"
+         }), oX.Uy(QX, "bullet", {
```

#### 1480. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11784` → after: `L11540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11540) · [Before (L11784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11784)

```diff
-             iJ === zZ.c.HIT_BLOCK && this.makeBulletHole(SJ, RJ, cJ)
+             cX === VR.d.HIT_BLOCK && this.makeBulletHole(hX, PX, CX)
```

#### 1481. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11797` → after: `L11553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11553) · [Before (L11797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11797)

```diff
-           lW: IJ,
+           UA: uX,
```

#### 1482. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11802` → after: `L11558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11558) · [Before (L11802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11802)

```diff
-         return "head" === this.mS.Iw.gunshotOrigin ? "head" : "default"
+         return "head" === this.Hh.UW.gunshotOrigin ? "head" : "default"
```

#### 1483. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11805` → after: `L11561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11561) · [Before (L11805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11805)

```diff
-         return this.heldItemState.EY === this.mS.Yk && !0 === fJ.d.get("clientEscMenuOptions").showWeaponRaycasts
+         return this.heldItemState.Wy === this.Hh.kF && !0 === OX.d.get("clientEscMenuOptions").showWeaponRaycasts
```

#### 1484. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11809` → after: `L11565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11565) · [Before (L11809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11809)

```diff
-         const cJ = this.heldItemState.EY === this.mS.Yk,
+         const CX = this.heldItemState.Wy === this.Hh.kF,
```

#### 1485. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11813` → after: `L11569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11569) · [Before (L11813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11813)

```diff
-           if (eJ && null === this.mS.aE.ncJ(this.mS.Yk).findItem("Ammo")) return
+           if (fX && null === this.Hh.PJ.KRX(this.Hh.kF).findItem("Ammo")) return
```

#### 1486. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11817-L11819` → after: `L11573-L11575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11573-L11575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11573-L11575) · [Before (L11817-L11819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11817-L11819)

```diff
-           const JJ = (0, RJ.c)().client.inventoryPrediction.predict(eJ ? iZ.b.takeFirst("Ammo") : null);
-           (0, PJ.sendColyMessage)(rJ.Bj, {
-             wW: JJ
+           const XX = (0, PX.c)().client.inventoryPrediction.predict(fX ? cR.e.takeFirst("Ammo") : null);
+           (0, oX.sendColyMessage)(HX.Hi, {
+             hA: XX
```

#### 1487. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11823` → after: `L11579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11579) · [Before (L11823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11823)

```diff
-         this.heldItemState.EY === this.mS.Yk && SJ.j.ph("middleScreenBarInitiate", {
+         this.heldItemState.Wy === this.Hh.kF && hX.j.ed("middleScreenBarInitiate", {
```

#### 1488. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11825` → after: `L11581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11581) · [Before (L11825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11825)

```diff
-           Hn: !0,
+           Qn: !0,
```

#### 1489. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11828` → after: `L11584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11584) · [Before (L11828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11828)

```diff
-           this.reloading = !1, this.numBulletsReloading = 0, this.reloadTimeouts = [], this.heldItemState.EY === this.mS.Yk && (this.setShotsLeft(this.gunStats.getStat("clipSize")), SJ.j.ph("localPlayerNewShotsLeft", this.getShotsLeftCount()))
+           this.reloading = !1, this.numBulletsReloading = 0, this.reloadTimeouts = [], this.heldItemState.Wy === this.Hh.kF && (this.setShotsLeft(this.gunStats.getStat("clipSize")), hX.j.ed("localPlayerNewShotsLeft", this.getShotsLeftCount()))
```

#### 1490. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11830` → after: `L11586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11586) · [Before (L11830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11830)

```diff
-         const nJ = this.heldItemState.EY === this.mS.Yk ? vZ.c.firstPersonReload : vZ.c.thirdPersonReload,
+         const nX = this.heldItemState.Wy === this.Hh.kF ? BR.e.firstPersonReload : BR.e.thirdPersonReload,
```

#### 1491. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11832-L11833` → after: `L11588-L11589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11588-L11589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11588-L11589) · [Before (L11832-L11833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11832-L11833)

```diff
-             const ZJ = (0, QZ.c)(JJ);
-             void 0 !== ZJ && RZ.c.play(ZJ, nJ, this.heldItemState.EY, void 0, void 0)
+             const RX = (0, MR.f)(XX);
+             void 0 !== RX && PR.d.play(RX, nX, this.heldItemState.Wy, void 0, void 0)
```

#### 1492. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11840` → after: `L11596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11596) · [Before (L11840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11840)

```diff
-           WJ(`${xJ}_load_bullet_`);
+           AX(`${iX}_load_bullet_`);
```

#### 1493. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11842` → after: `L11598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11598) · [Before (L11842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11842)

```diff
-             WJ(`${xJ}_load_bullet_`)
+             AX(`${iX}_load_bullet_`)
```

#### 1494. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11845` → after: `L11601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11601) · [Before (L11845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11845)

```diff
-             WJ(`${xJ}_cock_`)
+             AX(`${iX}_cock_`)
```

#### 1495. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11849-L11850` → after: `L11605-L11606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11605-L11606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11605-L11606) · [Before (L11849-L11850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11849-L11850)

```diff
-           WJ(`${xJ}_magazine_unload_`), this.reloadTimeouts.push(setTimeout((() => {
-             WJ(`${xJ}_magazine_load_`)
+           AX(`${iX}_magazine_unload_`), this.reloadTimeouts.push(setTimeout((() => {
+             AX(`${iX}_magazine_load_`)
```

#### 1496. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11852` → after: `L11608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11608) · [Before (L11852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11852)

```diff
-             WJ(`${xJ}_cock_`)
+             AX(`${iX}_cock_`)
```

#### 1497. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11870` → after: `L11626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11626) · [Before (L11870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11870)

```diff
-           return ZJ < cJ ? ZJ / cJ : ZJ > JJ - cJ ? 1 - (ZJ - (JJ - cJ)) / cJ : 1
+           return RX < CX ? RX / CX : RX > XX - CX ? 1 - (RX - (XX - CX)) / CX : 1
```

#### 1498. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11878-L11879` → after: `L11634-L11635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11634-L11635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11634-L11635) · [Before (L11878-L11879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11878-L11879)

```diff
-         const ZJ = this.mS.aE.ncJ(this.heldItemState.EY).getItemAtSelectedSlot().attributes.customAttributes;
-         ZJ.shotsLeft = JJ, this.mS.aE.ncJ(this.heldItemState.EY).getItemAtSelectedSlot().attributes.customAttributes = ZJ
+         const RX = this.Hh.PJ.KRX(this.heldItemState.Wy).getItemAtSelectedSlot().attributes.customAttributes;
+         RX.shotsLeft = XX, this.Hh.PJ.KRX(this.heldItemState.Wy).getItemAtSelectedSlot().attributes.customAttributes = RX
```

#### 1499. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11883` → after: `L11639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11639) · [Before (L11883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11883)

```diff
-         return null === (JJ = this.mS.aE.ncJ(this.heldItemState.EY).getItemAtSelectedSlot().attributes.customAttributes) || void 0 === JJ ? void 0 : JJ.shotsLeft
+         return null === (XX = this.Hh.PJ.KRX(this.heldItemState.Wy).getItemAtSelectedSlot().attributes.customAttributes) || void 0 === XX ? void 0 : XX.shotsLeft
```

#### 1500. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11894-L11895` → after: `L11650-L11651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11650-L11651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11650-L11651) · [Before (L11894-L11895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11894-L11895)

```diff
-         this.mS.Z5([JJ, ZJ, cJ], eJ);
-         const sJ = this.mS.aE.add(eJ, .1, .1, this.gunTypeObj.getBulletCasingMesh(), null, !0),
+         this.Hh.lH([XX, RX, CX], fX);
+         const aX = this.Hh.PJ.add(fX, .1, .1, this.gunTypeObj.getBulletCasingMesh(), null, !0),
```

#### 1501. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11899-L11900` → after: `L11655-L11656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11655-L11656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11655-L11656) · [Before (L11899-L11900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11899-L11900)

```diff
-         PJ = this.aimsAsLocalPlayer() ? BJ.b.getAimHeading(this.mS) : this.mS.aE.ecJ(this.heldItemState.EY).heading, this.mS.aE.PD(sJ).applyImpulse([Math.cos(PJ) * WJ, nJ, -Math.sin(PJ) * WJ]), setTimeout((() => {
-           this.mS.aE.deleteEntity(sJ)
+         oX = this.aimsAsLocalPlayer() ? wX.c.getAimHeading(this.Hh) : this.Hh.PJ.mRX(this.heldItemState.Wy).heading, this.Hh.PJ.Iq(aX).applyImpulse([Math.cos(oX) * AX, nX, -Math.sin(oX) * AX]), setTimeout((() => {
+           this.Hh.PJ.deleteEntity(aX)
```

#### 1502. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11906-L11911` → after: `L11662-L11667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11662-L11667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11662-L11667) · [Before (L11906-L11911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11906-L11911)

```diff
-           WJ = this.mS.fZJ(JJ, null, DZ),
-           PJ = new gJ.Jt(WJ[0] + ZJ[0] * nJ, WJ[1] + ZJ[1] * nJ, WJ[2] + ZJ[2] * nJ),
-           xJ = new gJ.Jt(WJ[0] - ZJ[0], WJ[1] - ZJ[1], WJ[2] - ZJ[2]);
-         eJ.position = PJ, (0, pJ.m)(eJ, xJ.x - PJ.x, xJ.y - PJ.y, xJ.z - PJ.z), eJ.Rg = !1;
-         const FJ = sJ().pg(BZ, JJ, ZJ, nJ);
-         this.mS.Dh.tg(eJ, !1, FJ), setTimeout((() => {
+           AX = this.Hh.BRX(XX, null, IR),
+           oX = new eX.tG(AX[0] + RX[0] * nX, AX[1] + RX[1] * nX, AX[2] + RX[2] * nX),
+           iX = new eX.tG(AX[0] - RX[0], AX[1] - RX[1], AX[2] - RX[2]);
+         fX.position = oX, (0, bX.j)(fX, iX.x - oX.x, iX.y - oX.y, iX.z - oX.z), fX.ne = !1;
+         const LX = aX().gd(wR, XX, RX, nX);
+         this.Hh.Yd.oe(fX, !1, LX), setTimeout((() => {
```

#### 1503. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11920` → after: `L11676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11676) · [Before (L11920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11920)

```diff
-           (0, pJ.o)(this.mesh, eJ, sJ + nJ, .4)
+           (0, bX.m)(this.mesh, fX, aX + nX, .4)
```

#### 1504. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11925-L11926` → after: `L11681-L11682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11681-L11682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11681-L11682) · [Before (L11925-L11926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11925-L11926)

```diff
-         const cJ = 1 - .25 * JJ * (null !== (ZJ = this.gunStats.getStat("aimZoomFactor")) && void 0 !== ZJ ? ZJ : 1);
-         this.mS.aE.getState(this.mS.Yk, "playerCameraAdjustment").fovMultiplier.setMultiplierType("aimingGunZoom", cJ)
+         const CX = 1 - .25 * XX * (null !== (RX = this.gunStats.getStat("aimZoomFactor")) && void 0 !== RX ? RX : 1);
+         this.Hh.PJ.getState(this.Hh.kF, "playerCameraAdjustment").fovMultiplier.setMultiplierType("aimingGunZoom", CX)
```

#### 1505. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11937` → after: `L11693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11693) · [Before (L11937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11937)

```diff
-           sJ().pg(ZJ, ZJ, cJ, .001);
+           aX().gd(RX, RX, CX, .001);
```

#### 1506. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11939` → after: `L11695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11695) · [Before (L11939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11939)

```diff
-           (0, pJ.o)(this.bulletBlockedBillboardPlane, eJ, nJ, WJ), sJ().pg(ZJ, ZJ, cJ, -1), (0, pJ.m)(this.bulletBlockedBillboardPlane, ZJ[0] - eJ, ZJ[1] - nJ, ZJ[2] - WJ)
+           (0, bX.m)(this.bulletBlockedBillboardPlane, fX, nX, AX), aX().gd(RX, RX, CX, -1), (0, bX.j)(this.bulletBlockedBillboardPlane, RX[0] - fX, RX[1] - nX, RX[2] - AX)
```

#### 1507. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11941` → after: `L11697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11697) · [Before (L11941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11941)

```diff
-         this.mS.Dh.uxJ(this.bulletBlockedBillboardPlane, null !== JJ)
+         this.Hh.Yd.MiX(this.bulletBlockedBillboardPlane, null !== XX)
```

#### 1508. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11947` → after: `L11703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11703) · [Before (L11947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11947)

```diff
-         RZ.c.preloadAtIdle([...(0, QZ.j)(JJ), XZ, UZ])
+         PR.d.preloadAtIdle([...(0, MR.p)(XX), gR, ER])
```

#### 1509. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11959` → after: `L11715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11715) · [Before (L11959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11959)

```diff
-         if (JJ - this.soundLastRoundFired > 3 * ZJ && (0, QZ.d)(cJ, `${eJ}_first_shot_01`)) this.lastGunShotTail = RZ.c.play(`${eJ}_first_shot_01`, vZ.c.gunShot, this.heldItemState.EY, 75, 10);
+         if (XX - this.soundLastRoundFired > 3 * RX && (0, MR.j)(CX, `${fX}_first_shot_01`)) this.lastGunShotTail = PR.d.play(`${fX}_first_shot_01`, BR.e.gunShot, this.heldItemState.Wy, 75, 10);
```

#### 1510. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11961-L11963` → after: `L11717-L11719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11717-L11719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11717-L11719) · [Before (L11961-L11963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11961-L11963)

```diff
-           const JJ = (0, QZ.c)(`${eJ}_shot_`);
-           this.lastGunShotTail = RZ.c.play(JJ, vZ.c.gunShot, this.heldItemState.EY, 75, 10)
-         }(0, QZ.d)(cJ, `${eJ}_tail_only_shot_01`) && (this.lastGunShotTail = RZ.c.play(`${eJ}_tail_only_shot_01`, vZ.c.gunShot, this.heldItemState.EY, 75, 10))
+           const XX = (0, MR.f)(`${fX}_shot_`);
+           this.lastGunShotTail = PR.d.play(XX, BR.e.gunShot, this.heldItemState.Wy, 75, 10)
+         }(0, MR.j)(CX, `${fX}_tail_only_shot_01`) && (this.lastGunShotTail = PR.d.play(`${fX}_tail_only_shot_01`, BR.e.gunShot, this.heldItemState.Wy, 75, 10))
```

#### 1511. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11966` → after: `L11722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11722) · [Before (L11966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11966)

```diff
-         RZ.c.play((0, QZ.c)(XZ), vZ.c.gunHeadshot)
+         PR.d.play((0, MR.f)(gR), BR.e.gunHeadshot)
```

#### 1512. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11971` → after: `L11727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11727) · [Before (L11971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11971)

```diff
-           RZ.c.play((0, QZ.c)(UZ), vZ.c.bulletShellBounce)
+           PR.d.play((0, MR.f)(ER), BR.e.bulletShellBounce)
```

#### 1513. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11975-L11977` → after: `L11731-L11733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11731-L11733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11731-L11733) · [Before (L11975-L11977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11975-L11977)

```diff
-     var oZ = cJ(39725),
-       Jc = cJ(39933),
-       Zc = cJ(39099);
+     var rR = CX(39758),
+       XC = CX(39939),
+       RC = CX(39091);
```

#### 1514. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11980` → after: `L11736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11736) · [Before (L11980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11980)

```diff
-         super(JJ, ZJ, cJ, eJ, sJ), this.inputs = void 0, this.schedule = void 0, this.readyOffset = void 0, this.firingOffset = void 0, this.fireInterval = void 0, this.inputs = 0, this.schedule = new HZ(50), this.readyOffset = this.firstPersonPosOffset, this.firingOffset = new g … [truncated]
+         super(XX, RX, CX, fX, aX), this.inputs = void 0, this.schedule = void 0, this.readyOffset = void 0, this.firingOffset = void 0, this.fireInterval = void 0, this.inputs = 0, this.schedule = new JR(50), this.readyOffset = this.firstPersonPosOffset, this.firingOffset = new e … [truncated]
```

#### 1515. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11989` → after: `L11745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11745) · [Before (L11989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11989)

```diff
-         ZJ ? this.schedule.fired(JJ, eJ, !0) : this.schedule.arm(JJ + eJ), SJ.j.ph("middleScreenBarInitiate", {
+         RX ? this.schedule.fired(XX, fX, !0) : this.schedule.arm(XX + fX), hX.j.ed("middleScreenBarInitiate", {
```

#### 1516. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11991` → after: `L11747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11747) · [Before (L11991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11991)

```diff
-           Hn: !0,
+           Qn: !0,
```

#### 1517. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L11999-L12001` → after: `L11755-L11757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11755-L11757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11755-L11757) · [Before (L11999-L12001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L11999-L12001)

```diff
-           mS: nJ
-         } = this, WJ = null === (cJ = nJ.aE.scJ(nJ.Yk)) || void 0 === cJ ? void 0 : cJ.inventory, PJ = null === WJ || void 0 === WJ ? void 0 : WJ.getSelectedSlotIndex();
-         return (0, kZ.G)(PJ) ? (console.error("Failed to get selected slot"), {
+           Hh: nX
+         } = this, AX = null === (CX = nX.PJ.vRX(nX.kF)) || void 0 === CX ? void 0 : CX.inventory, oX = null === AX || void 0 === AX ? void 0 : AX.getSelectedSlotIndex();
+         return (0, xR.E)(oX) ? (console.error("Failed to get selected slot"), {
```

#### 1518. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12004` → after: `L11760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11760) · [Before (L12004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12004)

```diff
-         }) : (new Jc.d(this.bloxd, "", sJ).initClientPredicted(PJ), {
+         }) : (new XC.b(this.bloxd, "", aX).initClientPredicted(oX), {
```

#### 1519. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12018` → after: `L11774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11774) · [Before (L12018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12018)

```diff
-         null === this.fireInterval && (this.fireInterval = null !== (JJ = this.bloxd.getItemStat(this.mS.Yk, this.typeObj.name, "fireInterval")) && void 0 !== JJ ? JJ : 0);
+         null === this.fireInterval && (this.fireInterval = null !== (XX = this.bloxd.getItemStat(this.Hh.kF, this.typeObj.name, "fireInterval")) && void 0 !== XX ? XX : 0);
```

#### 1520. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12027` → after: `L11783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11783) · [Before (L12027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12027)

```diff
-       qeJ() {
+       rCX() {
```

#### 1521. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12030` → after: `L11786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11786) · [Before (L12030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12030)

```diff
-       teJ() {
+       gCX() {
```

#### 1522. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12036` → after: `L11792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11792) · [Before (L12036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12036)

```diff
-       ZiJ() {
+       gLX() {
```

#### 1523. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12039` → after: `L11795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11795) · [Before (L12039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12039)

```diff
-       CeJ() {
+       OCX() {
```

#### 1524. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12042` → after: `L11798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11798) · [Before (L12042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12042)

```diff
-       JiJ() {
+       OLX() {
```

#### 1525. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12060-L12061` → after: `L11816-L11817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11816-L11817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11816-L11817) · [Before (L12060-L12061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12060-L12061)

```diff
-       jeJ() {
-         return null !== (0, Zc.n)(this.pickActionHelper) ? this._performAltAction() : this.fire(Date.now(), !1)
+       XfX() {
+         return null !== (0, RC.l)(this.pickActionHelper) ? this._performAltAction() : this.fire(Date.now(), !1)
```

#### 1526. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12064` → after: `L11820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11820) · [Before (L12064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12064)

```diff
-         super.rh(JJ, ZJ), this.inputs > 0 && this.getFireInterval() && this.fire(ZJ, !0)
+         super.Id(XX, RX), this.inputs > 0 && this.getFireInterval() && this.fire(RX, !0)
```

#### 1527. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12068` → after: `L11824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11824) · [Before (L12068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12068)

```diff
-         this.firstPersonPosOffset = gJ.Jt.Lerp(this.firingOffset, this.readyOffset, cJ), super.renderTickLocalPlayer(JJ, ZJ)
+         this.firstPersonPosOffset = eX.tG.Lerp(this.firingOffset, this.readyOffset, CX), super.renderTickLocalPlayer(XX, RX)
```

#### 1528. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12074` → after: `L11830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11830) · [Before (L12074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12074)

```diff
-     var ec = cJ(39942);
+     var fC = CX(39958);
```

#### 1529. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12077-L12078` → after: `L11833-L11834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11833-L11834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11833-L11834) · [Before (L12077-L12078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12077-L12078)

```diff
-       const JJ = (0, RJ.e)(),
-         ZJ = JJ.aE.bcJ(JJ.Yk);
+       const XX = (0, PX.f)(),
+         RX = XX.PJ.nCX(XX.kF);
```

#### 1530. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12093` → after: `L11849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11849) · [Before (L12093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12093)

```diff
-         name: "WE",
+         name: "iJ",
```

#### 1531. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12096` → after: `L11852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11852) · [Before (L12096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12096)

```diff
-           WE: null,
+           iJ: null,
```

#### 1532. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12118` → after: `L11874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11874) · [Before (L12118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12118)

```diff
-         qE: function(ZJ, cJ) {
+         dJ: function(RX, CX) {
```

#### 1533. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12121-L12123` → after: `L11877-L11879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11877-L11879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11877-L11879) · [Before (L12121-L12123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12121-L12123)

```diff
-             nJ = new iJ.d(JJ, ZJ);
-           cJ.fistItem = new tJ.e(JJ, cJ, eJ, nJ), cJ.WE = cJ.fistItem, cJ.heldType = "Fist", cJ._standardItem = new VJ(JJ, cJ, eJ, cJ.fistItem, nJ), cJ._blockItem = new SZ(JJ, cJ, eJ, cJ.fistItem, nJ), cJ._chargeableItem = new qZ(JJ, cJ, eJ, cJ.fistItem, nJ), cJ._gunItem = new TZ … [truncated]
-             cJ.WE.TFJ()
+             nX = new cX.b(XX, RX);
+           CX.fistItem = new NX.e(XX, CX, fX, nX), CX.iJ = CX.fistItem, CX.heldType = "Fist", CX._standardItem = new UX(XX, CX, fX, CX.fistItem, nX), CX._blockItem = new hR(XX, CX, fX, CX.fistItem, nX), CX._chargeableItem = new QR(XX, CX, fX, CX.fistItem, nX), CX._gunItem = new tR … [truncated]
+             CX.iJ.HLX()
```

#### 1534. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12125-L12127` → after: `L11881-L11883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11881-L11883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11881-L11883) · [Before (L12125-L12127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12125-L12127)

```diff
-             cJ.WE !== cJ.fistItem && (cJ.WE.reset(), cJ.WE = cJ.fistItem, cJ.heldType = "Fist", cJ.heldItemName = null, cJ._heldLightTintFloor = null, cJ.fistItem.selected(), SJ.j.ph("newLocalPlayerHeldItem", cJ.WE)), cJ._gunItem.forgetLastShots()
-           }))), cJ._playerInvisSub = SJ.j.subscribe(`otherEntitySettingsClientifiedEId|${cJ.EY}|_invisibleEffect`, (ZJ => {
-             cJ.EY !== JJ.Yk && (cJ._visible = !ZJ, cJ.WE && cJ.WE.TFJ())
+             CX.iJ !== CX.fistItem && (CX.iJ.reset(), CX.iJ = CX.fistItem, CX.heldType = "Fist", CX.heldItemName = null, CX._heldLightTintFloor = null, CX.fistItem.selected(), hX.j.ed("newLocalPlayerHeldItem", CX.iJ)), CX._gunItem.forgetLastShots()
+           }))), CX._playerInvisSub = hX.j.subscribe(`otherEntitySettingsClientifiedEId|${CX.Wy}|_invisibleEffect`, (RX => {
+             CX.Wy !== XX.kF && (CX._visible = !RX, CX.iJ && CX.iJ.HLX())
```

#### 1535. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12130-L12132` → after: `L11886-L11888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11886-L11888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11886-L11888) · [Before (L12130-L12132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12130-L12132)

```diff
-         wG: function(JJ, ZJ) {
-           for (const cJ in ZJ) ZJ[cJ] instanceof CJ.d && ZJ[cJ].reset();
-           for (const cJ in ZJ) ZJ[cJ] instanceof CJ.d && ZJ[cJ].destroy();
+         hU: function(XX, RX) {
+           for (const CX in RX) RX[CX] instanceof GX.b && RX[CX].reset();
+           for (const CX in RX) RX[CX] instanceof GX.b && RX[CX].destroy();
```

#### 1536. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12137` → after: `L11893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11893) · [Before (L12137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12137)

```diff
-           for (const sJ of cJ) ic(JJ, sJ), sJ.WE ? sJ.WE.rh(ZJ, eJ) : console.error(new Error(`state.helditem for player ${sJ.EY} is falsy - ${sJ.WE}`))
+           for (const aX of CX) cC(XX, aX), aX.iJ ? aX.iJ.Id(RX, fX) : console.error(new Error(`state.helditem for player ${aX.Wy} is falsy - ${aX.iJ}`))
```

#### 1537. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12139` → after: `L11895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11895) · [Before (L12139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12139)

```diff
-         QE: function(ZJ, cJ) {
+         GJ: function(RX, CX) {
```

#### 1538. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12141-L12142` → after: `L11897-L11898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11897-L11898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11897-L11898) · [Before (L12141-L12142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12141-L12142)

```diff
-             sJ = (0, ec.e)();
-           for (const nJ of cJ) nJ.WE ? nJ.EY === JJ.Yk || (0, ec.i)(nJ.EY, sJ) ? nJ.WE.renderTickLocalPlayer(ZJ, eJ) : nJ.WE.renderTickNetworkedPlayer(ZJ, eJ) : console.error(new Error(`state.helditem for player ${nJ.EY} is falsy - ${nJ.WE}`))
+             aX = (0, fC.g)();
+           for (const nX of CX) nX.iJ ? nX.Wy === XX.kF || (0, fC.i)(nX.Wy, aX) ? nX.iJ.renderTickLocalPlayer(RX, fX) : nX.iJ.renderTickNetworkedPlayer(RX, fX) : console.error(new Error(`state.helditem for player ${nX.Wy} is falsy - ${nX.iJ}`))
```

#### 1539. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12150-L12151` → after: `L11906-L11907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11906-L11907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11906-L11907) · [Before (L12150-L12151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12150-L12151)

```diff
-       const pJ = JJ.aE.AcJ(ZJ.EY),
-         qJ = JJ.aE.PcJ(ZJ.EY),
+       const bX = XX.PJ.aCX(RX.Wy),
+         QX = XX.PJ.lRX(RX.Wy),
```

#### 1540. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12156-L12158` → after: `L11912-L11914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11912-L11914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11912-L11914) · [Before (L12156-L12158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12156-L12158)

```diff
-           const cJ = JJ.aE.scJ(ZJ.EY).selectedItem;
-           tJ = null === cJ || void 0 === cJ ? void 0 : cJ.typeObj, gJ = null !== (IJ = null === cJ || void 0 === cJ || null === (wJ = cJ.attributes) || void 0 === wJ || null === (LJ = wJ.customAttributes) || void 0 === LJ ? void 0 : LJ.enchantmentTier) && void 0 !== IJ ? IJ : nul … [truncated]
-         } else ZJ.networkedHeldItemName && (tJ = nJ.v[ZJ.networkedHeldItemName], gJ = ZJ.networkedHeldItemEnchantmentTier);
+           const CX = XX.PJ.vRX(RX.Wy).selectedItem;
+           NX = null === CX || void 0 === CX ? void 0 : CX.typeObj, eX = null !== (uX = null === CX || void 0 === CX || null === (jX = CX.attributes) || void 0 === jX || null === (SX = jX.customAttributes) || void 0 === SX ? void 0 : SX.enchantmentTier) && void 0 !== uX ? uX : nul … [truncated]
+         } else RX.networkedHeldItemName && (NX = nX.y[RX.networkedHeldItemName], eX = RX.networkedHeldItemEnchantmentTier);
```

#### 1541. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12160` → after: `L11916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11916) · [Before (L12160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12160)

```diff
-       const AJ = qJ && JJ.aE.ncJ(ZJ.EY).getSelectedSlotIndex() !== ZJ._lastInvenIdx,
+       const zX = QX && XX.PJ.KRX(RX.Wy).getSelectedSlotIndex() !== RX._lastInvenIdx,
```

#### 1542. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12163-L12168` → after: `L11919-L11924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11919-L11924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11919-L11924) · [Before (L12163-L12168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12163-L12168)

```diff
-       (((null === (cJ = tJ) || void 0 === cJ ? void 0 : cJ.name) || null) !== ZJ.heldItemName || AJ || bJ) && (ZJ.WE !== ZJ.fistItem && ((null === (EJ = tJ) || void 0 === EJ ? void 0 : EJ.meta.rootId) !== JJ.bloxd.getMetaInfo(ZJ.heldItemName).rootId || AJ || bJ) && ZJ.WE.reset(), … [truncated]
-       qJ && (ZJ._lastInvenIdx = JJ.aE.ncJ(ZJ.EY).getSelectedSlotIndex()), ZJ.heldItemName = null !== (eJ = null === (PJ = tJ) || void 0 === PJ ? void 0 : PJ.name) && void 0 !== eJ ? eJ : null, ZJ.heldItemEnchantmentTier = gJ;
-       const dJ = tJ && !(0, nJ.t)(tJ.type) ? tJ.BC : void 0,
-         MJ = jJ ? (0, kJ.l)(ZJ.EY) : null,
-         YJ = MJ ? nJ.v[MJ].BC : void 0,
-         uJ = jJ && null !== (xJ = null === (FJ = JJ.fY[JJ.Yk]) || void 0 === FJ || null === (iJ = FJ[ZJ.EY]) || void 0 === iJ ? void 0 : iJ._glowingEffect) && void 0 !== xJ && xJ ? GJ.GLOWING_EFFECT_EMISSION : void 0;
+       (((null === (CX = NX) || void 0 === CX ? void 0 : CX.name) || null) !== RX.heldItemName || zX || WX) && (RX.iJ !== RX.fistItem && ((null === (ZX = NX) || void 0 === ZX ? void 0 : ZX.meta.rootId) !== XX.bloxd.getMetaInfo(RX.heldItemName).rootId || zX || WX) && RX.iJ.reset(), … [truncated]
+       QX && (RX._lastInvenIdx = XX.PJ.KRX(RX.Wy).getSelectedSlotIndex()), RX.heldItemName = null !== (fX = null === (oX = NX) || void 0 === oX ? void 0 : oX.name) && void 0 !== fX ? fX : null, RX.heldItemEnchantmentTier = eX;
+       const yX = NX && !(0, nX.v)(NX.type) ? NX.DG : void 0,
+         kX = TX ? (0, xX.n)(RX.Wy) : null,
+         mX = kX ? nX.y[kX].DG : void 0,
+         vX = TX && null !== (iX = null === (LX = XX.Wk[XX.kF]) || void 0 === LX || null === (cX = LX[RX.Wy]) || void 0 === cX ? void 0 : cX._glowingEffect) && void 0 !== iX && iX ? FX.GLOWING_EFFECT_EMISSION : void 0;
```

#### 1543. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12170-L12171` → after: `L11926-L11927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11926-L11927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11926-L11927) · [Before (L12170-L12171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12170-L12171)

```diff
-       const OJ = null !== (RJ = null === (CJ = JJ.aE.qcJ(ZJ.EY)) || void 0 === CJ ? void 0 : CJ.isReplayLocalPlayer) && void 0 !== RJ && RJ;
-       if (ZJ.EY === JJ.Yk || OJ) {
+       const KX = null !== (PX = null === (GX = XX.PJ.rRX(RX.Wy)) || void 0 === GX ? void 0 : GX.isReplayLocalPlayer) && void 0 !== PX && PX;
+       if (RX.Wy === XX.kF || KX) {
```

#### 1544. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12173-L12174` → after: `L11929-L11930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11929-L11930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11929-L11930) · [Before (L12173-L12174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12173-L12174)

```diff
-           enJ: cJ
-         } = JJ.Dh, {
+           YaX: CX
+         } = XX.Yd, {
```

#### 1545. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12178-L12182` → after: `L11934-L11938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11934-L11938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11934-L11938) · [Before (L12178-L12182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12178-L12182)

```diff
-         } = JJ.Iw;
-         sJ().copy(JJ.Dh.wxJ, null !== uJ && void 0 !== uJ ? uJ : sJ().ZERO);
-         const xJ = jJ ? eJ : null,
-           FJ = jJ && "number" === typeof WJ ? WJ : null,
-           iJ = jJ && "number" === typeof PJ ? PJ : null,
+         } = XX.UW;
+         aX().copy(XX.Yd.NiX, null !== vX && void 0 !== vX ? vX : aX().ZERO);
+         const iX = TX ? fX : null,
+           LX = TX && "number" === typeof AX ? AX : null,
+           cX = TX && "number" === typeof oX ? oX : null,
```

#### 1546. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12184-L12186` → after: `L11940-L11942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11940-L11942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11940-L11942) · [Before (L12184-L12186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12184-L12186)

```diff
-             const cJ = ZJ && !(0, nJ.t)(ZJ.type) ? Sc(ZJ) : null,
-               eJ = (0, kJ.l)(JJ),
-               WJ = eJ ? Sc(nJ.v[eJ]) : null;
+             const CX = RX && !(0, nX.v)(RX.type) ? hC(RX) : null,
+               fX = (0, xX.n)(XX),
+               AX = fX ? hC(nX.y[fX]) : null;
```

#### 1547. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12194-L12195` → after: `L11950-L11951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11950-L11951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11950-L11951) · [Before (L12194-L12195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12194-L12195)

```diff
-           }(ZJ.EY, tJ) : null;
-         if (SJ ? (JJ.Dh.LxJ = null !== FJ && void 0 !== FJ ? FJ : SJ.range, JJ.Dh.IxJ = null !== iJ ? xc(iJ) : SJ.coneCos) : (JJ.Dh.LxJ = null !== FJ && void 0 !== FJ ? FJ : 0, JJ.Dh.IxJ = 0), xJ) sJ().scale(cJ, (0, hJ.W)(xJ), 15);
+           }(RX.Wy, NX) : null;
+         if (hX ? (XX.Yd.eiX = null !== LX && void 0 !== LX ? LX : hX.range, XX.Yd.GiX = null !== cX ? iC(cX) : hX.coneCos) : (XX.Yd.eiX = null !== LX && void 0 !== LX ? LX : 0, XX.Yd.GiX = 0), iX) aX().scale(CX, (0, dX.fb)(iX), 15);
```

#### 1548. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12199-L12200` → after: `L11955-L11956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11955-L11956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11955-L11956) · [Before (L12199-L12200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12199-L12200)

```diff
-             wxJ: ZJ
-           } = JJ.Dh;
+             NiX: RX
+           } = XX.Yd;
```

#### 1549. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12208` → after: `L11964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11964) · [Before (L12208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12208)

```diff
-       if (!JJ || void 0 === JJ.spotlightRange || !JJ.BC) return null;
+       if (!XX || void 0 === XX.spotlightRange || !XX.DG) return null;
```

#### 1550. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12211` → after: `L11967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11967) · [Before (L12211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12211)

```diff
-         colour: JJ.BC,
+         colour: XX.DG,
```

#### 1551. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12217` → after: `L11973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11973) · [Before (L12217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12217)

```diff
-   39874: (JJ, ZJ, cJ) => {
+   39894: (XX, RX, CX) => {
```

#### 1552. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12220` → after: `L11976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11976) · [Before (L12220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12220)

```diff
-       i: () => aJ
+       g: () => JX
```

#### 1553. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12222-L12227` → after: `L11978-L11983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11978-L11983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11978-L11983) · [Before (L12222-L12227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12222-L12227)

```diff
-     var eJ = cJ(39541),
-       sJ = cJ(39285),
-       nJ = cJ(39385),
-       WJ = cJ(2376),
-       PJ = cJ(186),
-       xJ = cJ(387),
+     var fX = CX(39589),
+       aX = CX(39294),
+       nX = CX(39380),
+       AX = CX(2443),
+       oX = CX(210),
+       iX = CX(408),
```

#### 1554. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12229-L12240` → after: `L11985-L11996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11985-L11996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11985-L11996) · [Before (L12229-L12240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12229-L12240)

```diff
-       iJ = cJ(39510),
-       hJ = cJ(37888),
-       SJ = cJ(37883),
-       RJ = cJ(39418),
-       CJ = cJ(378),
-       tJ = cJ(18),
-       gJ = cJ(2396),
-       pJ = cJ(39475),
-       qJ = cJ(39659),
-       jJ = cJ(39650),
-       IJ = cJ(2498),
-       wJ = cJ(1247);
+       cX = CX(39549),
+       dX = CX(37839),
+       hX = CX(37837),
+       PX = CX(39442),
+       GX = CX(395),
+       NX = CX(27),
+       eX = CX(2458),
+       bX = CX(39513),
+       QX = CX(39698),
+       TX = CX(39693),
+       uX = CX(2554),
+       jX = CX(1314);
```

#### 1555. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12242-L12244` → after: `L11998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R11998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L11998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L11998) · [Before (L12242-L12244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12242-L12244)

```diff
-     const AJ = [0, "length", 1, 2, 8, 16, "pJuJyG", "o", 512, "b", "012345", 15, 4, 6, 3, "a", 105, "e", 1023, 191, 63, 128, 12, 255, 161, 32, 5, 24, 7, 18, 10, 19, 64, 65535, "d", 140, "=", 51, ";", " ", null];
- 
-     function bJ() {}
+     const zX = ["length", 1, 0, void 0, 2, 151, "d", "e", "a", 1023, 65536, 49, 10, 55296, 56320, 6, 12, 63, 128, 126, "c", 134, 233, 5, 105, 8, 192, 132, "Invalid byte index", 135, 255, 224, "h", 31, "Invalid continuation byte", 240, 15, "f", 7, 18, !1, null];
```

#### 1556. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12249-L12392` → after: `L12003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12003) · [Before (L12249-L12392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12249-L12392)

```diff
-     "KB85MTP" in bJ && function() {
-       var JJ = function(...JJ) {
-         function ZJ(JJ) {
-           return PJ(nJ(iJ(JJ)))
-         }
- 
-         function cJ(...JJ) {
-           return JJ[AJ[1]] = AJ[3], PJ(WJ(iJ(JJ[AJ[0]]), iJ(JJ[AJ[2]])))
-         }
- 
-         function eJ(...JJ) {
-           return JJ[AJ[1]] = AJ[3], xJ(WJ(iJ(JJ[AJ[0]]), iJ(JJ[AJ[2]])))
-         }
- 
-         function sJ(JJ, ZJ, cJ) {
-           return FJ(WJ(iJ(JJ), iJ(ZJ)), cJ)
- ... (128 more removed lines; see GitHub link above)
+     SX = (XX, RX, CX, fX) => {
```

#### 1557. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12394-L12405` → after: `L12005-L12014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12005-L12014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12005-L12014) · [Before (L12394-L12405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12394-L12405)

```diff
-       "UgK3ac" in bJ && function(...JJ) {
-         JJ[AJ[1]] = AJ[0]
-       }(), EJ(void 0, nJ = void 0, void 0, FJ = void 0, iJ = void 0);
-       const hJ = (0, gJ.c)().client.getMsgHandler().seJ.state.tickCounter;
-       (0, WJ.sendColyMessage)(IJ.Mh, {
-         oP: JJ,
-         Jx: (sJ = PJ.h.lifeformMeshToBodyPart[ZJ === AJ[40] || void 0 === ZJ || (nJ = ZJ.split("|")) === AJ[40] || void 0 === nJ ? void 0 : nJ[AJ[0]]]) !== AJ[40] && void 0 !== sJ ? sJ : AJ[40],
-         VW: cJ,
-         tP: (xJ = (FJ = eJ.aE.scJ(eJ.Yk)) === AJ[40] || void 0 === FJ || (iJ = FJ.inventory.getItemAtSelectedSlot()) === AJ[40] || void 0 === iJ ? void 0 : iJ.name) !== AJ[40] && void 0 !== xJ ? xJ : AJ[40],
-         Zx: wJ.v,
-         nx: hJ,
-         Wx: vJ
+       WX(nX = void 0, void 0, LX = void 0, cX = void 0);
+       const dX = (0, eX[zX[20]])().client.getMsgHandler().vCX.state.tickCounter;
+       (0, AX.sendColyMessage)(uX._g, {
+         Ri: XX,
+         Ci: (aX = oX[zX[6]].lifeformMeshToBodyPart[RX === zX[41] || void 0 === RX || (nX = RX.split("|")) === zX[41] || void 0 === nX ? void 0 : nX[zX[2]]]) !== zX[41] && void 0 !== aX ? aX : zX[41],
+         SA: CX,
+         oo: (iX = (LX = fX.PJ.vRX(fX.kF)) === zX[41] || void 0 === LX || (cX = LX.inventory.getItemAtSelectedSlot()) === zX[41] || void 0 === cX ? void 0 : cX.name) !== zX[41] && void 0 !== iX ? iX : zX[41],
+         ai: jX.u,
+         ni: dX,
+         Ai: pX
```

#### 1558. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12408` → after: `L12017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12017) · [Before (L12408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12408)

```diff
-     class HJ extends jJ.d {
+     class ZX extends TX.b {
```

#### 1559. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12410` → after: `L12019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12019) · [Before (L12410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12410)

```diff
-         super(JJ, ZJ, cJ, eJ), this.toolType = null, this.toolHarvestLevel = null, this.toolMultiplier = 1, this.attemptingToBreak = !1, this.targetedPosition = null, this.currBreakingMesh = null, this.currBreakingStage = null, this.targetedStartTime = 0, this.anyBreakingStartTim … [truncated]
+         super(XX, RX, CX, fX), this.toolType = null, this.toolHarvestLevel = null, this.toolMultiplier = 1, this.attemptingToBreak = !1, this.targetedPosition = null, this.currBreakingMesh = null, this.currBreakingStage = null, this.targetedStartTime = 0, this.anyBreakingStartTim … [truncated]
```

#### 1560. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12420` → after: `L12029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12029) · [Before (L12420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12420)

```diff
-         super.reset(), this.heldItemState.EY === this.mS.Yk && this.breakingParticles.rh(!1), this.resetTargetedBlock(Date.now()), this.attemptingToBreak = !1, this.targetedPosition = null, this.currBreakingMesh = null, this.currBreakingStage = null, this.targetedStartTime = 0, t … [truncated]
+         super.reset(), this.heldItemState.Wy === this.Hh.kF && this.breakingParticles.Id(!1), this.resetTargetedBlock(Date.now()), this.attemptingToBreak = !1, this.targetedPosition = null, this.currBreakingMesh = null, this.currBreakingStage = null, this.targetedStartTime = 0, t … [truncated]
```

#### 1561. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12422` → after: `L12031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12031) · [Before (L12422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12422)

```diff
-       qeJ() {
+       rCX() {
```

#### 1562. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12424` → after: `L12033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12033) · [Before (L12424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12424)

```diff
-         const sJ = super.qeJ(),
+         const aX = super.rCX(),
```

#### 1563. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12429-L12431` → after: `L12038-L12040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12038-L12040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12038-L12040) · [Before (L12429-L12431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12429-L12431)

```diff
-             lN: xJ
-           } = this.ciJ();
-         if (WJ && !sJ.preventAttack) return this.knJ(nJ, WJ, PJ, xJ), this.eiJ(nJ, WJ), {
+             bK: iX
+           } = this.ELX();
+         if (AX && !aX.preventAttack) return this.unX(nX, AX, oX, iX), this.tLX(nX, AX), {
```

#### 1564. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12435-L12438` → after: `L12044-L12047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12044-L12047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12044-L12047) · [Before (L12435-L12438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12435-L12438)

```diff
-         const FJ = null !== (JJ = null === (ZJ = this.mS.PZJ) || void 0 === ZJ ? void 0 : ZJ.position) && void 0 !== JJ ? JJ : null,
-           iJ = null !== (cJ = null === (eJ = this.mS.PZJ) || void 0 === eJ ? void 0 : eJ.J9) && void 0 !== cJ ? cJ : null,
-           hJ = this.mS.aE.scJ(this.mS.Yk);
-         if (!hJ || !this.mS.Iw.canAltAction) return {
+         const LX = null !== (XX = null === (RX = this.Hh.qXX) || void 0 === RX ? void 0 : RX.position) && void 0 !== XX ? XX : null,
+           cX = null !== (CX = null === (fX = this.Hh.qXX) || void 0 === fX ? void 0 : fX.R7) && void 0 !== CX ? CX : null,
+           dX = this.Hh.PJ.vRX(this.Hh.kF);
+         if (!dX || !this.Hh.UW.canAltAction) return {
```

#### 1565. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12443` → after: `L12052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12052) · [Before (L12443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12443)

```diff
-           RJ = new qJ.d(this, null, null, FJ, iJ, SJ).performPrimaryFire();
+           PX = new QX.b(this, null, null, LX, cX, hX).performPrimaryFire();
```

#### 1566. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12446` → after: `L12055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12055) · [Before (L12446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12446)

```diff
-       jeJ() {
+       XfX() {
```

#### 1567. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12451-L12453` → after: `L12060-L12062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12060-L12062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12060-L12062) · [Before (L12451-L12453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12451-L12453)

```diff
-           lN: eJ
-         } = this.ciJ(), sJ = super.jeJ();
-         return ZJ && !sJ.preventAttack && (this.knJ(JJ, ZJ, cJ, eJ), this.mS.aE.ecJ(this.heldItemState.EY).setArmsAreSwinging()), sJ
+           bK: fX
+         } = this.ELX(), aX = super.XfX();
+         return RX && !aX.preventAttack && (this.unX(XX, RX, CX, fX), this.Hh.PJ.mRX(this.heldItemState.Wy).setArmsAreSwinging()), aX
```

#### 1568. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12455` → after: `L12064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12064) · [Before (L12455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12455)

```diff
-       geJ() {
+       ECX() {
```

#### 1569. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12459-L12460` → after: `L12068-L12069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12068-L12069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12068-L12069) · [Before (L12459-L12460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12459-L12460)

```diff
-         } = this.ciJ();
-         return ZJ ? this.eiJ(JJ, ZJ) : this.breakingStart(), !0
+         } = this.ELX();
+         return RX ? this.tLX(XX, RX) : this.breakingStart(), !0
```

#### 1570. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12467-L12469` → after: `L12076-L12078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12076-L12078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12076-L12078) · [Before (L12467-L12469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12467-L12469)

```diff
-           lN: eJ
-         } = this.ciJ();
-         return !(!ZJ || !this.canAttack(ZJ)) && (this.mS.aE.ecJ(this.heldItemState.EY).setArmsAreSwinging(), this.knJ(JJ, ZJ, cJ, eJ), !0)
+           bK: fX
+         } = this.ELX();
+         return !(!RX || !this.canAttack(RX)) && (this.Hh.PJ.mRX(this.heldItemState.Wy).setArmsAreSwinging(), this.unX(XX, RX, CX, fX), !0)
```

#### 1571. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12474` → after: `L12083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12083) · [Before (L12474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12474)

```diff
-           mS: eJ
+           Hh: fX
```

#### 1572. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12476` → after: `L12085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12085) · [Before (L12476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12476)

```diff
-         return null !== (ZJ = null === (cJ = eJ.fY[eJ.Yk][JJ]) || void 0 === cJ ? void 0 : cJ.canAttack) && void 0 !== ZJ && ZJ
+         return null !== (RX = null === (CX = fX.Wk[fX.kF][XX]) || void 0 === CX ? void 0 : CX.canAttack) && void 0 !== RX && RX
```

#### 1573. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12478` → after: `L12087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12087) · [Before (L12478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12478)

```diff
-       knJ(JJ, ZJ, cJ, eJ) {
+       unX(XX, RX, CX, fX) {
```

#### 1574. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12480` → after: `L12089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12089) · [Before (L12480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12480)

```diff
-           mS: sJ
+           Hh: aX
```

#### 1575. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12482` → after: `L12091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12091) · [Before (L12482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12482)

```diff
-         this.canAttack(ZJ) && (LJ(ZJ, cJ, JJ, sJ), this.bloxd.client.triggerGameCallback("onPlayerAttackEntity", sJ.Yk, ZJ, [eJ[0], eJ[1], eJ[2]]))
+         this.canAttack(RX) && (SX(RX, CX, XX, aX), this.bloxd.client.triggerGameCallback("onPlayerAttackEntity", aX.kF, RX, [fX[0], fX[1], fX[2]]))
```

#### 1576. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12484` → after: `L12093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12093) · [Before (L12484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12484)

```diff
-       ciJ() {
+       ELX() {
```

#### 1577. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12486-L12488` → after: `L12095-L12097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12095-L12097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12095-L12097) · [Before (L12486-L12488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12486-L12488)

```diff
-         const eJ = null !== (JJ = this.mS.bZJ) && void 0 !== JJ ? JJ : this.mS.camera.B5(),
-           sJ = null !== (ZJ = null === (cJ = this.mS.aE.scJ(this.mS.Yk)) || void 0 === cJ ? void 0 : cJ.inventory.getItemAtSelectedSlot()) && void 0 !== ZJ ? ZJ : null,
-           nJ = this.bloxd.getAttackRangeFromHeldItem(this.mS.Yk, sJ),
+         const fX = null !== (XX = this.Hh.aRX) && void 0 !== XX ? XX : this.Hh.camera.sH(),
+           aX = null !== (RX = null === (CX = this.Hh.PJ.vRX(this.Hh.kF)) || void 0 === CX ? void 0 : CX.inventory.getItemAtSelectedSlot()) && void 0 !== RX ? RX : null,
+           nX = this.bloxd.getAttackRangeFromHeldItem(this.Hh.kF, aX),
```

#### 1578. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12495` → after: `L12104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12104) · [Before (L12495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12495)

```diff
-         return WJ === iJ.c.HIT_ENTITY ? {
+         return AX === cX.d.HIT_ENTITY ? {
```

#### 1579. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12499` → after: `L12108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12108) · [Before (L12499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12499)

```diff
-           lN: xJ
+           bK: iX
```

#### 1580. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12504` → after: `L12113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12113) · [Before (L12504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12504)

```diff
-           lN: null
+           bK: null
```

#### 1581. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12507` → after: `L12116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12116) · [Before (L12507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12507)

```diff
-       eiJ(JJ, ZJ) {
+       tLX(XX, RX) {
```

#### 1582. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12510` → after: `L12119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12119) · [Before (L12510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12510)

```diff
-           mS: nJ
+           Hh: nX
```

#### 1583. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12512-L12515` → after: `L12121-L12124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12121-L12124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12121-L12124) · [Before (L12512-L12515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12512-L12515)

```diff
-         (0, WJ.sendColyMessage)(IJ.Jg, {
-           CP: ZJ,
-           VW: JJ,
-           tP: null !== (cJ = null === (eJ = nJ.aE.scJ(nJ.Yk)) || void 0 === eJ || null === (sJ = eJ.inventory.getItemAtSelectedSlot()) || void 0 === sJ ? void 0 : sJ.name) && void 0 !== cJ ? cJ : null
+         (0, AX.sendColyMessage)(uX.Zf, {
+           Ao: RX,
+           SA: XX,
+           oo: null !== (CX = null === (fX = nX.PJ.vRX(nX.kF)) || void 0 === fX || null === (aX = fX.inventory.getItemAtSelectedSlot()) || void 0 === aX ? void 0 : aX.name) && void 0 !== CX ? CX : null
```

#### 1584. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12519-L12521` → after: `L12128-L12130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12128-L12130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12128-L12130) · [Before (L12519-L12521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12519-L12521)

```diff
-         const JJ = this.mS.hZJ;
-         JJ && !(0, gJ.c)().posSatisfiesModifyConstraints(this.mS.Yk, JJ.position[0], JJ.position[1], JJ.position[2]) && (this.mS.Iw.canChange || this.mS.Iw.cantBreakError || "You cannot modify this block" !== this.mS.Iw.cantChangeError) && tJ.j.ph("showBottomMessage", {
-           message: this.mS.Iw.cantBreakError || this.mS.Iw.cantChangeError,
+         const XX = this.Hh.IXX;
+         XX && !(0, eX.c)().posSatisfiesModifyConstraints(this.Hh.kF, XX.position[0], XX.position[1], XX.position[2]) && (this.Hh.UW.canChange || this.Hh.UW.cantBreakError || "You cannot modify this block" !== this.Hh.UW.cantChangeError) && NX.j.ed("showBottomMessage", {
+           message: this.Hh.UW.cantBreakError || this.Hh.UW.cantChangeError,
```

#### 1585. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12526` → after: `L12135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12135) · [Before (L12526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12526)

```diff
-         if (this.heldItemState.EY !== this.mS.Yk) return !1;
+         if (this.heldItemState.Wy !== this.Hh.kF) return !1;
```

#### 1586. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12528` → after: `L12137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12137) · [Before (L12528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12528)

```diff
-         return this.attemptingToBreak && (cJ = this.breakBlock(ZJ)), this.breakingParticles.rh(cJ), this.successfullyBreakingBlockLastTick = cJ, cJ
+         return this.attemptingToBreak && (CX = this.breakBlock(RX)), this.breakingParticles.Id(CX), this.successfullyBreakingBlockLastTick = CX, CX
```

#### 1587. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12531` → after: `L12140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12140) · [Before (L12531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12531)

```diff
-         super.renderTickLocalPlayer(JJ, ZJ), this.successfullyBreakingBlockLastTick ? this.momentumFrac = Math.min(this.momentumFrac + JJ / CJ.f.timeTillMaxMomentum, 1) : this.momentumFrac = Math.max(this.momentumFrac - JJ / 1500, 0)
+         super.renderTickLocalPlayer(XX, RX), this.successfullyBreakingBlockLastTick ? this.momentumFrac = Math.min(this.momentumFrac + XX / GX.h.timeTillMaxMomentum, 1) : this.momentumFrac = Math.max(this.momentumFrac - XX / 1500, 0)
```

#### 1588. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12533-L12534` → after: `L12142-L12143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12142-L12143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12142-L12143) · [Before (L12533-L12534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12533-L12534)

```diff
-       teJ() {
-         super.teJ();
+       gCX() {
+         super.gCX();
```

#### 1589. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12542` → after: `L12151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12151) · [Before (L12542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12542)

```diff
-         this.targetedPosition = null, this.targetedStartTime = JJ, this.lastBreakingSoundTime = Math.min(JJ - 150, this.lastBreakingSoundTime), this.currBreakingStage = -1, this.currBreakingMesh && (this.currBreakingMesh.Xw(!1), this.currBreakingMesh = null)
+         this.targetedPosition = null, this.targetedStartTime = XX, this.lastBreakingSoundTime = Math.min(XX - 150, this.lastBreakingSoundTime), this.currBreakingStage = -1, this.currBreakingMesh && (this.currBreakingMesh.OW(!1), this.currBreakingMesh = null)
```

#### 1590. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12546` → after: `L12155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12155) · [Before (L12546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12546)

```diff
-         const cJ = (0, gJ.c)().getInvenHeldItem(this.mS.Yk);
+         const CX = (0, eX.c)().getInvenHeldItem(this.Hh.kF);
```

#### 1591. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12548-L12554` → after: `L12157-L12163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12157-L12163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12157-L12163) · [Before (L12548-L12554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12548-L12554)

```diff
-         const PJ = null === (ZJ = this.mS.hZJ) || void 0 === ZJ ? void 0 : ZJ.position;
-         if (!PJ || !(0, gJ.c)().posSatisfiesModifyConstraints(this.mS.Yk, PJ[0], PJ[1], PJ[2])) return this.resetTargetedBlock(JJ), !1;
-         if (this.mS.aE.ecJ(this.heldItemState.EY).setArmsAreSwinging(), !this.targetedPosition !== !PJ || !FJ().exactEquals(this.targetedPosition, PJ)) return this.resetTargetedBlock(JJ), this.targetedPosition = FJ().copy(this._targetedPosition, PJ), (0, WJ.sendColyMessage)(IJ.Xj … [truncated]
-         const xJ = (0, gJ.c)().getMetaInfo(this.mS.JI(this.targetedPosition)).rootId;
-         let iJ = sJ.v[xJ].ttb;
-         if (this.mS.Iw.creative) {
-           if (this.mS.Iw.creative) {
+         const oX = null === (RX = this.Hh.IXX) || void 0 === RX ? void 0 : RX.position;
+         if (!oX || !(0, eX.c)().posSatisfiesModifyConstraints(this.Hh.kF, oX[0], oX[1], oX[2])) return this.resetTargetedBlock(XX), !1;
+         if (this.Hh.PJ.mRX(this.heldItemState.Wy).setArmsAreSwinging(), !this.targetedPosition !== !oX || !LX().exactEquals(this.targetedPosition, oX)) return this.resetTargetedBlock(XX), this.targetedPosition = LX().copy(this._targetedPosition, oX), (0, AX.sendColyMessage)(uX.hj … [truncated]
+         const iX = (0, eX.c)().getMetaInfo(this.Hh.Yz(this.targetedPosition)).rootId;
+         let cX = aX.y[iX].ttb;
+         if (this.Hh.UW.creative) {
+           if (this.Hh.UW.creative) {
```

#### 1592. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12556` → after: `L12165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12165) · [Before (L12556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12556)

```diff
-             ZJ > 20 * nJ.f ? iJ *= 1 / 6 : ZJ > 6 * nJ.f ? iJ *= 1 / 3 : ZJ > 4 * nJ.f ? iJ *= .5 : ZJ > 2 * nJ.f && (iJ *= 2 / 3)
+             RX > 20 * nX.d ? cX *= 1 / 6 : RX > 6 * nX.d ? cX *= 1 / 3 : RX > 4 * nX.d ? cX *= .5 : RX > 2 * nX.d && (cX *= 2 / 3)
```

#### 1593. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12559-L12561` → after: `L12168-L12170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12168-L12170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12168-L12170) · [Before (L12559-L12561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12559-L12561)

```diff
-           const JJ = (0, gJ.c)().getBlockTypeIsHarvestable(this.mS.Yk, xJ);
-           JJ || (iJ *= 2.5), this.toolType === this.bloxd.getItemStat(this.mS.Yk, xJ, "harvestType") && JJ && (iJ *= 1 / this.toolMultiplier);
-           iJ *= CJ.f.getBreakSpeedMultiplier(cJ) * CJ.f.getMomentumMultiplier(cJ, this.momentumFrac)
+           const XX = (0, eX.c)().getBlockTypeIsHarvestable(this.Hh.kF, iX);
+           XX || (cX *= 2.5), this.toolType === this.bloxd.getItemStat(this.Hh.kF, iX, "harvestType") && XX && (cX *= 1 / this.toolMultiplier);
+           cX *= GX.h.getBreakSpeedMultiplier(CX) * GX.h.getMomentumMultiplier(CX, this.momentumFrac)
```

#### 1594. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12567-L12568` → after: `L12176-L12177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12176-L12177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12176-L12177) · [Before (L12567-L12568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12567-L12568)

```diff
-           const ZJ = (0, hJ.c)(`step_${(0,pJ.b)(xJ,!1)}`);
-           SJ.c.play(ZJ, .3).rate(.5)
+           const RX = (0, dX.f)(`step_${(0,bX.d)(iX,!1)}`);
+           hX.d.play(RX, .3).rate(.5)
```

#### 1595. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12570` → after: `L12179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12179) · [Before (L12570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12570)

```diff
-         return this.currBreakingMesh && tJ === this.currBreakingStage || (this.currBreakingMesh && this.currBreakingMesh.Xw(!1), tJ < 10 ? (this.currBreakingMesh = (0, eJ.d)(this.mS, this.targetedPosition, tJ), this.currBreakingStage = tJ) : ((0, sJ.i)(PJ), this.resetTargetedBloc … [truncated]
+         return this.currBreakingMesh && NX === this.currBreakingStage || (this.currBreakingMesh && this.currBreakingMesh.OW(!1), NX < 10 ? (this.currBreakingMesh = (0, fX.d)(this.Hh, this.targetedPosition, NX), this.currBreakingStage = NX) : ((0, aX.i)(oX), this.resetTargetedBloc … [truncated]
```

#### 1596. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12582` → after: `L12191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12191) · [Before (L12582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12582)

```diff
-   39650: (JJ, ZJ, cJ) => {
+   39693: (XX, RX, CX) => {
```

#### 1597. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12584` → after: `L12193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12193) · [Before (L12584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12584)

```diff
-       d: () => LJ
+       b: () => SX
```

#### 1598. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12586-L12603` → after: `L12195-L12212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12195-L12212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12195-L12212) · [Before (L12586-L12603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12586-L12603)

```diff
-     var eJ = cJ(39705),
-       sJ = cJ(1247),
-       nJ = cJ(39714),
-       WJ = cJ(5866),
-       PJ = cJ(5835),
-       xJ = cJ(186),
-       FJ = cJ(38997),
-       iJ = cJ(39659),
-       hJ = cJ(39111),
-       SJ = cJ(18),
-       RJ = cJ(2396),
-       CJ = cJ(1385),
-       tJ = cJ(39687),
-       gJ = cJ(39123),
-       pJ = cJ(39105),
-       qJ = cJ(39862),
- ... (2 more removed lines; see GitHub link above)
+     var fX = CX(39737),
+       aX = CX(1314),
+       nX = CX(39748),
+       AX = CX(5727),
+       oX = CX(5691),
+       iX = CX(210),
+       LX = CX(38975),
+       cX = CX(39698),
+       dX = CX(39104),
+       hX = CX(27),
+       PX = CX(2458),
+       GX = CX(1459),
+       NX = CX(39725),
+       eX = CX(39110),
+       bX = CX(39099),
+       QX = CX(39884),
+ ... (2 more added lines; see GitHub link above)
```

#### 1599. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12607` → after: `L12216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12216) · [Before (L12607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12607)

```diff
-         this.mS = void 0, this.heldItemState = void 0, this.itemZoomer = void 0, this.bloxd = (0, RJ.c)(), this.pickActionHelper = void 0, this.typeObj = null, this.LZJ = !0, this._doneFirstMeshSetup = !1, this._modelLoadedSub = null, this._newBloxdSub = null, this.thirdPersonThi … [truncated]
+         this.Hh = void 0, this.heldItemState = void 0, this.itemZoomer = void 0, this.bloxd = (0, PX.c)(), this.pickActionHelper = void 0, this.typeObj = null, this.CRX = !0, this._doneFirstMeshSetup = !1, this._modelLoadedSub = null, this._newBloxdSub = null, this.thirdPersonThi … [truncated]
```

#### 1600. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12612` → after: `L12221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12221) · [Before (L12612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12612)

```diff
-         this.mS.iZJ(!0), this.typeObj = JJ, this.enchantmentTier = ZJ
+         this.Hh.DXX(!0), this.typeObj = XX, this.enchantmentTier = RX
```

#### 1601. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12614` → after: `L12223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12223) · [Before (L12614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12614)

```diff
-       TFJ() {
+       HLX() {
```

#### 1602. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12617` → after: `L12226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12226) · [Before (L12617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12617)

```diff
-       oFJ() {}
+       sLX() {}
```

#### 1603. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12625` → after: `L12234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12234) · [Before (L12625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12625)

```diff
-         return void 0 !== this.heldItemState.replayUseFirstPersonMesh ? this.heldItemState.replayUseFirstPersonMesh : this.heldItemState.EY === this.mS.Yk && this.mS.camera.PU <= 1 && !hJ.b.isCameraDetachedFromPlayer(this.mS)
+         return void 0 !== this.heldItemState.replayUseFirstPersonMesh ? this.heldItemState.replayUseFirstPersonMesh : this.heldItemState.Wy === this.Hh.kF && this.Hh.camera.yI <= 1 && !dX.c.isCameraDetachedFromPlayer(this.Hh)
```

#### 1604. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12628` → after: `L12237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12237) · [Before (L12628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12628)

```diff
-         return this.isFirstPersonLocalPlayer() || this.heldItemState.EY === this.mS.Yk && hJ.b.isCameraDetachedFromPlayer(this.mS)
+         return this.isFirstPersonLocalPlayer() || this.heldItemState.Wy === this.Hh.kF && dX.c.isCameraDetachedFromPlayer(this.Hh)
```

#### 1605. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12630-L12631` → after: `L12239-L12240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12239-L12240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12239-L12240) · [Before (L12630-L12631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12630-L12631)

```diff
-       qeJ() {
-         return LJ.clearSecondaryDownFireTimeout(), this.mS.aE.ecJ(this.heldItemState.EY).setArmsAreSwinging(), {
+       rCX() {
+         return SX.clearSecondaryDownFireTimeout(), this.Hh.PJ.mRX(this.heldItemState.Wy).setArmsAreSwinging(), {
```

#### 1606. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12639` → after: `L12248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12248) · [Before (L12639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12639)

```diff
-       teJ() {
+       gCX() {
```

#### 1607. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12645` → after: `L12254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12254) · [Before (L12645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12645)

```diff
-       ZiJ() {
+       gLX() {
```

#### 1608. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12651` → after: `L12260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12260) · [Before (L12651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12651)

```diff
-               this.JiJ().once || ZJ()
+               this.OLX().once || RX()
```

#### 1609. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12655` → after: `L12264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12264) · [Before (L12655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12655)

```diff
-         const cJ = this.JiJ();
+         const CX = this.OLX();
```

#### 1610. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12658` → after: `L12267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12267) · [Before (L12658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12658)

```diff
-       JiJ() {
+       OLX() {
```

#### 1611. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12661` → after: `L12270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12270) · [Before (L12661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12661)

```diff
-       CeJ() {
+       OCX() {
```

#### 1612. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12670-L12672` → after: `L12279-L12281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12279-L12281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12279-L12281) · [Before (L12670-L12672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12670-L12672)

```diff
-           mS: cJ
-         } = this, nJ = cJ.Iw.canUseDevCreativeItems, WJ = null === (ZJ = this.bloxd.getItemStat(cJ.Yk, JJ, "showInCreativeInven")) || void 0 === ZJ || ZJ;
-         return !(0, eJ.f)(JJ, (0, sJ.G)((0, CJ.b)().lobbyName), WJ, nJ)
+           Hh: CX
+         } = this, nX = CX.UW.canUseDevCreativeItems, AX = null === (RX = this.bloxd.getItemStat(CX.kF, XX, "showInCreativeInven")) || void 0 === RX || RX;
+         return !(0, fX.f)(XX, (0, aX.E)((0, GX.b)().lobbyName), AX, nX)
```

#### 1613. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12674` → after: `L12283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12283) · [Before (L12674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12674)

```diff
-       siJ() {
+       rLX() {
```

#### 1614. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12677` → after: `L12286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12286) · [Before (L12677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12677)

```diff
-           mS: JJ
+           Hh: XX
```

#### 1615. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12679-L12682` → after: `L12288-L12291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12288-L12291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12288-L12291) · [Before (L12679-L12682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12679-L12682)

```diff
-         if (JJ.Iw.creative && JJ.Iw.canPickBlocks && JJ.aE.wZJ(JJ.Yk, "inventory") && null !== JJ.PZJ) {
-           const cJ = JJ.PZJ.J9,
-             sJ = (0, nJ.h)(cJ) ? WJ.l : this.bloxd.getMetaInfo(cJ).rootName,
-             PJ = eJ.d.indexOf(sJ);
+         if (XX.UW.creative && XX.UW.canPickBlocks && XX.PJ.RRX(XX.kF, "inventory") && null !== XX.qXX) {
+           const CX = XX.qXX.R7,
+             aX = (0, nX.i)(CX) ? AX.m : this.bloxd.getMetaInfo(CX).rootName,
+             oX = fX.e.indexOf(aX);
```

#### 1616. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12684` → after: `L12293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12293) · [Before (L12684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12684)

```diff
-             const cJ = JJ.aE.WcJ(JJ.Yk),
+             const CX = XX.PJ.qRX(XX.kF),
```

#### 1617. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12686` → after: `L12295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12295) · [Before (L12686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12686)

```diff
-               nJ = this.mS.aE.scJ(this.mS.Yk);
+               nX = this.Hh.PJ.vRX(this.Hh.kF);
```

#### 1618. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12691` → after: `L12300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12300) · [Before (L12691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12691)

```diff
-               if ((null === (ZJ = WJ[JJ]) || void 0 === ZJ ? void 0 : ZJ.name) === sJ) return SJ.j.ph("setSelectedInventorySlotI", JJ, !0), !0
+               if ((null === (RX = AX[XX]) || void 0 === RX ? void 0 : RX.name) === aX) return hX.j.ed("setSelectedInventorySlotI", XX, !0), !0
```

#### 1619. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12693` → after: `L12302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12302) · [Before (L12693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12693)

```diff
-             return tJ.b.swapPosClient(cJ, cJ.playerInventory.getSelectedSlotIndex(), eJ), !0
+             return NX.d.swapPosClient(CX, CX.playerInventory.getSelectedSlotIndex(), fX), !0
```

#### 1620. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12702` → after: `L12311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12311) · [Before (L12702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12702)

```diff
-       jeJ() {
+       XfX() {
```

#### 1621. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12704` → after: `L12313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12313) · [Before (L12704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12704)

```diff
-         return this.mS.aE.ecJ(this.heldItemState.EY).setArmsAreSwinging(), JJ
+         return this.Hh.PJ.mRX(this.heldItemState.Wy).setArmsAreSwinging(), XX
```

#### 1622. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12707-L12708` → after: `L12316-L12317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12316-L12317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12316-L12317) · [Before (L12707-L12708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12707-L12708)

```diff
-         const JJ = this.heJ();
-         return JJ.tookAction && this.mS.aE.ecJ(this.heldItemState.EY).setArmsAreSwinging(), JJ
+         const XX = this.wCX();
+         return XX.tookAction && this.Hh.PJ.mRX(this.heldItemState.Wy).setArmsAreSwinging(), XX
```

#### 1623. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12711-L12712` → after: `L12320-L12321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12320-L12321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12320-L12321) · [Before (L12711-L12712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12711-L12712)

```diff
-         const JJ = this.mS.aE.scJ(this.mS.Yk);
-         if (!JJ || !this.mS.Iw.canAltAction) return {
+         const XX = this.Hh.PJ.vRX(this.Hh.kF);
+         if (!XX || !this.Hh.UW.canAltAction) return {
```

#### 1624. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12716-L12717` → after: `L12325-L12326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12325-L12326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12325-L12326) · [Before (L12716-L12717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12716-L12717)

```diff
-         const ZJ = this.mS.PZJ;
-         if ("preventAction" === this.bloxd.client.triggerGameCallback("onPlayerAttemptAltAction", this.mS.Yk, null === ZJ || void 0 === ZJ ? void 0 : ZJ.position[0], null === ZJ || void 0 === ZJ ? void 0 : ZJ.position[1], null === ZJ || void 0 === ZJ ? void 0 : ZJ.position[2], ZJ … [truncated]
+         const RX = this.Hh.qXX;
+         if ("preventAction" === this.bloxd.client.triggerGameCallback("onPlayerAttemptAltAction", this.Hh.kF, null === RX || void 0 === RX ? void 0 : RX.position[0], null === RX || void 0 === RX ? void 0 : RX.position[1], null === RX || void 0 === RX ? void 0 : RX.position[2], RX … [truncated]
```

#### 1625. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12721-L12722` → after: `L12330-L12331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12330-L12331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12330-L12331) · [Before (L12721-L12722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12721-L12722)

```diff
-         const cJ = new iJ.d(this, null, null, null, null, JJ.selectedItem).performGliderBoost();
-         return cJ.tookAction && this.mS.aE.ecJ(this.heldItemState.EY).setArmsAreSwinging(), cJ
+         const CX = new cX.b(this, null, null, null, null, XX.selectedItem).performGliderBoost();
+         return CX.tookAction && this.Hh.PJ.mRX(this.heldItemState.Wy).setArmsAreSwinging(), CX
```

#### 1626. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12726-L12727` → after: `L12335-L12336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12335-L12336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12335-L12336) · [Before (L12726-L12727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12726-L12727)

```diff
-         if (!this.mS.PZJ) return !1;
-         const ZJ = this.mS.PZJ.J9;
+         if (!this.Hh.qXX) return !1;
+         const RX = this.Hh.qXX.R7;
```

#### 1627. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12730` → after: `L12339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12339) · [Before (L12730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12730)

```diff
-       heJ() {
+       wCX() {
```

#### 1628. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12732-L12733` → after: `L12341-L12342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12341-L12342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12341-L12342) · [Before (L12732-L12733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12732-L12733)

```diff
-         const eJ = this.mS.aE.scJ(this.mS.Yk);
-         if (!eJ || !this.mS.Iw.canAltAction) return {
+         const fX = this.Hh.PJ.vRX(this.Hh.kF);
+         if (!fX || !this.Hh.UW.canAltAction) return {
```

#### 1629. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12737` → after: `L12346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12346) · [Before (L12737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12737)

```diff
-         if (eJ.opWrapper.oZ) return SJ.j.ph("toggleMenu", "inventory"), {
+         if (fX.opWrapper.CC) return hX.j.ed("toggleMenu", "inventory"), {
```

#### 1630. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12743` → after: `L12352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12352) · [Before (L12743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12743)

```diff
-         if ((0, IJ.d)(null === sJ || void 0 === sJ ? void 0 : sJ.typeObj.type) && this.mS.aE.ecJ(this.heldItemState.EY).crouching) return {
+         if ((0, uX.h)(null === aX || void 0 === aX ? void 0 : aX.typeObj.type) && this.Hh.PJ.mRX(this.heldItemState.Wy).crouching) return {
```

#### 1631. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12747` → after: `L12356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12356) · [Before (L12747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12747)

```diff
-         const nJ = null !== (JJ = this.mS.bZJ) && void 0 !== JJ ? JJ : this.mS.camera.B5(),
+         const nX = null !== (XX = this.Hh.aRX) && void 0 !== XX ? XX : this.Hh.camera.sH(),
```

#### 1632. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12752` → after: `L12361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12361) · [Before (L12752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12752)

```diff
-             yN: RJ,
+             jK: PX,
```

#### 1633. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12754-L12758` → after: `L12363-L12367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12363-L12367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12363-L12367) · [Before (L12754-L12758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12754-L12758)

```diff
-           } = this.pickActionHelper.doPickAction(nJ, xJ.h.entityInteractReach),
-           tJ = null === (ZJ = this.mS.PZJ) || void 0 === ZJ ? void 0 : ZJ.J9,
-           gJ = null === (cJ = this.mS.PZJ) || void 0 === cJ ? void 0 : cJ.position,
-           pJ = null !== WJ && void 0 !== WJ ? WJ : null,
-           qJ = this.bloxd.client.triggerGameCallback("onPlayerAttemptAltAction", this.mS.Yk, null === gJ || void 0 === gJ ? void 0 : gJ[0], null === gJ || void 0 === gJ ? void 0 : gJ[1], null === gJ || void 0 === gJ ? void 0 : gJ[2], tJ ? (0, PJ.g)(tJ) : "Air", pJ);
+           } = this.pickActionHelper.doPickAction(nX, iX.d.entityInteractReach),
+           NX = null === (RX = this.Hh.qXX) || void 0 === RX ? void 0 : RX.R7,
+           eX = null === (CX = this.Hh.qXX) || void 0 === CX ? void 0 : CX.position,
+           bX = null !== AX && void 0 !== AX ? AX : null,
+           QX = this.bloxd.client.triggerGameCallback("onPlayerAttemptAltAction", this.Hh.kF, null === eX || void 0 === eX ? void 0 : eX[0], null === eX || void 0 === eX ? void 0 : eX[1], null === eX || void 0 === eX ? void 0 : eX[2], NX ? (0, oX.g)(NX) : "Air", bX);
```

#### 1634. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12764` → after: `L12373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12373) · [Before (L12764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12764)

```diff
-           wJ = new iJ.d(this, pJ, FJ, gJ, tJ, sJ).performAltAction(!jJ);
+           jX = new cX.b(this, bX, LX, eX, NX, aX).performAltAction(!TX);
```

#### 1635. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12770` → after: `L12379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12379) · [Before (L12770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12770)

```diff
-       geJ() {
+       ECX() {
```

#### 1636. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12779` → after: `L12388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12388) · [Before (L12779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12779)

```diff
-         ZJ <= 1.2 && JJ > 1.2 ? (this.mS.camera.hU = 0, this.mS.camera.PU = 0, this.itemZoomer.forceXyOffsetToZero(), this.TFJ()) : 0 === ZJ && (this.itemZoomer.forceXyOffsetToZero(), this.TFJ()), ZJ > .001 && JJ < .001 && (this.mS.camera.hU = 1.2, this.TFJ())
+         RX <= 1.2 && XX > 1.2 ? (this.Hh.camera.mI = 0, this.Hh.camera.yI = 0, this.itemZoomer.forceXyOffsetToZero(), this.HLX()) : 0 === RX && (this.itemZoomer.forceXyOffsetToZero(), this.HLX()), RX > .001 && XX < .001 && (this.Hh.camera.mI = 1.2, this.HLX())
```

#### 1637. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12795` → after: `L12404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12404) · [Before (L12795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12795)

```diff
-         SJ.j.unsubscribe(this._modelLoadedSub), this.heldItemState.EY === this.mS.Yk && LJ.clearSecondaryDownFireTimeout(), this._doneFirstMeshSetup = void 0 !== this.mS.aE.UZJ(this.heldItemState.EY)
+         hX.j.unsubscribe(this._modelLoadedSub), this.heldItemState.Wy === this.Hh.kF && SX.clearSecondaryDownFireTimeout(), this._doneFirstMeshSetup = void 0 !== this.Hh.PJ.MRX(this.heldItemState.Wy)
```

#### 1638. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12801` → after: `L12410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12410) · [Before (L12801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12801)

```diff
-         if (this.oFJ(), this._doneFirstMeshSetup) return;
+         if (this.sLX(), this._doneFirstMeshSetup) return;
```

#### 1639. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12803-L12805` → after: `L12412-L12414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12412-L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12412-L12414) · [Before (L12803-L12805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12803-L12805)

```diff
-         const JJ = this.heldItemState.EY;
-         this.mS.aE.UZJ(JJ) || (this._modelLoadedSub = SJ.j.subscribe(`lifeformSetupFinished|${JJ}`, (() => {
-           this.oFJ()
+         const XX = this.heldItemState.Wy;
+         this.Hh.PJ.MRX(XX) || (this._modelLoadedSub = hX.j.subscribe(`lifeformSetupFinished|${XX}`, (() => {
+           this.sLX()
```

#### 1640. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12816` → after: `L12425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12425) · [Before (L12816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12816)

```diff
-         return null === JJ || this.mS.Dh.ZY.has(JJ) ? JJ : (this.thirdPersonThinObjectId = null, null)
+         return null === XX || this.Hh.Yd.Hx.has(XX) ? XX : (this.thirdPersonThinObjectId = null, null)
```

#### 1641. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12820-L12823` → after: `L12429-L12432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12429-L12432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12429-L12432) · [Before (L12820-L12823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12820-L12823)

```diff
-           Nh: ZJ
-         } = this.thirdPersonPose, cJ = ZJ.x * this.heldPoseScaleY() * ZJ.z < 0, eJ = JJ.thinInstMgr.getNodeWorldMatrix(JJ.FY, JJ.nodeIndex).determinant() < 0, sJ = (0, gJ.d)(cJ, eJ);
-         if (this.thirdPersonFlippedWinding === sJ && this.thirdPersonAttachedToId === JJ.FY && this.thirdPersonAttachedToNode === JJ.nodeIndex && (null === this.thirdPersonThinObjectId || null !== this.liveThirdPersonThinObjectId())) return void this.applyThirdPersonPose();
-         this.releaseThirdPersonThinObject(), this.thirdPersonFlippedWinding = sJ, this.thirdPersonAttachedToId = JJ.FY, this.thirdPersonAttachedToNode = JJ.nodeIndex;
+           qd: RX
+         } = this.thirdPersonPose, CX = RX.x * this.heldPoseScaleY() * RX.z < 0, fX = XX.thinInstMgr.getNodeWorldMatrix(XX.Ay, XX.nodeIndex).determinant() < 0, aX = (0, eX.f)(CX, fX);
+         if (this.thirdPersonFlippedWinding === aX && this.thirdPersonAttachedToId === XX.Ay && this.thirdPersonAttachedToNode === XX.nodeIndex && (null === this.thirdPersonThinObjectId || null !== this.liveThirdPersonThinObjectId())) return void this.applyThirdPersonPose();
+         this.releaseThirdPersonThinObject(), this.thirdPersonFlippedWinding = aX, this.thirdPersonAttachedToId = XX.Ay, this.thirdPersonAttachedToNode = XX.nodeIndex;
```

#### 1642. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12826` → after: `L12435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12435) · [Before (L12826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12826)

```diff
-           xx: !0,
+           ii: !0,
```

#### 1643. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12829-L12830` → after: `L12438-L12439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12438-L12439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12438-L12439) · [Before (L12829-L12830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12829-L12830)

```diff
-           const cJ = this.mS.Dh.ZY;
-           nJ === this.thirdPersonRequestId && cJ.has(JJ.FY) ? (this.thirdPersonThinObjectId = ZJ, cJ.attachThinObject(ZJ, JJ.FY, JJ.nodeIndex), cJ.set(ZJ, "aOpacity", (0, pJ.holderAttachmentOpacity)(this.mS, this.heldItemState.EY)), (0, pJ.invalidateAttachmentProximityFade)(this. … [truncated]
+           const CX = this.Hh.Yd.Hx;
+           nX === this.thirdPersonRequestId && CX.has(XX.Ay) ? (this.thirdPersonThinObjectId = RX, CX.attachThinObject(RX, XX.Ay, XX.nodeIndex), CX.set(RX, "aOpacity", (0, bX.holderAttachmentOpacity)(this.Hh, this.heldItemState.Wy)), (0, bX.invalidateAttachmentProximityFade)(this. … [truncated]
```

#### 1644. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12834` → after: `L12443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12443) · [Before (L12834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12834)

```diff
-         return gJ.c * this.thirdPersonPose.Nh.y
+         return eX.d * this.thirdPersonPose.qd.y
```

#### 1645. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12840` → after: `L12449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12449) · [Before (L12840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12840)

```diff
-         const ZJ = this.mS.Dh.ZY,
+         const RX = this.Hh.Yd.Hx,
```

#### 1646. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12844` → after: `L12453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12453) · [Before (L12844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12844)

```diff
-             Nh: sJ,
+             qd: aX,
```

#### 1647. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12853` → after: `L12462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12462) · [Before (L12853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12853)

```diff
-           } = (0, qJ.b)(cJ, WJ ? nJ : eJ, PJ, this.typeObj.heldModelOffsetY());
+           } = (0, QX.b)(CX, AX ? nX : fX, oX, this.typeObj.heldModelOffsetY());
```

#### 1648. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12859` → after: `L12468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12468) · [Before (L12859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12859)

```diff
-         null !== JJ && (this.mS.Dh.ZY.delete(JJ), this.thirdPersonThinObjectId = null)
+         null !== XX && (this.Hh.Yd.Hx.delete(XX), this.thirdPersonThinObjectId = null)
```

#### 1649. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12863` → after: `L12472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12472) · [Before (L12863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12863)

```diff
-           mS: JJ,
+           Hh: XX,
```

#### 1650. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12866-L12868` → after: `L12475-L12477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12475-L12477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12475-L12477) · [Before (L12866-L12868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12866-L12868)

```diff
-         if (!JJ.aE.wZJ(ZJ.EY, "humanoidMesh")) return null;
-         const cJ = JJ.aE.acJ(ZJ.EY),
-           eJ = JJ.Dh.ZY,
+         if (!XX.PJ.RRX(RX.Wy, "humanoidMesh")) return null;
+         const CX = XX.PJ.iCX(RX.Wy),
+           fX = XX.Yd.Hx,
```

#### 1651. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12870` → after: `L12479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12479) · [Before (L12870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12870)

```diff
-             FY: sJ
+             Ay: aX
```

#### 1652. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12877` → after: `L12486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12486) · [Before (L12877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12877)

```diff
-           FY: sJ,
+           Ay: aX,
```

#### 1653. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12886` → after: `L12495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12495) · [Before (L12886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12886)

```diff
-           FY: JJ.FY,
+           Ay: XX.Ay,
```

#### 1654. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12891` → after: `L12500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12500) · [Before (L12891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12891)

```diff
-           mS: ZJ,
+           Hh: RX,
```

#### 1655. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12894-L12896` → after: `L12503-L12505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12503-L12505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12503-L12505) · [Before (L12894-L12896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12894-L12896)

```diff
-         if (!ZJ.aE.wZJ(cJ.EY, "fourLeggedMesh")) return null;
-         const eJ = ZJ.aE.vcJ(cJ.EY),
-           sJ = ZJ.Dh.ZY,
+         if (!RX.PJ.RRX(CX.Wy, "fourLeggedMesh")) return null;
+         const fX = RX.PJ.LCX(CX.Wy),
+           aX = RX.Yd.Hx,
```

#### 1656. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12898` → after: `L12507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12507) · [Before (L12898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12898)

```diff
-             FY: nJ
+             Ay: nX
```

#### 1657. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12905` → after: `L12514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12514) · [Before (L12905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12905)

```diff
-           FY: nJ,
+           Ay: nX,
```

#### 1658. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12911` → after: `L12520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12520) · [Before (L12911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12911)

```diff
-         if (!this.mS.Dh.Wg) return;
+         if (!this.Hh.Yd.EN) return;
```

#### 1659. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12913` → after: `L12522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12522) · [Before (L12913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12913)

```diff
-         if (null !== JJ) return void this.mS.Dh.ZY.set(JJ, "aLightLevels", this.heldItemLightLevels());
+         if (null !== XX) return void this.Hh.Yd.Hx.set(XX, "aLightLevels", this.heldItemLightLevels());
```

#### 1660. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12916-L12918` → after: `L12525-L12527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12525-L12527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12525-L12527) · [Before (L12916-L12918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12916-L12918)

```diff
-         if (this.lightTargetsForMesh !== ZJ && (this.lightTargetsForMesh = ZJ, this.lPJ = [], this.lightTargetsBuilt = !1), !this.lightTargetsBuilt) {
-           const JJ = (0, FJ.j)(ZJ);
-           for (const ZJ of JJ) ZJ.mY && "aLightLevels" in ZJ.mY && this.lPJ.push(ZJ);
+         if (this.lightTargetsForMesh !== RX && (this.lightTargetsForMesh = RX, this.VoX = [], this.lightTargetsBuilt = !1), !this.lightTargetsBuilt) {
+           const XX = (0, LX.l)(RX);
+           for (const RX of XX) RX.zk && "aLightLevels" in RX.zk && this.VoX.push(RX);
```

#### 1661. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12921` → after: `L12530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12530) · [Before (L12921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12921)

```diff
-         if (0 === this.lPJ.length) return;
+         if (0 === this.VoX.length) return;
```

#### 1662. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12923` → after: `L12532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12532) · [Before (L12923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12923)

```diff
-         for (const eJ of this.lPJ)(0, FJ.n)(eJ, cJ)
+         for (const fX of this.VoX)(0, LX.p)(fX, CX)
```

#### 1663. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12926` → after: `L12535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12535) · [Before (L12926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12926)

```diff
-         return this.mS.aE.qcJ(this.heldItemState.EY)._lightLevels
+         return this.Hh.PJ.rRX(this.heldItemState.Wy)._lightLevels
```

#### 1664. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12930` → after: `L12539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12539) · [Before (L12930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12930)

```diff
-   39866: (JJ, ZJ, cJ) => {
+   39892: (XX, RX, CX) => {
```

#### 1665. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12932` → after: `L12541-L12542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12541-L12542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12541-L12542) · [Before (L12932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12932)

```diff
-       d: () => CJ,
+       c: () => GX,
+       e: () => NX,
```

#### 1666. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12934-L12935` → after: `L12544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12544) · [Before (L12934-L12935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12934-L12935)

```diff
-       j: () => RJ,
-       l: () => WJ
+       i: () => AX
```

#### 1667. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12937-L12939` → after: `L12546-L12548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12546-L12548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12546-L12548) · [Before (L12937-L12939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12937-L12939)

```diff
-     var eJ = cJ(38576),
-       sJ = cJ(39006),
-       nJ = cJ(5276);
+     var fX = CX(38542),
+       aX = CX(38990),
+       nX = CX(5164);
```

#### 1668. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12943-L12945` → after: `L12552-L12554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12552-L12554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12552-L12554) · [Before (L12943-L12945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12943-L12945)

```diff
-         position: new eJ.Jt,
-         rotation: new eJ.Jt,
-         Nh: new eJ.Jt,
+         position: new fX.tG,
+         rotation: new fX.tG,
+         qd: new fX.tG,
```

#### 1669. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12950-L12952` → after: `L12559-L12561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12559-L12561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12559-L12561) · [Before (L12950-L12952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12950-L12952)

```diff
-     const PJ = new eJ.Jt(-.18, -.66, .48),
-       xJ = new eJ.Jt(.4, 1.25, Math.PI + .9),
-       FJ = new eJ.Jt(-.12, .12, .12),
+     const oX = new fX.tG(-.18, -.66, .48),
+       iX = new fX.tG(.4, 1.25, Math.PI + .9),
+       LX = new fX.tG(-.12, .12, .12),
```

#### 1670. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12958` → after: `L12567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12567) · [Before (L12958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12958)

```diff
-       return eJ.Matrix.RotationYawPitchRollToRef(JJ.y, JJ.x, JJ.z, iJ), eJ.Matrix.RotationYawPitchRollToRef(ZJ[1], ZJ[0], ZJ[2], hJ), sJ.b.matMulToRef(hJ, iJ, SJ), eJ.Quaternion.FromRotationMatrixToRef(SJ, cJ)
+       return fX.Matrix.RotationYawPitchRollToRef(XX.y, XX.x, XX.z, cX), fX.Matrix.RotationYawPitchRollToRef(RX[1], RX[0], RX[2], dX), aX.c.matMulToRef(dX, cX, hX), fX.Quaternion.FromRotationMatrixToRef(hX, CX)
```

#### 1671. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12970` → after: `L12579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12579) · [Before (L12970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12970)

```diff
-         Nh: WJ
+         qd: AX
```

#### 1672. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12972-L12974` → after: `L12581-L12583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12581-L12583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12581-L12583) · [Before (L12972-L12974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12972-L12974)

```diff
-       if (cJ.usesQuaternion = !1, "Gun" === JJ.type) return eJ.yV(PJ), sJ.yV(xJ), void WJ.yV(FJ);
-       const [iJ, hJ, SJ] = null !== ZJ && void 0 !== ZJ ? ZJ : [0, 0, 0], RJ = (0, nJ.c)(JJ.type), tJ = RJ ? 2.25 : 1.35, gJ = RJ ? 0 : .08;
-       if ("TwoDTool" === JJ.type || JJ.holdAsAiming) eJ.VJJ(iJ, -.48 + hJ, .24 + SJ + gJ), WJ.VJJ(.19 * tJ, -.19 * tJ, .19 * tJ), JJ.holdAsAiming ? sJ.VJJ(.4 + Math.PI, 1.25, Math.PI / 2) : sJ.VJJ(Math.PI, Math.PI / 2, .35 * Math.PI);
+       if (CX.usesQuaternion = !1, "Gun" === XX.type) return fX.YV(oX), aX.YV(iX), void AX.YV(LX);
+       const [cX, dX, hX] = null !== RX && void 0 !== RX ? RX : [0, 0, 0], PX = (0, nX.d)(XX.type), NX = PX ? 2.25 : 1.35, eX = PX ? 0 : .08;
+       if ("TwoDTool" === XX.type || XX.holdAsAiming) fX.LXX(cX, -.48 + dX, .24 + hX + eX), AX.LXX(.19 * NX, -.19 * NX, .19 * NX), XX.holdAsAiming ? aX.LXX(.4 + Math.PI, 1.25, Math.PI / 2) : aX.LXX(Math.PI, Math.PI / 2, .35 * Math.PI);
```

#### 1673. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12976` → after: `L12585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12585) · [Before (L12976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12976)

```diff
-         eJ.VJJ(iJ, -.72 + hJ, .18 + SJ + gJ);
+         fX.LXX(cX, -.72 + dX, .18 + hX + eX);
```

#### 1674. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12978` → after: `L12587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12587) · [Before (L12978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12978)

```diff
-         WJ.VJJ(JJ, JJ, JJ), sJ.VJJ(RJ ? 0 : Math.PI, Math.PI / 2, -Math.PI / 2)
+         AX.LXX(XX, XX, XX), aX.LXX(PX ? 0 : Math.PI, Math.PI / 2, -Math.PI / 2)
```

#### 1675. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12983` → after: `L12592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12592) · [Before (L12983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12983)

```diff
-   39862: (JJ, ZJ, cJ) => {
+   39884: (XX, RX, CX) => {
```

#### 1676. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12987` → after: `L12596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12596) · [Before (L12987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12987)

```diff
-     var eJ = cJ(38576);
+     var fX = CX(38542);
```

#### 1677. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12989` → after: `L12598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12598) · [Before (L12989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12989)

```diff
-       nJ = new eJ.Jt;
+       nX = new fX.tG;
```

#### 1678. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12993` → after: `L12602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12602) · [Before (L12993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12993)

```diff
-       const PJ = ZJ instanceof eJ.Quaternion ? ZJ : eJ.Quaternion.RotationYawPitchRollToRef(ZJ.y, ZJ.x, ZJ.z, sJ);
+       const oX = RX instanceof fX.Quaternion ? RX : fX.Quaternion.RotationYawPitchRollToRef(RX.y, RX.x, RX.z, aX);
```

#### 1679. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L12997` → after: `L12606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12606) · [Before (L12997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L12997)

```diff
-   38564: (JJ, ZJ, cJ) => {
+   38524: (XX, RX, CX) => {
```

#### 1680. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13007-L13011` → after: `L12616-L12620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12616-L12620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12616-L12620) · [Before (L13007-L13011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13007-L13011)

```diff
-     var eJ = cJ(38570),
-       sJ = cJ(2396),
-       nJ = cJ(640),
-       WJ = cJ(1247),
-       PJ = cJ(18);
+     var fX = CX(38533),
+       aX = CX(2458),
+       nX = CX(685),
+       AX = CX(1314),
+       oX = CX(27);
```

#### 1681. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13026` → after: `L12635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12635) · [Before (L13026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13026)

```diff
-         if (null !== sJ.FY)
+         if (null !== aX.Ay)
```

#### 1682. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13035` → after: `L12644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12644) · [Before (L13035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13035)

```diff
-         if (null === sJ.FY || null === (eJ = sJ.hideOnArmourPartsEquip) || void 0 === eJ || !eJ.length) continue;
+         if (null === aX.Ay || null === (fX = aX.hideOnArmourPartsEquip) || void 0 === fX || !fX.length) continue;
```

#### 1683. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13037` → after: `L12646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12646) · [Before (L13037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13037)

```diff
-         JJ.setVisibility(sJ.FY, !nJ)
+         XX.setVisibility(aX.Ay, !nX)
```

#### 1684. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13040-L13046` → after: `L12649-L12655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12649-L12655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12649-L12655) · [Before (L13040-L13046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13040-L13046)

```diff
-     var hJ = cJ(38997),
-       SJ = cJ(378),
-       RJ = cJ(38671),
-       CJ = cJ(38813),
-       tJ = cJ(39035),
-       gJ = cJ(39099),
-       pJ = cJ(39105);
+     var dX = CX(38975),
+       hX = CX(395),
+       PX = CX(38638),
+       GX = CX(38770),
+       NX = CX(39025),
+       eX = CX(39091),
+       bX = CX(39099);
```

#### 1685. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13051` → after: `L12660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12660) · [Before (L13051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13051)

```diff
-         this.attachments = [], this.animatedAttachments = [], this.zIndexSub = void 0, this.personFullBody = !1, this.EY = void 0
+         this.attachments = [], this.animatedAttachments = [], this.zIndexSub = void 0, this.personFullBody = !1, this.Wy = void 0
```

#### 1686. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13059` → after: `L12668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12668) · [Before (L13059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13059)

```diff
-       } = eJ, PJ = (0, CJ.g)(nJ, WJ);
+       } = fX, oX = (0, GX.h)(nX, AX);
```

#### 1687. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13061-L13062` → after: `L12670-L12671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12670-L12671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12670-L12671) · [Before (L13061-L13062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13061-L13062)

```diff
-       const xJ = (0, RJ.f)(nJ, WJ);
-       qJ.has(xJ) || (qJ.add(xJ), (0, CJ.c)(JJ, nJ, WJ, {
+       const iX = (0, PX.j)(nX, AX);
+       QX.has(iX) || (QX.add(iX), (0, GX.e)(XX, nX, AX, {
```

#### 1688. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13067-L13069` → after: `L12676-L12678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12676-L12678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12676-L12678) · [Before (L13067-L13069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13067-L13069)

```diff
-           const eJ = (0, sJ.e)(),
-             nJ = eJ.Dh.ZY,
-             WJ = eJ.aE.bY(eJ.aE.names.meshAttachments);
+           const fX = (0, aX.f)(),
+             nX = fX.Yd.Hx,
+             AX = fX.PJ.Sy(fX.PJ.names.meshAttachments);
```

#### 1689. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13072` → after: `L12681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12681) · [Before (L13072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13072)

```diff
-             const WJ = null !== (PJ = null === (xJ = eJ.aE.UZJ(sJ.EY)) || void 0 === xJ ? void 0 : xJ.FY) && void 0 !== PJ ? PJ : null;
+             const AX = null !== (oX = null === (iX = fX.PJ.MRX(aX.Wy)) || void 0 === iX ? void 0 : iX.Ay) && void 0 !== oX ? oX : null;
```

#### 1690. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13074` → after: `L12683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12683) · [Before (L13074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13074)

```diff
-               for (const eJ of sJ.attachments) eJ.modelGlb === ZJ && eJ.texture === cJ && null === eJ.FY && LJ(sJ, WJ, JJ, eJ);
+               for (const fX of aX.attachments) fX.modelGlb === RX && fX.texture === CX && null === fX.Ay && SX(aX, AX, XX, fX);
```

#### 1691. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13076` → after: `L12685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12685) · [Before (L13076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13076)

```diff
-             } else console.error(`Loaded ${(0,RJ.f)(ZJ,cJ)} but theres no thinObjectId ${WJ} for parent entity ${sJ.EY}`)
+             } else console.error(`Loaded ${(0,PX.j)(RX,CX)} but theres no thinObjectId ${AX} for parent entity ${aX.Wy}`)
```

#### 1692. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13080` → after: `L12689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12689) · [Before (L13080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13080)

```diff
-         console.error(`Failed to load ${nJ}:`, JJ.stack)
+         console.error(`Failed to load ${nX}:`, XX.stack)
```

#### 1693. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13086-L13088` → after: `L12695-L12697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12695-L12697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12695-L12697) · [Before (L13086-L13088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13086-L13088)

```diff
-       const PJ = (0, sJ.e)(),
-         xJ = PJ.Dh.ZY,
-         FJ = `${(0,RJ.f)(eJ.modelGlb,eJ.texture)}|${eJ.modelNode}`;
+       const oX = (0, aX.f)(),
+         iX = oX.Yd.Hx,
+         LX = `${(0,PX.j)(fX.modelGlb,fX.texture)}|${fX.modelNode}`;
```

#### 1694. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13091` → after: `L12700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12700) · [Before (L13091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13091)

```diff
-         if (!JJ) return void console.error(`Node ${eJ.modelNode} not found in container ${eJ.modelGlb}`);
+         if (!XX) return void console.error(`Node ${fX.modelNode} not found in container ${fX.modelGlb}`);
```

#### 1695. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13093` → after: `L12702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12702) · [Before (L13093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13093)

```diff
-           tS: 4,
+           dh: 4,
```

#### 1696. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13102-L13103` → after: `L12711-L12712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12711-L12712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12711-L12712) · [Before (L13102-L13103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13102-L13103)

```diff
-         }), void 0 !== eJ.animation && (0, RJ.i)(cJ), xJ.setPickableForType(FJ, !0);
-         for (const ZJ of [JJ, ...JJ.getChildMeshes()]) ZJ.material && PJ.Dh.AY(ZJ)
+         }), void 0 !== fX.animation && (0, PX.t)(CX), iX.setPickableForType(LX, !0);
+         for (const RX of [XX, ...XX.getChildMeshes()]) RX.material && oX.Yd.jy(RX)
```

#### 1697. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13109-L13112` → after: `L12718-L12721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12718-L12721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12718-L12721) · [Before (L13109-L13112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13109-L13112)

```diff
-       xJ.setEntityId(iJ, qJ), xJ.setPickable(iJ, JJ.personFullBody && (0, gJ.j)(qJ)), xJ.set(iJ, "aOpacity", (0, pJ.holderAttachmentOpacity)(PJ, qJ));
-       const IJ = PJ.fY[PJ.Yk][qJ];
-       if (xJ.setRenderingGroupId(iJ, null !== (nJ = null === IJ || void 0 === IJ ? void 0 : IJ.zIndex) && void 0 !== nJ ? nJ : 0), null !== IJ && void 0 !== IJ && IJ.overlayColour) {
-         const [JJ, ZJ, cJ] = (0, SJ.X)(IJ.overlayColour);
+       iX.setEntityId(cX, QX), iX.setPickable(cX, XX.personFullBody && (0, eX.i)(QX)), iX.set(cX, "aOpacity", (0, bX.holderAttachmentOpacity)(oX, QX));
+       const uX = oX.Wk[oX.kF][QX];
+       if (iX.setRenderingGroupId(cX, null !== (nX = null === uX || void 0 === uX ? void 0 : uX.zIndex) && void 0 !== nX ? nX : 0), null !== uX && void 0 !== uX && uX.overlayColour) {
+         const [XX, RX, CX] = (0, hX.hb)(uX.overlayColour);
```

#### 1698. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13115-L13116` → after: `L12724-L12725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12724-L12725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12724-L12725) · [Before (L13115-L13116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13115-L13116)

```diff
-       const wJ = PJ.aE.qcJ(qJ);
-       if (xJ.set(iJ, "aLightLevels", null !== (WJ = null === wJ || void 0 === wJ ? void 0 : wJ._lightLevels) && void 0 !== WJ ? WJ : hJ.b), eJ.overlayColour) {
+       const jX = oX.PJ.rRX(QX);
+       if (iX.set(cX, "aLightLevels", null !== (AX = null === jX || void 0 === jX ? void 0 : jX._lightLevels) && void 0 !== AX ? AX : dX.c), fX.overlayColour) {
```

#### 1699. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13120` → after: `L12729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12729) · [Before (L13120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13120)

```diff
-       if (eJ.FY = iJ, void 0 !== eJ.animation) {
+       if (fX.Ay = cX, void 0 !== fX.animation) {
```

#### 1700. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13122` → after: `L12731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12731) · [Before (L13122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13122)

```diff
-         void 0 === ZJ && (ZJ = tJ.b.fromRests(xJ, FJ, eJ.animation, (0, tJ.i)(xJ, iJ)), jJ.set(FJ, ZJ)), eJ.clipPose = ZJ, null !== ZJ && JJ.animatedAttachments.push(eJ)
+         void 0 === RX && (RX = NX.d.fromRests(iX, LX, fX.animation, (0, NX.p)(iX, cX)), TX.set(LX, RX)), fX.clipPose = RX, null !== RX && XX.animatedAttachments.push(fX)
```

#### 1701. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13127` → after: `L12736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12736) · [Before (L13127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13127)

```diff
-       const eJ = JJ.aE.getState(ZJ, JJ.aE.names.meshAttachments);
+       const fX = XX.PJ.getState(RX, XX.PJ.names.meshAttachments);
```

#### 1702. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13129` → after: `L12738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12738) · [Before (L13129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13129)

```diff
-         for (const sJ of eJ.attachments) null !== sJ.FY && JJ.Dh.ZY.setPickable(sJ.FY, cJ)
+         for (const aX of fX.attachments) null !== aX.Ay && XX.Yd.Hx.setPickable(aX.Ay, CX)
```

#### 1703. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13137-L13139` → after: `L12746-L12748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12746-L12748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12746-L12748) · [Before (L13137-L13139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13137-L13139)

```diff
-         qE: function(ZJ, cJ) {
-           cJ.zIndexSub = PJ.j.subscribe(`otherEntitySettingsClientifiedEId|${ZJ}|zIndex`, (ZJ => {
-             for (const eJ of cJ.attachments) null !== eJ.FY && JJ.Dh.ZY.setRenderingGroupId(eJ.FY, ZJ)
+         dJ: function(RX, CX) {
+           CX.zIndexSub = oX.j.subscribe(`otherEntitySettingsClientifiedEId|${RX}|zIndex`, (RX => {
+             for (const fX of CX.attachments) null !== fX.Ay && XX.Yd.Hx.setRenderingGroupId(fX.Ay, RX)
```

#### 1704. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13142` → after: `L12751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12751) · [Before (L13142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13142)

```diff
-         wG: function(ZJ, cJ) {
+         hU: function(RX, CX) {
```

#### 1705. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13144` → after: `L12753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12753) · [Before (L13144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13144)

```diff
-           const eJ = JJ.Dh.ZY;
+           const fX = XX.Yd.Hx;
```

#### 1706. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13146-L13147` → after: `L12755-L12756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12755-L12756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12755-L12756) · [Before (L13146-L13147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13146-L13147)

```diff
-             if (null !== JJ.FY && eJ.has(JJ.FY)) try {
-               eJ.delete(JJ.FY)
+             if (null !== XX.Ay && fX.has(XX.Ay)) try {
+               fX.delete(XX.Ay)
```

#### 1707. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13149` → after: `L12758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12758) · [Before (L13149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13149)

```diff
-               console.error(`Failed to cleanup attachment ${JJ.FY} of entity ${ZJ}:`, sJ.stack)
+               console.error(`Failed to cleanup attachment ${XX.Ay} of entity ${RX}:`, aX.stack)
```

#### 1708. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13153` → after: `L12762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12762) · [Before (L13153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13153)

```diff
-         QE: function(ZJ, cJ) {
+         GJ: function(RX, CX) {
```

#### 1709. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13157-L13158` → after: `L12766-L12767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12766-L12767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12766-L12767) · [Before (L13157-L13158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13157-L13158)

```diff
-             const ZJ = null !== (sJ = null === (nJ = JJ.aE.UZJ(WJ.EY)) || void 0 === nJ ? void 0 : nJ.FY) && void 0 !== sJ ? sJ : null;
-             null === ZJ || (0, eJ.pausesOutOfView)(JJ, WJ.EY, ZJ) || HJ(JJ, WJ)
+             const RX = null !== (aX = null === (nX = XX.PJ.MRX(AX.Wy)) || void 0 === nX ? void 0 : nX.Ay) && void 0 !== aX ? aX : null;
+             null === RX || (0, fX.pausesOutOfView)(XX, AX.Wy, RX) || JX(XX, AX)
```

#### 1710. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13165` → after: `L12774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12774) · [Before (L13165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13165)

```diff
-       const cJ = JJ.aE.getState(ZJ, JJ.aE.names.meshAttachments);
+       const CX = XX.PJ.getState(RX, XX.PJ.names.meshAttachments);
```

#### 1711. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13170-L13172` → after: `L12779-L12781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12779-L12781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12779-L12781) · [Before (L13170-L13172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13170-L13172)

```diff
-       const cJ = JJ.Dh.ZY,
-         eJ = JJ.sG / 1e3;
-       for (const sJ of ZJ.animatedAttachments) sJ.clipPose.write(cJ, sJ.FY, eJ)
+       const CX = XX.Yd.Hx,
+         fX = XX.XM / 1e3;
+       for (const aX of RX.animatedAttachments) aX.clipPose.write(CX, aX.Ay, fX)
```

#### 1712. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13176` → after: `L12785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12785) · [Before (L13176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13176)

```diff
-       const eJ = JJ.aE.getState(ZJ, JJ.aE.names.meshAttachments);
+       const fX = XX.PJ.getState(RX, XX.PJ.names.meshAttachments);
```

#### 1713. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13179` → after: `L12788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12788) · [Before (L13179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13179)

```diff
-           if (sJ.FY === cJ) return !0;
+           if (aX.Ay === CX) return !0;
```

#### 1714. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13185` → after: `L12794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12794) · [Before (L13185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13185)

```diff
-       return QJ(JJ, ZJ, null !== (eJ = cJ.attachments) && void 0 !== eJ ? eJ : [])
+       return MX(XX, RX, null !== (fX = CX.attachments) && void 0 !== fX ? fX : [])
```

#### 1715. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13194-L13197` → after: `L12803-L12806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12803-L12806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12803-L12806) · [Before (L13194-L13197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13194-L13197)

```diff
-       if ((0, nJ.G)(JJ)) return console.error("Cannot update mesh attachments for invalid eId", JJ), eJ;
-       const PJ = (0, sJ.e)(),
-         xJ = PJ.aE.UZJ(JJ);
-       if (!xJ) return console.error(`Cannot update mesh attachments for entity ${JJ} as it has no mesh`), eJ;
+       if ((0, nX.E)(XX)) return console.error("Cannot update mesh attachments for invalid eId", XX), fX;
+       const oX = (0, aX.f)(),
+         iX = oX.PJ.MRX(XX);
+       if (!iX) return console.error(`Cannot update mesh attachments for entity ${XX} as it has no mesh`), fX;
```

#### 1716. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13199` → after: `L12808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12808) · [Before (L13199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13199)

```diff
-         FY: FJ
+         Ay: LX
```

#### 1717. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13201-L13204` → after: `L12810-L12813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12810-L12813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12810-L12813) · [Before (L13201-L13204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13201-L13204)

```diff
-       if (null === FJ) return console.error(`Cannot update mesh attachments for entity ${JJ} as it has no thinObjectId`), eJ;
-       const hJ = PJ.aE.getState(JJ, PJ.aE.names.meshAttachments);
-       if (!hJ) return console.error(`Cannot update mesh attachments for entity ${JJ} as it has no meshAttachments component`), eJ;
-       for (const sJ of hJ.attachments)(0, WJ.eb)(sJ.owners, ZJ);
+       if (null === LX) return console.error(`Cannot update mesh attachments for entity ${XX} as it has no thinObjectId`), fX;
+       const dX = oX.PJ.getState(XX, oX.PJ.names.meshAttachments);
+       if (!dX) return console.error(`Cannot update mesh attachments for entity ${XX} as it has no meshAttachments component`), fX;
+       for (const aX of dX.attachments)(0, AX.cb)(aX.owners, RX);
```

#### 1718. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13211` → after: `L12820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12820) · [Before (L13211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13211)

```diff
-               eJ.owners.push(cJ), GJ(JJ, eJ.FY, WJ.overlayColour), sJ = !0;
+               fX.owners.push(CX), FX(XX, fX.Ay, AX.overlayColour), aX = !0;
```

#### 1719. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13217` → after: `L12826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12826) · [Before (L13217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13217)

```diff
-             FY: null,
+             Ay: null,
```

#### 1720. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13222` → after: `L12831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12831) · [Before (L13222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13222)

```diff
-         return iJ(JJ.Dh.ZY, eJ, ZJ.attachments), nJ
+         return cX(XX.Yd.Hx, fX, RX.attachments), nX
```

#### 1721. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13224` → after: `L12833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12833) · [Before (L13224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13224)

```diff
-       const SJ = PJ.Dh.ZY;
+       const hX = oX.Yd.Hx;
```

#### 1722. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13227` → after: `L12836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12836) · [Before (L13227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13227)

```diff
-         0 === JJ.owners.length && (null !== JJ.FY && SJ.delete(JJ.FY), (0, WJ.eb)(hJ.attachments, JJ), null !== JJ.clipPose && (0, WJ.eb)(hJ.animatedAttachments, JJ), sJ--)
+         0 === XX.owners.length && (null !== XX.Ay && hX.delete(XX.Ay), (0, AX.cb)(dX.attachments, XX), null !== XX.clipPose && (0, AX.cb)(dX.animatedAttachments, XX), aX--)
```

#### 1723. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13234-L13235` → after: `L12843-L12844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12843-L12844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12843-L12844) · [Before (L13234-L13235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13234-L13235)

```diff
-       const cJ = (0, sJ.e)(),
-         eJ = cJ.aE.getState(JJ, cJ.aE.names.meshAttachments);
+       const CX = (0, aX.f)(),
+         fX = CX.PJ.getState(XX, CX.PJ.names.meshAttachments);
```

#### 1724. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13237-L13238` → after: `L12846-L12847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12846-L12847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12846-L12847) · [Before (L13237-L13238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13237-L13238)

```diff
-       const WJ = null === (ZJ = cJ.aE.UZJ(JJ)) || void 0 === ZJ ? void 0 : ZJ.FY;
-       (0, nJ.G)(WJ) || iJ(cJ.Dh.ZY, WJ, eJ.attachments)
+       const AX = null === (RX = CX.PJ.MRX(XX)) || void 0 === RX ? void 0 : RX.Ay;
+       (0, nX.E)(AX) || cX(CX.Yd.Hx, AX, fX.attachments)
```

#### 1725. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13243` → after: `L12852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12852) · [Before (L13243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13243)

```diff
-       const eJ = JJ.Dh.ZY;
+       const fX = XX.Yd.Hx;
```

#### 1726. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13250` → after: `L12859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12859) · [Before (L13250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13250)

```diff
-   39132: (JJ, ZJ, cJ) => {
+   39121: (XX, RX, CX) => {
```

#### 1727. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13258-L13263` → after: `L12867-L12872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12867-L12872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12867-L12872) · [Before (L13258-L13263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13258-L13263)

```diff
-     var eJ = cJ(2396),
-       sJ = cJ(2040),
-       nJ = cJ(378),
-       WJ = cJ(39148),
-       PJ = cJ(39141),
-       xJ = cJ(387),
+     var fX = CX(2458),
+       aX = CX(2110),
+       nX = CX(395),
+       AX = CX(39139),
+       oX = CX(39137),
+       iX = CX(408),
```

#### 1728. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13265-L13267` → after: `L12874-L12876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12874-L12876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12874-L12876) · [Before (L13265-L13267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13265-L13267)

```diff
-       iJ = cJ(39111),
-       hJ = cJ(38570),
-       SJ = cJ(39135);
+       cX = CX(39104),
+       dX = CX(38533),
+       hX = CX(39130);
```

#### 1729. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13271` → after: `L12880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12880) · [Before (L13271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13271)

```diff
-         this.isServerControlled = !1, this.defaultRotationsPerSecond = 5, this.childrenNodeParams = [], this.playerControlledRotationSoftTolerance = null, this.playerControlledRotationHardTolerance = null, this.modelYRotationOffset = 0, this.renderRotation = null, this.serverSetR … [truncated]
+         this.isServerControlled = !1, this.defaultRotationsPerSecond = 5, this.childrenNodeParams = [], this.playerControlledRotationSoftTolerance = null, this.playerControlledRotationHardTolerance = null, this.modelYRotationOffset = 0, this.renderRotation = null, this.serverSetR … [truncated]
```

#### 1730. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13280` → after: `L12889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12889) · [Before (L13280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13280)

```diff
-         qE: function(JJ, ZJ) {
+         dJ: function(XX, RX) {
```

#### 1731. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13288-L13289` → after: `L12897-L12898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12897-L12898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12897-L12898) · [Before (L13288-L13289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13288-L13289)

```diff
-         wG: null,
-         QE: function(ZJ, cJ) {
+         hU: null,
+         GJ: function(RX, CX) {
```

#### 1732. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13293` → after: `L12902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12902) · [Before (L13293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13293)

```diff
-             const cJ = JJ.aE.UZJ(nJ.EY);
+             const CX = XX.PJ.MRX(nX.Wy);
```

#### 1733. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13295` → after: `L12904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12904) · [Before (L13295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13295)

```diff
-               nJ.Bh = !1;
+               nX.Dd = !1;
```

#### 1734. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13299` → after: `L12908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12908) · [Before (L13299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13299)

```diff
-               FeJ: WJ
+               DCX: AX
```

#### 1735. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13301-L13302` → after: `L12910-L12911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12910-L12911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12910-L12911) · [Before (L13301-L13302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13301-L13302)

```diff
-             if (!(null !== (eJ = null === WJ || void 0 === WJ ? void 0 : WJ.ieJ) && void 0 !== eJ ? eJ : null === (sJ = cJ.mesh) || void 0 === sJ ? void 0 : sJ.isEnabled())) {
-               nJ.Bh = !1;
+             if (!(null !== (fX = null === AX || void 0 === AX ? void 0 : AX.ICX) && void 0 !== fX ? fX : null === (aX = CX.mesh) || void 0 === aX ? void 0 : aX.isEnabled())) {
+               nX.Dd = !1;
```

#### 1736. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13306` → after: `L12915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12915) · [Before (L13306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13306)

```diff
-               FY: PJ
+               Ay: oX
```

#### 1737. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13308` → after: `L12917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12917) · [Before (L13308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13308)

```diff
-             WJ ? nJ._thinObjectId !== PJ && IJ(nJ, PJ) : nJ._rootMesh !== cJ.mesh && wJ(nJ, cJ.mesh), WJ && (0, hJ.pausesOutOfView)(JJ, nJ.EY, PJ) ? nJ.Bh = !0 : jJ(JJ, nJ)
+             AX ? nX._thinObjectId !== oX && uX(nX, oX) : nX._rootMesh !== CX.mesh && jX(nX, CX.mesh), AX && (0, dX.pausesOutOfView)(XX, nX.Wy, oX) ? nX.Dd = !0 : TX(XX, nX)
```

#### 1738. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13315` → after: `L12924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12924) · [Before (L13315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13315)

```diff
-       ZJ.Bh && null !== ZJ._thinObjectId && JJ.Dh.ZY.has(ZJ._thinObjectId) && jJ(JJ, ZJ)
+       RX.Dd && null !== RX._thinObjectId && XX.Yd.Hx.has(RX._thinObjectId) && TX(XX, RX)
```

#### 1739. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13319` → after: `L12928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12928) · [Before (L13319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13319)

```diff
-       const cJ = ZJ.isServerControlled ? ZJ.serverSetRotation[1] : JJ.aE.ecJ(ZJ.EY).heading;
+       const CX = RX.isServerControlled ? RX.serverSetRotation[1] : XX.PJ.mRX(RX.Wy).heading;
```

#### 1740. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13324` → after: `L12933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12933) · [Before (L13324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13324)

```diff
-       const cJ = JJ.aE.getState(ZJ, "meshRotation");
+       const CX = XX.PJ.getState(RX, "meshRotation");
```

#### 1741. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13330-L13336` → after: `L12939-L12945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12939-L12945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12939-L12945) · [Before (L13330-L13336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13330-L13336)

```diff
-       ZJ.Bh = !1;
-       const pJ = JJ.aE.YZJ(JJ.Yk),
-         qJ = JJ.aE.ucJ(ZJ.EY),
-         jJ = ZJ.EY === JJ.Yk,
-         IJ = (0, SJ.b)(JJ, ZJ.EY, qJ),
-         wJ = JJ.aE.ecJ(JJ.Yk),
-         LJ = JJ.aE.ecJ(ZJ.EY),
+       RX.Dd = !1;
+       const bX = XX.PJ.bRX(XX.kF),
+         QX = XX.PJ.QCX(RX.Wy),
+         TX = RX.Wy === XX.kF,
+         uX = (0, hX.e)(XX, RX.Wy, QX),
+         jX = XX.PJ.mRX(XX.kF),
+         SX = XX.PJ.mRX(RX.Wy),
```

#### 1742. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13339-L13340` → after: `L12948-L12949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12948-L12949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12948-L12949) · [Before (L13339-L13340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13339-L13340)

```diff
-         const cJ = JJ.bloxd.getResolvedPhysicsSettings(JJ.Yk, pJ.physicsState);
-         null === cJ.fixedHeading && cJ.steering && pJ._steeringActiveLastTick ? EJ[1] = (0, PJ.j)(JJ, pJ) : EJ[1] = (0, WJ.t)(cJ, pJ.steeringHeading, ZJ.baseRenderRotation[1] + iJ.b.getPlayerFacingHeading(JJ))
+         const CX = XX.bloxd.getResolvedPhysicsSettings(XX.kF, bX.physicsState);
+         null === CX.fixedHeading && CX.steering && bX._steeringActiveLastTick ? ZX[1] = (0, oX.k)(XX, bX) : ZX[1] = (0, AX.v)(CX, bX.steeringHeading, RX.baseRenderRotation[1] + cX.c.getPlayerFacingHeading(XX))
```

#### 1743. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13343-L13344` → after: `L12952-L12953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12952-L12953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12952-L12953) · [Before (L13343-L13344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13343-L13344)

```diff
-         if ((null === qJ || void 0 === qJ ? void 0 : qJ.OcJ) && JJ.bloxd.getRiddenVehicleEId(qJ.kC) === ZJ.EY && null === JJ.bloxd.getLifeformType(ZJ.EY)) {
-           const JJ = sJ.b.lerpWeight(RJ * ZJ._accumulatedDt);
+         if ((null === QX || void 0 === QX ? void 0 : QX.TCX) && XX.bloxd.getRiddenVehicleEId(QX.UG) === RX.Wy && null === XX.bloxd.getLifeformType(RX.Wy)) {
+           const XX = aX.c.lerpWeight(PX * RX._accumulatedDt);
```

#### 1744. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13348-L13349` → after: `L12957-L12958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12957-L12958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12957-L12958) · [Before (L13348-L13349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13348-L13349)

```diff
-       const HJ = IJ ? null !== (cJ = null === wJ || void 0 === wJ ? void 0 : wJ.speed) && void 0 !== cJ ? cJ : 0 : null !== (eJ = null === LJ || void 0 === LJ ? void 0 : LJ.speed) && void 0 !== eJ ? eJ : 0,
-         aJ = null !== (xJ = null === LJ || void 0 === LJ ? void 0 : LJ.pose) && void 0 !== xJ ? xJ : "standing",
+       const JX = uX ? null !== (CX = null === jX || void 0 === jX ? void 0 : jX.speed) && void 0 !== CX ? CX : 0 : null !== (fX = null === SX || void 0 === SX ? void 0 : SX.speed) && void 0 !== fX ? fX : 0,
+         pX = null !== (iX = null === SX || void 0 === SX ? void 0 : SX.pose) && void 0 !== iX ? iX : "standing",
```

#### 1745. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13354-L13355` → after: `L12963-L12964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12963-L12964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12963-L12964) · [Before (L13354-L13355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13354-L13355)

```diff
-         GJ = !(IJ && !jJ) && !0 === (null === (hJ = JJ.fY) || void 0 === hJ || null === (CJ = hJ[JJ.Yk]) || void 0 === CJ || null === (tJ = CJ[ZJ.EY]) || void 0 === tJ ? void 0 : tJ.lockHeadToBody),
-         kJ = null !== (gJ = JJ.aE.getState(ZJ.EY, "animator")) && void 0 !== gJ ? gJ : null;
+         FX = !(uX && !TX) && !0 === (null === (dX = XX.Wk) || void 0 === dX || null === (GX = dX[XX.kF]) || void 0 === GX || null === (NX = GX[RX.Wy]) || void 0 === NX ? void 0 : NX.lockHeadToBody),
+         xX = null !== (eX = XX.PJ.getState(RX.Wy, "animator")) && void 0 !== eX ? eX : null;
```

#### 1746. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13364` → after: `L12973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R12973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L12973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L12973) · [Before (L13364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13364)

```diff
-       const nJ = (0, eJ.e)().Dh.ZY.getNodeNames(ZJ),
+       const nX = (0, fX.f)().Yd.Hx.getNodeNames(RX),
```

#### 1747. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13408` → after: `L13017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R13017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L13017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L13017) · [Before (L13408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13408)

```diff
-       let EJ = SJ ? 0 : null !== xJ && void 0 !== xJ ? xJ : 0,
+       let ZX = hX ? 0 : null !== iX && void 0 !== iX ? iX : 0,
```

#### 1748. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13416` → after: `L13025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R13025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L13025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L13025) · [Before (L13416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13416)

```diff
-           zJ = Math.max(zJ, null !== (QJ = tJ[eJ].rotationsPerSecond) && void 0 !== QJ ? QJ : gJ)
+           VX = Math.max(VX, null !== (MX = NX[fX].rotationsPerSecond) && void 0 !== MX ? MX : eX)
```

#### 1749. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13422-L13423` → after: `L13031-L13032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R13031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L13031-L13032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L13031-L13032) · [Before (L13422-L13423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13422-L13423)

```diff
-           cJ = SJ ? 0 : null !== xJ && void 0 !== xJ ? xJ : JJ.softTolerance,
-           WJ = SJ ? null : null !== iJ && void 0 !== iJ ? iJ : JJ.hardTolerance,
+           CX = hX ? 0 : null !== iX && void 0 !== iX ? iX : XX.softTolerance,
+           AX = hX ? null : null !== cX && void 0 !== cX ? cX : XX.hardTolerance,
```

#### 1750. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13427` → after: `L13036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R13036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L13036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L13036) · [Before (L13427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13427)

```diff
-         const hJ = SJ ? zJ : null !== (VJ = JJ.rotationsPerSecond) && void 0 !== VJ ? VJ : gJ,
+         const dX = hX ? VX : null !== (UX = XX.rotationsPerSecond) && void 0 !== UX ? UX : eX,
```

#### 1751. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13433` → after: `L13042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R13042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L13042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L13042) · [Before (L13433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13433)

```diff
-           cJ < -EJ ? PJ[eJ] = bJ[eJ] - EJ : cJ > EJ && (PJ[eJ] = bJ[eJ] + EJ);
+           CX < -ZX ? oX[fX] = WX[fX] - ZX : CX > ZX && (oX[fX] = WX[fX] + ZX);
```

#### 1752. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13445` → after: `L13054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R13054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L13054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L13054) · [Before (L13445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13445)

```diff
-       const GJ = (0, eJ.e)().Dh.ZY,
+       const FX = (0, fX.f)().Yd.Hx,
```

#### 1753. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13466` → after: `L13075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R13075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L13075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L13075) · [Before (L13466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13466)

```diff
-   39162: (JJ, ZJ, cJ) => {
+   39155: (XX, RX, CX) => {
```

#### 1754. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13471-L13474` → after: `L13080-L13083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R13080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L13080-L13083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L13080-L13083) · [Before (L13471-L13474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13471-L13474)

```diff
-     var eJ = cJ(39184),
-       sJ = cJ(186),
-       nJ = cJ(7537),
-       WJ = cJ(387),
+     var fX = CX(39187),
+       aX = CX(210),
+       nX = CX(7402),
+       AX = CX(408),
```

#### 1755. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13476-L13482` → after: `L13085-L13091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R13085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L13085-L13091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L13085-L13091) · [Before (L13476-L13482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13476-L13482)

```diff
-       xJ = cJ(39166),
-       FJ = cJ(5835),
-       iJ = cJ(39148),
-       hJ = cJ(39156),
-       SJ = cJ(39158);
-     var RJ = cJ(2040),
-       CJ = cJ(378);
+       iX = CX(39163),
+       LX = CX(5691),
+       cX = CX(39139),
+       dX = CX(39147),
+       hX = CX(39153);
+     var PX = CX(2110),
+       GX = CX(395);
```

#### 1756. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13487` → after: `L13096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R13096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L13096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L13096) · [Before (L13487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13487)

```diff
-     const IJ = [1, 179, 0, 228, 3, 2, "g", 217, 43, "d", 8, 255, "length", "undefined", void 0, 157, 247, "c", 83, 63, 6, "fromCodePoint", 7, 12, "push", 104, "b", 192, 200, 155, 160, 91, "e", 8191, 88, 13, 14, 141, 9, 4, 60, 5, 52, "h", 246, 164, 75, 33554432, 67108864, 120, 45, … [truncated]
+     const uX = [1, "b", 0, 117, "c", 38, 7, 78, "f", "d", 8, 255, "length", 3, 4, "undefined", void 0, "a", 63, 6, "fromCodePoint", 12, "push", 187, 11, 2, 126, "i", 44, 91, 5, 204, 8191, 88, 13, 14, 36, 118, 9, 219, 100, 143, 179, "j", "h", 55, 148, 139, 214, 195, "e", 1023, 15, … [truncated]
```

#### 1757. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13489-L13490` → after: `L13098-L13099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R13098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L13098-L13099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L13098-L13099) · [Before (L13489-L13490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13489-L13490)

```diff
-     function wJ(JJ) {
-       return typeof YJ !== IJ[13] && YJ ? (new YJ).decode(new uJ(JJ)) : typeof OJ !== IJ[13] && OJ ? OJ.from(JJ).toString("utf-8") : NJ(JJ)
+     function jX(...XX) {
+       return XX[uX[12]] = uX[0], typeof mX !== uX[15] && mX ? (new mX).decode(new vX(XX[uX[2]])) : typeof KX !== uX[15] && KX ? KX.from(XX[uX[2]]).toString("utf-8") : YX(XX[uX[2]])
```

#### 1758. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13498-L13499` → after: `L13107-L13108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R13107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L13107-L13108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L13107-L13108) · [Before (L13498-L13499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13498-L13499)

```diff
-     AJ(qJ = {}, jJ = ["Wpr}Q_;h+4L|!|k*Swc4?", "UteR[Kq0@D9jm8~@`>+p1Sen,#Uqx%:t!Xx0ZfO[$sH", '/GOl.sL4$hA~|8uw8:NV"|r&', "r}e}v.<&", "_K^G?Sh&", "N7Z9Lq!X[1hynr2hDo", "F`:`#.ee,#zLrz^tU.b0SXA:u2)xRwQgZ`iehSO$2QaE+bZhLo", "TfS0OdtX~s;cHwnhmZ.`c(khb", "V##cU(!Xx;`dt.J[t=Mqx451<IWj … [truncated]
-         var JJ, ZJ, cJ, eJ = [function() {
+     zX(QX = {}, TX = ["2n7nCaN,@osUJ4vQc]C", "Q/reOH+,gr^$^oxQw/4mWju", '`/$ko6sNFy$UI2,}gr*;M^",~', '"CbL6^]i', "UaCYErK0G}{$Ki", ";8~f&fugVN*!91vIX`YvOAwn;y^+@!`", 'q**`]fGtK=bG34qjfhlUjcFS/F0p0XF/&=^]VcF_#"|AOiD_fnA~', "cLfej,)spwP_6i", "x/_.mFSFsxq2n<SN3t", "VLTxE2Zs!LJ6W!s<x … [truncated]
+         zX(XX[uX[12]] = uX[2], XX[uX[1]] = [function() {
```

#### 1759. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13507-L13508` → after: `L13116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R13116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L13116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L13116) · [Before (L13507-L13508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13507-L13508)

```diff
-         }];
-         AJ(JJ = void 0, ZJ = []);
+         }], XX[uX[4]] = uX[16], XX[uX[9]] = []);
```

#### 1760. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13510` → after: `L13118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R13118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L13118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L13118) · [Before (L13510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13510)

```diff
-           AJ(JJ = Object, ZJ[IJ[24]]("".__proto__.constructor.name))
+           zX(XX[uX[4]] = Object, XX[uX[9]][uX[22]]("".__proto__.constructor.name))
```

#### 1761. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13512-L13516` → after: `L13120-L13123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R13120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L13120-L13123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L13120-L13123) · [Before (L13512-L13516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13512-L13516)

```diff
-         JJ: for (cJ = IJ[2]; cJ < eJ[IJ[12]]; cJ++) try {
-           var sJ;
-           for (JJ = eJ[cJ](), sJ = IJ[2]; sJ < ZJ[IJ[12]]; sJ++)
-             if (typeof JJ[ZJ[sJ]] === IJ[13]) continue JJ;
-           return JJ
+         XX: for (XX[uX[13]] = uX[2]; XX[uX[13]] < XX[uX[1]][uX[12]]; XX[uX[13]]++) try {
+           for (XX[uX[4]] = XX[uX[1]][XX[uX[13]]](), XX[uX[14]] = uX[2]; XX[uX[14]] < XX[uX[9]][uX[12]]; XX[uX[14]]++)
+             if (typeof XX[uX[4]][XX[uX[9]][XX[uX[14]]]] === uX[15]) continue XX;
+           return XX[uX[4]]
```

#### 1762. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13518-L13520` → after: `L13125-L13127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R13125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L13125-L13127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L13125-L13127) · [Before (L13518-L13520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13518-L13520)

```diff
-         return JJ || this
-       }() || {}, YJ = MJ.TextDecoder, uJ = MJ.Uint8Array, OJ = MJ.qh, KJ = MJ.String || String, lJ = MJ.Array || Array, NJ = function(...JJ) {
-         return AJ(JJ[IJ[12]] = IJ[2], JJ[IJ[25]] = new lJ(IJ[56]), JJ[IJ[26]] = KJ[IJ[21]] || KJ.fromCharCode, JJ[IJ[15]] = []),
+         return XX[uX[4]] || this
+       }() || {}, mX = kX.TextDecoder, vX = kX.Uint8Array, KX = kX.bd, qX = kX.String || String, lX = kX.Array || Array, YX = function(...XX) {
+         return zX(XX[uX[12]] = uX[2], XX[uX[23]] = new lX(uX[59]), XX[-uX[24]] = qX[uX[20]] || qX.fromCharCode, XX[uX[9]] = []),
```

#### 1763. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13522-L13523` → after: `L13129-L13130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R13129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L13129-L13130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L13129-L13130) · [Before (L13522-L13523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13522-L13523)

```diff
-             for (AJ(ZJ[IJ[12]] = IJ[0], ZJ[IJ[0]] = IJ[14], ZJ[-IJ[18]] = IJ[14], ZJ[IJ[17]] = ZJ[IJ[2]][IJ[12]], JJ[IJ[15]][IJ[12]] = IJ[2]), ZJ[-IJ[16]] = IJ[2]; ZJ[-IJ[16]] < ZJ[IJ[17]];) AJ(ZJ[-IJ[18]] = ZJ[IJ[2]][ZJ[-IJ[16]]++], ZJ[-IJ[18]] <= IJ[55] ? ZJ[IJ[0]] = ZJ[-IJ[18] … [truncated]
-             return JJ[IJ[15]].join("")
+             for (zX(RX[uX[12]] = uX[0], RX[uX[17]] = uX[16], RX[uX[1]] = uX[16], RX[uX[4]] = RX[uX[2]][uX[12]], XX[uX[9]][uX[12]] = uX[2]), RX[uX[9]] = uX[2]; RX[uX[9]] < RX[uX[4]];) zX(RX[uX[1]] = RX[uX[2]][RX[uX[9]]++], RX[uX[1]] <= uX[66] ? RX[uX[17]] = RX[uX[1]] : RX[uX[1]] < … [truncated]
+             return XX[uX[9]].join("")
```

#### 1764. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13526-L13528` → after: `L13133-L13135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R13133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L13133-L13135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L13133-L13135) · [Before (L13526-L13528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13526-L13528)

```diff
-       function(JJ) {
-         return typeof qJ[JJ] === IJ[13] ? qJ[JJ] = function(...JJ) {
-           for (AJ(JJ[IJ[12]] = IJ[0], JJ[IJ[0]] = 'No&ubY}0eBkLQ6P#rDh1>vM=Fw*l?9Vt~R][n5Wg:O@7<",!U8HGc4`qIX;KsCf$2)mEZ%x.^dp{j+Sy3i|z(/_aJTA', JJ[IJ[1]] = "" + (JJ[IJ[2]] || ""), JJ[IJ[4]] = JJ[IJ[1]].length, JJ[IJ[9]] = [], JJ[IJ[7]] = IJ[2], JJ[-IJ[8]] = IJ[2], JJ[IJ[6]] = -I … [truncated]
+       function(...XX) {
+         return XX[uX[12]] = uX[0], typeof QX[XX[uX[2]]] === uX[15] ? QX[XX[uX[2]]] = function(...XX) {
+           for (zX(XX[uX[12]] = uX[0], XX[uX[0]] = 'utiCXYn~x`vyB3J*b}gNqzd/_I<9]R:Z(&j,V!Q%S)|>#8@saUPmeEL[lHFo=cWrw"D+hAp^2.kG;$f6541KM0O{?7T', XX[uX[1]] = "" + (XX[uX[2]] || ""), XX[uX[4]] = XX[uX[1]].length, XX[uX[9]] = [], XX[-uX[7]] = uX[2], XX[uX[8]] = uX[2], XX[uX[6]] = -u … [truncated]
```

#### 1765. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13532` → after: `L13139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R13139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L13139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L13139) · [Before (L13532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13532)

```diff
-                 AJ(JJ[IJ[6]] += JJ[IJ[5]] * IJ[31], JJ[IJ[7]] |= JJ[IJ[6]] << JJ[-IJ[8]], JJ[-IJ[8]] += (JJ[IJ[6]] & IJ[33]) > IJ[34] ? IJ[35] : IJ[36]);
+                 zX(XX[uX[6]] += XX[uX[5]] * uX[29], XX[-uX[7]] |= XX[uX[6]] << XX[uX[8]], XX[uX[8]] += (XX[uX[6]] & uX[32]) > uX[33] ? uX[34] : uX[35]);
```

#### 1766. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13534-L13535` → after: `L13141-L13142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R13141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L13141-L13142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L13141-L13142) · [Before (L13534-L13535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13534-L13535)

```diff
-                   AJ(JJ[IJ[9]].push(JJ[IJ[7]] & IJ[11]), JJ[IJ[7]] >>= IJ[10], JJ[-IJ[8]] -= IJ[10])
-                 } while (JJ[-IJ[8]] > IJ[22]);
+                   zX(XX[uX[9]].push(XX[-uX[7]] & uX[11]), XX[-uX[7]] >>= uX[10], XX[uX[8]] -= uX[10])
+                 } while (XX[uX[8]] > uX[6]);
```

#### 1767. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L13537-L13541` → after: `L13144-L13148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R13144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L13144-L13148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/90.js#L13144-L13148) · [Before (L13537-L13541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/90.js#L13537-L13541)

```diff
-               } return JJ[IJ[6]] > -IJ[0] && JJ[IJ[9]].push((JJ[IJ[7]] | JJ[IJ[6]] << JJ[-IJ[8]]) & IJ[11]), wJ(JJ[IJ[9]])
-         }(jJ[JJ]) : qJ[JJ]
-       }(98) + IJ[6] in LJ && function() {
-         var JJ, ZJ, cJ;
- 
+               } return XX[uX[6]] > -uX[0] && XX[uX[9]].push((XX[-uX[7]] | XX[uX[6]] << XX[uX[8]]) & uX[11]), jX(XX[uX[9]])
+         }(TX[XX[uX[2]]]) : QX[XX[uX[2]]]
+       }(98) + "D" in SX && function(...XX) {
+         XX[uX[12]] = uX[2]
+       }(), bX = (...XX) => {
```
