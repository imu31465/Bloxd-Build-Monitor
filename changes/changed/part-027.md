# Changed — Bundle Modifications Report (Part 027 / 167)

- **Updated at**: `2026-12-05T00:18 JST`
- **Part**: `27 / 167` (**412** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 026](part-026.md) · [Part 028 →](part-028.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb · continued)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (3960 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 1477. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11090` → after: `L11095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11095) · [Before (L11090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11090)

```diff
-         return console.assert(UU === this.XW.pY || UU === this.XW.FY, "eId in client getClientPredictedOption must be local player"), this.XW.xG[uU]
+         return console.assert(ss === this.lq.I5 || ss === this.lq.B5, "eId in client getClientPredictedOption must be local player"), this.lq.oR[ds]
```

#### 1478. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11093` → after: `L11098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11098) · [Before (L11093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11093)

```diff
-         return this.XW.Gy.mC(UU)
+         return this.lq.uH.JR(ss)
```

#### 1479. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11098-L11100` → after: `L11103-L11105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11103-L11105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11103-L11105) · [Before (L11098-L11100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11098-L11100)

```diff
-         if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) return null !== (aU = null === (gU = (0, tN.getCaughtUpMeshRotation)(this.XW, (0, kU.d)(UU))) || void 0 === gU ? void 0 : gU.renderRotation[1]) && void 0 !== aU ? aU : 0;
-         const pU = this.XW.Gy.getState((0, kU.d)(UU), "meshRotation");
-         return null !== (uU = null !== (FU = null === (tU = this.client.getColyseusEntity(UU)) || void 0 === tU ? void 0 : tU.yRotation) && void 0 !== FU ? FU : null === pU || void 0 === pU ? void 0 : pU.serverSetRotation[1]) && void 0 !== uU ? uU : 0
+         if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) return null !== (Bs = null === (Gs = (0, JY.getCaughtUpMeshRotation)(this.lq, (0, as.c)(ss))) || void 0 === Gs ? void 0 : Gs.renderRotation[1]) && void 0 !== Bs ? Bs : 0;
+         const Ys = this.lq.uH.getState((0, as.c)(ss), "meshRotation");
+         return null !== (ds = null !== (xs = null === (fs = this.client.getColyseusEntity(ss)) || void 0 === fs ? void 0 : fs.yRotation) && void 0 !== xs ? xs : null === Ys || void 0 === Ys ? void 0 : Ys.serverSetRotation[1]) && void 0 !== ds ? ds : 0
```

#### 1480. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11104` → after: `L11109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11109) · [Before (L11104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11104)

```diff
-         return UU !== this.XW.pY && UU !== this.XW.FY ? null !== (uU = null === (FU = this.XW.Gy.LaU(UU)) || void 0 === FU ? void 0 : FU.ridingVehicleEId) && void 0 !== uU ? uU : null : this.riddenVehicleEId
+         return ss !== this.lq.I5 && ss !== this.lq.B5 ? null !== (ds = null === (xs = this.lq.uH.vJs(ss)) || void 0 === xs ? void 0 : xs.ridingVehicleEId) && void 0 !== ds ? ds : null : this.riddenVehicleEId
```

#### 1481. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11107` → after: `L11112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11112) · [Before (L11107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11107)

```diff
-         return this.riddenVehicleEId === UU ? [this.XW.pY] : []
+         return this.riddenVehicleEId === ss ? [this.lq.I5] : []
```

#### 1482. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11110` → after: `L11115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11115) · [Before (L11110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11110)

```diff
-         return UU !== this.XW.pY && UU !== this.XW.FY ? null : this.appliedPositionOffset
+         return ss !== this.lq.I5 && ss !== this.lq.B5 ? null : this.appliedPositionOffset
```

#### 1483. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11114` → after: `L11119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11119) · [Before (L11114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11114)

```diff
-         null !== gU && FU && (0, YU.t)(uU.type) && (this.setVehicleSettingOverrides(gU, null), this.riddenVehicleEId = null), FU && (this.appliedPositionOffset = null !== tU && void 0 !== tU ? tU : null), super.updatePositionAndPhysics(UU, uU, FU, tU, aU)
+         null !== Gs && xs && (0, Ds.B)(ds.type) && (this.setVehicleSettingOverrides(Gs, null), this.riddenVehicleEId = null), xs && (this.appliedPositionOffset = null !== fs && void 0 !== fs ? fs : null), super.updatePositionAndPhysics(ss, ds, xs, fs, Bs)
```

#### 1484. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11120` → after: `L11125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11125) · [Before (L11120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11120)

```diff
-         return console.assert(UU === this.XW.pY || UU === this.XW.FY, "eId in client posSatisfiesModifyConstraints must be local player"), this.XW.fo.StU(uU, FU, tU)
+         return console.assert(ss === this.lq.I5 || ss === this.lq.B5, "eId in client posSatisfiesModifyConstraints must be local player"), this.lq.mE.Mfs(ds, xs, fs)
```

#### 1485. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11125` → after: `L11130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11130) · [Before (L11125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11125)

```diff
-         const uU = this.XW.FY;
+         const ds = this.lq.B5;
```

#### 1486. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11130` → after: `L11135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11135) · [Before (L11130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11130)

```diff
-         return null !== (uU = super.getRawEntityName(UU)) && void 0 !== uU ? uU : (0, Td.e)().getName(UU)
+         return null !== (ds = super.getRawEntityName(ss)) && void 0 !== ds ? ds : (0, kX.e)().getName(ss)
```

#### 1487. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11134-L11135` → after: `L11139-L11140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11139-L11140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11139-L11140) · [Before (L11134-L11135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11134-L11135)

```diff
-         const FU = this.XW.Gy.baU(this.XW.pY),
-           tU = null !== (uU = null === FU || void 0 === FU ? void 0 : FU.getItemAtSelectedSlot()) && void 0 !== uU ? uU : null,
+         const xs = this.lq.uH.TJs(this.lq.I5),
+           fs = null !== (ds = null === xs || void 0 === xs ? void 0 : xs.getItemAtSelectedSlot()) && void 0 !== ds ? ds : null,
```

#### 1488. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11137` → after: `L11142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11142) · [Before (L11137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11137)

```diff
-           gU = this.XW.Gy.mtU(this.XW.pY);
+           Gs = this.lq.uH.qJs(this.lq.I5);
```

#### 1489. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11139` → after: `L11144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11144) · [Before (L11139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11139)

```diff
-         const pU = (0, YU.h)(aU);
+         const Ys = (0, Ds.i)(Bs);
```

#### 1490. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11142-L11144` → after: `L11147-L11149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11147-L11149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11147-L11149) · [Before (L11142-L11144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11142-L11144)

```diff
-           if (gU.physicsState.type === PW.o.SLEEPING) return;
-           gU.physicsState.type !== PW.o.DEFAULT && gU.physicsState.type !== pU.physicsState.type && this.updatePositionAndPhysics(this.XW.pY, {
-             type: PW.o.DEFAULT,
+           if (Gs.physicsState.type === uq.p.SLEEPING) return;
+           Gs.physicsState.type !== uq.p.DEFAULT && Gs.physicsState.type !== Ys.physicsState.type && this.updatePositionAndPhysics(this.lq.I5, {
+             type: uq.p.DEFAULT,
```

#### 1491. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11147-L11148` → after: `L11152-L11153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11152-L11153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11152-L11153) · [Before (L11147-L11148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11147-L11148)

```diff
-         } else(0, YU.l)(gU.physicsState.type) && this.updatePositionAndPhysics(this.XW.pY, {
-           type: PW.o.DEFAULT,
+         } else(0, Ds.o)(Gs.physicsState.type) && this.updatePositionAndPhysics(this.lq.I5, {
+           type: uq.p.DEFAULT,
```

#### 1492. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11158-L11159` → after: `L11163-L11164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11163-L11164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11163-L11164) · [Before (L11158-L11159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11158-L11159)

```diff
-         const aU = null !== (FU = (0, Td.h)(UU, "hideNameSeed")) && void 0 !== FU ? FU : null;
-         void 0 === tU || tU === uU && null !== aU || VW.b.delete(tU), null !== aU && VW.b.set(uU, aU)
+         const Bs = null !== (xs = (0, kX.g)(ss, "hideNameSeed")) && void 0 !== xs ? xs : null;
+         void 0 === fs || fs === ds && null !== Bs || Mq.e.delete(fs), null !== Bs && Mq.e.set(ds, Bs)
```

#### 1493. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11166-L11167` → after: `L11171-L11172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11171-L11172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11171-L11172) · [Before (L11166-L11167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11166-L11167)

```diff
-         const aU = null !== (uU = (0, Td.h)(UU, "hideNameSeed")) && void 0 !== uU ? uU : null;
-         return (0, YW.b)(tU, FU, aU)
+         const Bs = null !== (ds = (0, kX.g)(ss, "hideNameSeed")) && void 0 !== ds ? ds : null;
+         return (0, nq.c)(fs, xs, Bs)
```

#### 1494. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11171-L11172` → after: `L11176-L11177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11176-L11177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11176-L11177) · [Before (L11171-L11172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11171-L11172)

```diff
-         const tU = null !== (FU = this.getRawEntityName(UU)) && void 0 !== FU ? FU : this.getRawEntityName((0, kU.d)(UU));
-         void 0 !== tU && (null === uU || void 0 === uU ? VW.b.delete(tU) : VW.b.set(tU, uU))
+         const fs = null !== (xs = this.getRawEntityName(ss)) && void 0 !== xs ? xs : this.getRawEntityName((0, as.c)(ss));
+         void 0 !== fs && (null === ds || void 0 === ds ? Mq.e.delete(fs) : Mq.e.set(fs, ds))
```

#### 1495. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11175` → after: `L11180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11180) · [Before (L11175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11175)

```diff
-         super.removeAllEntityNames(), VW.b.clear()
+         super.removeAllEntityNames(), Mq.e.clear()
```

#### 1496. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11179` → after: `L11184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11184) · [Before (L11179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11179)

```diff
-         void 0 === uU || (0, Td.e)().has(UU) || VW.b.delete(uU), super.removeEntityName(UU)
+         void 0 === ds || (0, kX.e)().has(ss) || Mq.e.delete(ds), super.removeEntityName(ss)
```

#### 1497. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11181-L11182` → after: `L11186-L11187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11186-L11187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11186-L11187) · [Before (L11181-L11182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11181-L11182)

```diff
-       fUU(UU) {
-         return UU === this.XW.pY ? (0, JU.h)(UU) : this.client.getEntityScale(UU)
+       hjs(ss) {
+         return ss === this.lq.I5 ? (0, Us.d)(ss) : this.client.getEntityScale(ss)
```

#### 1498. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11186` → after: `L11191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11191) · [Before (L11186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11186)

```diff
-         return null !== (uU = (0, Td.h)(UU, "ranks")) && void 0 !== uU ? uU : []
+         return null !== (ds = (0, kX.g)(ss, "ranks")) && void 0 !== ds ? ds : []
```

#### 1499. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11195` → after: `L11200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11200) · [Before (L11195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11195)

```diff
-         this.gb(nU[0], nU[1], nU[2], NU);
+         this.jV(Xs[0], Xs[1], Xs[2], rs);
```

#### 1500. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11197` → after: `L11202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11202) · [Before (L11197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11197)

```diff
-           AU = (0, mW.f)(dU);
+           qs = (0, kq.e)(Es);
```

#### 1501. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11199` → after: `L11204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11204) · [Before (L11199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11199)

```diff
-         return (0, kU.d)(UU) !== this.XW.pY && (oU = [uU + .5, FU + 1, tU + .5]), ZN.d.play(AU, 1, oU), {
+         return (0, as.c)(ss) !== this.lq.I5 && (Ns = [ds + .5, xs + 1, fs + .5]), yY.b.play(qs, 1, Ns), {
```

#### 1502. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11207-L11208` → after: `L11212-L11213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11212-L11213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11212-L11213) · [Before (L11207-L11208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11207-L11208)

```diff
-       nUU(UU, uU, FU) {
-         return this.XW.fo.nUU(UU, uU, FU)
+       Yjs(ss, ds, xs) {
+         return this.lq.mE.Yjs(ss, ds, xs)
```

#### 1503. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11212-L11214` → after: `L11217-L11219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11217-L11219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11217-L11219) · [Before (L11212-L11214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11212-L11214)

```diff
-           Wg: tU,
-           N7: aU
-         } = this.XW.fo;
+           sB: fs,
+           Hss: Bs
+         } = this.lq.mE;
```

#### 1504. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11218-L11220` → after: `L11223-L11225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11223-L11225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11223-L11225) · [Before (L11218-L11220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11218-L11220)

```diff
-         const FU = this.XW.Gy.mtU(this.XW.pY);
-         (0, YU.i)(FU.physicsState.type) && this.updatePositionAndPhysics(this.XW.pY, {
-           type: PW.o.DEFAULT,
+         const xs = this.lq.uH.qJs(this.lq.I5);
+         (0, Ds.l)(xs.physicsState.type) && this.updatePositionAndPhysics(this.lq.I5, {
+           type: uq.p.DEFAULT,
```

#### 1505. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11225` → after: `L11230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11230) · [Before (L11225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11225)

```diff
-         return console.assert(UU === this.XW.pY || UU === this.XW.FY, "eId in client getClientPredictedBlock must be local player"), this.XW.ZC(uU, FU, tU)
+         return console.assert(ss === this.lq.I5 || ss === this.lq.B5, "eId in client getClientPredictedBlock must be local player"), this.lq.kF(ds, xs, fs)
```

#### 1506. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11228` → after: `L11233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11233) · [Before (L11228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11228)

```diff
-         return this.getBlockCollisionForWalkThroughContext(uU, FU, tU, null !== aU && void 0 !== aU ? aU : null, this.XW.fo.E1, this.XW.fo.Wg, this.XW.fo.N7)
+         return this.getBlockCollisionForWalkThroughContext(ds, xs, fs, null !== Bs && void 0 !== Bs ? Bs : null, this.lq.mE.Wss, this.lq.mE.sB, this.lq.mE.Hss)
```

#### 1507. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11231` → after: `L11236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11236) · [Before (L11231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11231)

```diff
-         "Board" === this.getMetaInfo(tU).rootName && this.nUU(UU, uU, FU) && this.client.meshCreator.removeBoard(UU, uU, FU)
+         "Board" === this.getMetaInfo(fs).rootName && this.Yjs(ss, ds, xs) && this.client.meshCreator.removeBoard(ss, ds, xs)
```

#### 1508. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11238-L11239` → after: `L11243-L11244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11243-L11244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11243-L11244) · [Before (L11238-L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11238-L11239)

```diff
-         const FU = this.XW.Gy.JaU(UU);
-         return null !== (uU = null === FU || void 0 === FU ? void 0 : FU.lifeformType) && void 0 !== uU ? uU : null
+         const xs = this.lq.uH.nJs(ss);
+         return null !== (ds = null === xs || void 0 === xs ? void 0 : xs.lifeformType) && void 0 !== ds ? ds : null
```

#### 1509. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11242` → after: `L11247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11247) · [Before (L11242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11242)

```diff
-         return this.XW.Gy.raU(UU).isAlive
+         return this.lq.uH.sBs(ss).isAlive
```

#### 1510. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11249` → after: `L11254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11254) · [Before (L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11249)

```diff
-         return eU.h.ao("middleScreenBarInitiate", {
+         return Fs.k.EE("middleScreenBarInitiate", {
```

#### 1511. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11251` → after: `L11256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11256) · [Before (L11251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11251)

```diff
-           yt: !0,
+           hd: !0,
```

#### 1512. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11256` → after: `L11261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11261) · [Before (L11256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11256)

```diff
-         const tU = this.XW.Gy.getState(this.XW.pY, "cameraShake");
+         const fs = this.lq.uH.getState(this.lq.I5, "cameraShake");
```

#### 1513. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11260` → after: `L11265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11265) · [Before (L11260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11260)

```diff
-         (0, SU.w)(this.XW, UU, uU)
+         (0, Ts.v)(this.lq, ss, ds)
```

#### 1514. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11263` → after: `L11268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11268) · [Before (L11263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11263)

```diff
-         (0, SU.x)(this.XW, UU, uU)
+         (0, Ts.x)(this.lq, ss, ds)
```

#### 1515. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11266-L11272` → after: `L11271-L11277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11271-L11277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11271-L11277) · [Before (L11266-L11272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11266-L11272)

```diff
-     var aK = FU(2155),
-       gK = FU(1448),
-       pK = FU(1583),
-       nK = FU(39794),
-       NK = FU(1307),
-       dK = FU(40270),
-       AK = FU(876);
+     var dN = xs(2102),
+       xN = xs(1446),
+       fN = xs(1538),
+       JN = xs(39642),
+       BN = xs(763),
+       GN = xs(40142),
+       YN = xs(1152);
```

#### 1516. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11275` → after: `L11280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11280) · [Before (L11275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11275)

```diff
-       UU = (0, kU.d)(String(UU));
+       ss = (0, as.c)(String(ss));
```

#### 1517. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11281` → after: `L11286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11286) · [Before (L11281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11281)

```diff
-       return null === UU || void 0 === UU ? UU : oK(UU)
+       return null === ss || void 0 === ss ? ss : XN(ss)
```

#### 1518. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11285` → after: `L11290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11290) · [Before (L11285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11285)

```diff
-       return uU === UU.pY || uU === UU.camera.vUU
+       return ds === ss.I5 || ds === ss.camera.pjs
```

#### 1519. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11291` → after: `L11296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11296) · [Before (L11291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11291)

```diff
-         return null !== (uU = xd.n[UU]) && void 0 !== uU ? uU : null
+         return null !== (ds = LX.m[ss]) && void 0 !== ds ? ds : null
```

#### 1520. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11297` → after: `L11302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11302) · [Before (L11297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11297)

```diff
-       "aiState" in tU && UU.updateEntityField(uU, "aiState", null === (aU = FU.aiState) || void 0 === aU ? -1 : xd.n.indexOf(aU))
+       "aiState" in fs && ss.updateEntityField(ds, "aiState", null === (Bs = xs.aiState) || void 0 === Bs ? -1 : LX.m.indexOf(Bs))
```

#### 1521. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11308-L11311` → after: `L11313-L11316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11313-L11316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11313-L11316) · [Before (L11308-L11311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11308-L11311)

```diff
-               rg: uU,
-               Ig: FU,
-               kg: tU,
-               Bg: aU
+               Gx: ds,
+               Yx: xs,
+               Xx: fs,
+               Ex: Bs
```

#### 1522. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11313` → after: `L11318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11318) · [Before (L11313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11313)

```diff
-             return [uU, FU, null !== tU && void 0 !== tU ? tU : null, null !== aU && void 0 !== aU ? aU : null]
+             return [ds, xs, null !== fs && void 0 !== fs ? fs : null, null !== Bs && void 0 !== Bs ? Bs : null]
```

#### 1523. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11342` → after: `L11347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11347) · [Before (L11342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11342)

```diff
-       return JSON.stringify(null !== UU && void 0 !== UU ? UU : null) === JSON.stringify(null !== uU && void 0 !== uU ? uU : null)
+       return JSON.stringify(null !== ss && void 0 !== ss ? ss : null) === JSON.stringify(null !== ds && void 0 !== ds ? ds : null)
```

#### 1524. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11349` → after: `L11354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11354) · [Before (L11349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11349)

```diff
-               aU = (Array.isArray(tU) ? tU : []).filter((UU => Array.isArray(UU) && "string" === typeof UU[0] && "string" === typeof UU[1])),
+               Bs = (Array.isArray(fs) ? fs : []).filter((ss => Array.isArray(ss) && "string" === typeof ss[0] && "string" === typeof ss[1])),
```

#### 1525. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11354` → after: `L11359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11359) · [Before (L11354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11354)

```diff
-               pU = new Map(uU.map((UU => [UU.rg, UU]))),
+               Ys = new Map(ds.map((ss => [ss.Gx, ss]))),
```

#### 1526. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11357` → after: `L11362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11362) · [Before (L11357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11357)

```diff
-                 rg: NU
+                 Gx: rs
```

#### 1527. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11360-L11364` → after: `L11365-L11369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11365-L11369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11365-L11369) · [Before (L11360-L11364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11360-L11364)

```diff
-               Qg: UU,
-               rg: NU,
-               Ig: null,
-               kg: [0, 0, 0],
-               Bg: [0, 0, 0]
+               Bx: ss,
+               Gx: rs,
+               Yx: null,
+               Xx: [0, 0, 0],
+               Ex: [0, 0, 0]
```

#### 1528. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11368-L11373` → after: `L11373-L11378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11373-L11378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11373-L11378) · [Before (L11368-L11373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11368-L11373)

```diff
-               uU && uU.Ig === dU && CK(uU.kg, AU) && CK(uU.Bg, oU) || nU.push({
-                 Qg: UU,
-                 rg: NU,
-                 Ig: dU,
-                 kg: null !== AU && void 0 !== AU ? AU : [0, 0, 0],
-                 Bg: null !== oU && void 0 !== oU ? oU : [0, 0, 0]
+               ds && ds.Yx === Es && VN(ds.Xx, qs) && VN(ds.Ex, Ns) || Xs.push({
+                 Bx: ss,
+                 Gx: rs,
+                 Yx: Es,
+                 Xx: null !== qs && void 0 !== qs ? qs : [0, 0, 0],
+                 Ex: null !== Ns && void 0 !== Ns ? Ns : [0, 0, 0]
```

#### 1529. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11409` → after: `L11414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11414) · [Before (L11409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11409)

```diff
-       for (const [tU, aU] of Object.entries((0, JU.i)(UU))) {
+       for (const [fs, Bs] of Object.entries((0, Us.e)(ss))) {
```

#### 1530. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11413` → after: `L11418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11418) · [Before (L11413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11413)

```diff
-           enchantmentTier: null !== (FU = aU.enchantmentTier) && void 0 !== FU ? FU : ""
+           enchantmentTier: null !== (xs = Bs.enchantmentTier) && void 0 !== xs ? xs : ""
```

#### 1531. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11422` → after: `L11427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11427) · [Before (L11422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11422)

```diff
-       for (const FU of dK.w) FU in UU && (uU[FU] = UU[FU]);
+       for (const xs of GN.x) xs in ss && (ds[xs] = ss[xs]);
```

#### 1532. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11427` → after: `L11432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11432) · [Before (L11427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11427)

```diff
-       return UU ? "string" !== typeof UU.lg ? UU : {
+       return ss ? "string" !== typeof ss.Us ? ss : {
```

#### 1533. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11429` → after: `L11434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11434) · [Before (L11429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11429)

```diff
-         lg: oK(UU.lg)
+         Us: XN(ss.Us)
```

#### 1534. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11454-L11461` → after: `L11459-L11466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11459-L11466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11459-L11466) · [Before (L11454-L11461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11454-L11461)

```diff
-         speed: null !== (uU = null !== (FU = null === iU || void 0 === iU ? void 0 : iU.speed) && void 0 !== FU ? FU : null === sU || void 0 === sU ? void 0 : sU.speed) && void 0 !== uU ? uU : 0,
-         jumping: null !== (tU = null !== (aU = null === iU || void 0 === iU ? void 0 : iU.jumping) && void 0 !== aU ? aU : null === sU || void 0 === sU ? void 0 : sU.jumping) && void 0 !== tU && tU,
-         crouching: null !== (gU = null !== (pU = null === iU || void 0 === iU ? void 0 : iU.crouching) && void 0 !== pU ? pU : null === sU || void 0 === sU ? void 0 : sU.crouching) && void 0 !== gU && gU,
-         cameraPitch: null !== (nU = null !== (NU = null === iU || void 0 === iU ? void 0 : iU.cameraPitch) && void 0 !== NU ? NU : null === sU || void 0 === sU ? void 0 : sU.cameraPitch) && void 0 !== nU ? nU : 0,
-         armSwinging: null !== (dU = null !== (AU = null === iU || void 0 === iU ? void 0 : iU.armSwinging) && void 0 !== AU ? AU : null === sU || void 0 === sU ? void 0 : sU.armSwinging) && void 0 !== dU && dU,
-         heldItemName: null !== (oU = null !== (WU = null === GU || void 0 === GU ? void 0 : GU.heldItemName) && void 0 !== WU ? WU : null === sU || void 0 === sU ? void 0 : sU.heldItemName) && void 0 !== oU ? oU : null,
-         heldItemEnchantmentTier: null !== (KU = null !== (xU = null === GU || void 0 === GU ? void 0 : GU.heldItemEnchantmentTier) && void 0 !== xU ? xU : null === sU || void 0 === sU ? void 0 : sU.heldItemEnchantmentTier) && void 0 !== KU ? KU : null,
-         pose: null !== (LU = null !== (eU = null === iU || void 0 === iU ? void 0 : iU.pose) && void 0 !== eU ? eU : null === sU || void 0 === sU ? void 0 : sU.pose) && void 0 !== LU ? LU : "standing",
+         speed: null !== (ds = null !== (xs = null === gs || void 0 === gs ? void 0 : gs.speed) && void 0 !== xs ? xs : null === es || void 0 === es ? void 0 : es.speed) && void 0 !== ds ? ds : 0,
+         jumping: null !== (fs = null !== (Bs = null === gs || void 0 === gs ? void 0 : gs.jumping) && void 0 !== Bs ? Bs : null === es || void 0 === es ? void 0 : es.jumping) && void 0 !== fs && fs,
+         crouching: null !== (Gs = null !== (Ys = null === gs || void 0 === gs ? void 0 : gs.crouching) && void 0 !== Ys ? Ys : null === es || void 0 === es ? void 0 : es.crouching) && void 0 !== Gs && Gs,
+         cameraPitch: null !== (Xs = null !== (rs = null === gs || void 0 === gs ? void 0 : gs.cameraPitch) && void 0 !== rs ? rs : null === es || void 0 === es ? void 0 : es.cameraPitch) && void 0 !== Xs ? Xs : 0,
+         armSwinging: null !== (Es = null !== (qs = null === gs || void 0 === gs ? void 0 : gs.armSwinging) && void 0 !== qs ? qs : null === es || void 0 === es ? void 0 : es.armSwinging) && void 0 !== Es && Es,
+         heldItemName: null !== (Ns = null !== (Ks = null === Rs || void 0 === Rs ? void 0 : Rs.heldItemName) && void 0 !== Ks ? Ks : null === es || void 0 === es ? void 0 : es.heldItemName) && void 0 !== Ns ? Ns : null,
+         heldItemEnchantmentTier: null !== (ws = null !== (Ls = null === Rs || void 0 === Rs ? void 0 : Rs.heldItemEnchantmentTier) && void 0 !== Ls ? Ls : null === es || void 0 === es ? void 0 : es.heldItemEnchantmentTier) && void 0 !== ws ? ws : null,
+         pose: null !== (Vs = null !== (Fs = null === gs || void 0 === gs ? void 0 : gs.pose) && void 0 !== Fs ? Fs : null === es || void 0 === es ? void 0 : es.pose) && void 0 !== Vs ? Vs : "standing",
```

#### 1535. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11463` → after: `L11468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11468) · [Before (L11463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11463)

```diff
-         ridingVehicleEId: null !== (bU = null !== (qU = null === iU || void 0 === iU ? void 0 : iU.ridingVehicleEId) && void 0 !== qU ? qU : null === sU || void 0 === sU ? void 0 : sU.ridingVehicleEId) && void 0 !== bU ? bU : null,
+         ridingVehicleEId: null !== (is = null !== (Os = null === gs || void 0 === gs ? void 0 : gs.ridingVehicleEId) && void 0 !== Os ? Os : null === es || void 0 === es ? void 0 : es.ridingVehicleEId) && void 0 !== is ? is : null,
```

#### 1536. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11467` → after: `L11472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11472) · [Before (L11467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11467)

```diff
-         baseRenderHeading: null !== (CU = null !== (vU = null === iU || void 0 === iU ? void 0 : iU.baseRenderHeading) && void 0 !== vU ? vU : null === sU || void 0 === sU ? void 0 : sU.baseRenderHeading) && void 0 !== CU ? CU : 0,
+         baseRenderHeading: null !== (ps = null !== (us = null === gs || void 0 === gs ? void 0 : gs.baseRenderHeading) && void 0 !== us ? us : null === es || void 0 === es ? void 0 : es.baseRenderHeading) && void 0 !== ps ? ps : 0,
```

#### 1537. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11469` → after: `L11474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11474) · [Before (L11469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11469)

```diff
-         tb: UU.tb,
+         sV: ss.sV,
```

#### 1538. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11476` → after: `L11481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11481) · [Before (L11476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11476)

```diff
-       if (!FU) throw new Error(`Colyseus entity not found for entity ${uU}`);
+       if (!xs) throw new Error(`Colyseus entity not found for entity ${ds}`);
```

#### 1539. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11482` → after: `L11487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11487) · [Before (L11482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11482)

```diff
-       return tU = FU.toString() === uU.pY.toString() ? function(UU, uU) {
+       return fs = xs.toString() === ds.I5.toString() ? function(ss, ds) {
```

#### 1540. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11484-L11488` → after: `L11489-L11493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11489-L11493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11489-L11493) · [Before (L11484-L11488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11484-L11488)

```diff
-           const nU = UU.Gy.LaU(uU),
-             NU = UU.Gy.IaU(uU),
-             dU = UU.Gy.DaU(uU),
-             AU = UU.Gy.getState(uU, "movement"),
-             oU = (0, SW.z)(UU.bloxd.getResolvedPhysicsSettings(uU, AU.physicsState), AU.steeringHeading, Rd.d.getPlayerFacingHeading(UU));
+           const Xs = ss.uH.vJs(ds),
+             rs = ss.uH.jBs(ds),
+             Es = ss.uH.wBs(ds),
+             qs = ss.uH.getState(ds, "movement"),
+             Ns = (0, cq.r)(ss.bloxd.getResolvedPhysicsSettings(ds, qs.physicsState), qs.steeringHeading, mX.b.getPlayerFacingHeading(ss));
```

#### 1541. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11491-L11492` → after: `L11496-L11497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11496-L11497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11496-L11497) · [Before (L11491-L11492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11491-L11492)

```diff
-             name: null !== (FU = UU.bloxd.getRawEntityName(uU)) && void 0 !== FU ? FU : "",
-             position: iK(UU.Gy.mC(uU)),
+             name: null !== (xs = ss.bloxd.getRawEntityName(ds)) && void 0 !== xs ? xs : "",
+             position: iN(ss.uH.JR(ds)),
```

#### 1542. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11494-L11495` → after: `L11499-L11500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11499-L11500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11499-L11500) · [Before (L11494-L11495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11494-L11495)

```diff
-             scale: (0, JU.h)(uU),
-             followingEId: null !== (tU = null !== (aU = null === dU || void 0 === dU ? void 0 : dU.Qx) && void 0 !== aU ? aU : null === nU || void 0 === nU ? void 0 : nU.followingEId) && void 0 !== tU ? tU : null,
+             scale: (0, Us.d)(ds),
+             followingEId: null !== (fs = null !== (Bs = null === Es || void 0 === Es ? void 0 : Es.SK) && void 0 !== Bs ? Bs : null === Xs || void 0 === Xs ? void 0 : Xs.followingEId) && void 0 !== fs ? fs : null,
```

#### 1543. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11497` → after: `L11502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11502) · [Before (L11497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11497)

```diff
-             shouldMatchFollowingEntityRotation: null === (gU = null === dU || void 0 === dU ? void 0 : dU.UgU) || void 0 === gU || gU,
+             shouldMatchFollowingEntityRotation: null === (Gs = null === Es || void 0 === Es ? void 0 : Es.LBs) || void 0 === Gs || Gs,
```

#### 1544. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11499` → after: `L11504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11504) · [Before (L11499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11499)

```diff
-             tb: hK(null === (pU = UU.tb[UU.pY]) || void 0 === pU ? void 0 : pU[uU]),
+             sV: gN(null === (Ys = ss.sV[ss.I5]) || void 0 === Ys ? void 0 : Ys[ds]),
```

#### 1545. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11505-L11506` → after: `L11510-L11511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11510-L11511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11510-L11511) · [Before (L11505-L11506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11505-L11506)

```diff
-           const FU = UU.Gy.DaU(uU);
-           return (null === FU || void 0 === FU ? void 0 : FU.Qx) === UU.pY
+           const xs = ss.uH.wBs(ds);
+           return (null === xs || void 0 === xs ? void 0 : xs.SK) === ss.I5
```

#### 1546. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11510-L11512` → after: `L11515-L11517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11515-L11517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11515-L11517) · [Before (L11510-L11512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11510-L11512)

```diff
-             oU = uU.Gy.LaU(FU),
-             WU = uU.Gy.IaU(FU),
-             KU = uU.Gy.DaU(FU),
+             Ns = ds.uH.vJs(xs),
+             Ks = ds.uH.jBs(xs),
+             ws = ds.uH.wBs(xs),
```

#### 1547. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11515` → after: `L11520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11520) · [Before (L11515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11515)

```diff
-           if (null !== KU && void 0 !== KU && KU.UgU) {
+           if (null !== ws && void 0 !== ws && ws.LBs) {
```

#### 1548. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11517-L11519` → after: `L11522-L11524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11522-L11524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11522-L11524) · [Before (L11517-L11519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11517-L11519)

```diff
-             const UU = uU.Gy.mtU(uU.pY),
-               FU = (0, SW.z)(uU.bloxd.getResolvedPhysicsSettings(uU.pY, UU.physicsState), UU.steeringHeading, Rd.d.getPlayerFacingHeading(uU));
-             LU = [null !== (eU = null !== (bU = null === xU || void 0 === xU || null === (qU = xU.serverSetRotation) || void 0 === qU ? void 0 : qU[0]) && void 0 !== bU ? bU : AU.xRotation) && void 0 !== eU ? eU : 0, FU, null !== (CU = null !== (vU = null === xU || void 0 === xU  … [truncated]
+             const ss = ds.uH.qJs(ds.I5),
+               xs = (0, cq.r)(ds.bloxd.getResolvedPhysicsSettings(ds.I5, ss.physicsState), ss.steeringHeading, mX.b.getPlayerFacingHeading(ds));
+             Vs = [null !== (Fs = null !== (is = null === Ls || void 0 === Ls || null === (Os = Ls.serverSetRotation) || void 0 === Os ? void 0 : Os[0]) && void 0 !== is ? is : qs.xRotation) && void 0 !== Fs ? Fs : 0, xs, null !== (ps = null !== (us = null === Ls || void 0 === Ls  … [truncated]
```

#### 1549. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11523` → after: `L11528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11528) · [Before (L11523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11523)

```diff
-             LU = [0, null !== (sU = null !== (GU = oU.heading) && void 0 !== GU ? GU : AU.yRotation) && void 0 !== sU ? sU : 0, 0]
+             Vs = [0, null !== (es = null !== (Rs = Ns.heading) && void 0 !== Rs ? Rs : qs.yRotation) && void 0 !== es ? es : 0, 0]
```

#### 1550. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11526-L11528` → after: `L11531-L11533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11531-L11533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11531-L11533) · [Before (L11526-L11528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11526-L11528)

```diff
-             type: null !== (tU = null !== (aU = AU.type) && void 0 !== aU ? aU : UU.getEntityType(FU)) && void 0 !== tU ? tU : "Player",
-             name: null !== (gU = null !== (pU = AU.name) && void 0 !== pU ? pU : uU.bloxd.getRawEntityName(FU)) && void 0 !== gU ? gU : "",
-             position: iK(uU.Gy.mC(FU)),
+             type: null !== (fs = null !== (Bs = qs.type) && void 0 !== Bs ? Bs : ss.getEntityType(xs)) && void 0 !== fs ? fs : "Player",
+             name: null !== (Gs = null !== (Ys = qs.name) && void 0 !== Ys ? Ys : ds.bloxd.getRawEntityName(xs)) && void 0 !== Gs ? Gs : "",
+             position: iN(ds.uH.JR(xs)),
```

#### 1551. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11530-L11531` → after: `L11535-L11536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11535-L11536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11535-L11536) · [Before (L11530-L11531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11530-L11531)

```diff
-             scale: (0, JU.h)(FU),
-             followingEId: null !== (nU = null === KU || void 0 === KU ? void 0 : KU.Qx) && void 0 !== nU ? nU : null,
+             scale: (0, Us.d)(xs),
+             followingEId: null !== (Xs = null === ws || void 0 === ws ? void 0 : ws.SK) && void 0 !== Xs ? Xs : null,
```

#### 1552. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11533` → after: `L11538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11538) · [Before (L11533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11533)

```diff
-             shouldMatchFollowingEntityRotation: null === (NU = null === KU || void 0 === KU ? void 0 : KU.UgU) || void 0 === NU || NU,
+             shouldMatchFollowingEntityRotation: null === (rs = null === ws || void 0 === ws ? void 0 : ws.LBs) || void 0 === rs || rs,
```

#### 1553. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11535` → after: `L11540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11540) · [Before (L11535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11535)

```diff
-             tb: hK(null === (dU = uU.tb[uU.pY]) || void 0 === dU ? void 0 : dU[FU]),
+             sV: gN(null === (Es = ds.sV[ds.I5]) || void 0 === Es ? void 0 : Es[xs]),
```

#### 1554. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11546-L11547` → after: `L11551-L11552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11551-L11552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11551-L11552) · [Before (L11546-L11547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11546-L11547)

```diff
-               type: null !== (tU = null !== (aU = AU.type) && void 0 !== aU ? aU : UU.getEntityType(FU)) && void 0 !== tU ? tU : "Player",
-               name: null !== (gU = AU.name) && void 0 !== gU ? gU : "",
+               type: null !== (fs = null !== (Bs = qs.type) && void 0 !== Bs ? Bs : ss.getEntityType(xs)) && void 0 !== fs ? fs : "Player",
+               name: null !== (Gs = qs.name) && void 0 !== Gs ? Gs : "",
```

#### 1555. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11550-L11551` → after: `L11555-L11556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11555-L11556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11555-L11556) · [Before (L11550-L11551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11550-L11551)

```diff
-               scale: null !== (pU = AU.scale) && void 0 !== pU ? pU : 1,
-               followingEId: null !== (nU = AU.followingEId) && void 0 !== nU ? nU : null,
+               scale: null !== (Ys = qs.scale) && void 0 !== Ys ? Ys : 1,
+               followingEId: null !== (Xs = qs.followingEId) && void 0 !== Xs ? Xs : null,
```

#### 1556. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11555` → after: `L11560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11560) · [Before (L11555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11555)

```diff
-               tb: hK(null === (dU = uU.tb[uU.pY]) || void 0 === dU ? void 0 : dU[FU]),
+               sV: gN(null === (Es = ds.sV[ds.I5]) || void 0 === Es ? void 0 : Es[xs]),
```

#### 1557. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11572` → after: `L11577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11577) · [Before (L11572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11572)

```diff
-         }(tU, (0, BU.d)(uU), (0, kU.f)(uU, FU)),
+         }(fs, (0, ls.c)(ds), (0, as.j)(ds, xs)),
```

#### 1558. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11578` → after: `L11583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11583) · [Before (L11578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11578)

```diff
-             ridingVehicleEId: WK(null !== (uU = UU.ridingVehicleEId) && void 0 !== uU ? uU : null)
+             ridingVehicleEId: rN(null !== (ds = ss.ridingVehicleEId) && void 0 !== ds ? ds : null)
```

#### 1559. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11584` → after: `L11589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11589) · [Before (L11584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11584)

```diff
-       return JSON.parse(JSON.stringify(null !== UU && void 0 !== UU ? UU : {}))
+       return JSON.parse(JSON.stringify(null !== ss && void 0 !== ss ? ss : {}))
```

#### 1560. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11593` → after: `L11598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11598) · [Before (L11593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11593)

```diff
-         return UU.Gy.baU(UU.pY)
+         return ss.uH.TJs(ss.I5)
```

#### 1561. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11604` → after: `L11609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11609) · [Before (L11604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11604)

```diff
-         name: null !== (tU = oW.o[aU.name]) && void 0 !== tU && tU.keepMetaInChest ? aU.name : UU.bloxd.getMetaInfo(aU.name).rootName,
+         name: null !== (fs = Xq.n[Bs.name]) && void 0 !== fs && fs.keepMetaInChest ? Bs.name : ss.bloxd.getMetaInfo(Bs.name).rootName,
```

#### 1562. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11615-L11616` → after: `L11620-L11621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11620-L11621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11620-L11621) · [Before (L11615-L11616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11615-L11616)

```diff
-       for (let aU = 0; aU < rU.m; aU++) ZK(UU.slots[aU], uU.slots[aU]) || (tU[aU] = UU.slots[aU]);
-       return (0, nU.Hc)(tU) || (FU.slots = tU), FU
+       for (let Bs = 0; Bs < As.o; Bs++) HN(ss.slots[Bs], ds.slots[Bs]) || (fs[Bs] = ss.slots[Bs]);
+       return (0, Xs.bd)(fs) || (xs.slots = fs), xs
```

#### 1563. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11620` → after: `L11625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11625) · [Before (L11620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11620)

```diff
-       return !!UU && (void 0 !== UU.selectedSlotIndex || void 0 !== UU.slots && !(0, nU.Hc)(UU.slots))
+       return !!ss && (void 0 !== ss.selectedSlotIndex || void 0 !== ss.slots && !(0, Xs.bd)(ss.slots))
```

#### 1564. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11626` → after: `L11631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11631) · [Before (L11626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11626)

```diff
-           return Array.isArray(UU.slots) && UU.slots.length === rU.m && void 0 !== UU.selectedSlotIndex
+           return Array.isArray(ss.slots) && ss.slots.length === As.o && void 0 !== ss.selectedSlotIndex
```

#### 1565. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11648` → after: `L11653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11653) · [Before (L11648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11648)

```diff
-         selectedSlotIndex: null !== (FU = uU.selectedSlotIndex) && void 0 !== FU ? FU : UU.selectedSlotIndex,
+         selectedSlotIndex: null !== (xs = ds.selectedSlotIndex) && void 0 !== xs ? xs : ss.selectedSlotIndex,
```

#### 1566. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11656` → after: `L11661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11661) · [Before (L11656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11656)

```diff
-         for (let UU = 0; UU < rU.m; UU++) {
+         for (let ss = 0; ss < As.o; ss++) {
```

#### 1567. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11659` → after: `L11664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11664) · [Before (L11659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11659)

```diff
-           if (aU) FU.setItemSlot(UU, aU.name, null !== (tU = aU.amount) && void 0 !== tU ? tU : 0, SK(aU.attributes));
+           if (Bs) xs.setItemSlot(ss, Bs.name, null !== (fs = Bs.amount) && void 0 !== fs ? fs : 0, cN(Bs.attributes));
```

#### 1568. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11662` → after: `L11667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11667) · [Before (L11662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11662)

```diff
-         FU.getSelectedSlotIndex() !== uU.selectedSlotIndex && (FU.setSelectedSlotIndex(uU.selectedSlotIndex), eU.h.ao("setSelectedInventorySlotI", uU.selectedSlotIndex))
+         xs.getSelectedSlotIndex() !== ds.selectedSlotIndex && (xs.setSelectedSlotIndex(ds.selectedSlotIndex), Fs.k.EE("setSelectedInventorySlotI", ds.selectedSlotIndex))
```

#### 1569. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11668` → after: `L11673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11673) · [Before (L11668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11668)

```diff
-       for (const FU of UU) uU[FU] = CN.d.get(FU);
+       for (const xs of ss) ds[xs] = pY.c.get(xs);
```

#### 1570. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11675` → after: `L11680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11680) · [Before (L11675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11675)

```diff
-       Object.keys(FU).length > 0 && CN.d.apply(FU)
+       Object.keys(xs).length > 0 && pY.c.apply(xs)
```

#### 1571. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11679` → after: `L11684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11684) · [Before (L11679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11679)

```diff
-       XK(dK.r, UU)
+       zN(GN.p, ss)
```

#### 1572. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11681` → after: `L11686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11686) · [Before (L11681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11681)

```diff
-     var fK = FU(40266);
+     var lN = xs(40133);
```

#### 1573. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11706` → after: `L11711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11711) · [Before (L11706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11706)

```diff
-         tU[gU] = TK(UU[gU], null !== (aU = uU[gU]) && void 0 !== aU ? aU : null, FU, {
+         fs[Gs] = IN(ss[Gs], null !== (Bs = ds[Gs]) && void 0 !== Bs ? Bs : null, xs, {
```

#### 1574. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11745` → after: `L11750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11750) · [Before (L11745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11745)

```diff
-         FU[aU] = YK(null !== (tU = UU[aU]) && void 0 !== tU ? tU : null, uU[aU])
+         xs[Bs] = nN(null !== (fs = ss[Bs]) && void 0 !== fs ? fs : null, ds[Bs])
```

#### 1575. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11759` → after: `L11764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11764) · [Before (L11759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11759)

```diff
-         effects: null !== (uU = UU.effects) && void 0 !== uU ? uU : {}
+         effects: null !== (ds = ss.effects) && void 0 !== ds ? ds : {}
```

#### 1576. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11772` → after: `L11777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11777) · [Before (L11772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11772)

```diff
-         effects: null !== (FU = uU.effects) && void 0 !== FU ? FU : UU.effects
+         effects: null !== (xs = ds.effects) && void 0 !== xs ? xs : ss.effects
```

#### 1577. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11792-L11794` → after: `L11797-L11799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11797-L11799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11797-L11799) · [Before (L11792-L11794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11792-L11794)

```diff
-       if (Rd.d.isCameraDetachedFromPlayer(UU)) return !1;
-       const uU = UU.Gy.getState(UU.pY, "cameraShake").frontFacing;
-       return 0 === UU.camera.GUU && !uU
+       if (mX.b.isCameraDetachedFromPlayer(ss)) return !1;
+       const ds = ss.uH.getState(ss.I5, "cameraShake").frontFacing;
+       return 0 === ss.camera.ejs && !ds
```

#### 1578. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11799` → after: `L11804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11804) · [Before (L11799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11799)

```diff
-       const tU = UU.Gy.kaU(UU.pY);
+       const fs = ss.uH.dBs(ss.I5);
```

#### 1579. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11807` → after: `L11812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11812) · [Before (L11807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11807)

```diff
-       const uU = UU.Gy.kaU(UU.pY);
+       const ds = ss.uH.dBs(ss.I5);
```

#### 1580. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11812-L11813` → after: `L11817-L11818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11817-L11818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11817-L11818) · [Before (L11812-L11813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11812-L11813)

```diff
-       const uU = UU.camera.mC(),
-         FU = UU.camera.VUU();
+       const ds = ss.camera.JR(),
+         xs = ss.camera.Yds();
```

#### 1581. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11822-L11826` → after: `L11827-L11831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11827-L11831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11827-L11831) · [Before (L11822-L11826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11822-L11826)

```diff
-     var nx = FU(41041),
-       Nx = FU(40253),
-       dx = FU(41039),
-       Ax = FU(40377);
-     const ox = rU.C * rU.C * rU.C;
+     var JK = xs(40965),
+       BK = xs(40122),
+       GK = xs(40958),
+       YK = xs(40248);
+     const XK = As.B * As.B * As.B;
```

#### 1582. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11847` → after: `L11852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11852) · [Before (L11847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11847)

```diff
-         const [UU, aU, gU] = (0, dx.l)(FU);
+         const [ss, Bs, Gs] = (0, GK.h)(xs);
```

#### 1583. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11850` → after: `L11855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11855) · [Before (L11850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11850)

```diff
-           rle: [...nx.encode(tU.NK)],
+           rle: [...JK.encode(fs.YN)],
```

#### 1584. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11860-L11861` → after: `L11865-L11866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11865-L11866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11865-L11866) · [Before (L11860-L11861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11860-L11861)

```diff
-           UU.set((0, dx.e)(FU.chunkX, FU.chunkY, FU.chunkZ), {
-             NK: xx(FU.rle),
+           ss.set((0, GK.b)(xs.chunkX, xs.chunkY, xs.chunkZ), {
+             YN: qK(xs.rle),
```

#### 1585. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11866` → after: `L11871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11871) · [Before (L11866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11866)

```diff
-           UU.delete((0, dx.e)(FU.chunkX, FU.chunkY, FU.chunkZ));
+           ss.delete((0, GK.b)(xs.chunkX, xs.chunkY, xs.chunkZ));
```

#### 1586. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11868` → after: `L11873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11873) · [Before (L11868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11868)

```diff
-         case "gb":
+         case "jV":
```

#### 1587. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11877` → after: `L11882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11882) · [Before (L11877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11877)

```diff
-       const [tU, aU, gU] = uU, pU = Math.floor(tU / rU.C), NU = Math.floor(aU / rU.C), dU = Math.floor(gU / rU.C), AU = (0, dx.e)(pU, NU, dU), oU = UU.get(AU);
+       const [fs, Bs, Gs] = ds, Ys = Math.floor(fs / As.B), rs = Math.floor(Bs / As.B), Es = Math.floor(Gs / As.B), qs = (0, GK.b)(Ys, rs, Es), Ns = ss.get(qs);
```

#### 1588. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11879-L11882` → after: `L11884-L11887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11884-L11887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11884-L11887) · [Before (L11879-L11882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11879-L11882)

```diff
-       const WU = nU.c.mod(tU, rU.C),
-         KU = nU.c.mod(aU, rU.C),
-         xU = nU.c.mod(gU, rU.C);
-       (0, dx.h)(oU.NK).set(WU, KU, xU, FU)
+       const Ks = Xs.e.mod(fs, As.B),
+         ws = Xs.e.mod(Bs, As.B),
+         Ls = Xs.e.mod(Gs, As.B);
+       (0, GK.e)(Ns.YN).set(Ks, ws, Ls, xs)
```

#### 1589. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11886` → after: `L11891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11891) · [Before (L11886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11886)

```diff
-       const [tU, aU, gU] = uU, pU = Math.floor(tU / rU.C), NU = Math.floor(aU / rU.C), dU = Math.floor(gU / rU.C), AU = UU.get((0, dx.e)(pU, NU, dU));
+       const [fs, Bs, Gs] = ds, Ys = Math.floor(fs / As.B), rs = Math.floor(Bs / As.B), Es = Math.floor(Gs / As.B), qs = ss.get((0, GK.b)(Ys, rs, Es));
```

#### 1590. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11888` → after: `L11893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11893) · [Before (L11888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11888)

```diff
-       const oU = [nU.c.mod(tU, rU.C), nU.c.mod(aU, rU.C), nU.c.mod(gU, rU.C)],
+       const Ns = [Xs.e.mod(fs, As.B), Xs.e.mod(Bs, As.B), Xs.e.mod(Gs, As.B)],
```

#### 1591. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11900-L11905` → after: `L11905-L11910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11905-L11910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11905-L11910) · [Before (L11900-L11905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11900-L11905)

```diff
-       for (const aU of uU.Gy.oV(uU.Gy.names.position)) FU.add(aU.GV);
-       for (const aU of uU.Gy.oV("itemState")) FU.add(aU.GV);
-       for (const aU of FU) KK(uU, aU) || (uU.Gy.deleteEntity(aU), (0, Ax.b)(String(aU)));
-       uU.tb[uU.pY] && (uU.tb[uU.pY] = {});
-       const tU = uU.Gy.BaU(uU.pY);
-       tU && (tU.planeEId = null), eU.h.ao(`otherEntitySettingsClientifiedEId|${uU.pY}|canSee`, !1), uU.Gy.raU(uU.pY).isAlive = !1
+       for (const Bs of ds.uH.F_(ds.uH.names.position)) xs.add(Bs.e_);
+       for (const Bs of ds.uH.F_("itemState")) xs.add(Bs.e_);
+       for (const Bs of xs) EN(ds, Bs) || (ds.uH.deleteEntity(Bs), (0, YK.c)(String(Bs)));
+       ds.sV[ds.I5] && (ds.sV[ds.I5] = {});
+       const fs = ds.uH.xBs(ds.I5);
+       fs && (fs.planeEId = null), Fs.k.EE(`otherEntitySettingsClientifiedEId|${ds.I5}|canSee`, !1), ds.uH.sBs(ds.I5).isAlive = !1
```

#### 1592. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11909` → after: `L11914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11914) · [Before (L11909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11909)

```diff
-       UU.fo.ugU(), UU.fo.EaU.empty(), UU.fo.FgU = !0;
+       ss.mE.VBs(), ss.mE.mJs.empty(), ss.mE.FBs = !0;
```

#### 1593. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11917-L11919` → after: `L11922-L11924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11922-L11924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11922-L11924) · [Before (L11917-L11919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11917-L11919)

```diff
-       UU.fo.tgU(uU * rU.C, FU * rU.C, tU * rU.C);
-       const pU = `${uU}|${FU}|${tU}|${UU.dtU}`,
-         nU = new Uint16Array(rU.C * rU.C * rU.C);
+       ss.mE.iBs(ds * As.B, xs * As.B, fs * As.B);
+       const Ys = `${ds}|${xs}|${fs}|${ss.Rfs}`,
+         Xs = new Uint16Array(As.B * As.B * As.B);
```

#### 1594. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11921-L11922` → after: `L11926-L11927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11926-L11927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11926-L11927) · [Before (L11921-L11922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11921-L11922)

```diff
-       const NU = (0, dx.h)(nU);
-       UU.fo.iJ(pU, NU, null), UU.bloxd.chunkAdded(uU, FU, tU, NU, Kx(gU))
+       const rs = (0, GK.e)(Xs);
+       ss.mE.PU(Ys, rs, null), ss.bloxd.chunkAdded(ds, xs, fs, rs, EK(Gs))
```

#### 1595. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11927-L11930` → after: `L11932-L11935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11932-L11935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11932-L11935) · [Before (L11927-L11930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11927-L11930)

```diff
-       for (const FU of Object.keys(UU.fo.ML.hash)) {
-         const tU = UU.fo.ML.hash[Number(FU)];
-         uU.set((0, dx.e)(tU.i, tU.j, tU.k), {
-           NK: new Uint16Array(tU.NK.data),
+       for (const xs of Object.keys(ss.mE.Ww.hash)) {
+         const fs = ss.mE.Ww.hash[Number(xs)];
+         ds.set((0, GK.b)(fs.i, fs.j, fs.k), {
+           YN: new Uint16Array(fs.YN.data),
```

#### 1596. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11936-L11938` → after: `L11941-L11943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11941-L11943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11941-L11943) · [Before (L11936-L11938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11936-L11938)

```diff
-     var Gx = FU(39814),
-       Px = FU(36719),
-       hx = FU(10960);
+     var pK = xs(39662),
+       uK = xs(36638),
+       gK = xs(10999);
```

#### 1597. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11941` → after: `L11946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11946) · [Before (L11941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11941)

```diff
-         this.client = UU, this.XW = uU, this.isRecording = !1, this.isClipping = !1, this.clippingWanted = !1, this.sessionAllowsClipping = !1, this.maxClipTicks = AK.e * xU.e.clientTicksPerSecond, this.windowStartChunks = new Map, this.state = {
+         this.client = ss, this.lq = ds, this.isRecording = !1, this.isClipping = !1, this.clippingWanted = !1, this.sessionAllowsClipping = !1, this.maxClipTicks = YN.e * Ls.e.clientTicksPerSecond, this.windowStartChunks = new Map, this.state = {
```

#### 1598. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11943` → after: `L11948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11948) · [Before (L11943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11943)

```diff
-             formatVersion: dK.f,
+             formatVersion: GN.e,
```

#### 1599. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11945` → after: `L11950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11950) · [Before (L11945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11945)

```diff
-             pb: xU.e.clientTicksPerSecond,
+             dV: Ls.e.clientTicksPerSecond,
```

#### 1600. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11969` → after: `L11974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11974) · [Before (L11969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11969)

```diff
-         }, this.pendingStructuralEvents = [], this.pendingEphemeralEvents = [], this.effectTracker = new fK.b;
+         }, this.pendingStructuralEvents = [], this.pendingEphemeralEvents = [], this.effectTracker = new lN.c;
```

#### 1601. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11973-L11974` → after: `L11978-L11979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11978-L11979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11978-L11979) · [Before (L11973-L11974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11973-L11974)

```diff
-         this.XW.on("Bo", FU);
-         const tU = eU.h.subscribe("EffectUpdate", (UU => {
+         this.lq.on("zE", xs);
+         const fs = Fs.k.subscribe("EffectUpdate", (ss => {
```

#### 1602. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11977` → after: `L11982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11982) · [Before (L11977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11977)

```diff
-               Xu: oK(UU.Xu)
+               Kj: XN(ss.Kj)
```

#### 1603. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11980-L11981` → after: `L11985-L11986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11985-L11986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11985-L11986) · [Before (L11980-L11981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11980-L11981)

```diff
-           aU = eU.h.subscribe("RemoveEffect", (UU => {
-             this.isCapturing() && this.effectTracker.handleRemove(oK(UU.Xu), UU.name)
+           Bs = Fs.k.subscribe("RemoveEffect", (ss => {
+             this.isCapturing() && this.effectTracker.handleRemove(XN(ss.Kj), ss.name)
```

#### 1604. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11984` → after: `L11989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11989) · [Before (L11984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11984)

```diff
-           this.XW.off("Bo", FU), eU.h.unsubscribe(tU), eU.h.unsubscribe(aU)
+           this.lq.off("zE", xs), Fs.k.unsubscribe(fs), Fs.k.unsubscribe(Bs)
```

#### 1605. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11986` → after: `L11991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11991) · [Before (L11986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11986)

```diff
-         const gU = Tp.d.get("clientEscMenuOptions");
+         const Gs = tB.c.get("clientEscMenuOptions");
```

#### 1606. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11991` → after: `L11996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L11996) · [Before (L11991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L11991)

```diff
-         const UU = CN.d.subscribe("canRecordReplays", (UU => {
+         const ss = pY.c.subscribe("canRecordReplays", (ss => {
```

#### 1607. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12009` → after: `L12014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12014) · [Before (L12009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12009)

```diff
-         return this.state.ticks.length / this.state.meta.pb
+         return this.state.ticks.length / this.state.meta.dV
```

#### 1608. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12015` → after: `L12020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12020) · [Before (L12015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12015)

```diff
-         this.maxClipTicks = nU.c.clamp(UU, AK.j, AK.i) * xU.e.clientTicksPerSecond, this.isClipping && this.maybeEvictClipWindow(), eU.h.ao("gameRecorder|clipSettingsChanged")
+         this.maxClipTicks = Xs.e.clamp(ss, YN.i, YN.g) * Ls.e.clientTicksPerSecond, this.isClipping && this.maybeEvictClipWindow(), Fs.k.EE("gameRecorder|clipSettingsChanged")
```

#### 1609. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12018` → after: `L12023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12023) · [Before (L12018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12018)

```diff
-         this.gameAllowsReplays() ? (0, Px.k)() ? this.isClipping ? 0 !== this.state.ticks.length ? (this.saveCapture(hx.b.clipSaved), this.beginCaptureSession()) : (0, hx.f)(hx.b.clipEmpty) : (0, hx.f)(hx.b.clippingNotOn) : (0, hx.f)(hx.b.appCantSave) : this.showReplaysDisabledMe … [truncated]
+         this.gameAllowsReplays() ? (0, uK.m)() ? this.isClipping ? 0 !== this.state.ticks.length ? (this.saveCapture(gK.c.clipSaved), this.beginCaptureSession()) : (0, gK.h)(gK.c.clipEmpty) : (0, gK.h)(gK.c.clippingNotOn) : (0, gK.h)(gK.c.appCantSave) : this.showReplaysDisabledMe … [truncated]
```

#### 1610. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12021` → after: `L12026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12026) · [Before (L12021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12021)

```diff
-         this.isClipping && (this.isClipping = !1, this.clearCaptureBuffers(), eU.h.ao("gameRecorder|setClipping", !1))
+         this.isClipping && (this.isClipping = !1, this.clearCaptureBuffers(), Fs.k.EE("gameRecorder|setClipping", !1))
```

#### 1611. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12043` → after: `L12048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12048) · [Before (L12043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12043)

```diff
-             Qa: uU,
+             xB: ds,
```

#### 1612. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12045` → after: `L12050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12050) · [Before (L12045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12045)

```diff
-             ra: tU
+             fB: fs
```

#### 1613. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12053` → after: `L12058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12058) · [Before (L12053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12053)

```diff
-             Mg: UU,
+             Ws: ss,
```

#### 1614. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12056` → after: `L12061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12061) · [Before (L12056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12056)

```diff
-             fg: EK(tU)
+             vs: eN(fs)
```

#### 1615. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12064-L12065` → after: `L12069-L12070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12069-L12070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12069-L12070) · [Before (L12064-L12065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12064-L12065)

```diff
-             yU: oK(UU),
-             cU: uU,
+             wJ: XN(ss),
+             LJ: ds,
```

#### 1616. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12067-L12068` → after: `L12072-L12073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12072-L12073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12072-L12073) · [Before (L12067-L12068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12067-L12068)

```diff
-             zU: tU,
-             JU: aU
+             VJ: fs,
+             FJ: Bs
```

#### 1617. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12076` → after: `L12081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12081) · [Before (L12076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12076)

```diff
-             wu: oK(UU),
+             Vf: XN(ss),
```

#### 1618. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12083` → after: `L12088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12088) · [Before (L12083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12083)

```diff
-           const aU = Kx(this.XW.bloxd.blockDataOwner.getSharedBlockArr(UU, uU, FU));
+           const Bs = EK(this.lq.bloxd.blockDataOwner.getSharedBlockArr(ss, ds, xs));
```

#### 1619. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12097` → after: `L12102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12102) · [Before (L12097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12097)

```diff
-           const gU = null === (tU = this.XW.fo.ML.XL(UU, uU, FU)) || void 0 === tU || null === (aU = tU.NK) || void 0 === aU ? void 0 : aU.data,
+           const Gs = null === (fs = this.lq.mE.Ww.Hw(ss, ds, xs)) || void 0 === fs || null === (Bs = fs.YN) || void 0 === Bs ? void 0 : Bs.data,
```

#### 1620. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12099` → after: `L12104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12104) · [Before (L12099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12099)

```diff
-             nU = Kx(this.XW.bloxd.blockDataOwner.getSharedBlockArr(UU, uU, FU));
+             Xs = EK(this.lq.bloxd.blockDataOwner.getSharedBlockArr(ss, ds, xs));
```

#### 1621. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12113-L12114` → after: `L12118-L12119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12118-L12119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12118-L12119) · [Before (L12113-L12114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12113-L12114)

```diff
-           const pU = Wx(null !== (gU = this.XW.bloxd.blockDataOwner.getSharedDataForBlock(UU, uU, FU)) && void 0 !== gU ? gU : null),
-             nU = this.XW.bloxd.getMetaInfo(tU).rootId !== this.XW.bloxd.getMetaInfo(aU).rootId ? null : Wx(pU);
+           const Ys = rK(null !== (Gs = this.lq.bloxd.blockDataOwner.getSharedDataForBlock(ss, ds, xs)) && void 0 !== Gs ? Gs : null),
+             Xs = this.lq.bloxd.getMetaInfo(fs).rootId !== this.lq.bloxd.getMetaInfo(Bs).rootId ? null : rK(Ys);
```

#### 1622. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12116` → after: `L12121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12121) · [Before (L12116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12116)

```diff
-             type: "gb",
+             type: "jV",
```

#### 1623. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12139` → after: `L12144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12144) · [Before (L12139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12139)

```diff
-         return null === tU || void 0 === tU ? null : Wx(null !== (aU = this.XW.bloxd.blockDataOwner.getSharedDataForBlock(UU, uU, FU, tU)) && void 0 !== aU ? aU : null)
+         return null === fs || void 0 === fs ? null : rK(null !== (Bs = this.lq.bloxd.blockDataOwner.getSharedDataForBlock(ss, ds, xs, fs)) && void 0 !== Bs ? Bs : null)
```

#### 1624. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12145-L12147` → after: `L12150-L12152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12150-L12152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12150-L12152) · [Before (L12145-L12147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12145-L12147)

```diff
-             Xu: oK(UU),
-             Ag: uU,
-             og: FU
+             Kj: XN(ss),
+             xx: ds,
+             Jx: xs
```

#### 1625. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12186` → after: `L12191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12191) · [Before (L12186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12186)

```diff
-             camera: px(this.XW),
+             camera: fK(this.lq),
```

#### 1626. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12203` → after: `L12208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12208) · [Before (L12203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12203)

```diff
-         return !0 === this.XW.xG.canRecordReplays
+         return !0 === this.lq.oR.canRecordReplays
```

#### 1627. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12206` → after: `L12211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12211) · [Before (L12206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12206)

```diff
-         (0, hx.f)(hx.b.disallowed)
+         (0, gK.h)(gK.c.disallowed)
```

#### 1628. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12212` → after: `L12217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12217) · [Before (L12212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12212)

```diff
-         this.isRecording = !1, this.clearCaptureBuffers(), eU.h.ao("gameRecorder|setRecording", !1), (0, hx.f)(hx.b.recordingTurnedOff)
+         this.isRecording = !1, this.clearCaptureBuffers(), Fs.k.EE("gameRecorder|setRecording", !1), (0, gK.h)(gK.c.recordingTurnedOff)
```

#### 1629. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12218` → after: `L12223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12223) · [Before (L12218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12218)

```diff
-         return this.clippingWanted && this.sessionAllowsClipping && this.gameAllowsReplays() && (0, Px.k)() && !this.isRecording && !this.isClipping && !this.client.isReplayMode() && !(0, Gx.b)() && !!this.client.getConnectionInfo()
+         return this.clippingWanted && this.sessionAllowsClipping && this.gameAllowsReplays() && (0, uK.m)() && !this.isRecording && !this.isClipping && !this.client.isReplayMode() && !(0, pK.b)() && !!this.client.getConnectionInfo()
```

#### 1630. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12238` → after: `L12243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12243) · [Before (L12238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12238)

```diff
-         (0, Px.k)() ? ((0, Nx.g)({
+         (0, uK.m)() ? ((0, BK.j)({
```

#### 1631. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12241` → after: `L12246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12246) · [Before (L12241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12241)

```diff
-         }), (0, hx.f)(UU)) : (0, hx.f)(hx.b.appCantSave)
+         }), (0, gK.h)(ss)) : (0, gK.h)(gK.c.appCantSave)
```

#### 1632. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12246-L12247` → after: `L12251-L12252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12251-L12252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12251-L12252) · [Before (L12246-L12247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12246-L12247)

```diff
-           tU = null !== (UU = null === FU || void 0 === FU ? void 0 : FU.gameNameWithVariation) && void 0 !== UU ? UU : "",
-           aU = null !== (uU = null === FU || void 0 === FU ? void 0 : FU.lobbyName) && void 0 !== uU ? uU : "";
+           fs = null !== (ss = null === xs || void 0 === xs ? void 0 : xs.gameNameWithVariation) && void 0 !== ss ? ss : "",
+           Bs = null !== (ds = null === xs || void 0 === xs ? void 0 : xs.lobbyName) && void 0 !== ds ? ds : "";
```

#### 1633. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12249` → after: `L12254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12254) · [Before (L12249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12249)

```diff
-           formatVersion: dK.f,
+           formatVersion: GN.e,
```

#### 1634. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12251` → after: `L12256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12256) · [Before (L12251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12251)

```diff
-           pb: xU.e.clientTicksPerSecond,
+           dV: Ls.e.clientTicksPerSecond,
```

#### 1635. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12255-L12260` → after: `L12260-L12265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12260-L12265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12260-L12265) · [Before (L12255-L12260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12255-L12260)

```diff
-           gameName: tU ? (0, nU.Yb)(tU) : "",
-           variation: tU ? (0, nU.Ub)(tU) : void 0,
-           lobbyType: (0, Gu.r)(aU),
-           localPlayerEntityId: oK(this.XW.pY),
-           serverPlayerEntityId: oK(this.XW.FY)
-         }, this.windowStartChunks = sx(this.XW)
+           gameName: fs ? (0, Xs.rc)(fs) : "",
+           variation: fs ? (0, Xs.mc)(fs) : void 0,
+           lobbyType: (0, Rj.q)(Bs),
+           localPlayerEntityId: XN(this.lq.I5),
+           serverPlayerEntityId: XN(this.lq.B5)
+         }, this.windowStartChunks = OK(this.lq)
```

#### 1636. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12263` → after: `L12268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12268) · [Before (L12263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12263)

```diff
-         this.isClipping || this.isRecording || (this.isClipping = !0, this.beginCaptureSession(), eU.h.ao("gameRecorder|setClipping", !0))
+         this.isClipping || this.isRecording || (this.isClipping = !0, this.beginCaptureSession(), Fs.k.EE("gameRecorder|setClipping", !0))
```

#### 1637. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12279` → after: `L12284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12284) · [Before (L12279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12279)

```diff
-         this.isRecording || ((0, Gx.b)() || this.client.isReplayMode() ? (0, hx.f)(hx.b.closeViewerFirst) : this.gameAllowsReplays() ? (0, Px.k)() ? (this.stopClippingBuffer(), this.isRecording = !0, this.beginCaptureSession(), (0, hx.f)(hx.b.recordingStarted), eU.h.ao("gameRecor … [truncated]
+         this.isRecording || ((0, pK.b)() || this.client.isReplayMode() ? (0, gK.h)(gK.c.closeViewerFirst) : this.gameAllowsReplays() ? (0, uK.m)() ? (this.stopClippingBuffer(), this.isRecording = !0, this.beginCaptureSession(), (0, gK.h)(gK.c.recordingStarted), Fs.k.EE("gameRecor … [truncated]
```

#### 1638. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12282` → after: `L12287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12287) · [Before (L12282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12282)

```diff
-         this.isRecording && (this.gameAllowsReplays() ? (this.recordTick(), this.isRecording = !1, this.effectTracker.clear(), this.saveCapture(hx.b.recordingStopped), this.clearCaptureBuffers(), eU.h.ao("gameRecorder|setRecording", !1), !1 !== (null === UU || void 0 === UU ? voi … [truncated]
+         this.isRecording && (this.gameAllowsReplays() ? (this.recordTick(), this.isRecording = !1, this.effectTracker.clear(), this.saveCapture(gK.c.recordingStopped), this.clearCaptureBuffers(), Fs.k.EE("gameRecorder|setRecording", !1), !1 !== (null === ss || void 0 === ss ? voi … [truncated]
```

#### 1639. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12285` → after: `L12290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12290) · [Before (L12285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12285)

```diff
-         return MK(dK.x)
+         return AN(GN.z)
```

#### 1640. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12290` → after: `L12295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12295) · [Before (L12290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12290)

```diff
-         const FU = TK(uU, this.lastFullData.uiElements, dK.x);
+         const xs = IN(ds, this.lastFullData.uiElements, GN.z);
```

#### 1641. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12294` → after: `L12299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12299) · [Before (L12294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12294)

```diff
-         const uU = MK(dK.v);
+         const ds = AN(GN.t);
```

#### 1642. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12296-L12297` → after: `L12301-L12302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12301-L12302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12301-L12302) · [Before (L12296-L12297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12296-L12297)

```diff
-         const FU = TK(uU, this.lastFullData.environment, dK.v);
-         return (0, nU.Hc)(FU) || (this.lastFullData.environment = wK(this.lastFullData.environment, FU)), FU
+         const xs = IN(ds, this.lastFullData.environment, GN.t);
+         return (0, Xs.bd)(xs) || (this.lastFullData.environment = PN(this.lastFullData.environment, xs)), xs
```

#### 1643. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12304` → after: `L12309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12309) · [Before (L12304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12304)

```diff
-           for (let tU = 0; tU < rU.m; tU++) FU.push(QK(UU, uU, tU));
+           for (let fs = 0; fs < As.o; fs++) xs.push(UN(ss, ds, fs));
```

#### 1644. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12309` → after: `L12314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12314) · [Before (L12309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12309)

```diff
-         }(this.XW);
+         }(this.lq);
```

#### 1645. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12313` → after: `L12318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12318) · [Before (L12313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12313)

```diff
-         return this.lastFullData.hotbar = kK(this.lastFullData.hotbar, FU), IK(FU) ? FU : void 0
+         return this.lastFullData.hotbar = ZN(this.lastFullData.hotbar, xs), yN(xs) ? xs : void 0
```

#### 1646. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12316` → after: `L12321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12321) · [Before (L12316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12316)

```diff
-         const uU = MK(dK.r);
+         const ds = AN(GN.p);
```

#### 1647. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12318-L12319` → after: `L12323-L12324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12323-L12324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12323-L12324) · [Before (L12318-L12319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12318-L12319)

```diff
-         const FU = TK(uU, this.lastFullData.playerHud, dK.r);
-         return this.lastFullData.playerHud = YK(this.lastFullData.playerHud, FU), (0, nU.Hc)(FU) ? void 0 : FU
+         const xs = IN(ds, this.lastFullData.playerHud, GN.p);
+         return this.lastFullData.playerHud = nN(this.lastFullData.playerHud, xs), (0, Xs.bd)(xs) ? void 0 : xs
```

#### 1648. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12322-L12323` → after: `L12327-L12328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12327-L12328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12327-L12328) · [Before (L12322-L12323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12322-L12323)

```diff
-         const uU = this.effectTracker.sample(this.state.ticks.length, this.state.meta.pb);
-         return UU ? (this.lastFullData.effects = uU, uU) : (0, fK.i)(uU, this.lastFullData.effects) ? void 0 : (this.lastFullData.effects = uU, uU)
+         const ds = this.effectTracker.sample(this.state.ticks.length, this.state.meta.dV);
+         return ss ? (this.lastFullData.effects = ds, ds) : (0, lN.l)(ds, this.lastFullData.effects) ? void 0 : (this.lastFullData.effects = ds, ds)
```

#### 1649. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12326` → after: `L12331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12331) · [Before (L12326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12326)

```diff
-         return this.sampleRecordedStates((() => this.client.iterateEntityIds()), (UU => JK(this.client, this.XW, UU)), this.lastFullData.entities, dK.j, UU, {
+         return this.sampleRecordedStates((() => this.client.iterateEntityIds()), (ss => WN(this.client, this.lq, ss)), this.lastFullData.entities, GN.j, ss, {
```

#### 1650. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12331` → after: `L12336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12336) · [Before (L12331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12331)

```diff
-         return this.sampleRecordedStates((() => this.client.iterateItemIds()), (UU => this.sampleItemSnapshot(UU)), this.lastFullData.items, dK.o, UU)
+         return this.sampleRecordedStates((() => this.client.iterateItemIds()), (ss => this.sampleItemSnapshot(ss)), this.lastFullData.items, GN.m, ss)
```

#### 1651. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12342` → after: `L12347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12347) · [Before (L12342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12342)

```diff
-             const uU = null !== (NU = FU[UU]) && void 0 !== NU ? NU : null,
+             const ds = null !== (rs = xs[ss]) && void 0 !== rs ? rs : null,
```

#### 1652. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12354` → after: `L12359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12359) · [Before (L12354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12354)

```diff
-         if (!tU) throw new Error(`Colyseus item not found for entity ${UU}`);
+         if (!fs) throw new Error(`Colyseus item not found for entity ${ss}`);
```

#### 1653. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12356` → after: `L12361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12361) · [Before (L12356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12356)

```diff
-           itemName: null !== (uU = null === (FU = oW.o[tU.id]) || void 0 === FU ? void 0 : FU.name) && void 0 !== uU ? uU : null,
+           itemName: null !== (ds = null === (xs = Xq.n[fs.id]) || void 0 === xs ? void 0 : xs.name) && void 0 !== ds ? ds : null,
```

#### 1654. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12364-L12365` → after: `L12369-L12370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12369-L12370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12369-L12370) · [Before (L12364-L12365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12364-L12365)

```diff
-     var yx = FU(40286),
-       cx = FU(41772);
+     var RK = xs(40159),
+       SK = xs(41704);
```

#### 1655. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12368` → after: `L12373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12373) · [Before (L12368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12368)

```diff
-       XK(dK.v, UU)
+       zN(GN.t, ss)
```

#### 1656. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12372` → after: `L12377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12377) · [Before (L12372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12372)

```diff
-       XK(dK.x, UU)
+       zN(GN.z, ss)
```

#### 1657. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12374-L12376` → after: `L12379-L12381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12379-L12381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12379-L12381) · [Before (L12374-L12376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12374-L12376)

```diff
-     var Sx = FU(708),
-       Zx = FU(42348),
-       jx = FU(42027);
+     var cK = xs(726),
+       HK = xs(42297),
+       vK = xs(41991);
```

#### 1658. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12384` → after: `L12389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12389) · [Before (L12384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12384)

```diff
-         pU && (0, nU.Hc)(gU) || (pU ? Bx(UU, uU, aU, pU, gU) : kx(UU, uU, aU, gU))
+         Ys && (0, Xs.bd)(Gs) || (Ys ? CK(ss, ds, Bs, Ys, Gs) : ZK(ss, ds, Bs, Gs))
```

#### 1659. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12395-L12398` → after: `L12400-L12403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12400-L12403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12400-L12403) · [Before (L12395-L12398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12395-L12398)

```diff
-         pU = (0, Zx.h)()[gU];
-       if (!pU) return void console.warn(`Replay: unknown entity type ${tU.type}`);
-       UU.iUU(FU, aU, new pU((0, HU.e)(), FU, tU.type));
-       const nU = uU.Gy.getState(FU, "meshRotation");
+         Ys = (0, HK.g)()[Gs];
+       if (!Ys) return void console.warn(`Replay: unknown entity type ${fs.type}`);
+       ss.ujs(xs, Bs, new Ys((0, Ms.d)(), xs, fs.type));
+       const Xs = ds.uH.getState(xs, "meshRotation");
```

#### 1660. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12409` → after: `L12414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12414) · [Before (L12409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12409)

```diff
-         pU = uU.Gy.getState(FU, "meshRotation");
+         Ys = ds.uH.getState(xs, "meshRotation");
```

#### 1661. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12413` → after: `L12418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12418) · [Before (L12413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12413)

```diff
-         null === (tU = (0, jx.d)(UU)) || void 0 === tU || tU(FU, {
+         null === (fs = (0, vK.c)(ss)) || void 0 === fs || fs(xs, {
```

#### 1662. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12419` → after: `L12424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12424) · [Before (L12419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12419)

```diff
-       const NU = uU.Gy.LaU(FU);
+       const rs = ds.uH.vJs(xs);
```

#### 1663. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12421-L12422` → after: `L12426-L12427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12426-L12427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12426-L12427) · [Before (L12421-L12422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12421-L12422)

```diff
-         UU.Gy.ZtU(uU, "smoothToServerPos") || UU.Gy.cV(uU, "smoothToServerPos");
-         const tU = UU.Gy.getState(uU, "smoothToServerPos");
+         ss.uH.tfs(ds, "smoothToServerPos") || ss.uH.R_(ds, "smoothToServerPos");
+         const fs = ss.uH.getState(ds, "smoothToServerPos");
```

#### 1664. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12427-L12429` → after: `L12432-L12434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12432-L12434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12432-L12434) · [Before (L12427-L12429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12427-L12429)

```diff
-         const tU = (0, kU.d)(uU);
-         eU.h.ao(`entityScale|${tU}`, FU);
-         const aU = (0, HU.e)().getLifeformType(tU);
+         const fs = (0, as.c)(ds);
+         Fs.k.EE(`entityScale|${fs}`, xs);
+         const Bs = (0, Ms.d)().getLifeformType(fs);
```

#### 1665. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12434-L12435` → after: `L12439-L12440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12439-L12440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12439-L12440) · [Before (L12434-L12435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12434-L12435)

```diff
-         } = (0, iW.g)(FU, aU);
-         UU.Gy.YaU(tU, gU, pU, gU)
+         } = (0, iq.i)(xs, Bs);
+         ss.uH.NBs(fs, Gs, Ys, Gs)
```

#### 1666. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12437` → after: `L12442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12442) · [Before (L12437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12437)

```diff
-         const tU = UU.Gy.getState(uU, "meshRotation");
+         const fs = ss.uH.getState(ds, "meshRotation");
```

#### 1667. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12439-L12442` → after: `L12444-L12447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12444-L12447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12444-L12447) · [Before (L12439-L12442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12439-L12442)

```diff
-         for (const aU of (0, HU.e)().getFollowingEntities(uU)) {
-           const uU = UU.Gy.getState(aU, "meshRotation"),
-             tU = UU.Gy.DaU(aU);
-           uU && tU.UgU && (uU.baseRenderRotation[1] = FU)
+         for (const Bs of (0, Ms.d)().getFollowingEntities(ds)) {
+           const ds = ss.uH.getState(Bs, "meshRotation"),
+             fs = ss.uH.wBs(Bs);
+           ds && fs.LBs && (ds.baseRenderRotation[1] = xs)
```

#### 1668. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12445` → after: `L12450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12450) · [Before (L12445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12445)

```diff
-         for (const FU of Sx.c) {
+         for (const xs of cK.d) {
```

#### 1669. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12447` → after: `L12452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12452) · [Before (L12447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12447)

```diff
-           tU ? (0, JU.B)(UU, FU, tU.itemName, tU.enchantmentTier) : (0, JU.B)(UU, FU, null, null)
+           fs ? (0, Us.v)(ss, xs, fs.itemName, fs.enchantmentTier) : (0, Us.v)(ss, xs, null, null)
```

#### 1670. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12449-L12452` → after: `L12454-L12457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12454-L12457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12454-L12457) · [Before (L12449-L12452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12449-L12452)

```diff
-       }(FU, tU.armour), "tb" in aU && function(UU, uU, FU) {
-         (0, rN.h)(uU);
-         const tU = UU.tb[UU.pY][uU];
-         for (const aU of dK.w)
+       }(xs, fs.armour), "sV" in Bs && function(ss, ds, xs) {
+         (0, zY.g)(ds);
+         const fs = ss.sV[ss.I5][ds];
+         for (const Bs of GN.x)
```

#### 1671. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12456-L12458` → after: `L12461-L12463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12461-L12463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12461-L12463) · [Before (L12456-L12458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12456-L12458)

```diff
-             (0, rN.e)(uU, aU, UU)
-           } else aU in tU && (0, rN.e)(uU, aU, void 0)
-       }(uU, FU, tU.tb), ("ridingVehicleEId" in aU || "followingEId" in aU || "followingOffset" in aU || "shouldMatchFollowingEntityRotation" in aU) && (gU.followingEId ? fx(uU, FU, gU) : fx(uU, FU, {
+             (0, zY.c)(ds, Bs, ss)
+           } else Bs in fs && (0, zY.c)(ds, Bs, void 0)
+       }(ds, xs, fs.sV), ("ridingVehicleEId" in Bs || "followingEId" in Bs || "followingOffset" in Bs || "shouldMatchFollowingEntityRotation" in Bs) && (Gs.followingEId ? lK(ds, xs, Gs) : lK(ds, xs, {
```

#### 1672. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12467` → after: `L12472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12472) · [Before (L12467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12467)

```diff
-           heldAttachments: () => (0, BU.d)(uU).getAttachments((0, kU.f)(uU, FU)),
+           heldAttachments: () => (0, ls.c)(ds).getAttachments((0, as.j)(ds, xs)),
```

#### 1673. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12469` → after: `L12474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12474) · [Before (L12469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12469)

```diff
-             (0, Ax.c)(uU, UU)
+             (0, YK.d)(ds, ss)
```

#### 1674. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12475` → after: `L12480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12480) · [Before (L12475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12475)

```diff
-         for (const [UU, uU] of Object.entries(null !== (dU = aU.playerCustomisations) && void 0 !== dU ? dU : {})) {
+         for (const [ss, ds] of Object.entries(null !== (Es = Bs.playerCustomisations) && void 0 !== Es ? Es : {})) {
```

#### 1675. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12477-L12480` → after: `L12482-L12485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12482-L12485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12482-L12485) · [Before (L12477-L12480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12477-L12480)

```diff
-           (0, JU.F)({
-             PU: FU,
-             hU: UU,
-             EU: uU
+           (0, Us.x)({
+             Oj: xs,
+             pj: ss,
+             uj: ds
```

#### 1676. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12483` → after: `L12488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12488) · [Before (L12483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12483)

```diff
-         eU.h.ao("replayPlayerCosmeticsApplied")
+         Fs.k.EE("replayPlayerCosmeticsApplied")
```

#### 1677. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12507` → after: `L12512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12512) · [Before (L12507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12507)

```diff
-         ridingVehicleEId: null !== (uU = UU.ridingVehicleEId) && void 0 !== uU ? uU : null,
+         ridingVehicleEId: null !== (ds = ss.ridingVehicleEId) && void 0 !== ds ? ds : null,
```

#### 1678. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12514` → after: `L12519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12519) · [Before (L12514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12514)

```diff
-       for (const tU of ["variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "leaderboardTop", "meshKind", "meshOpts"])(0, rU.Q)(UU[tU]) || (FU[tU] = UU[tU]);
+       for (const fs of ["variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "leaderboardTop", "meshKind", "meshOpts"])(0, As.P)(ss[fs]) || (xs[fs] = ss[fs]);
```

#### 1679. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12520` → after: `L12525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12525) · [Before (L12520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12520)

```diff
-         gU = UU.Gy.getState(uU, "meshRotation");
+         Gs = ss.uH.getState(ds, "meshRotation");
```

#### 1680. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12522-L12525` → after: `L12527-L12530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12527-L12530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12527-L12530) · [Before (L12522-L12525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12522-L12525)

```diff
-       for (const pU of (0, HU.e)().getFollowingEntities(uU)) {
-         const uU = UU.Gy.getState(pU, "meshRotation"),
-           FU = UU.Gy.DaU(pU);
-         uU && FU.UgU && (uU.serverSetRotation[aU] = tU)
+       for (const Ys of (0, Ms.d)().getFollowingEntities(ds)) {
+         const ds = ss.uH.getState(Ys, "meshRotation"),
+           xs = ss.uH.wBs(Ys);
+         ds && xs.LBs && (ds.serverSetRotation[Bs] = fs)
```

#### 1681. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12532-L12535` → after: `L12537-L12540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12537-L12540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12537-L12540) · [Before (L12532-L12535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12532-L12535)

```diff
-         if (UU.Gy.ZtU(uU, "smoothToServerPos") || UU.Gy.cV(uU, "smoothToServerPos"), UU.Gy.ZtU(uU, UU.Gy.names.Wy)) {
-           const FU = UU.Gy.sUU(uU).position,
-             tU = UU.Gy.getState(uU, "smoothToServerPos");
-           (0, NN.setServerPosition)(tU, FU[0], FU[1], FU[2]), UU.Gy.JV(uU, UU.Gy.names.Wy)
+         if (ss.uH.tfs(ds, "smoothToServerPos") || ss.uH.R_(ds, "smoothToServerPos"), ss.uH.tfs(ds, ss.uH.names.iH)) {
+           const xs = ss.uH.gjs(ds).position,
+             fs = ss.uH.getState(ds, "smoothToServerPos");
+           (0, rY.setServerPosition)(fs, xs[0], xs[1], xs[2]), ss.uH.S_(ds, ss.uH.names.iH)
```

#### 1682. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12541-L12542` → after: `L12546-L12547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12546-L12547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12546-L12547) · [Before (L12541-L12542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12541-L12542)

```diff
-       UU.Gy.JV(uU, "smoothToServerPos"), UU.Gy.JV(uU, UU.Gy.names.Wy), UU.Gy.cV(uU, UU.Gy.names.Wy, {
-         Qx: (0, kU.d)(FU.followingEId),
+       ss.uH.S_(ds, "smoothToServerPos"), ss.uH.S_(ds, ss.uH.names.iH), ss.uH.R_(ds, ss.uH.names.iH, {
+         SK: (0, as.c)(xs.followingEId),
```

#### 1683. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12544-L12547` → after: `L12549-L12552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12549-L12552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12549-L12552) · [Before (L12544-L12547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12544-L12547)

```diff
-         UgU: gU,
-         agU: !0,
-         ggU: (UU, uU) => {
-           qU().copy(UU, aU), FU.ridingVehicleEId === FU.followingEId && qU().ye(UU, UU, qU().ZERO, (0, HU.e)().getEntityHeading(FU.followingEId, uU))
+         LBs: Gs,
+         OBs: !0,
+         pBs: (ss, ds) => {
+           Os().copy(ss, Bs), xs.ridingVehicleEId === xs.followingEId && Os().NL(ss, ss, Os().ZERO, (0, Ms.d)().getEntityHeading(xs.followingEId, ds))
```

#### 1684. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12551-L12552` → after: `L12556-L12557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12556-L12557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12556-L12557) · [Before (L12551-L12552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12551-L12552)

```diff
-     var lx = FU(40453),
-       Ox = FU(42363);
+     var oK = xs(40330),
+       mK = xs(42325);
```

#### 1685. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12564` → after: `L12569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12569) · [Before (L12564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12564)

```diff
-         case "gb": {
+         case "jV": {
```

#### 1686. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12566` → after: `L12571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12571) · [Before (L12566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12566)

```diff
-           (0, HU.e)().setBlockNoMulti(UU, FU, tU, uU.toBlockId, !0), Yx(uU.pos, uU.toBlockData);
+           (0, Ms.d)().setBlockNoMulti(ss, xs, fs, ds.toBlockId, !0), nK(ds.pos, ds.toBlockData);
```

#### 1687. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12576` → after: `L12581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12581) · [Before (L12576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12576)

```diff
-           UU.fo.pgU(uU.chunkX * rU.C, uU.chunkY * rU.C, uU.chunkZ * rU.C), UU.bloxd.removingChunk(uU.chunkX, uU.chunkY, uU.chunkZ, !1)
+           ss.mE.uBs(ds.chunkX * As.B, ds.chunkY * As.B, ds.chunkZ * As.B), ss.bloxd.removingChunk(ds.chunkX, ds.chunkY, ds.chunkZ, !1)
```

#### 1688. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12582` → after: `L12587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12587) · [Before (L12582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12582)

```diff
-         case "gb": {
+         case "jV": {
```

#### 1689. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12584` → after: `L12589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12589) · [Before (L12584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12584)

```diff
-           (0, HU.e)().setBlockNoMulti(UU, FU, tU, uU.fromBlockId, !0), Yx(uU.pos, uU.fromBlockData);
+           (0, Ms.d)().setBlockNoMulti(ss, xs, fs, ds.fromBlockId, !0), nK(ds.pos, ds.fromBlockData);
```

#### 1690. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12591` → after: `L12596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12596) · [Before (L12591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12591)

```diff
-           UU.fo.pgU(uU.chunkX * rU.C, uU.chunkY * rU.C, uU.chunkZ * rU.C), UU.bloxd.removingChunk(uU.chunkX, uU.chunkY, uU.chunkZ, !1);
+           ss.mE.uBs(ds.chunkX * As.B, ds.chunkY * As.B, ds.chunkZ * As.B), ss.bloxd.removingChunk(ds.chunkX, ds.chunkY, ds.chunkZ, !1);
```

#### 1691. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12599-L12600` → after: `L12604-L12605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12604-L12605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12604-L12605) · [Before (L12599-L12600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12599-L12600)

```diff
-       const [FU, tU, aU] = UU, gU = (0, HU.e)();
-       gU.blockDataOwner.setBlockData(FU, tU, aU, null === uU ? void 0 : Wx(uU)), gU.blockAdded(FU, tU, aU, gU.ZC(FU, tU, aU))
+       const [xs, fs, Bs] = ss, Gs = (0, Ms.d)();
+       Gs.blockDataOwner.setBlockData(xs, fs, Bs, null === ds ? void 0 : rK(ds)), Gs.blockAdded(xs, fs, Bs, Gs.kF(xs, fs, Bs))
```

#### 1692. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12608-L12612` → after: `L12613-L12617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12613-L12617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12613-L12617) · [Before (L12608-L12612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12608-L12612)

```diff
-             Og: UU,
-             Tg: tU,
-             lg: aU
-           } = null !== (FU = uU.fg) && void 0 !== FU ? FU : {};
-           ZN.d.play((0, mW.f)(uU.Mg), uU.volume, aU, UU, tU).rate(uU.rate);
+             Ts: ss,
+             ys: fs,
+             Us: Bs
+           } = null !== (xs = ds.vs) && void 0 !== xs ? xs : {};
+           yY.b.play((0, kq.e)(ds.Ws), ds.volume, Bs, ss, fs).rate(ds.rate);
```

#### 1693. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12616-L12620` → after: `L12621-L12625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12621-L12625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12621-L12625) · [Before (L12616-L12620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12616-L12620)

```diff
-           const FU = (0, kU.d)(uU.yU),
-             tU = UU.Gy.getState(FU, "animator");
-           if (uU.cU === lx.d.Custom) return void(0, Ox.b)((0, BU.d)(UU).animations, FU, uU.animationScript, uU.zU, uU.JU);
-           if (null === uU.animationScript) return null === tU || void 0 === tU || tU.stopAnimation(uU.cU), void(FU === UU.pY && uU.cU === lx.d.Emote && (0, HU.e)().client.cameraController.endTemporaryThirdPerson());
-           null === tU || void 0 === tU || tU.startAnimation(uU.animationScript, uU.cU, uU.zU, uU.JU);
+           const xs = (0, as.c)(ds.wJ),
+             fs = ss.uH.getState(xs, "animator");
+           if (ds.LJ === oK.f.Custom) return void(0, mK.c)((0, ls.c)(ss).animations, xs, ds.animationScript, ds.VJ, ds.FJ);
+           if (null === ds.animationScript) return null === fs || void 0 === fs || fs.stopAnimation(ds.LJ), void(xs === ss.I5 && ds.LJ === oK.f.Emote && (0, Ms.d)().client.cameraController.endTemporaryThirdPerson());
+           null === fs || void 0 === fs || fs.startAnimation(ds.animationScript, ds.LJ, ds.VJ, ds.FJ);
```

#### 1694. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12624` → after: `L12629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12629) · [Before (L12624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12624)

```diff
-           eU.h.ao(`bulletShot|${uU.wu}`, {
+           Fs.k.EE(`bulletShot|${ds.Vf}`, {
```

#### 1695. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12629-L12632` → after: `L12634-L12637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12634-L12637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12634-L12637) · [Before (L12629-L12632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12629-L12632)

```diff
-           eU.h.ao("lifeformHealthChanged", {
-             eId: uU.Xu,
-             Ag: uU.Ag,
-             og: uU.og
+           Fs.k.EE("lifeformHealthChanged", {
+             eId: ds.Kj,
+             xx: ds.xx,
+             Jx: ds.Jx
```

#### 1696. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12636` → after: `L12641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12641) · [Before (L12636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12636)

```diff
-           (0, SU.r)(UU, uU.opts);
+           (0, Ts.s)(ss, ds.opts);
```

#### 1697. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12639` → after: `L12644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12644) · [Before (L12639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12639)

```diff
-           eU.h.ao("forceFlyingMiddleMessage", {
+           Fs.k.EE("forceFlyingMiddleMessage", {
```

#### 1698. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12641` → after: `L12646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12646) · [Before (L12641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12641)

```diff
-             Qa: uU.Qa,
+             xB: ds.xB,
```

#### 1699. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12643` → after: `L12648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12648) · [Before (L12643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12643)

```diff
-             ra: uU.ra
+             fB: ds.fB
```

#### 1700. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12647-L12649` → after: `L12652-L12654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12652-L12654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12652-L12654) · [Before (L12647-L12649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12647-L12649)

```diff
-           eU.h.ao("playerKilled", {
-             deadEId: (0, kU.d)(uU.deadEId),
-             killerEId: (0, kU.d)(uU.killerEId),
+           Fs.k.EE("playerKilled", {
+             deadEId: (0, as.c)(ds.deadEId),
+             killerEId: (0, as.c)(ds.killerEId),
```

#### 1701. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12655-L12657` → after: `L12660-L12662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12660-L12662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12660-L12662) · [Before (L12655-L12657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12655-L12657)

```diff
-           eU.h.ao("customKillfeed", {
-             killer: Fx(uU.killer, kU.d),
-             victim: Fx(uU.victim, kU.d),
+           Fs.k.EE("customKillfeed", {
+             killer: sK(ds.killer, as.c),
+             victim: sK(ds.victim, as.c),
```

#### 1702. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12675` → after: `L12680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12680) · [Before (L12675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12675)

```diff
-         const FU = (0, Ta.b)(UU, uU);
+         const xs = (0, hf.d)(ss, ds);
```

#### 1703. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12677` → after: `L12682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12682) · [Before (L12677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12677)

```diff
-       }((0, Bd.q)(tU.Ko, aU.Ko, FU), (0, Bd.q)(tU.maU, aU.maU, FU))
+       }((0, aX.o)(fs.LE, Bs.LE, xs), (0, aX.o)(fs.EBs, Bs.EBs, xs))
```

#### 1704. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12682-L12683` → after: `L12687-L12688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12687-L12688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12687-L12688) · [Before (L12682-L12683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12682-L12683)

```diff
-       const FU = [...UU].sort(((UU, uU) => UU.Bo - uU.Bo));
-       if (uU <= FU[0].Bo) return {
+       const xs = [...ss].sort(((ss, ds) => ss.zE - ds.zE));
+       if (ds <= xs[0].zE) return {
```

#### 1705. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12688` → after: `L12693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12693) · [Before (L12688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12688)

```diff
-       if (uU >= tU.Bo) return {
+       if (ds >= fs.zE) return {
```

#### 1706. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12695-L12698` → after: `L12700-L12703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12700-L12703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12700-L12703) · [Before (L12695-L12698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12695-L12698)

```diff
-         if (uU >= UU.Bo && uU <= tU.Bo) {
-           const FU = tU.Bo - UU.Bo,
-             aU = 0 === FU ? 0 : (uU - UU.Bo) / FU,
-             gU = (0, yx.l)(aU, UU.easing);
+         if (ds >= ss.zE && ds <= fs.zE) {
+           const xs = fs.zE - ss.zE,
+             Bs = 0 === xs ? 0 : (ds - ss.zE) / xs,
+             Gs = (0, RK.n)(Bs, ss.easing);
```

#### 1707. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12719-L12720` → after: `L12724-L12725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12724-L12725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12724-L12725) · [Before (L12719-L12720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12719-L12720)

```diff
-       const FU = UU.filter((UU => UU.Bo !== uU.Bo));
-       return FU.push(uU), FU.sort(((UU, uU) => UU.Bo - uU.Bo)), FU
+       const xs = ss.filter((ss => ss.zE !== ds.zE));
+       return xs.push(ds), xs.sort(((ss, ds) => ss.zE - ds.zE)), xs
```

#### 1708. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12728` → after: `L12733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12733) · [Before (L12728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12728)

```diff
-         gU && (0, nU.Hc)(aU) || (gU ? AL(UU, tU, gU, aU) : dL(UU, tU, aU))
+         Gs && (0, Xs.bd)(Bs) || (Gs ? Yw(ss, fs, Gs, Bs) : Gw(ss, fs, Bs))
```

#### 1709. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12743-L12744` → after: `L12748-L12749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12748-L12749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12748-L12749) · [Before (L12743-L12744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12743-L12744)

```diff
-       const FU = null === UU || void 0 === UU || null === (uU = oW.o[UU]) || void 0 === uU ? void 0 : uU.id;
-       return void 0 !== FU ? FU : (nL.has(UU) || (nL.add(UU), console.warn(`Replay: no item named ${UU}, so it is left out`)), null)
+       const xs = null === ss || void 0 === ss || null === (ds = Xq.n[ss]) || void 0 === ds ? void 0 : ds.id;
+       return void 0 !== xs ? xs : (Jw.has(ss) || (Jw.add(ss), console.warn(`Replay: no item named ${ss}, so it is left out`)), null)
```

#### 1710. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12749` → after: `L12754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12754) · [Before (L12749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12749)

```diff
-       null !== tU && ((0, eN.i)(UU, uU, FU.position, tU, {
+       null !== fs && ((0, FY.l)(ss, ds, xs.position, fs, {
```

#### 1711. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12758` → after: `L12763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12763) · [Before (L12758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12758)

```diff
-       UU.Gy.ZtU(uU, "itemState") ? oL(UU, uU, aU, tU) : dL(UU, uU, aU)
+       ss.uH.tfs(ds, "itemState") ? Xw(ss, ds, Bs, fs) : Gw(ss, ds, Bs)
```

#### 1712. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12762-L12764` → after: `L12767-L12769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12767-L12769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12767-L12769) · [Before (L12762-L12764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12762-L12764)

```diff
-       if (!UU.Gy.ZtU(uU, "itemState")) return;
-       if (ux(tU, "position") && UU.Gy.ZtU(uU, "smoothToServerPos")) {
-         const tU = UU.Gy.getState(uU, "smoothToServerPos");
+       if (!ss.uH.tfs(ds, "itemState")) return;
+       if (DN(fs, "position") && ss.uH.tfs(ds, "smoothToServerPos")) {
+         const fs = ss.uH.getState(ds, "smoothToServerPos");
```

#### 1713. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12767` → after: `L12772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12772) · [Before (L12767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12767)

```diff
-       const aU = UU.Gy.getState(uU, "itemState"),
+       const Bs = ss.uH.getState(ds, "itemState"),
```

#### 1714. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12773` → after: `L12778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12778) · [Before (L12773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12773)

```diff
-       UU.Gy.ZtU(uU, "itemState") && UU.Gy.deleteEntity(uU)
+       ss.uH.tfs(ds, "itemState") && ss.uH.deleteEntity(ds)
```

#### 1715. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12777-L12778` → after: `L12782-L12783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12782-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12782-L12783) · [Before (L12777-L12778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12777-L12778)

```diff
-       return UU.filter((UU => UU.Bo >= uU && UU.Bo <= FU)).map((UU => ({
-         Bo: UU.Bo - uU,
+       return ss.filter((ss => ss.zE >= ds && ss.zE <= xs)).map((ss => ({
+         zE: ss.zE - ds,
```

#### 1716. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12784-L12787` → after: `L12789-L12792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12789-L12792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12789-L12792) · [Before (L12784-L12787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12784-L12787)

```diff
-     var xL = FU(40251),
-       LL = FU(40300),
-       eL = FU(36915),
-       bL = FU(42634);
+     var qw = xs(40116),
+       Nw = xs(40167),
+       Kw = xs(36859),
+       ww = xs(42584);
```

#### 1717. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12791` → after: `L12796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12796) · [Before (L12791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12791)

```diff
-       const tU = null === (UU = (0, HU.e)().client) || void 0 === UU ? void 0 : UU.gameReplayer,
+       const fs = null === (ss = (0, Ms.d)().client) || void 0 === ss ? void 0 : ss.gameReplayer,
```

#### 1718. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12794-L12795` → after: `L12799-L12800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12799-L12800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12799-L12800) · [Before (L12794-L12795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12794-L12795)

```diff
-         pb: aU.meta.pb,
-         playbackMarkInTick: null !== (uU = null === (FU = tU.getPlaybackMark()) || void 0 === FU ? void 0 : FU.inTick) && void 0 !== uU ? uU : null,
+         dV: Bs.meta.dV,
+         playbackMarkInTick: null !== (ds = null === (xs = fs.getPlaybackMark()) || void 0 === xs ? void 0 : xs.inTick) && void 0 !== ds ? ds : null,
```

#### 1719. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12812` → after: `L12817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12817) · [Before (L12812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12812)

```diff
-           const uU = eU.h.subscribe("replayViewer|uiRefresh", UU);
+           const ds = Fs.k.subscribe("replayViewer|uiRefresh", ss);
```

#### 1720. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12814` → after: `L12819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12819) · [Before (L12814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12814)

```diff
-             eU.h.unsubscribe(uU)
+             Fs.k.unsubscribe(ds)
```

#### 1721. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12817` → after: `L12822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12822) · [Before (L12817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12817)

```diff
-         canvas: () => (0, HU.i)().container.canvas,
+         canvas: () => (0, Ms.e)().container.canvas,
```

#### 1722. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12819` → after: `L12824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12824) · [Before (L12819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12819)

```diff
-           eU.h.ao("replayViewer|requested", "close")
+           Fs.k.EE("replayViewer|requested", "close")
```

#### 1723. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12822` → after: `L12827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12827) · [Before (L12822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12822)

```diff
-           eU.h.ao("replayViewer|requested", "open"), eU.h.ao("replayViewer|uiRefresh")
+           Fs.k.EE("replayViewer|requested", "open"), Fs.k.EE("replayViewer|uiRefresh")
```

#### 1724. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12826` → after: `L12831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12831) · [Before (L12826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12826)

```diff
-           null === (UU = (0, HU.e)().client) || void 0 === UU || null === (uU = UU.freeCameraController) || void 0 === uU || uU.clearMovementInputs()
+           null === (ss = (0, Ms.d)().client) || void 0 === ss || null === (ds = ss.freeCameraController) || void 0 === ds || ds.clearMovementInputs()
```

#### 1725. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12832` → after: `L12837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12837) · [Before (L12832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12832)

```diff
-         this.client = UU, this.XW = uU, this.recording = null, this.fileHandle = null, this.fileName = null, this.hasUnsavedChanges = !1, this.suggestSaveAs = !1, this.cameraMode = "recording", this.lastFullData = {
+         this.client = ss, this.lq = ds, this.recording = null, this.fileHandle = null, this.fileName = null, this.hasUnsavedChanges = !1, this.suggestSaveAs = !1, this.cameraMode = "recording", this.lastFullData = {
```

#### 1726. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12842` → after: `L12847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12847) · [Before (L12842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12842)

```diff
-             this.rC()
+             this.jR()
```

#### 1727. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12847-L12848` → after: `L12852-L12853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12852-L12853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12852-L12853) · [Before (L12847-L12848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12847-L12848)

```diff
-         this.XW.on("Bo", FU), this.XW.on("afterInputs", tU), (0, IU.onGameResetOnce)((() => {
-           this.XW.off("Bo", FU), this.XW.off("afterInputs", tU)
+         this.lq.on("zE", xs), this.lq.on("afterInputs", fs), (0, zs.onGameResetOnce)((() => {
+           this.lq.off("zE", xs), this.lq.off("afterInputs", fs)
```

#### 1728. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12859` → after: `L12864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12864) · [Before (L12859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12859)

```diff
-         return null !== (UU = null === (uU = this.recording) || void 0 === uU ? void 0 : uU.ticks.length) && void 0 !== UU ? UU : 0
+         return null !== (ss = null === (ds = this.recording) || void 0 === ds ? void 0 : ds.ticks.length) && void 0 !== ss ? ss : 0
```

#### 1729. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12868` → after: `L12873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12873) · [Before (L12868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12868)

```diff
-         this.playbackSpeed = UU, eU.h.ao("replayViewer|uiRefresh")
+         this.playbackSpeed = ss, Fs.k.EE("replayViewer|uiRefresh")
```

#### 1730. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12889` → after: `L12894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12894) · [Before (L12889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12889)

```diff
-         this.fileHandle = FU, this.fileName = null !== (UU = null !== (uU = null === FU || void 0 === FU ? void 0 : FU.name) && void 0 !== uU ? uU : tU) && void 0 !== UU ? UU : this.fileName, this.hasUnsavedChanges = !1, this.suggestSaveAs = !1, eU.h.ao("replayViewer|uiRefresh")
+         this.fileHandle = xs, this.fileName = null !== (ss = null !== (ds = null === xs || void 0 === xs ? void 0 : xs.name) && void 0 !== ds ? ds : fs) && void 0 !== ss ? ss : this.fileName, this.hasUnsavedChanges = !1, this.suggestSaveAs = !1, Fs.k.EE("replayViewer|uiRefresh")
```

#### 1731. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12893` → after: `L12898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12898) · [Before (L12893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12893)

```diff
-         return null !== (UU = null === (uU = this.recording) || void 0 === uU ? void 0 : uU.editState.playbackMark) && void 0 !== UU ? UU : null
+         return null !== (ss = null === (ds = this.recording) || void 0 === ds ? void 0 : ds.editState.playbackMark) && void 0 !== ss ? ss : null
```

#### 1732. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12918` → after: `L12923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12923) · [Before (L12918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12918)

```diff
-           eU.h.ao("replayViewer|uiRefresh")
+           Fs.k.EE("replayViewer|uiRefresh")
```

#### 1733. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12925` → after: `L12930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12930) · [Before (L12925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12925)

```diff
-         this.recording && UU !== this.cameraMode && ("freecam" === UU ? this.client.freeCameraController.QG(!0) : this.client.freeCameraController.isEnabled() && this.client.freeCameraController.QG(!1), this.cameraMode = UU, this.resolveAndApplyCamera(this.getLastAppliedTickIndex … [truncated]
+         this.recording && ss !== this.cameraMode && ("freecam" === ss ? this.client.freeCameraController.dW(!0) : this.client.freeCameraController.isEnabled() && this.client.freeCameraController.dW(!1), this.cameraMode = ss, this.resolveAndApplyCamera(this.getLastAppliedTickIndex … [truncated]
```

#### 1734. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12933` → after: `L12938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12938) · [Before (L12933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12933)

```diff
-           } = px(this.XW);
+           } = fK(this.lq);
```

#### 1735. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12935` → after: `L12940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12940) · [Before (L12935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12935)

```diff
-           Bo: UU,
+           zE: ss,
```

#### 1736. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12938` → after: `L12943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12943) · [Before (L12938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12938)

```diff
-           easing: yx.h
+           easing: RK.l
```

#### 1737. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12947-L12948` → after: `L12952-L12953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12952-L12953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12952-L12953) · [Before (L12947-L12948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12947-L12948)

```diff
-           const tU = UU.find((UU => UU.Bo === uU));
-           return tU ? aL(UU.filter((UU => UU.Bo !== uU)), {
+           const fs = ss.find((ss => ss.zE === ds));
+           return fs ? dw(ss.filter((ss => ss.zE !== ds)), {
```

#### 1738. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12950` → after: `L12955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12955) · [Before (L12950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12950)

```diff
-             Bo: FU
+             zE: xs
```

#### 1739. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12957` → after: `L12962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12962) · [Before (L12957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12957)

```diff
-           FU = Math.max(0, Math.min(UU.Bo, uU));
+           xs = Math.max(0, Math.min(ss.zE, ds));
```

#### 1740. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12960` → after: `L12965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12965) · [Before (L12960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12960)

```diff
-           Bo: FU
+           zE: xs
```

#### 1741. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12965` → after: `L12970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12970) · [Before (L12965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12965)

```diff
-           return UU.filter((UU => UU.Bo < uU || UU.Bo > FU))
+           return ss.filter((ss => ss.zE < ds || ss.zE > xs))
```

#### 1742. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12971-L12972` → after: `L12976-L12977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12976-L12977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12976-L12977) · [Before (L12971-L12972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12971-L12972)

```diff
-         if (UU && "recording" === this.cameraMode) return this.cameraMode = "freecam", void eU.h.ao("replayViewer|uiRefresh");
-         UU || "freecam" !== this.cameraMode || (this.cameraMode = "recording", this.resolveAndApplyCamera(this.getLastAppliedTickIndex()), eU.h.ao("replayViewer|uiRefresh"))
+         if (ss && "recording" === this.cameraMode) return this.cameraMode = "freecam", void Fs.k.EE("replayViewer|uiRefresh");
+         ss || "freecam" !== this.cameraMode || (this.cameraMode = "recording", this.resolveAndApplyCamera(this.getLastAppliedTickIndex()), Fs.k.EE("replayViewer|uiRefresh"))
```

#### 1743. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12986` → after: `L12991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L12991) · [Before (L12986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L12986)

```diff
-         }, this.seekToTick(UU - 1), tU = Lx(sx(this.XW)));
+         }, this.seekToTick(ss - 1), fs = NK(OK(this.lq)));
```

#### 1744. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13007` → after: `L13012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13012) · [Before (L13007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13007)

```diff
-                 items: AU ? NU.items : HK(NU.items, pU.items, dK.o),
+                 items: qs ? rs.items : QN(rs.items, Ys.items, GN.m),
```

#### 1745. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13009-L13010` → after: `L13014-L13015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13014-L13015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13014-L13015) · [Before (L13009-L13010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13009-L13010)

```diff
-                 uiElements: AU ? NU.uiElements : TK(NU.uiElements, pU.uiElements, dK.x),
-                 environment: AU ? NU.environment : TK(NU.environment, pU.environment, dK.v),
+                 uiElements: qs ? rs.uiElements : IN(rs.uiElements, Ys.uiElements, GN.z),
+                 environment: qs ? rs.environment : IN(rs.environment, Ys.environment, GN.t),
```

#### 1746. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13021-L13022` → after: `L13026-L13027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13026-L13027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13026-L13027) · [Before (L13021-L13022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13021-L13022)

```diff
-                 const UU = TK(NU.playerHud, pU.playerHud, dK.r);
-                 (0, nU.Hc)(UU) || (oU.playerHud = UU)
+                 const ss = IN(rs.playerHud, Ys.playerHud, GN.p);
+                 (0, Xs.bd)(ss) || (Ns.playerHud = ss)
```

#### 1747. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13026` → after: `L13031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13031) · [Before (L13026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13026)

```diff
-               (0, fK.i)(UU, FU) || (oU.effects = UU)
+               (0, lN.l)(ss, xs) || (Ns.effects = ss)
```

#### 1748. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13052` → after: `L13057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13057) · [Before (L13052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13052)

```diff
-         this.client.gameRecorder.stopCapture(), this.recording && this.cleanupScene(), this.stopPlayback(), this.fileHandle = null !== (FU = null === uU || void 0 === uU ? void 0 : uU.fileHandle) && void 0 !== FU ? FU : null, this.fileName = null !== (tU = null !== (aU = null === … [truncated]
+         this.client.gameRecorder.stopCapture(), this.recording && this.cleanupScene(), this.stopPlayback(), this.fileHandle = null !== (xs = null === ds || void 0 === ds ? void 0 : ds.fileHandle) && void 0 !== xs ? xs : null, this.fileName = null !== (fs = null !== (Bs = null === … [truncated]
```

#### 1749. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13055` → after: `L13060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13060) · [Before (L13055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13055)

```diff
-         NU && (NU.style.display = "block"), this.recording = UU, (0, ld.n)({
+         rs && (rs.style.display = "block"), this.recording = ss, (0, dG.s)({
```

#### 1750. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13067-L13068` → after: `L13072-L13073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13072-L13073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13072-L13073) · [Before (L13067-L13068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13067-L13068)

```diff
-         }, Cx(this.client, this.XW), vx(this.XW, this.recording), eU.h.ao("replayViewer|replayLoaded"), this.recording.ticks.length > 0 && (this.applyTickAtIndex(0, "seek"), this.currentTickIndex = 1), this.isPlaying = !1, dU = this.XW, AU = UU.meta.gameNameWithVariation, oU = () … [truncated]
-           oU() || "oU" === UU.status || ("failed" !== UU.status ? dU.pR(!1) : eU.h.ao(Go.f, UU.messageKey))
+         }, VK(this.client, this.lq), FK(this.lq, this.recording), Fs.k.EE("replayViewer|replayLoaded"), this.recording.ticks.length > 0 && (this.applyTickAtIndex(0, "seek"), this.currentTickIndex = 1), this.isPlaying = !1, Es = this.lq, qs = ss.meta.gameNameWithVariation, Ns = () … [truncated]
+           Ns() || "Wj" === ss.status || ("failed" !== ss.status ? Es.Rk(!1) : Fs.k.EE(uE.e, ss.messageKey))
```

#### 1751. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13070-L13071` → after: `L13075-L13076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13075-L13076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13075-L13076) · [Before (L13070-L13071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13070-L13071)

```diff
-           console.error("Shader pack check failed for a replay", UU), oU() || eU.h.ao(Go.f, "shaderPack:failedToCompile")
-         }))), eU.h.ao("replayViewer|uiRefresh")
+           console.error("Shader pack check failed for a replay", ss), Ns() || Fs.k.EE(uE.e, "shaderPack:failedToCompile")
+         }))), Fs.k.EE("replayViewer|uiRefresh")
```

#### 1752. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13080` → after: `L13085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13085) · [Before (L13080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13080)

```diff
-         this.isPlaying = !0, eU.h.ao("replayViewer|uiRefresh")
+         this.isPlaying = !0, Fs.k.EE("replayViewer|uiRefresh")
```

#### 1753. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13083` → after: `L13088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13088) · [Before (L13083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13083)

```diff
-         this.isPlaying = !1, this.tickAccumulator = 0, eU.h.ao("replayViewer|uiRefresh")
+         this.isPlaying = !1, this.tickAccumulator = 0, Fs.k.EE("replayViewer|uiRefresh")
```

#### 1754. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13086` → after: `L13091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13091) · [Before (L13086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13086)

```diff
-         this.playbackSpeed = (0, xL.g)(this.playbackSpeed, UU), eU.h.ao("replayViewer|uiRefresh")
+         this.playbackSpeed = (0, qw.g)(this.playbackSpeed, ss), Fs.k.EE("replayViewer|uiRefresh")
```

#### 1755. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13090` → after: `L13095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13095) · [Before (L13090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13090)

```diff
-         const uU = Math.round(UU * this.recording.meta.pb);
+         const ds = Math.round(ss * this.recording.meta.dV);
```

#### 1756. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13101` → after: `L13106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13106) · [Before (L13101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13101)

```diff
-         if (this.tickAccumulator = 0, pU === nU) return this.currentTickIndex = pU + 1, void eU.h.ao("replayViewer|uiRefresh");
+         if (this.tickAccumulator = 0, Ys === Xs) return this.currentTickIndex = Ys + 1, void Fs.k.EE("replayViewer|uiRefresh");
```

#### 1757. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13108` → after: `L13113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13113) · [Before (L13108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13108)

```diff
-         eU.h.ao("replayViewer|uiRefresh")
+         Fs.k.EE("replayViewer|uiRefresh")
```

#### 1758. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13111-L13112` → after: `L13116-L13117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13116-L13117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13116-L13117) · [Before (L13111-L13112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13111-L13112)

```diff
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, eL.i)();
-         (0, hA.b)() || (0, eL.e)(this.hasUnsavedChanges, UU)
+         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Kw.e)();
+         (0, Rr.c)() || (0, Kw.b)(this.hasUnsavedChanges, ss)
```

#### 1759. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13116-L13117` → after: `L13121-L13122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13121-L13122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13121-L13122) · [Before (L13116-L13117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13116-L13117)

```diff
-           UU.pR(!0), Qo.failForPage(uU)
-         }(this.XW, UU)
+           ss.Rk(!0), TE.failForPage(ds)
+         }(this.lq, ss)
```

#### 1760. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13120` → after: `L13125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13125) · [Before (L13120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13120)

```diff
-         if (!(0, hA.b)()) switch (UU) {
+         if (!(0, Rr.c)()) switch (ss) {
```

#### 1761. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13126` → after: `L13131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13131) · [Before (L13126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13126)

```diff
-             eU.h.ao("replayViewer|uiActionRequested", UU);
+             Fs.k.EE("replayViewer|uiActionRequested", ss);
```

#### 1762. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13155` → after: `L13160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13160) · [Before (L13155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13155)

```diff
-               await (0, bL.c)(qL)
+               await (0, ww.d)(Lw)
```

#### 1763. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13160` → after: `L13165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13165) · [Before (L13160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13160)

```diff
-         CN.d.apply({
+         pY.c.apply({
```

#### 1764. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13162` → after: `L13167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13167) · [Before (L13162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13162)

```diff
-         }), this.XW.fo.ngU.clear(), this.XW.fo.NgU.clear(), this.XW.fo.dgU.length = 0, this.XW.fo.AgU.clear(), this.XW.fo.ogU.clear(), this.XW.fo.WgU.length = 0
+         }), this.lq.mE.gBs.clear(), this.lq.mE.eBs.clear(), this.lq.mE.RBs.length = 0, this.lq.mE.SBs.clear(), this.lq.mE.bBs.clear(), this.lq.mE.WBs.length = 0
```

#### 1765. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13177` → after: `L13182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13182) · [Before (L13177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13177)

```diff
-         (0, cx.h)(this.XW, null !== (UU = null === (uU = this.recording) || void 0 === uU ? void 0 : uU.meta.localPlayerEntityId) && void 0 !== UU ? UU : null),
+         (0, SK.f)(this.lq, null !== (ss = null === (ds = this.recording) || void 0 === ds ? void 0 : ds.meta.localPlayerEntityId) && void 0 !== ss ? ss : null),
```

#### 1766. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13183` → after: `L13188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13188) · [Before (L13183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13183)

```diff
-         }(this.XW, Object.keys(this.lastFullData.items)), this.recording = null, this.fileHandle = null, this.fileName = null, this.hasUnsavedChanges = !1, this.suggestSaveAs = !1, this.cameraMode = "recording", this.lastFullData = {
+         }(this.lq, Object.keys(this.lastFullData.items)), this.recording = null, this.fileHandle = null, this.fileName = null, this.hasUnsavedChanges = !1, this.suggestSaveAs = !1, this.cameraMode = "recording", this.lastFullData = {
```

#### 1767. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13198-L13199` → after: `L13203-L13204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13203-L13204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13203-L13204) · [Before (L13198-L13199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13198-L13199)

```diff
-         for (this.tickAccumulator += this.playbackSpeed; this.tickAccumulator >= 1 && this.currentTickIndex < uU;) this.tickAccumulator -= 1, this.applyTickAtIndex(this.currentTickIndex, "playback"), this.currentTickIndex++, eU.h.ao("replayViewer|uiRefresh");
-         this.currentTickIndex >= uU && (this.isPlaying = !1, eU.h.ao("replayViewer|uiRefresh"))
+         for (this.tickAccumulator += this.playbackSpeed; this.tickAccumulator >= 1 && this.currentTickIndex < ds;) this.tickAccumulator -= 1, this.applyTickAtIndex(this.currentTickIndex, "playback"), this.currentTickIndex++, Fs.k.EE("replayViewer|uiRefresh");
+         this.currentTickIndex >= ds && (this.isPlaying = !1, Fs.k.EE("replayViewer|uiRefresh"))
```

#### 1768. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13203-L13204` → after: `L13208-L13209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13208-L13209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13208-L13209) · [Before (L13203-L13204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13203-L13204)

```diff
-         Cx(this.client, this.XW), vx(this.XW, this.recording);
-         for (let FU = 0; FU <= UU; FU++) Tx(this.XW, this.recording.ticks[FU].structuralEvents);
+         VK(this.client, this.lq), FK(this.lq, this.recording);
+         for (let xs = 0; xs <= ss; xs++) IK(this.lq, this.recording.ticks[xs].structuralEvents);
```

#### 1769. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13210-L13211` → after: `L13215-L13216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13215-L13216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13215-L13216) · [Before (L13210-L13211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13210-L13211)

```diff
-         for (let tU = uU; tU > UU; tU--) Hx(this.XW, this.recording.ticks[tU].structuralEvents);
-         Cx(this.client, this.XW),
+         for (let fs = ds; fs > ss; fs--) QK(this.lq, this.recording.ticks[fs].structuralEvents);
+         VK(this.client, this.lq),
```

#### 1770. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13213-L13214` → after: `L13218-L13219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13218-L13219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13218-L13219) · [Before (L13213-L13214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13213-L13214)

```diff
-             for (const uU of Object.keys(UU.fo.ML.hash)) {
-               const FU = UU.fo.ML.hash[Number(uU)];
+             for (const ds of Object.keys(ss.mE.Ww.hash)) {
+               const xs = ss.mE.Ww.hash[Number(ds)];
```

#### 1771. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13219-L13222` → after: `L13224-L13227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13224-L13227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13224-L13227) · [Before (L13219-L13222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13219-L13222)

```diff
-                 const tU = FU.i * rU.C + uU[0],
-                   aU = FU.j * rU.C + uU[1],
-                   gU = FU.k * rU.C + uU[2];
-                 UU.bloxd.blockAdded(tU, aU, gU, UU.bloxd.ZC(tU, aU, gU))
+                 const fs = xs.i * As.B + ds[0],
+                   Bs = xs.j * As.B + ds[1],
+                   Gs = xs.k * As.B + ds[2];
+                 ss.bloxd.blockAdded(fs, Bs, Gs, ss.bloxd.kF(fs, Bs, Gs))
```

#### 1772. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13225` → after: `L13230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13230) · [Before (L13225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13225)

```diff
-           }(this.XW);
+           }(this.lq);
```

#### 1773. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13231` → after: `L13236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13236) · [Before (L13231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13231)

```diff
-         Jx(UU.uiElements), zx(UU.environment), rx(this.client, this.XW, {}, UU.entities), gL(this.XW, {}, UU.items), UU.hotbar && BK(this.XW, UU.hotbar), UU.playerHud && RK(UU.playerHud), (0, fK.c)(this.client, UU.effects, this.lastFullData.effects, null !== (FU = null === (tU =  … [truncated]
+         WK(ss.uiElements), bK(ss.environment), TK(this.client, this.lq, {}, ss.entities), xw(this.lq, {}, ss.items), ss.hotbar && CN(this.lq, ss.hotbar), ss.playerHud && aN(ss.playerHud), (0, lN.g)(this.client, ss.effects, this.lastFullData.effects, null !== (xs = null === (fs =  … [truncated]
```

#### 1774. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13235` → after: `L13240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13240) · [Before (L13235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13235)

```diff
-         const tU = null !== (uU = null === (FU = this.recording) || void 0 === FU ? void 0 : FU.meta.localPlayerEntityId) && void 0 !== uU ? uU : null;
+         const fs = null !== (ds = null === (xs = this.recording) || void 0 === xs ? void 0 : xs.meta.localPlayerEntityId) && void 0 !== ds ? ds : null;
```

#### 1775. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13238` → after: `L13243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13243) · [Before (L13238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13238)

```diff
-         aU && this.XW.Gy.setPosition(this.XW.pY, aU.position)
+         Bs && this.lq.uH.setPosition(this.lq.I5, Bs.position)
```

#### 1776. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13268` → after: `L13273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13273) · [Before (L13268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13268)

```diff
-               Bo: 0,
+               zE: 0,
```

#### 1777. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13271` → after: `L13276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13276) · [Before (L13271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13271)

```diff
-               easing: yx.h
+               easing: RK.l
```

#### 1778. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13273` → after: `L13278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13278) · [Before (L13273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13273)

```diff
-               Bo: 1,
+               zE: 1,
```

#### 1779. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13276` → after: `L13281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13281) · [Before (L13276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13276)

```diff
-               easing: yx.h
+               easing: RK.l
```

#### 1780. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13287` → after: `L13292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13292) · [Before (L13287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13287)

```diff
-         const tU = null !== (uU = null === (FU = this.recording) || void 0 === FU ? void 0 : FU.meta.localPlayerEntityId) && void 0 !== uU ? uU : null;
+         const fs = null !== (ds = null === (xs = this.recording) || void 0 === xs ? void 0 : xs.meta.localPlayerEntityId) && void 0 !== ds ? ds : null;
```

#### 1781. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13290-L13291` → after: `L13295-L13296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13295-L13296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13295-L13296) · [Before (L13290-L13291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13290-L13291)

```diff
-           const aU = null !== (tU = null === FU || void 0 === FU ? void 0 : FU.recordedLocalPlayerEId) && void 0 !== tU ? tU : null;
-           null !== FU && void 0 !== FU && FU.applyRecordedViewState && aU ? (0, cx.d)(UU, aU, uU) : (0, cx.h)(UU, aU);
+           const Bs = null !== (fs = null === xs || void 0 === xs ? void 0 : xs.recordedLocalPlayerEId) && void 0 !== fs ? fs : null;
+           null !== xs && void 0 !== xs && xs.applyRecordedViewState && Bs ? (0, SK.d)(ss, Bs, ds) : (0, SK.f)(ss, Bs);
```

#### 1782. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13296-L13297` → after: `L13301-L13302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13301-L13302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13301-L13302) · [Before (L13296-L13297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13296-L13297)

```diff
-             Ko: nU,
-             maU: NU
+             LE: Xs,
+             EBs: rs
```

#### 1783. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13299-L13300` → after: `L13304-L13305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13304-L13305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13304-L13305) · [Before (L13299-L13300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13299-L13300)

```diff
-           Rd.d.applyReplayView(UU, [gU[0], gU[1], gU[2]], nU, NU)
-         }(this.XW, UU, {
+           mX.b.applyReplayView(ss, [Gs[0], Gs[1], Gs[2]], Xs, rs)
+         }(this.lq, ss, {
```

#### 1784. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13303` → after: `L13308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13308) · [Before (L13303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13303)

```diff
-         }) : "freecam" !== this.cameraMode && "keyframe" !== this.cameraMode || (0, cx.h)(this.XW, tU)
+         }) : "freecam" !== this.cameraMode && "keyframe" !== this.cameraMode || (0, SK.f)(this.lq, fs)
```

#### 1785. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13309` → after: `L13314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13314) · [Before (L13309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13309)

```diff
-         }, this.hasUnsavedChanges = !0, "keyframe" === this.cameraMode && this.resolveAndApplyCamera(this.getLastAppliedTickIndex()), eU.h.ao("replayViewer|uiRefresh"))
+         }, this.hasUnsavedChanges = !0, "keyframe" === this.cameraMode && this.resolveAndApplyCamera(this.getLastAppliedTickIndex()), Fs.k.EE("replayViewer|uiRefresh"))
```

#### 1786. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13318` → after: `L13323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13323) · [Before (L13318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13318)

```diff
-         return Math.min(UU, uU + this.tickAccumulator + this.XW.NtU * this.playbackSpeed)
+         return Math.min(ss, ds + this.tickAccumulator + this.lq.efs * this.playbackSpeed)
```

#### 1787. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13343-L13344` → after: `L13348-L13349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13348-L13349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13348-L13349) · [Before (L13343-L13344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13343-L13344)

```diff
-               uiElements: TK(tU.uiElements, UU.uiElements, dK.x),
-               environment: TK(tU.environment, UU.environment, dK.v),
+               uiElements: IN(fs.uiElements, ss.uiElements, GN.z),
+               environment: IN(fs.environment, ss.environment, GN.t),
```

#### 1788. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13346` → after: `L13351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13351) · [Before (L13346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13346)

```diff
-               items: HK(tU.items, UU.items, dK.o),
+               items: QN(fs.items, ss.items, GN.m),
```

#### 1789. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13349` → after: `L13354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13354) · [Before (L13349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13349)

```diff
-               playerHud: tU.playerHud ? TK(tU.playerHud, UU.playerHud, dK.r) : void 0,
+               playerHud: fs.playerHud ? IN(fs.playerHud, ss.playerHud, GN.p) : void 0,
```

#### 1790. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13358` → after: `L13363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13363) · [Before (L13358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13358)

```diff
-         this.lastFullData = aU ? DK(tU) : Ux(this.lastFullData, tU), (0, nU.Hc)(gU.uiElements) || Jx(gU.uiElements), (0, nU.Hc)(gU.environment) || zx(gU.environment), rx(this.client, this.XW, pU, gU.entities), gL(this.XW, NU, gU.items), IK(gU.hotbar) && this.lastFullData.hotbar & … [truncated]
+         this.lastFullData = Bs ? tN(fs) : hN(this.lastFullData, fs), (0, Xs.bd)(Gs.uiElements) || WK(Gs.uiElements), (0, Xs.bd)(Gs.environment) || bK(Gs.environment), TK(this.client, this.lq, Ys, Gs.entities), xw(this.lq, rs, Gs.items), yN(Gs.hotbar) && this.lastFullData.hotbar & … [truncated]
```

#### 1791. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13360` → after: `L13365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13365) · [Before (L13360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13360)

```diff
-         }(this.XW, gU.ephemeralEvents), "seek" === uU && this.resolveAndApplyCamera(UU), this.moveLocalPlayer(this.lastFullData)
+         }(this.lq, Gs.ephemeralEvents), "seek" === ds && this.resolveAndApplyCamera(ss), this.moveLocalPlayer(this.lastFullData)
```

#### 1792. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13365` → after: `L13370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13370) · [Before (L13365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13365)

```diff
-         this.qaU = UU, this.onAcknowledged = uU, this.requestSnapshot = FU, this.onForgotten = tU, this.lastSeq = 0, this.pending = [], this.lastSnapshotRequestAt = Number.NEGATIVE_INFINITY, this.snapshotDue = !1
+         this.yJs = ss, this.onAcknowledged = ds, this.requestSnapshot = xs, this.onForgotten = fs, this.lastSeq = 0, this.pending = [], this.lastSnapshotRequestAt = Number.NEGATIVE_INFINITY, this.snapshotDue = !1
```

#### 1793. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13374` → after: `L13379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13379) · [Before (L13374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13374)

```diff
-         return UU && !UU(this.qaU()) && console.warn("A predicted inventory action did not apply to the inventory it was predicted on"), this.record(UU)
+         return ss && !ss(this.yJs()) && console.warn("A predicted inventory action did not apply to the inventory it was predicted on"), this.record(ss)
```

#### 1794. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13401` → after: `L13406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13406) · [Before (L13401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13401)

```diff
-       fFU(UU, uU) {
+       Jfs(ss, ds) {
```

#### 1795. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13403-L13404` → after: `L13408-L13409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13408-L13409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13408-L13409) · [Before (L13403-L13404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13403-L13404)

```diff
-         const FU = this.qaU(),
-           tU = null !== FU.zg;
+         const xs = this.yJs(),
+           fs = null !== xs.pd;
```

#### 1796. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13411-L13412` → after: `L13416-L13417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13416-L13417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13416-L13417) · [Before (L13411-L13412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13411-L13412)

```diff
-             of this.pending) uU(FU) || console.warn(`Predicted inventory action ${UU} no longer applies after a server snapshot`)
-         })), tU && null === FU.zg
+             of this.pending) ds(xs) || console.warn(`Predicted inventory action ${ss} no longer applies after a server snapshot`)
+         })), fs && null === xs.pd
```

#### 1797. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13415` → after: `L13420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13420) · [Before (L13415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13415)

```diff
-     var iL = FU(41351);
+     var iw = xs(41248);
```

#### 1798. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13418` → after: `L13423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13423) · [Before (L13418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13418)

```diff
-         this.fo = UU, this.pickups = []
+         this.mE = ss, this.pickups = []
```

#### 1799. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13424` → after: `L13429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13429) · [Before (L13424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13424)

```diff
-           drop: null === uU ? FU : null,
+           drop: null === ds ? xs : null,
```

#### 1800. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13432-L13433` → after: `L13437-L13438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13437-L13438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13437-L13438) · [Before (L13432-L13433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13432-L13433)

```diff
-           if ((null === (gU = pU.drop) || void 0 === gU ? void 0 : gU.YN) !== UU) continue;
-           const nU = (0, WN.u)(FU, pU.drop.VN, pU.drop.DN),
+           if ((null === (Gs = Ys.drop) || void 0 === Gs ? void 0 : Gs.dr) !== ss) continue;
+           const Xs = (0, KY.B)(xs, Ys.drop.Jr, Ys.drop.Br),
```

#### 1801. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13435` → after: `L13440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13440) · [Before (L13435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13435)

```diff
-           pU.serverEId = NU, pU.drop = null, null !== NU && this.fo.hasItem(NU) && (this.hidden(NU) ? pU.hidden = !0 : tU && !aU(NU) && (this.fo.hide(NU), pU.hidden = !0))
+           Ys.serverEId = rs, Ys.drop = null, null !== rs && this.mE.hasItem(rs) && (this.hidden(rs) ? Ys.hidden = !0 : fs && !Bs(rs) && (this.mE.hide(rs), Ys.hidden = !0))
```

#### 1802. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13467` → after: `L13472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13472) · [Before (L13467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13467)

```diff
-         this.fo.hasItem(UU) && this.fo.show(UU)
+         this.mE.hasItem(ss) && this.mE.show(ss)
```

#### 1803. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13482` → after: `L13487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13487) · [Before (L13482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13482)

```diff
-         this.fo = UU, this.unmatched = new Map, this.byServerEId = new Map, this.checks = null, this.suspended = !1, this.inResumeListing = !1, this.offlinePickups = void 0, this.offlinePickups = new sL(UU)
+         this.mE = ss, this.unmatched = new Map, this.byServerEId = new Map, this.checks = null, this.suspended = !1, this.inResumeListing = !1, this.offlinePickups = void 0, this.offlinePickups = new Ow(ss)
```

#### 1804. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13497` → after: `L13502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13502) · [Before (L13497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13497)

```diff
-           const UU = this.fo.mC(tU.serverEId);
+           const ss = this.mE.JR(fs.serverEId);
```

#### 1805. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13499-L13500` → after: `L13504-L13505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13504-L13505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13504-L13505) · [Before (L13499-L13500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13499-L13500)

```diff
-             TN: tU.serverEId,
-             wN: null
+             hX: fs.serverEId,
+             jr: null
```

#### 1806. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13504-L13508` → after: `L13509-L13513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13509-L13513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13509-L13513) · [Before (L13504-L13508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13504-L13508)

```diff
-           TN: UU,
-           wN: {
-             YN: tU.seq,
-             VN: tU.itemId,
-             DN: tU.index
+           hX: ss,
+           jr: {
+             dr: fs.seq,
+             Jr: fs.itemId,
+             Br: fs.index
```

#### 1807. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13516` → after: `L13521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13521) · [Before (L13516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13516)

```diff
-         aU && this.remove(aU), this.offlinePickups.note(uU, null !== (tU = null === aU || void 0 === aU ? void 0 : aU.serverEId) && void 0 !== tU ? tU : null, FU)
+         Bs && this.remove(Bs), this.offlinePickups.note(ds, null !== (fs = null === Bs || void 0 === Bs ? void 0 : Bs.serverEId) && void 0 !== fs ? fs : null, xs)
```

#### 1808. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13519` → after: `L13524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13524) · [Before (L13519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13519)

```diff
-         this.predict(UU, uU, FU, tU, (0, iL.k)(aU, gU), (0, iL.j)(gU))
+         this.predict(ss, ds, xs, fs, (0, iw.j)(Bs, Gs), (0, iw.h)(Gs))
```

#### 1809. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13522` → after: `L13527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13527) · [Before (L13522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13522)

```diff
-         const aU = (0, iL.l)(UU);
+         const Bs = (0, iw.n)(ss);
```

#### 1810. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13527` → after: `L13532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13532) · [Before (L13527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13527)

```diff
-         const nU = null !== (pU = this.unmatched.get(UU)) && void 0 !== pU ? pU : [],
+         const Xs = null !== (Ys = this.unmatched.get(ss)) && void 0 !== Ys ? Ys : [],
```

#### 1811. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13529` → after: `L13534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13534) · [Before (L13529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13529)

```diff
-             eId: this.fo.spawn(uU, FU, tU, aU, gU),
+             eId: this.mE.spawn(ds, xs, fs, Bs, Gs),
```

#### 1812. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13532` → after: `L13537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13537) · [Before (L13532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13532)

```diff
-             index: (0, WN.o)(nU.map((UU => UU.itemId)), uU),
+             index: (0, KY.w)(Xs.map((ss => ss.itemId)), ds),
```

#### 1813. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13552` → after: `L13557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13557) · [Before (L13552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13552)

```diff
-         return null !== (uU = this.all().find((uU => uU.eId === UU))) && void 0 !== uU ? uU : null
+         return null !== (ds = this.all().find((ds => ds.eId === ss))) && void 0 !== ds ? ds : null
```

#### 1814. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13555` → after: `L13560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13560) · [Before (L13555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13555)

```diff
-         if (UU === WN.x) return void(this.inResumeListing = !1);
+         if (ss === KY.C) return void(this.inResumeListing = !1);
```

#### 1815. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13588` → after: `L13593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13593) · [Before (L13588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13588)

```diff
-         else if (this.fo.hasItem(uU)) return void this.discard(UU);
+         else if (this.mE.hasItem(ds)) return void this.discard(ss);
```

#### 1816. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13593` → after: `L13598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13598) · [Before (L13593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13593)

```diff
-         return uU ? null === this.fo.mC(uU.eId) ? (this.byServerEId.delete(UU), this.discard(uU), null) : (uU.serverItemArrived = !0, uU.serverMovedAt = Date.now(), this.checks ??= setInterval((() => {
+         return ds ? null === this.mE.JR(ds.eId) ? (this.byServerEId.delete(ss), this.discard(ds), null) : (ds.serverItemArrived = !0, ds.serverMovedAt = Date.now(), this.checks ??= setInterval((() => {
```

#### 1817. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13623-L13624` → after: `L13628-L13629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13628-L13629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13628-L13629) · [Before (L13623-L13624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13623-L13624)

```diff
-           const tU = this.fo.mC(FU.eId),
-             aU = this.fo.mC(FU.serverEId),
+           const fs = this.mE.JR(xs.eId),
+             Bs = this.mE.JR(xs.serverEId),
```

#### 1818. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13631` → after: `L13636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13636) · [Before (L13631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13631)

```diff
-         this.byServerEId.delete(UU.serverEId), clearTimeout(UU.timeout), null !== this.fo.mC(UU.serverEId) && this.fo.reveal(UU.serverEId, UU.eId), this.fo.remove(UU.eId)
+         this.byServerEId.delete(ss.serverEId), clearTimeout(ss.timeout), null !== this.mE.JR(ss.serverEId) && this.mE.reveal(ss.serverEId, ss.eId), this.mE.remove(ss.eId)
```

#### 1819. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13648` → after: `L13653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13653) · [Before (L13648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13648)

```diff
-         clearTimeout(UU.timeout), this.fo.remove(UU.eId)
+         clearTimeout(ss.timeout), this.mE.remove(ss.eId)
```

#### 1820. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13653` → after: `L13658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13658) · [Before (L13653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13653)

```diff
-         this.XW = UU
+         this.lq = ss
```

#### 1821. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13656` → after: `L13661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13661) · [Before (L13656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13656)

```diff
-         return (0, eN.i)(this.XW, null, tU, UU, {
+         return (0, FY.l)(this.lq, null, fs, ss, {
```

#### 1822. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13659` → after: `L13664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13664) · [Before (L13659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13659)

```diff
-           tt: !0,
+           Ls: !0,
```

#### 1823. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13664` → after: `L13669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13669) · [Before (L13664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13664)

```diff
-         this.XW.Gy.deleteEntity(UU)
+         this.lq.uH.deleteEntity(ss)
```

#### 1824. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13667` → after: `L13672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13672) · [Before (L13667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13667)

```diff
-         return this.XW.Gy.ZtU(UU, "position") ? this.XW.Gy.mC(UU) : null
+         return this.lq.uH.tfs(ss, "position") ? this.lq.uH.JR(ss) : null
```

#### 1825. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13670` → after: `L13675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13675) · [Before (L13670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13670)

```diff
-         return this.XW.Gy.ZtU(UU, "itemState")
+         return this.lq.uH.tfs(ss, "itemState")
```

#### 1826. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13673` → after: `L13678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13678) · [Before (L13673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13673)

```diff
-         const FU = this.mC(uU);
+         const xs = this.JR(ds);
```

#### 1827. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13675-L13676` → after: `L13680-L13681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13680-L13681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13680-L13681) · [Before (L13675-L13676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13675-L13676)

```diff
-           this.XW.Gy.setPosition(UU, FU);
-           const uU = this.XW.Gy.getState(UU, "smoothToServerPos"),
+           this.lq.uH.setPosition(ss, xs);
+           const ds = this.lq.uH.getState(ss, "smoothToServerPos"),
```

#### 1828. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13679` → after: `L13684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13684) · [Before (L13679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13679)

```diff
-         }(0, eN.H)(this.XW, UU, (0, eN.m)(this.XW, uU), !0)
+         }(0, FY.E)(this.lq, ss, (0, FY.q)(this.lq, ds), !0)
```

#### 1829. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13682` → after: `L13687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13687) · [Before (L13682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13682)

```diff
-         this.XW.Gy.ZtU(UU, "hidingMeshManager") || (0, eN.H)(this.XW, UU, null, !0)
+         this.lq.uH.tfs(ss, "hidingMeshManager") || (0, FY.E)(this.lq, ss, null, !0)
```

#### 1830. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13685` → after: `L13690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13690) · [Before (L13685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13685)

```diff
-         this.XW.Gy.JV(UU, "hidingMeshManager")
+         this.lq.uH.S_(ss, "hidingMeshManager")
```

#### 1831. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13688-L13695` → after: `L13693-L13700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13693-L13700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13693-L13700) · [Before (L13688-L13695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13688-L13695)

```diff
-     var EL = FU(4621),
-       yL = FU(4628),
-       cL = FU(36646),
-       zL = FU(837),
-       JL = FU(5961),
-       SL = FU(2246);
-     (0, kp.x)(Mp);
-     const ZL = new GN.b((() => FU.e(265).then((() => FU(56634))).then((UU => () => new UU.default))));
+     var ew = xs(4530),
+       Rw = xs(4532),
+       Sw = xs(36551),
+       bw = xs(1108),
+       Ww = xs(5830),
+       Hw = xs(2203);
+     (0, oB.w)(IB);
+     const vw = new RY.e((() => xs.e(265).then((() => xs(56447))).then((ss => () => new ss.default))));
```

#### 1832. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13697` → after: `L13702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13702) · [Before (L13697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13697)

```diff
-     const jL = new pA.g((UU => FU(42642)(`./${UU}/${UU}Client`)));
+     const Uw = new Br.f((ss => xs(42587)(`./${ss}/${ss}Client`)));
```

#### 1833. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13699` → after: `L13704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13704) · [Before (L13699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13699)

```diff
-       (0, Bp.d)(`${BL}'s client code failed to evaluate`, UU)
+       (0, mB.c)(`${Aw}'s client code failed to evaluate`, ss)
```

#### 1834. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13703` → after: `L13708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13708) · [Before (L13703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13703)

```diff
-         this.XW = UU, this.meshCreator = uU, this.entities = {}, this.ironChestPasskeyCache = new tA, this.cameraController = void 0, this.freeCameraController = void 0, this.scriptedCameraController = void 0, this.environmentController = void 0, this.groundArrowPathController =  … [truncated]
+         this.lq = ss, this.meshCreator = ds, this.entities = {}, this.ironChestPasskeyCache = new xr, this.cameraController = void 0, this.freeCameraController = void 0, this.scriptedCameraController = void 0, this.environmentController = void 0, this.groundArrowPathController =  … [truncated]
```

#### 1835. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13705-L13707` → after: `L13710-L13712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13710-L13712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13710-L13712) · [Before (L13705-L13707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13705-L13707)

```diff
-             if (Tp.d.get("clientEscMenuOptions").showChunkBorders) {
-               const UU = this.XW.camera.mC();
-               return (0, rU.$)(UU)
+             if (tB.c.get("clientEscMenuOptions").showChunkBorders) {
+               const ss = this.lq.camera.JR();
+               return (0, As.gb)(ss)
```

#### 1836. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13713` → after: `L13718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13718) · [Before (L13713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13713)

```diff
-         }), this.gameRecorder = new Ex(this, this.XW), this.gameReplayer = new CL(this, this.XW), this.itemDropPrediction = new PL(new hL(UU)), (0, IU.onGameResetOnce)((() => {
+         }), this.gameRecorder = new eK(this, this.lq), this.gameReplayer = new Vw(this, this.lq), this.itemDropPrediction = new uw(new gw(ss)), (0, zs.onGameResetOnce)((() => {
```

#### 1837. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13715` → after: `L13720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13720) · [Before (L13715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13715)

```diff
-         })), this.inventoryPrediction = new vL((() => UU.Gy.qaU(UU.pY)), (UU => {
+         })), this.inventoryPrediction = new Fw((() => ss.uH.yJs(ss.I5)), (ss => {
```

#### 1838. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13728-L13729` → after: `L13733-L13734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13733-L13734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13733-L13734) · [Before (L13728-L13729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13728-L13729)

```diff
-         (0, uu.g)(), (0, sN.j)();
-         const uU = Promise.all([ZL.load(), PN.f.load()]);
+         (0, xj.n)(), (0, eY.j)();
+         const ds = Promise.all([vw.load(), SY.g.load()]);
```

#### 1839. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13731-L13732` → after: `L13736-L13737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13736-L13737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13736-L13737) · [Before (L13731-L13732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13731-L13732)

```diff
-         const FU = (0, Jp.h)(),
-           [tU, aU] = (0, nA.f)(),
+         const xs = (0, yB.i)(),
+           [fs, Bs] = (0, Gr.c)(),
```

#### 1840. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13737` → after: `L13742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13742) · [Before (L13737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13737)

```diff
-         (0, NA.j)(null);
+         (0, Yr.i)(null);
```

#### 1841. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13739-L13740` → after: `L13744-L13745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13744-L13745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13744-L13745) · [Before (L13739-L13740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13739-L13740)

```diff
-           nU = Tp.d.get("clientEscMenuOptions");
-         Tp.d.reprobeOldIntelDriver(), (0, EL.noteShaderPackPresetRenderer)((async () => (0, zL.p)(nU.useWebGpu) && await (0, jU.hasUsableWebGpuAdapter)())), await (0, sN.q)("shader pack");
+           Xs = tB.c.get("clientEscMenuOptions");
+         tB.c.reprobeOldIntelDriver(), (0, ew.noteShaderPackPresetRenderer)((async () => (0, bw.m)(Xs.useWebGpu) && await (0, Zs.hasUsableWebGpuAdapter)())), await (0, eY.t)("shader pack");
```

#### 1842. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13742` → after: `L13747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13747) · [Before (L13742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13742)

```diff
-           dU = Tp.d.isWebGpuDefaultOff(),
+           Es = tB.c.isWebGpuDefaultOff(),
```

#### 1843. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13744-L13745` → after: `L13749-L13750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13749-L13750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13749-L13750) · [Before (L13744-L13745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13744-L13745)

```diff
-           oU = (0, cL.c)(AU, dU),
-           WU = (0, zL.p)(nU.useWebGpu) || oU;
+           Ns = (0, Sw.d)(qs, Es),
+           Ks = (0, bw.m)(Xs.useWebGpu) || Ns;
```

#### 1844. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13751` → after: `L13756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13756) · [Before (L13751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13751)

```diff
-           await (0, sN.q)("renderer");
+           await (0, eY.t)("renderer");
```

#### 1845. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13757` → after: `L13762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13762) · [Before (L13757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13757)

```diff
-           } = await (0, Ip.d)(tU, {
+           } = await (0, lB.c)(fs, {
```

#### 1846. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13759` → after: `L13764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13764) · [Before (L13759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13759)

```diff
-             webGpuDefaultOffReason: Tp.d.webGpuDefaultOffReason(),
+             webGpuDefaultOffReason: tB.c.webGpuDefaultOffReason(),
```

#### 1847. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13764` → after: `L13769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13769) · [Before (L13764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13764)

```diff
-           if ((0, en.q)("webgpuloss")) {
+           if ((0, OG.p)("webgpuloss")) {
```

#### 1848. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13767` → after: `L13772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13772) · [Before (L13767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13767)

```diff
-               setting: (0, zL.p)(nU.useWebGpu),
+               setting: (0, bw.m)(Xs.useWebGpu),
```

#### 1849. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13776-L13777` → after: `L13781-L13782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13781-L13782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13781-L13782) · [Before (L13776-L13777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13776-L13777)

```diff
-           const gU = await FU() ? Cp.y() : null;
-           if (null === gU || !EN.g.provideWasmModule(gU)) {
+           const Gs = await xs() ? gB.w() : null;
+           if (null === Gs || !WY.h.provideWasmModule(Gs)) {
```

#### 1850. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13779-L13780` → after: `L13784-L13785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13784-L13785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13784-L13785) · [Before (L13779-L13780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13779-L13780)

```diff
-             const UU = (0, Zp.d)();
-             return qu.e.errorWithCode("timeout" === UU || "fetch_failed" === UU ? "Bloxd couldn't finish loading. Check your connection and refresh the page." : "Bloxd couldn't start in this browser. Try another browser, or turn off blockers for this site.", Cu.i.INITIALISE_NOA,  … [truncated]
+             const ss = (0, CB.f)();
+             return Oj.c.errorWithCode("timeout" === ss || "fetch_failed" === ss ? "Bloxd couldn't finish loading. Check your connection and refresh the page." : "Bloxd couldn't start in this browser. Try another browser, or turn off blockers for this site.", pj.i.INITIALISE_NOA,  … [truncated]
```

#### 1851. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13784-L13792` → after: `L13789-L13797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13789-L13797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13789-L13797) · [Before (L13784-L13792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13784-L13792)

```diff
-           const LU = null !== (qU = null === aU || void 0 === aU ? void 0 : aU.gC) && void 0 !== qU ? qU : await (0, Ip.f)();
-           await (0, sN.q)("engine");
-           const iU = Tp.d.get("clientEscMenuOptions").antiAliasing;
-           if (tn.b.setRendererMsaa(iU), KU = new op({
-               P_: UU,
-               gC: LU,
-               iL: null !== (CU = null === aU || void 0 === aU ? void 0 : aU.iL) && void 0 !== CU ? CU : null,
-               pb: xU.e.clientTicksPerSecond,
-               K3: (0, SN.f)(navigator.userAgent),
+           const Vs = null !== (Os = null === Bs || void 0 === Bs ? void 0 : Bs.LO) && void 0 !== Os ? Os : await (0, lB.g)();
+           await (0, eY.t)("engine");
+           const gs = tB.c.get("clientEscMenuOptions").antiAliasing;
+           if (YG.e.setRendererMsaa(gs), ws = new wB({
+               Jss: ss,
+               LO: Vs,
+               Ew: null !== (ps = null === Bs || void 0 === Bs ? void 0 : Bs.Ew) && void 0 !== ps ? ps : null,
+               dV: Ls.e.clientTicksPerSecond,
+               N7: (0, TY.f)(navigator.userAgent),
```

#### 1852. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13795-L13802` → after: `L13800-L13807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13800-L13807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13800-L13807) · [Before (L13795-L13802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13795-L13802)

```diff
-               KUU: !1,
-               WUU: !1,
-               Eo: xU.e.Eo,
-               cb: xU.e.cb,
-               FtU: [0, 5, 0],
-               Eb: xU.e.Eb,
-               hb: xU.e.hb,
-               yb: xU.e.yb,
+               Kjs: !1,
+               Njs: !1,
+               SE: Ls.e.SE,
+               RV: Ls.e.RV,
+               Vfs: [0, 5, 0],
+               gV: Ls.e.gV,
+               uV: Ls.e.uV,
+               eV: Ls.e.eV,
```

#### 1853. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13804-L13810` → after: `L13809-L13815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13809-L13815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13809-L13815) · [Before (L13804-L13810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13804-L13810)

```diff
-               sL: !nU.disableAmbientOcclusion,
-               KgU: [.92, .8, .5],
-               xgU: 1,
-               WG: [pU.horizontal, pU.vertical],
-               jR: (0, NA.f)(pU),
-               LO: [vu.b.xz, vu.b.y],
-               uUU: !1,
+               qw: !Xs.disableAmbientOcclusion,
+               cBs: [.92, .8, .5],
+               HBs: 1,
+               lR: [Ys.horizontal, Ys.vertical],
+               Qk: (0, Yr.e)(Ys),
+               fn: [uj.b.xz, uj.b.y],
+               djs: !1,
```

#### 1854. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13812-L13814` → after: `L13817-L13819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13817-L13819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13817-L13819) · [Before (L13812-L13814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13812-L13814)

```diff
-               FK: xU.e.FK,
-               Qm: iU,
-               wW: (0, iu.e)((() => KU), (() => HU.k.bloxd)),
+               dN: Ls.e.dN,
+               i4: gs,
+               Mq: (0, gj.e)((() => ws), (() => Ms.g.bloxd)),
```

#### 1855. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13827` → after: `L13832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13832) · [Before (L13827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13827)

```diff
-               meshingWorkerCount: (0, WA.e)() ? 1 : (0, oA.e)(navigator.hardwareConcurrency, (0, jU.isMobile)()),
+               meshingWorkerCount: (0, qr.h)() ? 1 : (0, Er.c)(navigator.hardwareConcurrency, (0, Zs.isMobile)()),
```

#### 1856. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13829` → after: `L13834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13834) · [Before (L13829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13829)

```diff
-                 (0, Hp.d)("Bloxd stopped drawing the world. Refresh the page to keep playing.")
+                 (0, hB.c)("Bloxd stopped drawing the world. Refresh the page to keep playing.")
```

#### 1857. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13834` → after: `L13839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13839) · [Before (L13834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13834)

```diff
-               LgU: (UU, uU) => {
+               vBs: (ss, ds) => {
```

#### 1858. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13838-L13839` → after: `L13843-L13844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13843-L13844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13843-L13844) · [Before (L13838-L13839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13838-L13839)

```diff
-               fluidMeshColumn: (0, su.o)().map((UU => UU & su.e)),
-               Tx: {
+               fluidMeshColumn: (0, ej.p)().map((ss => ss & ej.c)),
+               ZK: {
```

#### 1859. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13844-L13845` → after: `L13849-L13850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13849-L13850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13849-L13850) · [Before (L13844-L13845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13844-L13845)

```diff
-                   const UU = (0, HU.e)();
-                   return !0 === (null === UU || void 0 === UU ? void 0 : UU.getClientPredictedOption(KU.pY, "fluidFlow")) ? (0, su.g)() : null
+                   const ss = (0, Ms.d)();
+                   return !0 === (null === ss || void 0 === ss ? void 0 : ss.getClientPredictedOption(ws.I5, "fluidFlow")) ? (0, ej.e)() : null
```

#### 1860. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13848` → after: `L13853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13853) · [Before (L13848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13848)

```diff
-               WtU: {
+               Wfs: {
```

#### 1861. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13851` → after: `L13856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13856) · [Before (L13851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13851)

```diff
-               Zx: NU && null !== aU ? {
+               eK: rs && null !== Bs ? {
```

#### 1862. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13857-L13858` → after: `L13862-L13863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13862-L13863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13862-L13863) · [Before (L13857-L13858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13857-L13858)

```diff
-               eU.h.subscribe("appManagerUpdated|gameState", (uU => {
-                 "landingPage" === uU ? UU.dJ.stopWorkers() : (0, Tp.e)(uU) && UU.dJ.restartWorkers()
+               Fs.k.subscribe("appManagerUpdated|gameState", (ds => {
+                 "landingPage" === ds ? ss.DH.stopWorkers() : (0, tB.f)(ds) && ss.DH.restartWorkers()
```

#### 1863. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13860-L13862` → after: `L13865-L13867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13865-L13867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13865-L13867) · [Before (L13860-L13862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13860-L13862)

```diff
-             }(KU), (0, jN.h)("js", (0, JN.f)(KU, vp.e()), (() => {
-               ZN.d.freeSounds()
-             })), (0, sN.f)() && (KU.pR(!0), bU = !0), function(UU) {
+             }(ws), (0, ZY.i)("js", (0, UY.h)(ws, eB.d()), (() => {
+               yY.b.freeSounds()
+             })), (0, eY.g)() && (ws.Rk(!0), is = !0), function(ss) {
```

#### 1864. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13864` → after: `L13869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13869) · [Before (L13864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13864)

```diff
-               uU && ((0, wp.h)(), (0, en.q)("webgpuloss") && (0, en.c)("loseWebGpuDevice", (() => {
+               ds && ((0, sG.m)(), (0, OG.p)("webgpuloss") && (0, OG.d)("loseWebGpuDevice", (() => {
```

#### 1865. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13871-L13872` → after: `L13876-L13877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13876-L13877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13876-L13877) · [Before (L13871-L13872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13871-L13872)

```diff
-               (0, wp.h)();
-               const uU = new xn(UU._gl.getExtension("WEBGL_lose_context"), UU.zL, new Wn),
+               (0, sG.m)();
+               const ds = new FG(ss._gl.getExtension("WEBGL_lose_context"), ss.Fw, new LG),
```

#### 1866. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13875` → after: `L13880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13880) · [Before (L13875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13875)

```diff
-                 (0, Yp.h)(), uU.lost(UU.statusMessage || "no status message")
+                 (0, jG.c)(), ds.lost(ss.statusMessage || "no status message")
```

#### 1867. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13883` → after: `L13888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13888) · [Before (L13883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13883)

```diff
-             }(KU.Io.engine), null !== aU && void 0 !== aU && aU.gpuDevice && KU.Zx) {
+             }(ws.CE.engine), null !== Bs && void 0 !== Bs && Bs.gpuDevice && ws.eK) {
```

#### 1868. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13885` → after: `L13890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13890) · [Before (L13885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13885)

```diff
-             const UU = KU.Zx;
+             const ss = ws.eK;
```

#### 1869. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13891` → after: `L13896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13896) · [Before (L13891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13891)

```diff
-           KU.fo.on("YL", (() => {
+           ws.mE.on("lw", (() => {
```

#### 1870. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13893` → after: `L13898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13898) · [Before (L13893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13893)

```diff
-               KU.fo.YL && (0, md.j)()
+               ws.mE.lw && (0, nX.i)()
```

#### 1871. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13895` → after: `L13900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13900) · [Before (L13895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13895)

```diff
-           })), Hd.b.markGameEngineConstructed()
+           })), PX.c.markGameEngineConstructed()
```

#### 1872. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13897` → after: `L13902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13902) · [Before (L13897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13897)

```diff
-           return (0, kp.h)(), GU instanceof Error && GU.message.startsWith("WebGL not supported") ? qu.e.errorWithCode("An issue with your browser is preventing the game from loading. It will work after you have fully closed and re-opened your browser.", Cu.i.INITIALISE_WEBGL, {
+           return (0, oB.h)(), Rs instanceof Error && Rs.message.startsWith("WebGL not supported") ? Oj.c.errorWithCode("An issue with your browser is preventing the game from loading. It will work after you have fully closed and re-opened your browser.", pj.i.INITIALISE_WEBGL, {
```

#### 1873. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13900` → after: `L13905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13905) · [Before (L13900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13900)

```diff
-           }) : qu.e.errorWithCode(GU.toString(), Cu.i.INITIALISE_NOA, {
+           }) : Oj.c.errorWithCode(Rs.toString(), pj.i.INITIALISE_NOA, {
```

#### 1874. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13905` → after: `L13910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13910) · [Before (L13905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13905)

```diff
-         eU.h.ao("matchmakeAndPlayStepCompleted", {
+         Fs.k.EE("matchmakeAndPlayStepCompleted", {
```

#### 1875. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13908-L13911` → after: `L13913-L13916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13913-L13916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13913-L13916) · [Before (L13908-L13911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13908-L13911)

```diff
-         }), await (0, sN.q)("world gen"), (0, EN.d)(KU), (0, yN.b)(KU), await (0, sN.q)("particles"), (0, SU.A)(KU), await (0, sN.q)("gameplay"), QL.setupBloxdForGameplay(KU, UU);
-         HU.k.bloxd, HU.k.XW = KU, Od.e.initNoa(KU), (0, JL.d)(KU), await (0, sN.q)("registration");
-         const iU = (0, MU.i)(KU).catch((UU => {
-             console.error(UU.stack), (0, pK.OL)(UU);
+         }), await (0, eY.t)("world gen"), (0, WY.d)(ws), (0, cY.c)(ws), await (0, eY.t)("particles"), (0, Ts.B)(ws), await (0, eY.t)("gameplay"), Tw.setupBloxdForGameplay(ws, ss);
+         Ms.g.bloxd, Ms.g.lq = ws, QX.b.initNoa(ws), (0, Ww.e)(ws), await (0, eY.t)("registration");
+         const gs = (0, os.g)(ws).catch((ss => {
+             console.error(ss.stack), (0, fN.Zw)(ss);
```

#### 1876. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13913` → after: `L13918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13918) · [Before (L13913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13913)

```diff
-             return LU.e.getId() !== mU.c && (uU += ' - try switching to the "Default 2" texture pack in settings.'), {
+             return Vs.c.getId() !== ts.e && (ds += ' - try switching to the "Default 2" texture pack in settings.'), {
```

#### 1877. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13922` → after: `L13927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13927) · [Before (L13922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13922)

```diff
-           sU = (0, JU.p)(KU).catch((UU => (console.error(UU.stack), {
+           es = (0, Us.m)(ws).catch((ss => (console.error(ss.stack), {
```

#### 1878. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13930-L13932` → after: `L13935-L13937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13935-L13937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13935-L13937) · [Before (L13930-L13932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13930-L13932)

```diff
-         return QL.initialAssetLoadedProm = Promise.all([iU, sU]), bU && (0, sN.r)((() => {
-           KU.pR(!1)
-         })), qu.e.value({
+         return Tw.initialAssetLoadedProm = Promise.all([gs, es]), is && (0, eY.u)((() => {
+           ws.Rk(!1)
+         })), Oj.c.value({
```

#### 1879. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13941` → after: `L13946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13946) · [Before (L13941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13941)

```diff
-         return HU.k.bloxd = aU, UU.bloxd = HU.k.bloxd, FU.init(aU), eu.d.init(), eU.h.ao("newBloxdSetup", aU), {
+         return Ms.g.bloxd = Bs, ss.bloxd = Ms.g.bloxd, xs.init(Bs), Fj.c.init(), Fs.k.EE("newBloxdSetup", Bs), {
```

#### 1880. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13947` → after: `L13952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13952) · [Before (L13947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13947)

```diff
-         if (tU.aborted) return qu.e.errorWithCode("Left the game while it loaded", Cu.i.CONNECT_TO_GAME_SERVER, {
+         if (fs.aborted) return Oj.c.errorWithCode("Left the game while it loaded", pj.i.CONNECT_TO_GAME_SERVER, {
```

#### 1881. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13949` → after: `L13954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13954) · [Before (L13949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13949)

```diff
-           oU: !0
+           Wj: !0
```

#### 1882. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13953` → after: `L13958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13958) · [Before (L13953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13953)

```diff
-             (0, gK.l)(aU, (0, gK.g)(tU))
+             (0, xN.g)(Bs, (0, xN.e)(fs))
```

#### 1883. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13959` → after: `L13964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13964) · [Before (L13959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13959)

```diff
-           nU = jL.load(uU.gameNameWithVariation).then((() => null), (UU => null !== UU && void 0 !== UU ? UU : new Error("the game's code did not load")));
+           Xs = Uw.load(ds.gameNameWithVariation).then((() => null), (ss => null !== ss && void 0 !== ss ? ss : new Error("the game's code did not load")));
```

#### 1884. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13964` → after: `L13969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13969) · [Before (L13964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13964)

```diff
-         const dU = eU.h.subscribe("leaveGame", (() => {
+         const Es = Fs.k.subscribe("leaveGame", (() => {
```

#### 1885. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13970` → after: `L13975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13975) · [Before (L13970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13970)

```diff
-           eU.h.unsubscribe(dU), tU.removeEventListener("abort", gU)
+           Fs.k.unsubscribe(Es), fs.removeEventListener("abort", Gs)
```

#### 1886. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13975` → after: `L13980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13980) · [Before (L13975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13975)

```diff
-         eU.h.ao("onStartAssetLoading");
+         Fs.k.EE("onStartAssetLoading");
```

#### 1887. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13977` → after: `L13982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13982) · [Before (L13977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13977)

```diff
-         if (!1 === NU.success) return qu.e.errorWithCode(NU.failDetails.reason, Cu.i.CONNECT_TO_GAME_SERVER, {
+         if (!1 === rs.success) return Oj.c.errorWithCode(rs.failDetails.reason, pj.i.CONNECT_TO_GAME_SERVER, {
```

#### 1888. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13979` → after: `L13984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L13984) · [Before (L13979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L13979)

```diff
-           oU: !0 === NU.failDetails.goesToUpdateWaiting || pU(),
+           Wj: !0 === rs.failDetails.goesToUpdateWaiting || Ys(),
```
