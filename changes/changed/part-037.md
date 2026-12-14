# Changed — Bundle Modifications Report (Part 037 / 119)

- **Updated at**: `2026-12-14T23:24 JST`
- **Part**: `37 / 119` (**408** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 036](part-036.md) · [Part 038 →](part-038.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/154.js` (bvbs3a.145410a6 → li2brt.08939313 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/154.js` (107 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4)

#### 74. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L962` → after: `L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L970) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L962)

```diff
-         this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Ex);
+         (0, xT.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), wT);
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L987` → after: `L994-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L994-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L994-L996) · [Before (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L987)

```diff
-             return Hx = jx.d.get("soundOnFromAd") ? xx : 0, null === (rx = this.liveHowl()) || void 0 === rx || rx.volume(Math.min(1, Hx * this._volumeMultiplier.getTotalMultipliedVal()), Ex), Kx
+             NT = FT.b.get("soundOnFromAd") ? TT : 0;
+             const yT = this.liveHowl();
+             return yT && (0, xT.f)(yT, Math.min(1, NT * this._volumeMultiplier.getTotalMultipliedVal()), wT), dT
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1018` → after: `L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1027) · [Before (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1018)

```diff
-             return Hx && (0, Rx.c)(Hx, Ex, xx), Kx
+             return NT && (0, fT.d)(NT, wT, TT), dT
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1030` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1039) · [Before (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1030)

```diff
-         (0, Bx.e)(this._howl, (() => {
+         (0, xT.h)(this._howl, (() => {
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1069` → after: `L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1078) · [Before (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1069)

```diff
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Yx.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Zx.l.subscribe("appManagerUpdated|soundVolume", (xx => {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new RT.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, BT.h.subscribe("appManagerUpdated|soundVolume", (TT => {
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1076-L1077` → after: `L1085-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1085-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1085-L1086) · [Before (L1076-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1076-L1077)

```diff
-         let vx, Bx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Hx = (0, hx.e)()) || void 0 === Hx ? void 0 : Hx.gM,
-           ox = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Px.b,
+         let rT, xT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (NT = (0, mT.e)()) || void 0 === NT ? void 0 : NT.wZ,
+           YT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : WT.c,
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1081` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1090) · [Before (L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1081)

```diff
-         (0, hx.e)() ? vx = !!Array.isArray(Bx) || (0, cx.e)(Bx) !== (null === (Zx = (0, hx.e)()) || void 0 === Zx ? void 0 : Zx.gM): vx = !1;
+         (0, mT.e)() ? rT = !!Array.isArray(xT) || (0, oT.b)(xT) !== (null === (BT = (0, mT.e)()) || void 0 === BT ? void 0 : BT.wZ): rT = !1;
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1089-L1090` → after: `L1098-L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1098-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1098-L1099) · [Before (L1089-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1089-L1090)

```diff
-           Gx = Array.isArray(Bx) ? Bx : dx.uF.kG(Bx),
-           ux = dx.uF.kG(dx.gM);
+           DT = Array.isArray(xT) ? xT : AT.lK.XM(xT),
+           MT = AT.lK.XM(AT.wZ);
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1095-L1096` → after: `L1104-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1104-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1104-L1105) · [Before (L1095-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1095-L1096)

```diff
-               group: tx.has(jx) ? null : (0, Yx.f)(xx),
-               loudness: (0, Yx.e)(Ex, px().aB(Gx, ux), fx),
+               group: kT.has(FT) ? null : (0, RT.m)(TT),
+               loudness: (0, RT.i)(wT, hT().gx(DT, MT), GT),
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1100` → after: `L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1109) · [Before (L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1100)

```diff
-                 return null !== (xx = null === (Ex = Rx) || void 0 === Ex ? void 0 : Ex.getDurationMs()) && void 0 !== xx ? xx : 0
+                 return null !== (TT = null === (wT = fT) || void 0 === wT ? void 0 : wT.getDurationMs()) && void 0 !== TT ? TT : 0
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1118` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1127) · [Before (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1118)

```diff
-         }), Rx.setPosition([Gx[0], Gx[1] + rx.f.oP * rx.f.playerEyeToHeightRatio, Gx[2]]), !Tx && (0, ax.f)() && (0, ax.e)(jx, xx, Gx[0] - ux[0], Gx[2] - ux[2]), Rx
+         }), fT.setPosition([DT[0], DT[1] + yT.e.FW * yT.e.playerEyeToHeightRatio, DT[2]]), !VT && (0, uT.i)() && (0, uT.f)(FT, TT, DT[0] - MT[0], DT[2] - MT[2]), fT
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1121-L1122` → after: `L1130-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1130-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1130-L1131) · [Before (L1121-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1121-L1122)

```diff
-         const Ex = (0, Kx.p)(xx) ? [xx] : (0, Kx.v)(xx);
-         if (0 === Ex.length) throw new Error(`Invalid sound name ${xx} (no sound has it or starts with it)`);
+         const wT = (0, dT.n)(TT) ? [TT] : (0, dT.r)(TT);
+         if (0 === wT.length) throw new Error(`Invalid sound name ${TT} (no sound has it or starts with it)`);
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1126` → after: `L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1135) · [Before (L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1126)

```diff
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gx.e;
+         let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DT.c;
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1130` → after: `L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1139) · [Before (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1130)

```diff
-         (0, dx.d)(Hx, {
+         (0, AT.b)(NT, {
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1132` → after: `L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1141) · [Before (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1132)

```diff
-           SK: () => Kx !== this.idlePreloadGeneration,
+           Vd: () => dT !== this.idlePreloadGeneration,
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1147` → after: `L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1156) · [Before (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1147)

```diff
-         for (const Bx of null !== (vx = (0, Kx.r)(Ex)) && void 0 !== vx ? vx : []) {
+         for (const xT of null !== (rT = (0, dT.o)(wT)) && void 0 !== rT ? rT : []) {
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1154-L1156` → after: `L1163-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1163-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1163-L1165) · [Before (L1154-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1154-L1156)

```diff
-         (0, Gx.h)(Ex);
-         const Hx = new bx(Ex);
-         return Hx.setGlobalVolume(jx.d.get("soundVolume")), xx[Ex] = Hx, Hx
+         (0, DT.f)(wT);
+         const NT = new lT(wT, FT.b.get("soundVolume"));
+         return TT[wT] = NT, NT
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1159` → after: `L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1168) · [Before (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1159)

```diff
-         (0, ux.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, MT.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1163` → after: `L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1172) · [Before (L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1163)

```diff
-           for (const [Ex, Hx] of Object.entries(xx)) !Sx.e.has((0, Kx.k)(Ex)) && Hx.loaded() && (Hx.unloadOnceIdle(), delete xx[Ex])
+           for (const [wT, NT] of Object.entries(TT)) !ST.b.has((0, dT.k)(wT)) && NT.loaded() && (NT.unloadOnceIdle(), delete TT[wT])
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1167` → after: `L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1176) · [Before (L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1167)

```diff
-   40834: (xx, Ex, Hx) => {
+   40615: (TT, wT, NT) => {
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1169` → after: `L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1178) · [Before (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1169)

```diff
-       c: () => vx
+       e: () => rT
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1171` → after: `L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1180) · [Before (L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1171)

```diff
-     var Kx = Hx(142);
+     var dT = NT(147);
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1178` → after: `L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1187) · [Before (L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1178)

```diff
-   40830: (xx, Ex, Hx) => {
+   40608: (TT, wT, NT) => {
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1184` → after: `L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1193) · [Before (L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1184)

```diff
-       c: () => Kx
+       e: () => dT
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1187` → after: `L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1196) · [Before (L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1187)

```diff
-   40937: (xx, Ex, Hx) => {
+   40729: (TT, wT, NT) => {
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1204-L1207` → after: `L1213-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1213-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1213-L1216) · [Before (L1204-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1204-L1207)

```diff
-       d: () => Bx,
-       h: () => Kx,
-       k: () => vx,
-       n: () => rx
+       e: () => xT,
+       i: () => dT,
+       j: () => rT,
+       k: () => yT
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1210` → after: `L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1219) · [Before (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1210)

```diff
-   40932: (xx, Ex, Hx) => {
+   40726: (TT, wT, NT) => {
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1212` → after: `L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1221) · [Before (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1212)

```diff
-       b: () => ox
+       e: () => YT
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1214-L1215` → after: `L1223-L1224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1223-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1223-L1224) · [Before (L1214-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1214-L1215)

```diff
-     var Kx = Hx(40937),
-       rx = Hx(12047);
+     var dT = NT(40729),
+       yT = NT(12068);
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1224` → after: `L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1233) · [Before (L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1224)

```diff
-       for (const vx of Object.keys(rx.o))(0, Kx.h)(vx) ? xx.push(vx) : (0, Kx.n)(vx) && Ex.push(vx), (0, Kx.k)(vx) && Hx.push(vx), (vx.includes(" Bed Head") || vx.includes(" Strongbed Head")) && Bx.push(vx);
+       for (const rT of Object.keys(yT.n))(0, dT.i)(rT) ? TT.push(rT) : (0, dT.k)(rT) && wT.push(rT), (0, dT.j)(rT) && NT.push(rT), (rT.includes(" Bed Head") || rT.includes(" Strongbed Head")) && xT.push(rT);
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1252` → after: `L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1261) · [Before (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1252)

```diff
-   8841: (xx, Ex, Hx) => {
+   8822: (TT, wT, NT) => {
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1254-L1255` → after: `L1263-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1263-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1263-L1265) · [Before (L1254-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1254-L1255)

```diff
-       d: () => Bx,
-       h: () => rx,
+       b: () => xT,
+       f: () => yT,
+       i: () => GT,
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1257-L1260` → after: `L1267-L1269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1267-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1267-L1269) · [Before (L1257-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1257-L1260)

```diff
-       n: () => vx,
-       p: () => cx,
-       r: () => Kx,
-       v: () => ox
+       m: () => oT,
+       q: () => dT,
+       r: () => YT
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1285` → after: `L1294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/154.js#L1294) · [Before (L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/154.js#L1285)

```diff
-   37426: () => {}
+   37305: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/155.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/155.js` (160 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L4)

```diff
-   40926: (xx, Ex, Hx) => {
+   40718: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L6-L7)

```diff
-       e: () => ax,
-       i: () => ux
+       b: () => uT,
+       e: () => MT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L9-L20` → after: `L9-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L9-L20) · [Before (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L9-L20)

```diff
-     var Kx = Hx(3760),
-       rx = Hx(1766),
-       vx = Hx(76),
-       Bx = Hx(8841),
-       ox = Hx(3726),
-       fx = Hx(1513),
-       cx = Hx(2437),
-       Tx = Hx(2395),
-       px = Hx(1772),
-       hx = Hx(1391),
-       Px = Hx(40932),
-       Zx = Hx(1311),
+     var dT = NT(3815),
+       yT = NT(1826),
+       rT = NT(78),
+       xT = NT(8822),
+       YT = NT(3782),
+       GT = NT(1538),
+       oT = NT(2496),
+       VT = NT(2445),
+       hT = NT(1828),
+       mT = NT(1414),
+       WT = NT(40726),
+       BT = NT(1318),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L22-L25` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L22-L25) · [Before (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L22-L25)

```diff
-       Yx = Hx(1632),
-       Sx = Hx(1700),
-       dx = Hx(1497),
-       Gx = Hx(1482);
+       RT = NT(1693),
+       ST = NT(1763),
+       AT = NT(1520),
+       DT = NT(1513);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L31)

```diff
-       } = (0, hx.J)(), [Ex, Hx] = (0, vx.useState)(!1), [Zx, ax] = (0, vx.useState)(null), [tx, Ax] = (0, vx.useState)(1), [bx, Qx] = (0, vx.useState)(!1), [nx, wx] = (0, vx.useState)(!1), Dx = (0, vx.useRef)(0), Fx = (0, vx.useRef)(!1), Xx = (0, vx.useRef)(!1), qx = (0, vx.useRe … [truncated]
+       } = (0, mT.G)(), [wT, NT] = (0, rT.useState)(!1), [BT, uT] = (0, rT.useState)(null), [kT, XT] = (0, rT.useState)(1), [UT, lT] = (0, rT.useState)(!1), [bT, gT] = (0, rT.useState)(!1), eT = (0, rT.useRef)(0), LT = (0, rT.useRef)(!1), ET = (0, rT.useRef)(!1), iT = (0, rT.useRe … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L34-L35) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L34-L35)

```diff
-         const xx = null !== Zx && void 0 !== Zx ? Zx : "Rested Speed";
-         cx.gameBridge.send("wakeUp", nx ? xx : null), gx.current = null, Hx(!1), ax(null), Ax(1), Qx(!1), wx(!1)
+         const TT = null !== BT && void 0 !== BT ? BT : "Rested Speed";
+         oT.gameBridge.send("wakeUp", bT ? TT : null), cT.current = null, NT(!1), uT(null), XT(1), lT(!1), gT(!1)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L41-L42` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L41-L42) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L41-L42)

```diff
-       return (0, rx.g)("PlayerPhysicsTypeUpdate", (xx => {
-         xx !== gx.current && (gx.current = xx, xx === Bx.r.SLEEPING ? (Xx.current || (Dx.current = cx.gameBridge.lookup("cameraZoom", null), Xx.current = !0), Fx.current = !0, cx.gameBridge.send("setCameraZoom", 3), Hx(!0), Ax(function() {
+       return (0, yT.i)("PlayerPhysicsTypeUpdate", (TT => {
+         TT !== cT.current && (cT.current = TT, TT === xT.q.SLEEPING ? (ET.current || (eT.current = oT.gameBridge.lookup("cameraZoom", null), ET.current = !0), LT.current = !0, oT.gameBridge.send("setCameraZoom", 3), NT(!0), XT(function() {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L44-L46` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L44-L46) · [Before (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L44-L46)

```diff
-             if (Px.b.leafBeds.includes(xx)) return console.log(`Found leaf bed: ${xx}`), 1;
-             if (Px.b.woolBeds.includes(xx)) return console.log(`Found woold bed: ${xx}`), 2;
-             if (Px.b.strongBeds.includes(xx)) return console.log(`Found strong bed ${xx}`), 3
+             if (WT.e.leafBeds.includes(TT)) return console.log(`Found leaf bed: ${TT}`), 1;
+             if (WT.e.woolBeds.includes(TT)) return console.log(`Found woold bed: ${TT}`), 2;
+             if (WT.e.strongBeds.includes(TT)) return console.log(`Found strong bed ${TT}`), 3
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L51)

```diff
-         (0, fx.o)(ux)
+         (0, GT.l)(MT)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L53-L54` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L53-L54) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L53-L54)

```diff
-         Ex ? (0, fx.p)(ux) : ((0, fx.o)(ux), Fx.current && (cx.gameBridge.send("setCameraZoom", Dx.current), Fx.current = !1))
-       }), [Ex]), (0, dx.t)("overlay", qx, Ix, Ex), (0, Gx.jsx)(Kx.d, {
+         wT ? (0, GT.n)(MT) : ((0, GT.l)(MT), LT.current && (oT.gameBridge.send("setCameraZoom", eT.current), LT.current = !1))
+       }), [wT]), (0, AT.m)("overlay", iT, jT, wT), (0, DT.jsx)(dT.d, {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L70` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L70) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L70)

```diff
-               children: ox.i.map((Ex => (0, Gx.jsxs)(Rx, {
+               children: YT.f.map((wT => (0, DT.jsxs)(fT, {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L72` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L72) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L72)

```diff
-                 Fo: Zx,
+                 PY: BT,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L76)

```diff
-                   children: [(0, Gx.jsx)(Tx.c, {
+                   children: [(0, DT.jsx)(VT.d, {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L80)

```diff
-                   }), ox.g[Ex].shortName]
+                   }), YT.e[wT].shortName]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L83-L84` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L83-L84) · [Before (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L83-L84)

```diff
-                   children: xx(ox.g[Ex].description, {
-                     time: ox.g[Ex].effectLevelDurations[tx] / 6e4
+                   children: TT(YT.e[wT].description, {
+                     time: YT.e[wT].effectLevelDurations[kT] / 6e4
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L95)

```diff
-                   nx ? Vx() : (Qx(!0), (0, Yx.eb)((() => {
+                   bT ? KT() : (lT(!0), (0, RT.mb)((() => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L101)

```diff
-                   children: [(0, Gx.jsx)(Sx.c, {
+                   children: [(0, DT.jsx)(ST.d, {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L111) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L111)

```diff
-                   children: (0, Gx.jsx)(Tx.c, {
+                   children: (0, DT.jsx)(VT.d, {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L120` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L120) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L120)

```diff
-                   children: (0, Gx.jsx)(Tx.c, {
+                   children: (0, DT.jsx)(VT.d, {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L129)

```diff
-                   children: (0, Gx.jsx)(Tx.c, {
+                   children: (0, DT.jsx)(VT.d, {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L145)

```diff
-         Fo: Kx,
+         PY: dT,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L153)

```diff
-       }) : (0, Gx.jsx)(px.i, {
+       }) : (0, DT.jsx)(hT.j, {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L161) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L161)

```diff
-   42058: (xx, Ex, Hx) => {
+   41828: (TT, wT, NT) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L165-L172` → after: `L165-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L165-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L165-L172) · [Before (L165-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L165-L172)

```diff
-     var Kx = Hx(11579);
-     var rx = Hx(30),
-       vx = Hx(11469),
-       Bx = Hx(11483),
-       ox = Hx(10850),
-       fx = Hx(10876),
-       cx = Hx(10859),
-       Tx = Hx(10825);
+     var dT = NT(11575);
+     var yT = NT(32),
+       rT = NT(11477),
+       xT = NT(11486),
+       YT = NT(10866),
+       GT = NT(10906),
+       oT = NT(10882),
+       VT = NT(10837);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L178) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L178)

```diff
-         const Kx = (0, Tx.k)(xx, Ex.lookDeadzone);
+         const dT = (0, VT.h)(TT, wT.lookDeadzone);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L197) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L197)

```diff
-             const rx = (0, Tx.i)((0, Tx.k)(xx, Ex.lookDeadzone), Ex.lookCurve),
+             const yT = (0, VT.e)((0, VT.h)(TT, wT.lookDeadzone), wT.lookCurve),
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L218-L225` → after: `L218-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L218-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L218-L225) · [Before (L218-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L218-L225)

```diff
-     var Zx = Hx(1513),
-       jx = Hx(6100),
-       Yx = Hx(40926),
-       Sx = Hx(2162),
-       dx = Hx(1388),
-       Gx = Hx(10887),
-       ux = Hx(11370),
-       ax = Hx(11499);
+     var BT = NT(1538),
+       FT = NT(6150),
+       RT = NT(40718),
+       ST = NT(2211),
+       AT = NT(1407),
+       DT = NT(10922),
+       MT = NT(11375),
+       uT = NT(11502);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L227) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L227)

```diff
-         emoteWheel: vx.d,
+         emoteWheel: rT.e,
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L233) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L233)

```diff
-       bx = xx => (0, Zx.n)().includes(xx),
+       UT = TT => (0, BT.j)().includes(TT),
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L235-L236` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L235-L236) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L235-L236)

```diff
-         isOpen: vx.f,
-         openButton: () => (0, ox.j)("emoteWheel"),
+         isOpen: rT.i,
+         openButton: () => (0, YT.m)("emoteWheel"),
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L238` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L238) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L238)

```diff
-           rx.l.ap("emoteWheelPadAim", xx)
+           yT.h.Xh("emoteWheelPadAim", TT)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L241)

```diff
-           rx.l.ap("requestEmoteWheelPadCommit", xx)
+           yT.h.Xh("requestEmoteWheelPadCommit", TT)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L244) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L244)

```diff
-           rx.l.ap("requestEmoteWheelClose")
+           yT.h.Xh("requestEmoteWheelClose")
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L248) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L248)

```diff
-         openButton: () => (0, ox.j)("chat"),
+         openButton: () => (0, YT.m)("chat"),
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L250) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L250)

```diff
-           rx.l.ap(ux.d, xx)
+           yT.h.Xh(MT.d, TT)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L253` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L253) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L253)

```diff
-           rx.l.ap(ux.i, xx)
+           yT.h.Xh(MT.i, TT)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L256) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L256)

```diff
-           rx.l.ap(ux.g)
+           yT.h.Xh(MT.h)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L261` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L261) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L261)

```diff
-         openButton: () => (0, ox.j)("actionButton"),
+         openButton: () => (0, YT.m)("actionButton"),
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L263) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L263)

```diff
-           rx.l.ap(ax.b, xx)
+           yT.h.Xh(uT.e, TT)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L266` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L266) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L266)

```diff
-           rx.l.ap(ax.f, xx)
+           yT.h.Xh(uT.i, TT)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L269) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L269)

```diff
-           rx.l.ap(ax.d)
+           yT.h.Xh(uT.f)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L274` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L274) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L274)

```diff
-         return null !== (xx = Qx.find((xx => xx.isOpen()))) && void 0 !== xx ? xx : null
+         return null !== (TT = lT.find((TT => TT.isOpen()))) && void 0 !== TT ? TT : null
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L276-L291` → after: `L276-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L276-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L276-L291) · [Before (L276-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L276-L291)

```diff
-       wx = xx => (0, ox.H)(xx.openButton()),
-       Dx = (xx, Ex) => !(0, Tx.E)(xx.frame.values, Ex);
-     var Fx = Hx(25),
-       Xx = Hx(452),
-       qx = Hx(1987),
-       gx = Hx(6111),
-       Vx = Hx(11360),
-       Ix = Hx(10879),
-       lx = Hx(1722),
-       yx = Hx(2111),
-       Ux = Hx(11310),
-       kx = Hx(11493),
-       Mx = Hx(2437),
-       Jx = Hx(11415),
-       ex = Hx(11406),
-       mx = Hx(11363);
+       gT = TT => (0, YT.Y)(TT.openButton()),
+       eT = (TT, wT) => !(0, VT.N)(TT.frame.values, wT);
+     var LT = NT(26),
+       ET = NT(425),
+       iT = NT(2026),
+       cT = NT(6165),
+       KT = NT(11358),
+       jT = NT(10913),
+       PT = NT(1777),
+       qT = NT(2147),
+       zT = NT(11326),
+       sT = NT(11498),
+       aT = NT(2496),
+       pT = NT(11418),
+       nT = NT(11416),
+       vT = NT(11366);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L331` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L331) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L331)

```diff
-         const Hx = new mx.d,
+         const NT = new vT.b,
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L374-L376` → after: `L374-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L374-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L374-L376) · [Before (L374-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L374-L376)

```diff
-             const Zx = (0, Jx.h)(xx.contextActionInputs()),
-               jx = null !== (Px = Zx[0]) && void 0 !== Px ? Px : Wx;
-             (0, ex.d)((0, Jx.d)(jx) ? jx : null);
+             const BT = (0, pT.l)(TT.contextActionInputs()),
+               FT = null !== (WT = BT[0]) && void 0 !== WT ? WT : CT;
+             (0, nT.e)((0, pT.d)(FT) ? FT : null);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L379` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L379) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L379)

```diff
-             const Sx = (0, ox.j)("actionButton");
+             const ST = (0, YT.m)("actionButton");
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L382` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L382) · [Before (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L382)

```diff
-               "tap" === xx ? vx(Bx, jx, [Sx], px) : "hold" === xx && (fx.e.consumeButton(Sx), rx.l.ap(ax.h, Zx))
+               "tap" === TT ? rT(xT, FT, [ST], hT) : "hold" === TT && (GT.d.consumeButton(ST), yT.h.Xh(uT.j, BT))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L384) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L384)

```diff
-             Ex && px - Ex.atMs >= 40 && !Ex.heldBy.some((xx => (0, Tx.E)(cx.frame.values, xx))) && Kx()
+             wT && hT - wT.atMs >= 40 && !wT.heldBy.some((TT => (0, VT.N)(oT.frame.values, TT))) && dT()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L387) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L387)

```diff
-             vx(xx, Ex, [(0, ox.j)("menuConfirm"), (0, ox.j)("actionButton")], performance.now())
+             rT(TT, wT, [(0, YT.m)("menuConfirm"), (0, YT.m)("actionButton")], performance.now())
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L390` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L390) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L390)

```diff
-             Hx.release(), Kx(), (0, ex.d)(null), (0, ex.g)(!1)
+             NT.release(), dT(), (0, nT.e)(null), (0, nT.g)(!1)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L394-L398` → after: `L394-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L394-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L394-L398) · [Before (L394-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L394-L398)

```diff
-     var zx = Hx(10817);
-     var Nx = Hx(11428),
-       Cx = Hx(4058),
-       sx = Hx(10873),
-       xE = Hx(11573);
+     var IT = NT(10830);
+     var tT = NT(11426),
+       QT = NT(4103),
+       HT = NT(10902),
+       Tw = NT(11570);
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L416-L419` → after: `L416-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L416-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L416-L419) · [Before (L416-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L416-L419)

```diff
-     var HE = Hx(11560),
-       KE = Hx(11434),
-       rE = Hx(11437),
-       vE = Hx(11446);
+     var Nw = NT(11548),
+       dw = NT(11435),
+       yw = NT(11444),
+       rw = NT(11452);
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L422` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L422) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L422)

```diff
-         this.bodies = xx, this.gesture = new mx.d, this.zoomBodies = null
+         this.bodies = TT, this.gesture = new vT.b, this.zoomBodies = null
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L438-L441` → after: `L438-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L438-L441) · [Before (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L438-L441)

```diff
-     var oE = Hx(11319),
-       fE = Hx(11380);
-     const cE = () => oE.b[(0, cx.g)().tapHoldTime].wheelMs,
-       TE = () => ((0, Vx.b)(), (0, fE.b)("controllerMenuKey")),
+     var Yw = NT(11328),
+       Gw = NT(11393);
+     const ow = () => Yw.e[(0, oT.g)().tapHoldTime].wheelMs,
+       Vw = () => ((0, KT.b)(), (0, Gw.c)("controllerMenuKey")),
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L472` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L472) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L472)

```diff
-           Bx = rx.l.subscribe("appManagerUpdated|activeInputDevice", (Ex => {
+           xT = yT.h.subscribe("appManagerUpdated|activeInputDevice", (wT => {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L483-L484` → after: `L483-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L483-L484) · [Before (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L483-L484)

```diff
-           Dx = new mx.d,
-           Vx = new mx.d,
+           eT = new vT.b,
+           KT = new vT.b,
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L486` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L486) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L486)

```diff
-           Jx = rx.l.subscribe(ax.j, (Ex => {
+           pT = yT.h.subscribe(uT.l, (wT => {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L499-L501` → after: `L499-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L499-L501) · [Before (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L499-L501)

```diff
-         const jE = (0, Ux.e)(Tx.Z),
-           YE = (0, Ux.e)(Tx.Z),
-           SE = new mx.d;
+         const Fw = (0, zT.c)(VT.db),
+           Rw = (0, zT.c)(VT.db),
+           Sw = new vT.b;
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L505) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L505)

```diff
-             jE.reset(), YE.reset(), SE.release(), GE.release(), (0, vE.f)(!1), wx.release(), ex.cancel(), (0, rE.d)(!1), Ox.cancel(), Mx.release(), Dx.release(), Vx.release(), Zx()
+             Fw.reset(), Rw.reset(), Sw.release(), Dw.release(), (0, rw.f)(!1), gT.release(), nT.cancel(), (0, yw.f)(!1), OT.cancel(), aT.release(), eT.release(), KT.release(), BT()
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L527) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L527)

```diff
-                 const Hx = (0, Tx.k)(xx, Ex),
+                 const NT = (0, VT.h)(TT, wT),
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L537` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L537) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L537)

```diff
-               Zx = (0, ox.j)("sprint");
+               BT = (0, YT.m)("sprint");
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L545) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L545)

```diff
-               const Bx = Hx ? vx : xx.latchedAtMs,
+               const xT = NT ? rT : TT.latchedAtMs,
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L569-L570` → after: `L569-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L569-L570) · [Before (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L569-L570)

```diff
-             }), Ex.running = Hx.running, Ex.sprintHeld = Kx.isHeld(Zx), Ex.x = Px.x, Ex.y = Px.y, Ex.magnitude = Px.speed, Ex.headingOffset = Px.headingOffset, Px.magnitude > 0 && (!Wx || fx - fE >= 1e3) && (fE = fx, rx.l.ap("stickMoved")), Wx = Px.magnitude > 0;
-             const jx = (0, ox.j)("jump");
+             }), wT.running = NT.running, wT.sprintHeld = dT.isHeld(BT), wT.x = WT.x, wT.y = WT.y, wT.magnitude = WT.speed, wT.headingOffset = WT.headingOffset, WT.magnitude > 0 && (!CT || GT - Gw >= 1e3) && (Gw = GT, yT.h.Xh("stickMoved")), CT = WT.magnitude > 0;
+             const FT = (0, YT.m)("jump");
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L572` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L572) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L572)

```diff
-             const Yx = (0, ox.j)("sneak"),
+             const RT = (0, YT.m)("sneak"),
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L576` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L576) · [Before (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L576)

```diff
-                 sneakTogglePressed: GE.update(Kx, (0, ox.j)("sneakToggle"), fx, cE(), xx.zoomAllowed())
+                 sneakTogglePressed: Dw.update(dT, (0, YT.m)("sneakToggle"), GT, ow(), TT.zoomAllowed())
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L584-L585` → after: `L584-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L584-L585) · [Before (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L584-L585)

```diff
-             const Hx = (0, ox.j)("chat");
-             if ("off" === (0, cx.g)().quickChat) return void(xx.wasPressed(Hx) && (fx.e.consumeButton(Hx), rx.l.ap(Nx.d)));
+             const NT = (0, YT.m)("chat");
+             if ("off" === (0, oT.g)().quickChat) return void(TT.wasPressed(NT) && (GT.d.consumeButton(NT), yT.h.Xh(tT.d)));
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L587` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L587) · [Before (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L587)

```diff
-             "tap" === Kx || "hold" === Kx && null === (0, yx.d)() ? rx.l.ap(Nx.d) : "hold" === Kx && (fx.e.consumeButton(Hx), rx.l.ap(ux.k))
+             "tap" === dT || "hold" === dT && null === (0, qT.e)() ? yT.h.Xh(tT.d) : "hold" === dT && (GT.d.consumeButton(NT), yT.h.Xh(MT.k))
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L592-L593` → after: `L592-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L592-L593) · [Before (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L592-L593)

```diff
-                 Kx = (0, ox.j)("emoteWheel");
-               if ("wheel" === (0, cx.g)().emoteButton) return xx.wasPressed(Kx) && (fx.e.consumeButton(Kx), rx.l.ap("requestEmoteWheelPadOpen", !0)), (0, kx.d)() !== Hx;
+                 dT = (0, YT.m)("emoteWheel");
+               if ("wheel" === (0, oT.g)().emoteButton) return TT.wasPressed(dT) && (GT.d.consumeButton(dT), yT.h.Xh("requestEmoteWheelPadOpen", !0)), (0, sT.d)() !== NT;
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L595-L598` → after: `L595-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L595-L598) · [Before (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L595-L598)

```diff
-               return "tap" === vx ? rx.l.ap("requestEmoteRepeatLast") : "hold" === vx && (fx.e.consumeButton(Kx), rx.l.ap("requestEmoteWheelPadOpen", !1)), (0, kx.d)() !== Hx
-             })(Ex, Hx) || AE(Ex, Hx), Ex.wasPressed((0, ox.j)("inventory")) && (fx.e.consumeButton((0, ox.j)("inventory")), (0, qx.O)(TE(), "inventory", xx.hasFullInventory())), Ex.wasPressed((0, ox.j)("pause")) && (fx.e.consumeButton((0, ox.j)("pause")), (0, gx.d)() === Xx.l.SOC … [truncated]
-               if ("shop" === (0, sx.b)()) return rx.l.ap(xE.m), void(0, qx.M)(xx, Xx.l.SHOP, !0);
-               (0, qx.Q)(xx, Ex, (0, Cx.w)())
+               return "tap" === rT ? yT.h.Xh("requestEmoteRepeatLast") : "hold" === rT && (GT.d.consumeButton(dT), yT.h.Xh("requestEmoteWheelPadOpen", !1)), (0, sT.d)() !== NT
+             })(wT, NT) || Xw(wT, NT), wT.wasPressed((0, YT.m)("inventory")) && (GT.d.consumeButton((0, YT.m)("inventory")), (0, iT.T)(Vw(), "inventory", TT.hasFullInventory())), wT.wasPressed((0, YT.m)("pause")) && (GT.d.consumeButton((0, YT.m)("pause")), (0, cT.d)() === ET.i.SOC … [truncated]
+               if ("shop" === (0, HT.c)()) return yT.h.Xh(Tw.k), void(0, iT.R)(TT, ET.i.SHOP, !0);
+               (0, iT.U)(TT, wT, (0, QT.s)())
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L604` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L604) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L604)

```diff
-               const Kx = (0, ox.j)("attack"),
+               const dT = (0, YT.m)("attack"),
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L606-L609` → after: `L606-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L606-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L606-L609) · [Before (L606-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L606-L609)

```diff
-               rx && !ex.isLatched() && (Qx = xx.targetsBlock()), ex.update(rx, Ex.isHeld(Kx), Hx, "toggle" === (0, cx.g)().attackMode), ex.isLatched() && Qx ? nx.update(xx.targetsBlock(), Hx) && ex.unlatch() : nx.reset(), (0, rE.d)(ex.isLatched())
-             })(Ex, Hx), Ox.update(Ex.wasPressed((0, ox.j)("use")), Ex.isHeld((0, ox.j)("use")), Hx, !1), jE.update(Ex.isHeld((0, ox.j)("hotbarPrevious")), Hx) && xx.scrollHotbar(-1), YE.update(Ex.isHeld((0, ox.j)("hotbarNext")), Hx) && xx.scrollHotbar(1), ((Ex, Hx, Kx) => {
-               const rx = (0, ox.j)("perspective"),
-                 vx = (0, ox.j)("pickBlock"),
+               yT && !nT.isLatched() && (lT = TT.targetsBlock()), nT.update(yT, wT.isHeld(dT), NT, "toggle" === (0, oT.g)().attackMode), nT.isLatched() && lT ? bT.update(TT.targetsBlock(), NT) && nT.unlatch() : bT.reset(), (0, yw.f)(nT.isLatched())
+             })(wT, NT), OT.update(wT.wasPressed((0, YT.m)("use")), wT.isHeld((0, YT.m)("use")), NT, !1), Fw.update(wT.isHeld((0, YT.m)("hotbarPrevious")), NT) && TT.scrollHotbar(-1), Rw.update(wT.isHeld((0, YT.m)("hotbarNext")), NT) && TT.scrollHotbar(1), ((wT, NT, dT) => {
+               const yT = (0, YT.m)("perspective"),
+                 rT = (0, YT.m)("pickBlock"),
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L619` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L619) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L619)

```diff
-               const rx = (0, ox.j)("drop");
+               const yT = (0, YT.m)("drop");
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L623` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L623) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L623)

```diff
-                 "off" !== xx.buttonRepeat && (px = Kx, hx = oE.b[xx.tapHoldTime].dropStackMs, (0, KE.f)(hx))
+                 "off" !== TT.buttonRepeat && (hT = dT, mT = Yw.e[TT.tapHoldTime].dropStackMs, (0, dw.f)(mT))
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L628` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L628) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L628)

```diff
-           nE = fx.e.register({
+           bw = GT.d.register({
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L631-L633` → after: `L631-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L631-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L631-L633) · [Before (L631-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L631-L633)

```diff
-               const Ex = Wx && "keyboardMouse" === Fx.d.get("activeInputDevice") && !(0, Ix.C)(),
-                 Hx = (0, Ix.l)() ? [Ax] : [];
-               return ((0, Ix.l)() || Ex) && (0, Gx.h)(Hx) && xx.hasPlayer()
+               const wT = CT && "keyboardMouse" === LT.b.get("activeInputDevice") && !(0, jT.E)(),
+                 NT = (0, jT.h)() ? [XT] : [];
+               return ((0, jT.h)() || wT) && (0, DT.d)(NT) && TT.hasPlayer()
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L644` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L644) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L644)

```diff
-                 } : xx)(xx, ((xx, Ex, Hx) => Hx && xx.gyroAiming && "button" === xx.gyroActivation && xx.gyroButton !== Ex ? xx.gyroButton : null)(Hx, (0, ox.j)("pause"), (0, Kx.c)().isSupported())),
+                 } : TT)(TT, ((TT, wT, NT) => NT && TT.gyroAiming && "button" === TT.gyroActivation && TT.gyroButton !== wT ? TT.gyroButton : null)(NT, (0, YT.m)("pause"), (0, dT.b)().isSupported())),
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L646` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L646) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L646)

```diff
-               return (0, Ix.l)() ? (PE = !1, (0, Gx.h)() ? (ZE = !1, wx.update(Bx.look, Hx, rx.isHeld((0, ox.j)("use"))), tE(rx, Bx.move, Ex), void QE(rx, Ex)) : (ZE || (ZE = !0, vx.lostToPadScreen(), aE()), void AE(rx, Ex))) : (PE || (uE(), PE = !0), void tE(rx, Bx.move, Ex))
+               return (0, jT.h)() ? (Ww = !1, (0, DT.d)() ? (Bw = !1, gT.update(xT.look, NT, yT.isHeld((0, YT.m)("use"))), kw(yT, xT.move, wT), void lw(yT, wT)) : (Bw || (Bw = !0, rT.lostToPadScreen(), uw()), void Xw(yT, wT))) : (Ww || (Mw(), Ww = !0), void kw(yT, xT.move, wT))
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L649` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L649) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L649)

```diff
-               (0, Ix.l)() && vx.lostToPadScreen(), aE(xx)
+               (0, jT.h)() && rT.lostToPadScreen(), uw(TT)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L652` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L652) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L652)

```diff
-               (0, Ix.l)() && (0, Gx.h)(tx) && xx.hasPlayer() ? tE(Ex, Px(Ex, (0, cx.g)().swapSticks).move, performance.now(), !0) : aE()
+               (0, jT.h)() && (0, DT.d)(kT) && TT.hasPlayer() ? kw(wT, WT(wT, (0, oT.g)().swapSticks).move, performance.now(), !0) : uw()
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L656` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L656) · [Before (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L656)

```diff
-             const Ex = [(0, Gx.n)(Ax, (() => xx.hasPlayer() && xx.isPlayerDead())), (0, Gx.n)("sleeping", (() => bx(Yx.i))), (0, Gx.n)("turnstile", (() => bx(dx.j))), (0, Gx.n)("videoAd", Sx.f), (0, Gx.n)("replay", (() => (0, jx.c)() || xx.isReplayMode())), (0, Gx.n)("freeCamera" … [truncated]
+             const wT = [(0, DT.i)(XT, (() => TT.hasPlayer() && TT.isPlayerDead())), (0, DT.i)("sleeping", (() => UT(RT.e))), (0, DT.i)("turnstile", (() => UT(AT.h))), (0, DT.i)("videoAd", ST.f), (0, DT.i)("replay", (() => (0, FT.f)() || TT.isReplayMode())), (0, DT.i)("freeCamera" … [truncated]
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L658` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L658) · [Before (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L658)

```diff
-               return (0, Gx.n)(Ex, Hx)
+               return (0, DT.i)(wT, NT)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L665-L666` → after: `L665-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L665-L666) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L665-L666)

```diff
-             const xx = rx.l.subscribe(zx.e, (xx => {
-               !xx && (0, Ix.l)() && "inGame" === Fx.d.get("gameState") && rx.l.ap("showBottomMessage", {
+             const TT = yT.h.subscribe(IT.b, (TT => {
+               !TT && (0, jT.h)() && "inGame" === LT.b.get("gameState") && yT.h.Xh("showBottomMessage", {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L675` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L675) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L675)

```diff
-               rx.l.unsubscribe(xx)
+               yT.h.unsubscribe(TT)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L679` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L679) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L679)

```diff
-           aE(), xx.uninstall(), (0, HE.e)(!1), (0, vE.f)(!1), rx.l.unsubscribe(Bx), rx.l.unsubscribe(Jx), nE(), wE(), DE(), wx.uninstall()
+           uw(), TT.uninstall(), (0, Nw.d)(!1), (0, rw.f)(!1), yT.h.unsubscribe(xT), yT.h.unsubscribe(pT), bw(), gw(), ew(), gT.uninstall()
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L682-L691` → after: `L682-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L682-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L682-L691) · [Before (L682-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L682-L691)

```diff
-     var ZE = Hx(2460),
-       jE = Hx(42067),
-       YE = Hx(7158),
-       SE = Hx(7143),
-       dE = Hx(42071),
-       GE = Hx(40091),
-       uE = Hx(7162),
-       aE = Hx(42144),
-       RE = Hx(4003),
-       tE = Hx(42146);
+     var Bw = NT(2517),
+       Fw = NT(41830),
+       Rw = NT(7252),
+       Sw = NT(7235),
+       Aw = NT(41837),
+       Dw = NT(39907),
+       Mw = NT(7258),
+       uw = NT(41915),
+       fw = NT(4050),
+       kw = NT(41921);
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L693-L694` → after: `L693-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L693-L694) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L693-L694)

```diff
-         const Ex = uE.e.indexOf(xx);
-         if (Ex < 0) throw new Error(`No core action "${xx}"`);
+         const wT = Mw.d.indexOf(TT);
+         if (wT < 0) throw new Error(`No core action "${TT}"`);
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L710) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L710)

```diff
-         (0, RE.q)(YE.L.PadAction, xx, 0, 0, (0, RE.o)(Ex, performance.now()))
+         (0, fw.r)(Rw.Q.PadAction, TT, 0, 0, (0, fw.q)(wT, performance.now()))
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L713` → after: `L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L713) · [Before (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L713)

```diff
-         VE(xx, jE.kd.Down)
+         jw(TT, Fw.qd.Down)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L722-L723` → after: `L722-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L722-L723) · [Before (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L722-L723)

```diff
-         const xx = (0, GE.i)();
-         return null !== xx && void 0 !== xx && xx.isCoreRunning ? xx : null
+         const TT = (0, Dw.k)();
+         return null !== TT && void 0 !== TT && TT.isCoreRunning ? TT : null
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L725-L726` → after: `L725-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L725-L726) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L725-L726)

```diff
-       kE = xx => jE.y.playerFlags(xx.api.apiView, 0),
-       ME = xx => null !== xx && jE.y.targetBlockId(xx.api.apiView, 0) !== jE.Xc,
+       aw = TT => Fw.r.playerFlags(TT.api.apiView, 0),
+       pw = TT => null !== TT && Fw.r.targetBlockId(TT.api.apiView, 0) !== Fw.Xc,
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L728` → after: `L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L728) · [Before (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L728)

```diff
-         const xx = (0, Kx.c)(),
+         const TT = (0, dT.b)(),
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L732` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L732) · [Before (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L732)

```diff
-             (0, RE.q)(YE.L.PadLook, jE.sd.Rate, xx, Ex, 0)
+             (0, fw.r)(Rw.Q.PadLook, Fw.Bd.Rate, TT, wT, 0)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L743` → after: `L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L743) · [Before (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L743)

```diff
-             0 === fx.Sy && 0 === fx.Fy || (0, RE.q)(YE.L.PadLook, jE.sd.Gyro, fx.Sy, fx.Fy, 0)
+             0 === GT.uC && 0 === GT.gC || (0, fw.r)(Rw.Q.PadLook, Fw.Bd.Gyro, GT.uC, GT.gC, 0)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L751` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L751) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L751)

```diff
-         return null !== xx && 0 !== (kE(xx) & jE.xd.PadSneakToggled)
+         return null !== TT && 0 !== (aw(TT) & Fw.Hd.PadSneakToggled)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L756` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L756) · [Before (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L756)

```diff
-             return (0, aE.d)(), xx(...arguments)
+             return (0, uw.e)(), TT(...arguments)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L759` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L759) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L759)

```diff
-             primaryFireDown: Ex((xx => (VE(bE, jE.kd.Down | (xx ? jE.kd.Repeat : 0)), 0))),
+             primaryFireDown: wT((TT => (jw(Uw, Fw.qd.Down | (TT ? Fw.qd.Repeat : 0)), 0))),
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L780` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L780) · [Before (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L780)

```diff
-               VE(jE.od.Drop, jE.kd.Down | (xx ? jE.kd.Stack : 0))
+               jw(Fw.ud.Drop, Fw.qd.Down | (TT ? Fw.qd.Stack : 0))
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L808` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L808) · [Before (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L808)

```diff
-                 bits: jE.rd.Peek,
+                 bits: Fw.yd.Peek,
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L811` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L811) · [Before (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L811)

```diff
-               const Ex = xx.sneakHeld ? jE.rd.SneakHeld : 0;
+               const wT = TT.sneakHeld ? Fw.yd.SneakHeld : 0;
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L813` → after: `L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L813) · [Before (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L813)

```diff
-                 bits: Ex | jE.rd.SneakHoldMode,
+                 bits: wT | Fw.yd.SneakHoldMode,
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L820` → after: `L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L820) · [Before (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L820)

```diff
-             null !== (rx = UE()) && void 0 !== rx && rx.padMove(xx.x, xx.y, xx.magnitude, xx.headingOffset, (xx => jE.rd.Active | (xx.jumpHeld ? jE.rd.JumpHeld : 0) | (xx.jumpPressed ? jE.rd.JumpPressed : 0) | (xx.running ? jE.rd.Running : 0) | (xx.sprintHeld ? jE.rd.SprintHeld : … [truncated]
+             null !== (yT = sw()) && void 0 !== yT && yT.padMove(TT.x, TT.y, TT.magnitude, TT.headingOffset, (TT => Fw.yd.Active | (TT.jumpHeld ? Fw.yd.JumpHeld : 0) | (TT.jumpPressed ? Fw.yd.JumpPressed : 0) | (TT.running ? Fw.yd.Running : 0) | (TT.sprintHeld ? Fw.yd.SprintHeld : … [truncated]
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L824-L825` → after: `L824-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L824-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L824-L825) · [Before (L824-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L824-L825)

```diff
-             Ex && (Ex = !(null !== (xx = UE()) && void 0 !== xx && xx.padMove(0, 0, 0, 0, 0, 0)), Kx(), Hx = (0, SE.z)((() => {
-               Kx(), (0, HE.e)(eE())
+             wT && (wT = !(null !== (TT = sw()) && void 0 !== TT && TT.padMove(0, 0, 0, 0, 0, 0)), dT(), NT = (0, Sw.v)((() => {
+               dT(), (0, Nw.d)(vw())
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L831` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L831) · [Before (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L831)

```diff
-             "touch" === xx ? ((0, HE.e)(!1), null !== (Hx = UE()) && void 0 !== Hx && Hx.padMove(0, 0, 0, 0, jE.rd.EndToggle, 0) && (Ex = !1)) : "gamepad" === xx && (0, HE.e)(eE())
+             "touch" === TT ? ((0, Nw.d)(!1), null !== (NT = sw()) && void 0 !== NT && NT.padMove(0, 0, 0, 0, Fw.yd.EndToggle, 0) && (wT = !1)) : "gamepad" === TT && (0, Nw.d)(vw())
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L840` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L840) · [Before (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L840)

```diff
-             return null !== xx && 0 !== (kE(xx) & jE.xd.Replay)
+             return null !== TT && 0 !== (aw(TT) & Fw.Hd.Replay)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L844` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L844) · [Before (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L844)

```diff
-             return null !== xx && 0 !== (kE(xx) & jE.xd.FreeCam)
+             return null !== TT && 0 !== (aw(TT) & Fw.Hd.FreeCam)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L851-L852` → after: `L851-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L851-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L851-L852) · [Before (L851-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L851-L852)

```diff
-           pickBlockAllowed: () => !!ZE.d.get("creative") && !!ZE.d.get("canPickBlocks"),
-           zoomAllowed: () => !!ZE.d.get("canUseZoomKey"),
+           pickBlockAllowed: () => !!Bw.b.get("creative") && !!Bw.b.get("canPickBlocks"),
+           zoomAllowed: () => !!Bw.b.get("canUseZoomKey"),
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L854` → after: `L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L854) · [Before (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L854)

```diff
-             VE(jE.od.Hotbar, jE.kd.Down | (xx > 0 ? jE.kd.Next : 0))
+             jw(Fw.ud.Hotbar, Fw.qd.Down | (TT > 0 ? Fw.qd.Next : 0))
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L856` → after: `L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L856) · [Before (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L856)

```diff
-           hasFullInventory: dE.k,
+           hasFullInventory: Aw.q,
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L858-L859` → after: `L858-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L858-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L858-L859) · [Before (L858-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L858-L859)

```diff
-             lobbyLeaderboardInfo: ZE.d.get("lobbyLeaderboardInfo"),
-             lobbyManage: ZE.d.get("lobbyManage")
+             lobbyLeaderboardInfo: Bw.b.get("lobbyLeaderboardInfo"),
+             lobbyManage: Bw.b.get("lobbyManage")
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L866-L867` → after: `L866-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L866-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L866-L867) · [Before (L866-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L866-L867)

```diff
-               customButtons: null !== (Hx = ZE.d.get("customButtons")) && void 0 !== Hx ? Hx : null,
-               touchscreenActionButton: null !== (Kx = ZE.d.get("touchscreenActionButton")) && void 0 !== Kx ? Kx : null
+               customButtons: null !== (NT = Bw.b.get("customButtons")) && void 0 !== NT ? NT : null,
+               touchscreenActionButton: null !== (dT = Bw.b.get("touchscreenActionButton")) && void 0 !== dT ? dT : null
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L881` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L881) · [Before (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L881)

```diff
-             return fx.e.register({
+             return GT.d.register({
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L895` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L895) · [Before (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L895)

```diff
-                 if (null !== (0, Gx.d)([...tx, ...null !== (rx = vx.keptOpenBy) && void 0 !== rx ? rx : []])) return void vx.close();
+                 if (null !== (0, DT.b)([...kT, ...null !== (yT = rT.keptOpenBy) && void 0 !== yT ? yT : []])) return void rT.close();
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L899-L902` → after: `L899-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L899-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L899-L902) · [Before (L899-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L899-L902)

```diff
-                 xx !== vx ? (xx = vx, Ex = !Dx(Kx, Tx) || Math.hypot(hx.x, hx.y) >= Bx.F, Hx = !1) : Hx && (Hx = !1, Dx(Kx, Tx) && (Ex = !1)), vx.aim(hx);
-                 const Zx = (0, ox.j)("menuConfirm"),
-                   jx = (0, ox.j)("menuBack");
-                 return Kx.wasPressed(jx) ? (fx.e.consumeButton(jx), void vx.close()) : Kx.wasPressed(Zx) || Kx.wasPressed(Tx) ? (fx.e.consumeButton(Zx), fx.e.consumeButton(Tx), void vx.commit(!1)) : void(Ex && Dx(Kx, Tx) && (Ex = !1, vx.commit(!0)))
+                 TT !== rT ? (TT = rT, wT = !eT(dT, VT) || Math.hypot(mT.x, mT.y) >= xT.E, NT = !1) : NT && (NT = !1, eT(dT, VT) && (wT = !1)), rT.aim(mT);
+                 const BT = (0, YT.m)("menuConfirm"),
+                   FT = (0, YT.m)("menuBack");
+                 return dT.wasPressed(FT) ? (GT.d.consumeButton(FT), void rT.close()) : dT.wasPressed(BT) || dT.wasPressed(VT) ? (GT.d.consumeButton(BT), GT.d.consumeButton(VT), void rT.commit(!1)) : void(wT && eT(dT, VT) && (wT = !1, rT.commit(!0)))
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L915` → after: `L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L915) · [Before (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L915)

```diff
-   42092: (xx, Ex, Hx) => {
+   41852: (TT, wT, NT) => {
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L917-L919` → after: `L917-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L917-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L917-L919) · [Before (L917-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L917-L919)

```diff
-       d: () => cx,
-       g: () => fx,
-       k: () => ox
+       b: () => oT,
+       f: () => GT,
+       j: () => YT
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L921-L922` → after: `L921-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L921-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L921-L922) · [Before (L921-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L921-L922)

```diff
-     var Kx = Hx(1460),
-       rx = Hx(42067);
+     var dT = NT(1492),
+       yT = NT(41830);
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L928` → after: `L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L928) · [Before (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L928)

```diff
-       if (Hx === rx.Ec) return;
+       if (NT === yT.xc) return;
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L933` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L933) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L933)

```diff
-       return (0, Kx.d)(fx, !1, ox === rx.Hd ? null : ox)
+       return (0, dT.e)(GT, !1, YT === yT.Wd ? null : YT)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L938` → after: `L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L938) · [Before (L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L938)

```diff
-       if (Kx.length > rx.zb) return !1;
+       if (dT.length > yT.Ab) return !1;
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L945` → after: `L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L945) · [Before (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L945)

```diff
-       if (Bx === rx.Ec) return;
+       if (xT === yT.xc) return;
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L950` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L950) · [Before (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L950)

```diff
-   42144: (xx, Ex, Hx) => {
+   41915: (TT, wT, NT) => {
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L952-L954` → after: `L952-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L952-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L952-L954) · [Before (L952-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L952-L954)

```diff
-       d: () => Bx,
-       f: () => vx,
-       g: () => rx
+       e: () => xT,
+       h: () => rT,
+       i: () => yT
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L971` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L971) · [Before (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L971)

```diff
-   42079: (xx, Ex, Hx) => {
+   41843: (TT, wT, NT) => {
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L973-L974` → after: `L973-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L973-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L973-L974) · [Before (L973-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L973-L974)

```diff
-       $: () => Zx,
-       B: () => Vx,
+       A: () => KT,
+       C: () => bT,
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L976` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L976) · [Before (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L976)

```diff
-       F: () => bx,
+       E: () => kT,
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L979` → after: `L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L979) · [Before (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L979)

```diff
-       N: () => ux,
+       L: () => uT,
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L981-L983` → after: `L981-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L981-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L981-L986) · [Before (L981-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L981-L983)

```diff
-       T: () => Yx,
-       V: () => Qx,
-       Z: () => Xx,
+       Q: () => lT,
+       U: () => ET,
+       W: () => BT,
+       _: () => jT,
+       ab: () => AT,
+       bb: () => ST,
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L994-L996` → after: `L993-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L993-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L993-L996) · [Before (L994-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L994-L996)

```diff
-       s: () => jx,
-       w: () => wx,
-       z: () => Ax
+       r: () => WT,
+       t: () => FT,
+       u: () => gT,
+       y: () => XT
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L998` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L998) · [Before (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L998)

```diff
-     var Kx = Hx(3688);
+     var dT = NT(3753);
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1031` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1031) · [Before (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1031)

```diff
-       return !ArrayBuffer.isView(xx) || xx instanceof DataView ? Array.isArray(xx) ? xx.map((xx => Ex(xx))) : xx : Array.from(xx, (xx => Ex(xx)))
+       return !ArrayBuffer.isView(TT) || TT instanceof DataView ? Array.isArray(TT) ? TT.map((TT => wT(TT))) : TT : Array.from(TT, (TT => wT(TT)))
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1051` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1051) · [Before (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1051)

```diff
-       return null === xx || "object" !== typeof xx ? xx : [Bx(xx.policy), Bx(xx.DB)]
+       return null === TT || "object" !== typeof TT ? TT : [xT(TT.policy), xT(TT.zx)]
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1055` → after: `L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1055) · [Before (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1055)

```diff
-       return null === xx || "object" !== typeof xx ? xx : [vx(xx.pH, cx), vx(xx.hT, cx)]
+       return null === TT || "object" !== typeof TT ? TT : [rT(TT.yN, oT), rT(TT.RV, oT)]
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1059` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1059) · [Before (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1059)

```diff
-       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.TT), Bx(Ex.pT)];
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.BV), xT(wT.FV)];
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1064` → after: `L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1064) · [Before (L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1064)

```diff
-       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Ex.id, Ex.Eo];
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [wT.id, wT.WY];
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1069` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1069) · [Before (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1069)

```diff
-       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Ex.KE, Bx(Ex.rE), Ex.vE, Bx(Ex.cE), Ex.PE, Ex.ZE, Ex.Jo, Bx(Ex.eo), Bx(Ex.mo)];
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [wT.CT, xT(wT.ZT), wT.IT, xT(wT.HT), wT.dw, wT.yw, wT.OY, xT(wT.CY), xT(wT.ZY)];
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1074` → after: `L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1074) · [Before (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1074)

```diff
-       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [vx(Ex.oT, cx), Ex.fT];
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [rT(wT.hV, oT), wT.mV];
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1079` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1079) · [Before (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1079)

```diff
-       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [vx(Ex.WB, (xx => Bx(xx))), Bx(Ex.iB), Ex.zB];
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [rT(wT.xY, (TT => xT(TT))), xT(wT.YY), wT.GY];
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1084` → after: `L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1084) · [Before (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1084)

```diff
-       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [vx(Ex.zT, cx), Bx(Ex.NT), Bx(Ex.CT), Ex.sT];
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [rT(wT.Th, oT), xT(wT.wh), xT(wT.Nh), wT.dh];
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1089` → after: `L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1089) · [Before (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1089)

```diff
-       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.nH), Bx(Ex.wH)];
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.uN), xT(wT.fN)];
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1094` → after: `L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1094) · [Before (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1094)

```diff
-       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.JB)];
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.wY)];
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1103` → after: `L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1103) · [Before (L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1103)

```diff
-       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.nB), Bx(Ex.wB), Bx(Ex.policy), Bx(Ex.DB), vx(Ex.FB, (xx => Bx(xx)))];
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.Px), xT(wT.qx), xT(wT.policy), xT(wT.zx), rT(wT.nx, (TT => xT(TT)))];
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1116` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1116) · [Before (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1116)

```diff
-       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.ao)];
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.LY)];
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1125` → after: `L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1125) · [Before (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1125)

```diff
-       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.ko), Bx(Ex.Mo)];
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.vY), xT(wT.JY)];
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1142` → after: `L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1142) · [Before (L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1142)

```diff
-       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.Fo)];
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.PY)];
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1147` → after: `L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1147) · [Before (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1147)

```diff
-       return (Tx ??= (0, Kx.h)().map((xx => xx.name)), Tx).map((Ex => {
+       return (VT ??= (0, dT.f)().map((TT => TT.name)), VT).map((wT => {
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1158` → after: `L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1158) · [Before (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1158)

```diff
-       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.LB), Bx(Ex.OB)];
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.yY), xT(wT.rY)];
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1163` → after: `L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1163) · [Before (L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1163)

```diff
-       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Ex.PT, Ex.ZT, Ex.jT];
+       return null === (wT = TT) || "object" !== typeof wT ? wT : [wT.SV, wT.AV, wT.DV];
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1167` → after: `L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1167) · [Before (L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1167)

```diff
-   40937: (xx, Ex, Hx) => {
+   40729: (TT, wT, NT) => {
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1184-L1187` → after: `L1184-L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1184-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1184-L1187) · [Before (L1184-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1184-L1187)

```diff
-       d: () => Bx,
-       h: () => Kx,
-       k: () => vx,
-       n: () => rx
+       e: () => xT,
+       i: () => dT,
+       j: () => rT,
+       k: () => yT
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1190` → after: `L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1190) · [Before (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1190)

```diff
-   40932: (xx, Ex, Hx) => {
+   40726: (TT, wT, NT) => {
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1192` → after: `L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1192) · [Before (L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1192)

```diff
-       b: () => ox
+       e: () => YT
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1194-L1195` → after: `L1194-L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1194-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1194-L1195) · [Before (L1194-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1194-L1195)

```diff
-     var Kx = Hx(40937),
-       rx = Hx(12047);
+     var dT = NT(40729),
+       yT = NT(12068);
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1204` → after: `L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1204) · [Before (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1204)

```diff
-       for (const vx of Object.keys(rx.o))(0, Kx.h)(vx) ? xx.push(vx) : (0, Kx.n)(vx) && Ex.push(vx), (0, Kx.k)(vx) && Hx.push(vx), (vx.includes(" Bed Head") || vx.includes(" Strongbed Head")) && Bx.push(vx);
+       for (const rT of Object.keys(yT.n))(0, dT.i)(rT) ? TT.push(rT) : (0, dT.k)(rT) && wT.push(rT), (0, dT.j)(rT) && NT.push(rT), (rT.includes(" Bed Head") || rT.includes(" Strongbed Head")) && xT.push(rT);
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1232` → after: `L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1232) · [Before (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1232)

```diff
-   42141: (xx, Ex, Hx) => {
+   41909: (TT, wT, NT) => {
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1235` → after: `L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1235) · [Before (L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1235)

```diff
-       e: () => ox
+       f: () => YT
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1237-L1239` → after: `L1237-L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1237-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1237-L1239) · [Before (L1237-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1237-L1239)

```diff
-     var Kx = Hx(468),
-       rx = Hx(12135);
-     const vx = new Set(rx.r),
+     var dT = NT(433),
+       yT = NT(12145);
+     const rT = new Set(yT.i),
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1246` → after: `L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1246) · [Before (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1246)

```diff
-       return void 0 === rx && (rx = `${xx}${(0,Kx.u)(Ex)}`, Hx.set(xx, rx)), rx
+       return void 0 === yT && (yT = `${TT}${(0,dT.t)(wT)}`, NT.set(TT, yT)), yT
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1249` → after: `L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1249) · [Before (L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1249)

```diff
-   8841: (xx, Ex, Hx) => {
+   8822: (TT, wT, NT) => {
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1251-L1252` → after: `L1251-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1251-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1251-L1253) · [Before (L1251-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1251-L1252)

```diff
-       d: () => Bx,
-       h: () => rx,
+       b: () => xT,
+       f: () => yT,
+       i: () => GT,
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1254-L1257` → after: `L1255-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1255-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/155.js#L1255-L1257) · [Before (L1254-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/155.js#L1254-L1257)

```diff
-       n: () => vx,
-       p: () => cx,
-       r: () => Kx,
-       v: () => ox
+       m: () => oT,
+       q: () => dT,
+       r: () => YT
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/156.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/156.js` (157 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L6-L7)

```diff
-       b: () => Bx,
-       f: () => ox
+       e: () => xT,
+       i: () => YT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L9)

```diff
-     var Kx = Hx(113);
+     var dT = NT(120);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L19)

```diff
-         send_to: `${rx}/ipUBCJKWoJUZEJvcqa09`
+         send_to: `${yT}/ipUBCJKWoJUZEJvcqa09`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L23)

```diff
-   40465: (xx, Ex, Hx) => {
+   40239: (TT, wT, NT) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L25-L27` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L25-L27) · [Before (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L25-L27)

```diff
-       c: () => vx,
-       f: () => Bx,
-       g: () => ox
+       b: () => rT,
+       e: () => xT,
+       h: () => YT
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L47)

```diff
-   40446: (xx, Ex, Hx) => {
+   40224: (TT, wT, NT) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L50-L51` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L50-L51) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L50-L51)

```diff
-       e: () => Bx,
-       i: () => fx
+       f: () => xT,
+       j: () => GT
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L53)

```diff
-     var Kx = Hx(40455);
+     var dT = NT(40228);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L82)

```diff
-   40434: (xx, Ex, Hx) => {
+   40204: (TT, wT, NT) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L84-L85` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L84-L85) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L84-L85)

```diff
-       b: () => Bx,
-       c: () => vx
+       d: () => xT,
+       e: () => rT
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L91)

```diff
-       return !0 !== (null === xx || void 0 === xx ? void 0 : xx.saveData) && !/2g$/.test(null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.effectiveType) && void 0 !== Ex ? Ex : "")
+       return !0 !== (null === TT || void 0 === TT ? void 0 : TT.saveData) && !/2g$/.test(null !== (wT = null === TT || void 0 === TT ? void 0 : TT.effectiveType) && void 0 !== wT ? wT : "")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L98-L100` → after: `L98-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L98-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L98-L101) · [Before (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L98-L100)

```diff
-     function Bx() {
-       return xx = navigator.connection, Ex = navigator.hardwareConcurrency, void 0 !== xx && rx(xx) && "cellular" !== xx.type && void 0 !== Ex && Ex > 0 && Ex <= Kx;
-       var xx, Ex
+     function xT(TT) {
+       return function(TT, wT, NT) {
+         return void 0 !== TT && yT(TT) && "cellular" !== TT.type && (NT || void 0 !== wT && wT > 0 && wT <= dT)
+       }(navigator.connection, navigator.hardwareConcurrency, TT)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L103` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L104) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L103)

```diff
-   40429: (xx, Ex, Hx) => {
+   40199: (TT, wT, NT) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L112-L125` → after: `L113-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L113-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L113-L126) · [Before (L112-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L112-L125)

```diff
-     var Kx = Hx(1432),
-       rx = Hx(727),
-       vx = Hx(25),
-       Bx = Hx(6646),
-       ox = Hx(40434),
-       fx = Hx(971),
-       cx = Hx(6023),
-       Tx = Hx(5307),
-       px = Hx(5322),
-       hx = Hx(5269),
-       Px = Hx(5337);
-     var Zx = Hx(113),
-       jx = Hx(42),
-       Yx = Hx(5330);
+     var dT = NT(1466),
+       yT = NT(714),
+       rT = NT(26),
+       xT = NT(6742),
+       YT = NT(40204),
+       GT = NT(991),
+       oT = NT(6079),
+       VT = NT(5397),
+       hT = NT(5411),
+       mT = NT(5364),
+       WT = NT(5427);
+     var BT = NT(120),
+       FT = NT(46),
+       RT = NT(5418);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L128-L145` → after: `L129-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L129-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L129-L146) · [Before (L128-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L128-L145)

```diff
-     var Gx = Hx(735),
-       ux = Hx(450),
-       ax = Hx(8873),
-       Rx = Hx(444),
-       tx = Hx(40457),
-       Ax = Hx(30),
-       bx = Hx(1415),
-       Qx = Hx(2252),
-       nx = Hx(2071),
-       wx = Hx(2291),
-       Dx = Hx(5529),
-       Fx = Hx(1632),
-       Xx = Hx(1646),
-       qx = Hx(1834),
-       gx = Hx(1404),
-       Vx = Hx(40438),
- ... (2 more removed lines; see GitHub link above)
+     var DT = NT(727),
+       MT = NT(421),
+       uT = NT(8857),
+       fT = NT(414),
+       kT = NT(40231),
+       XT = NT(32),
+       UT = NT(1444),
+       lT = NT(2309),
+       bT = NT(2104),
+       gT = NT(2363),
+       eT = NT(5621),
+       LT = NT(1693),
+       ET = NT(1706),
+       iT = NT(1876),
+       cT = NT(1424),
+       KT = NT(40212),
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L147-L155` → after: `L148-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L148-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L148-L156) · [Before (L147-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L147-L155)

```diff
-       Ux = Hx(5961),
-       kx = Hx(11728),
-       Mx = Hx(40446),
-       Jx = Hx(11733),
-       ex = Hx(873),
-       mx = Hx(960),
-       Lx = Hx(11724),
-       Ox = Hx(1595),
-       Wx = Hx(2218);
+       zT = NT(6013),
+       sT = NT(11723),
+       aT = NT(40224),
+       pT = NT(11731),
+       nT = NT(884),
+       vT = NT(978),
+       JT = NT(11721),
+       OT = NT(1661),
+       CT = NT(2272);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L178` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L179) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L178)

```diff
-       zx = new Set([...Ix.b, "seat_timeout"]);
+       IT = new Set([...jT.e, "seat_timeout"]);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L186` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L187) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L186)

```diff
-         SK: vx,
+         Vd: rT,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L193` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L194) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L193)

```diff
-       return !0 === vx || !0 === Bx || !0 === ox ? null : Hx === rx.q.REQUEST_TO_MATCHMAKING ? (0, Wx.c)(Tx) && !Ex.updateRejoin && !0 !== Kx.serverWaitEnded ? "matchmake" : null : Hx !== rx.q.CONNECT_TO_GAME_SERVER || void 0 === cx ? null : "refused" === cx.at ? cx.code === ex.e … [truncated]
+       return !0 === rT || !0 === xT || !0 === YT ? null : NT === yT.r.REQUEST_TO_MATCHMAKING ? (0, CT.i)(VT) && !wT.updateRejoin && !0 !== dT.serverWaitEnded ? "matchmake" : null : NT !== yT.r.CONNECT_TO_GAME_SERVER || void 0 === oT ? null : "refused" === oT.at ? oT.code === nT.c … [truncated]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L196` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L197) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L196)

```diff
-       readFlag: () => (0, Ox.j)(mx.b, {
+       readFlag: () => (0, OT.p)(vT.c, {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L201-L202` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L202-L203) · [Before (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L201-L202)

```diff
-       route: Ix.f,
-       reportFailure: Lx.i,
+       route: jT.g,
+       reportFailure: JT.f,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L228` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L229) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L228)

```diff
-       console.log(`Joining again after a ${Bx} failure`);
+       console.log(`Joining again after a ${xT} failure`);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L230` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L231) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L230)

```diff
-       return Hx.aborted ? fx.isError() ? vx : fx : fx.isError() && !(0, Lx.e)(fx.asError().debugResult) ? fx : (rx.reportOutcome(fx.isError() ? ix[Bx].failed : ix[Bx].ok, rx.now() - ox), fx.isError() && function(xx, Ex) {
+       return NT.aborted ? GT.isError() ? rT : GT : GT.isError() && !(0, JT.d)(GT.asError().debugResult) ? GT : (yT.reportOutcome(GT.isError() ? ZT[xT].failed : ZT[xT].ok, yT.now() - YT), GT.isError() && function(TT, wT) {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L235` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L236) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L235)

```diff
-       }(fx, Ex) ? vx : fx)
+       }(GT, wT) ? rT : GT)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L239` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L240) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L239)

```diff
-       null !== xx && Ix.f.afterAliasJoinLeft(performance.now() - xx)
+       null !== TT && jT.g.afterAliasJoinLeft(performance.now() - TT)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L243` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L244) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L243)

```diff
-       return Kx.b.errorWithCode("Left the game while it loaded", rx.q.REQUEST_TO_MATCHMAKING, {
+       return dT.c.errorWithCode("Left the game while it loaded", yT.r.REQUEST_TO_MATCHMAKING, {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L245` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L246) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L245)

```diff
-         SK: !0
+         Vd: !0
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L251` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L252) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L251)

```diff
-       !(0, Gx.F)(vx) && (0, Ux.h)() && qx.d.getLobbyKnownPlayers(Hx, Ex, vx).then((xx => {
+       !(0, DT.s)(rT) && (0, zT.j)() && iT.e.getLobbyKnownPlayers(NT, wT, rT).then((TT => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L259` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L260) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L259)

```diff
-       return xx instanceof ux.h ? xx.getLobbyName() : xx
+       return TT instanceof MT.g ? TT.getLobbyName() : TT
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L273` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L274) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L273)

```diff
-       return (0, Mx.e)(async function(xx, Ex, Hx, vx) {
+       return (0, aT.f)(async function(TT, wT, NT, rT) {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L278` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L279) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L278)

```diff
-         if (!(0, Gx.F)(xx) && !(xx instanceof ux.h) && xx.length > Rx.J) return console.error("Invalid lobby ID:", xx), Kx.b.errorWithCode("This lobby link's name is too long. Ask for a new link.", rx.q.REQUEST_TO_MATCHMAKING, {
+         if (!(0, DT.s)(TT) && !(TT instanceof MT.g) && TT.length > fT.D) return console.error("Invalid lobby ID:", TT), dT.c.errorWithCode("This lobby link's name is too long. Ask for a new link.", yT.r.REQUEST_TO_MATCHMAKING, {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L286-L287` → after: `L287-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L287-L288) · [Before (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L286-L287)

```diff
-         return await qx.d.matchmakePlayer(Hx, xx, Ex, (0, Vx.b)(), cx, (0, Xx.h)()).then((rx => {
-           if (!1 === rx.succeeded) return px(), (0, Jx.f)(rx.failReason, rx.retryAfterMs);
+         return await iT.e.matchmakePlayer(NT, TT, wT, (0, KT.e)(), oT, (0, ET.n)()).then((yT => {
+           if (!1 === yT.succeeded) return hT(), (0, pT.h)(yT.failReason, yT.retryAfterMs);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L293` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L294) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L293)

```diff
-           if (void 0 !== rx.knownPlayers || (0, Gx.F)(hx)) {
+           if (void 0 !== yT.knownPlayers || (0, DT.s)(mT)) {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L295` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L296) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L295)

```diff
-             (0, Ux.l)(null !== (Px = rx.knownPlayers) && void 0 !== Px ? Px : [], Tx)
+             (0, zT.l)(null !== (WT = yT.knownPlayers) && void 0 !== WT ? WT : [], VT)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L297` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L298) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L297)

```diff
-             ((0, Rx.ib)(hx) !== (0, Rx.ib)(ox) || !(0, Rx.x)(ox) && (0, tx.d)(cx) !== (0, tx.d)(Ex)) && !0 !== (null === vx || void 0 === vx ? void 0 : vx.aborted) && (0, Ux.f)(Tx) ? (Tx = (0, Ux.d)(), HE(ox, cx, Hx, vx, Tx)) : !fx && !0 !== (null === vx || void 0 === vx ? void 0 … [truncated]
+             ((0, fT.gb)(mT) !== (0, fT.gb)(YT) || !(0, fT.v)(YT) && (0, kT.e)(oT) !== (0, kT.e)(wT)) && !0 !== (null === rT || void 0 === rT ? void 0 : rT.aborted) && (0, zT.f)(VT) ? (VT = (0, zT.d)(), Nw(YT, oT, NT, rT, VT)) : !GT && !0 !== (null === rT || void 0 === rT ? void 0 … [truncated]
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L299-L300` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L300-L301) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L299-L300)

```diff
-           const Zx = BE(Ix.f.hostFor(Bx));
-           return Zx.isError() ? (px(), Zx.asError().forward()) : Kx.b.value({
+           const BT = xw(jT.g.hostFor(xT));
+           return BT.isError() ? (hT(), BT.asError().forward()) : dT.c.value({
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L305` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L306) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L305)

```diff
-         })).catch((xx => (console.error("Bad response from the matchmaking server:", xx), px(), (0, Jx.g)(xx))))
+         })).catch((TT => (console.error("Bad response from the matchmaking server:", TT), hT(), (0, pT.l)(TT))))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L315` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L316) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L315)

```diff
-       return Ex.isError() ? Kx.b.errorWithCode(Ex.asError().message, rx.q.CONNECT_TO_GAME_SERVER, {
+       return wT.isError() ? dT.c.errorWithCode(wT.asError().message, yT.r.CONNECT_TO_GAME_SERVER, {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L317` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L318) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L317)

```diff
-       }) : Kx.b.value(Ex.getValue())
+       }) : dT.c.value(wT.getValue())
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L320` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L321) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L320)

```diff
-       (0, Xx.k)("/")
+       (0, ET.p)("/")
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L322-L326` → after: `L323-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L323-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L323-L328) · [Before (L322-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L322-L326)

```diff
-     var oE = Hx(2460),
-       fE = Hx(452),
-       cE = Hx(40465),
-       TE = Hx(1987),
-       pE = Hx(2407);
+     var Yw = NT(2517),
+       Gw = NT(425),
+       ow = NT(40239),
+       Vw = NT(2237),
+       hw = NT(2026),
+       mw = NT(2466);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L329` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L331) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L329)

```diff
-       return !1 !== oE.d.get("canCustomiseChar")
+       return !1 !== Yw.b.get("canCustomiseChar")
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L332-L336` → after: `L334-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L334-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L334-L339) · [Before (L332-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L332-L336)

```diff
-     var ZE = Hx(6649),
-       jE = Hx(1435),
-       YE = Hx(891),
-       SE = Hx(40474),
-       dE = Hx(11714);
+     var Fw = NT(6744),
+       Rw = NT(1475),
+       Sw = NT(904),
+       Aw = NT(40244),
+       Dw = NT(1603),
+       Mw = NT(11716);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L341-L342` → after: `L344-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L344-L345) · [Before (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L341-L342)

```diff
-         joinStarted: Bx.d,
-         language: jE.c.get().getCurrentLanguageCode()
+         joinStarted: xT.e,
+         language: Rw.f.get().getCurrentLanguageCode()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L348` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L351) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L348)

```diff
-         (0, ZE.o)(xx)
+         (0, Fw.q)(TT)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L353` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L356) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L353)

```diff
-       (0, Bx.d)() || (0, dE.loadWasmPlayAhead)().catch((xx => {
+       (0, xT.e)() || (0, Mw.loadWasmPlayAhead)().catch((TT => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L359` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L362) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L359)

```diff
-       GE || (0, SE.e)({
+       uw || (0, Aw.b)({
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L364-L366` → after: `L367-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L367-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L367-L382) · [Before (L364-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L364-L366)

```diff
-     var AE = Hx(5896),
-       bE = Hx(1215),
-       QE = Hx(1331);
+ 
+     function lw() {
+       (0, xT.e)() ? Uw("join_first"): (0, Mw.importClientLoad)().then((async TT => {
+         if ((0, xT.e)()) return void Uw("join_first");
+         uw = !0, (0, Dw.o)("prefetch");
+         const wT = TT.startLoadAheadOfJoin(fw());
+         (0, Sw.e)((() => {
+           (0, xT.e)() || TT.probeWebgl2AheadOfJoin()
+         })), await wT, (0, Sw.e)(Xw)
+       }), (TT => {
+         console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", TT), Uw("chunk_failed")
+       }))
+     }
+     var bw = NT(5962),
+       gw = NT(1251),
+       ew = NT(1345);
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L376` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L392) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L376)

```diff
-       (wE ??= (0, Ox.j)(mx.n).then((xx => !0 === xx), (() => !1)), wE).then((async Hx => {
+       (Ew ??= (0, OT.p)(vT.r).then((TT => !0 === TT), (() => !1)), Ew).then((async NT => {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L384` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L400) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L384)

```diff
-       return Promise.all([Hx.e(264), Hx.e(271)]).then((() => Hx(53365)))
+       return Promise.all([NT.e(270), NT.e(277)]).then((() => NT(53312)))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L388` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L404) · [Before (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L388)

```diff
-       return Hx.e(264).then((() => Hx(53371)))
+       return NT.e(270).then((() => NT(53316)))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L392-L394` → after: `L408-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L408-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L408-L410) · [Before (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L392-L394)

```diff
-         if ((0, ZE.f)()) {
-           if ((0, ox.c)()) try {
-             await (0, ZE.n)("wasm loads ahead");
+         if ((0, Fw.d)()) {
+           if ((0, YT.e)()) try {
+             await (0, Fw.p)("wasm loads ahead");
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L396` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L412) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L396)

```diff
-             GE = !0, await Promise.race([xx.startLoadAheadOfJoin(uE()), aE()]), await (0, ZE.n)("wasm previews");
+             uw = !0, await Promise.race([TT.startLoadAheadOfJoin(fw()), kw()]), await (0, Fw.p)("wasm previews");
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L399-L400` → after: `L415-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L415-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L415-L416) · [Before (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L399-L400)

```diff
-             } = await Promise.all([Hx.e(196), Hx.e(104), Hx.e(119), Hx.e(260), Hx.e(279), Hx.e(125), Hx.e(178), Hx.e(258), Hx.e(107), Hx.e(56), Hx.e(177), Hx.e(282), Hx.e(82)]).then((() => Hx(53384)));
-             Ex().prefetch((0, ZE.f)() ? ZE.n : void 0)
+             } = await Promise.all([NT.e(196), NT.e(104), NT.e(119), NT.e(266), NT.e(285), NT.e(178), NT.e(125), NT.e(264), NT.e(263), NT.e(107), NT.e(56), NT.e(177), NT.e(288), NT.e(82)]).then((() => NT(53329)));
+             wT().prefetch((0, Fw.d)() ? Fw.p : void 0)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L411` → after: `L427-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L427-L428) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L411)

```diff
-         if (!vx.d.get("isKeydownEnabled") || xx.repeat) return;
+         if (!rT.b.get("isKeydownEnabled") || TT.repeat || (0, Vw.c)(TT)) return;
+         if ("Escape" !== TT.key && (0, Vw.d)(TT.target)) return;
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L413-L414` → after: `L430-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L430-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L430-L431) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L413-L414)

```diff
-         "Escape" === xx.key ? (0, TE.m)(xx) : null !== (Hx = pE.v.OpenSettings) && void 0 !== Hx && Hx.includes(Bx) ? (0, TE.M)(xx, fE.l.SETTINGS) : null !== (Kx = pE.v.OpenCharacterCustomization) && void 0 !== Kx && Kx.includes(Bx) ? (0, cE.c)() || (0, TE.M)(xx, fE.l.CUSTOMISATI … [truncated]
-           showDebugOverlay: !vx.d.get("showDebugOverlay")
+         "Escape" === TT.key ? (0, hw.m)(TT) : null !== (NT = mw.z.OpenSettings) && void 0 !== NT && NT.includes(xT) ? (0, hw.R)(TT, Gw.i.SETTINGS) : null !== (dT = mw.z.OpenCharacterCustomization) && void 0 !== dT && dT.includes(xT) ? (0, ow.b)() || (0, hw.R)(TT, Gw.i.CUSTOMISATI … [truncated]
+           showDebugOverlay: !rT.b.get("showDebugOverlay")
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L417-L427` → after: `L434-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L434-L435) · [Before (L417-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L417-L427)

```diff
-     }))), (0, ox.c)() ? (0, cx.f)((() => {
-       (0, Bx.d)() ? tE("join_first"): (0, dE.importClientLoad)().then((async xx => {
-         if ((0, Bx.d)()) return void tE("join_first");
-         GE = !0;
-         const Ex = xx.startLoadAheadOfJoin(uE());
-         (0, YE.e)((() => {
-           (0, Bx.d)() || xx.probeWebgl2AheadOfJoin()
-         })), await Ex, (0, YE.e)(RE)
-       }), (xx => {
-         console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", xx), tE("chunk_failed")
-       }))
+     }))), (0, YT.e)() ? (0, Dw.d)((() => {
+       (0, oT.e)(lw)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L429` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L437) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L429)

```diff
-     const gE = vx.d.get("router");
+     const qw = rT.b.get("router");
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L431` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L439) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L431)

```diff
-         if ((0, bE.h)(Ex.state.location.pathname)) return nE(), void(0, dE.loadWasmPlay)().catch((() => {}));
+         if ((0, gw.d)(wT.state.location.pathname)) return Lw(), void(0, Mw.loadWasmPlay)().catch((() => {}));
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L433` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L441) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L433)

```diff
-           (0, bE.h)(Kx.location.pathname) && (Hx(), nE(), (0, AE.d)().then((() => {
+           (0, gw.d)(dT.location.pathname) && (NT(), Lw(), (0, bw.h)().then((() => {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L443` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L451) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L443)

```diff
-         (0, px.j)(xx) && !(0, px.i)(xx) && (Ex = jx.j.getItem(Sx), Kx = Date.now(), "number" !== typeof Ex || Kx < Ex || Kx - Ex >= dx) && (0, cx.f)((() => {
+         (0, hT.k)(TT) && !(0, hT.j)(TT) && (wT = FT.i.getItem(ST), dT = Date.now(), "number" !== typeof wT || dT < wT || dT - wT >= AT) && (0, oT.e)((() => {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L445` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L453) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L445)

```diff
-             if ("landingPage" !== vx.d.get("gameState")) return;
+             if ("landingPage" !== rT.b.get("gameState")) return;
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L448` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L456) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L448)

```diff
-             jx.j.setItem(Sx, Date.now());
+             FT.i.setItem(ST, Date.now());
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L451-L452` → after: `L459-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L459-L460) · [Before (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L451-L452)

```diff
-             } = await Promise.all([Hx.e(104), Hx.e(174), Hx.e(175), Hx.e(172)]).then((() => Hx(53375)));
-             await Ex(xx, xx.listing) || jx.j.removeItem(Sx)
+             } = await Promise.all([NT.e(104), NT.e(174), NT.e(175), NT.e(172)]).then((() => NT(53321)));
+             await wT(TT, TT.listing) || FT.i.removeItem(ST)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L457-L458` → after: `L465-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L465-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L465-L466) · [Before (L457-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L457-L458)

```diff
-       }(), hx.shaderPackPage.prefetchHint() && (0, ox.c)() && (0, cx.f)((() => {
-         (0, Bx.d)() || (0, Tx.e)() || (0, Px.shaderPackPresetTestUndecided)() || (0, Px.shaderPackPresetTestLeftHere)() || (0, fx.d)() || ((0, px.e)(!0), hx.shaderPackPage.loadAhead().finally((() => {
+       }(), mT.shaderPackPage.prefetchHint() && (0, YT.e)() && (0, oT.e)((() => {
+         (0, xT.e)() || (0, VT.d)() || (0, WT.shaderPackPresetTestUndecided)() || (0, WT.shaderPackPresetTestLeftHere)() || (0, GT.b)() || ((0, hT.e)(!0), mT.shaderPackPage.loadAhead().finally((() => {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L482` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L490) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L482)

```diff
-           if ((0, Gx.F)(Bx)) {
+           if ((0, DT.s)(xT)) {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L484-L486` → after: `L492-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L492-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L492-L494) · [Before (L484-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L484-L486)

```diff
-             const xx = Hx instanceof ux.h || Tx ? null : (0, kx.r)((0, kx.h)(Hx, vx));
-             let Ex = await (null !== xx && void 0 !== xx ? xx : Yx(!1, Tx)),
-               Kx = null === xx ? Ex : null;
+             const TT = NT instanceof MT.g || VT ? null : (0, sT.m)((0, sT.e)(NT, rT));
+             let wT = await (null !== TT && void 0 !== TT ? TT : RT(!1, VT)),
+               dT = null === TT ? wT : null;
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L491` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L499) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L491)

```diff
-             const rx = await (0, Jx.m)(Ex, (xx => Yx(!1, !1, !0, xx)), jx);
+             const yT = await (0, pT.q)(wT, (TT => RT(!1, !1, !0, TT)), FT);
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L495` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L503) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L495)

```diff
-             if (Zx = Ex.at, fx.aborted || Dx.h.matchmakingEnded(Bx.isError() ? null : Ex.at), Bx.isError()) {
+             if (BT = wT.at, GT.aborted || eT.i.matchmakingEnded(xT.isError() ? null : wT.at), xT.isError()) {
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L499` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L507) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L499)

```diff
-             Px = Bx.getValue(), Ix.f.afterMatchmade(Px.endpoint)
+             WT = xT.getValue(), jT.g.afterMatchmade(WT.endpoint)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L501` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L509) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L501)

```diff
-             Dx.h.skipPlayWait(), HE(Hx, vx, ox, fx, (0, Ux.d)());
+             eT.i.skipPlayWait(), Nw(NT, rT, YT, GT, (0, zT.d)());
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L507` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L515) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L507)

```diff
-               lobbyName: Hx instanceof ux.h ? Hx.getLobbyName() : Hx
+               lobbyName: NT instanceof MT.g ? NT.getLobbyName() : NT
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L511-L512` → after: `L519-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L519-L520) · [Before (L511-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L511-L512)

```diff
-           console.log(`Connecting to ${Px.gameNameWithVariation} in lobby ${Px.lobbyName} on game server ${Px.endpoint}`), Ax.l.ap("matchmakeAndPlayStepCompleted", {
-             step: rx.q.REQUEST_TO_MATCHMAKING,
+           console.log(`Connecting to ${WT.gameNameWithVariation} in lobby ${WT.lobbyName} on game server ${WT.endpoint}`), XT.h.Xh("matchmakeAndPlayStepCompleted", {
+             step: yT.r.REQUEST_TO_MATCHMAKING,
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L514` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L522) · [Before (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L514)

```diff
-           }), (0, Qx.j)((0, Gx.F)(Bx) ? hx : null), px.loadStartMarked || (wx.e.markGameLoadStart((0, lx.f)()), px.loadStartMarked = !0), (0, Xx.p)({
+           }), (0, lT.i)((0, DT.s)(xT) ? mT : null), hT.loadStartMarked || (gT.c.markGameLoadStart((0, PT.f)()), hT.loadStartMarked = !0), (0, ET.t)({
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L518` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L526) · [Before (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L518)

```diff
-           }), Ax.l.ap("loadingScreenState", "loadingPage:loadingGame");
+           }), XT.h.Xh("loadingScreenState", "loadingPage:loadingGame");
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L521` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L529) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L521)

```diff
-               const Kx = await (0, Jx.m)(await xx(!1, !1), (Ex => xx(!0, Ex)), Hx);
+               const dT = await (0, pT.q)(await TT(!1, !1), (wT => TT(!0, wT)), NT);
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L530` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L538) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L530)

```diff
-                 (0, Xx.p)({
+                 (0, ET.t)({
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L539` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L547) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L539)

```diff
-           }, dx = !(0, Gx.F)(Bx), Rx = Ex => xx({
+           }, AT = !(0, DT.s)(xT), fT = wT => TT({
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L545` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L553) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L545)

```diff
-           }, Ex), tx = () => (0, ax.k)(new URL(Px.endpoint).hostname), nx = tx() ? performance.now() : null, qx = dx ? {
+           }, wT), kT = () => (0, uT.h)(new URL(WT.endpoint).hostname), bT = kT() ? performance.now() : null, iT = AT ? {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L550` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L558) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L550)

```diff
-             const Kx = new bx.e(Hx),
+             const dT = new UT.b(NT),
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L555` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L563) · [Before (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L555)

```diff
-             const fx = Ix.f.checkStalledJoin(xx, rx.signal, (() => Bx)).then((xx => {
+             const GT = jT.g.checkStalledJoin(TT, yT.signal, (() => xT)).then((TT => {
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L569` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L577) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L569)

```diff
-           let gx = null !== nx && void 0 !== nx ? nx : qx.blockedAt,
+           let cT = null !== bT && void 0 !== bT ? bT : iT.blockedAt,
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L575-L576` → after: `L583-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L583-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L583-L584) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L575-L576)

```diff
-           if (!Vx.isError() || dx || fx.aborted || ex || null !== qx.blockedAt || qx.failureChecked || (Lx = await Ix.f.afterJoinFailed(Px.endpoint, Vx.asError().debugResult, Mx())), Vx.isError() && !dx && ("reroute" === Lx || !fx.aborted && (mx || null !== qx.blockedAt))) {
-             if (ex || (gx ??= performance.now(), Ax.l.ap("gameServerRouteSwitched")), fx.aborted) return xE(gx), EE();
+           if (!KT.isError() || AT || GT.aborted || nT || null !== iT.blockedAt || iT.failureChecked || (JT = await jT.g.afterJoinFailed(WT.endpoint, KT.asError().debugResult, aT())), KT.isError() && !AT && ("reroute" === JT || !GT.aborted && (vT || null !== iT.blockedAt))) {
+             if (nT || (cT ??= performance.now(), XT.h.Xh("gameServerRouteSwitched")), GT.aborted) return Tw(cT), ww();
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L581` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L589) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L581)

```diff
-             Vx = await Rx(fx), Lx = null, !Vx.isError() || fx.aborted || ex && !tx() || (Lx = await Ix.f.afterJoinFailed(Px.endpoint, Vx.asError().debugResult, Mx()))
+             KT = await fT(GT), JT = null, !KT.isError() || GT.aborted || nT && !kT() || (JT = await jT.g.afterJoinFailed(WT.endpoint, KT.asError().debugResult, aT()))
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L583-L584` → after: `L591-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L591-L592) · [Before (L583-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L583-L584)

```diff
-           if (Vx.isError() && "retry" === Lx && !fx.aborted && Ix.f.takeAutoRetry()) {
-             if (!await Ix.f.waitToRetry(fx)) return EE();
+           if (KT.isError() && "retry" === JT && !GT.aborted && jT.g.takeAutoRetry()) {
+             if (!await jT.g.waitToRetry(GT)) return ww();
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L588` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L596) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L588)

```diff
-             if (xx.isError()) return Ix.f.afterAutoRetryFailed(null), Vx.asError().forward();
+             if (TT.isError()) return jT.g.afterAutoRetryFailed(null), KT.asError().forward();
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L591` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L599) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L591)

```diff
-               await Ix.f.afterJoinFailed(Px.endpoint, xx, null), Ix.f.afterAutoRetryFailed(xx)
+               await jT.g.afterJoinFailed(WT.endpoint, TT, null), jT.g.afterAutoRetryFailed(TT)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L594` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L602) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L594)

```diff
-               Ix.f.afterAutoRetryJoined(null !== (Ox = Mx()) && void 0 !== Ox ? Ox : 0)
+               jT.g.afterAutoRetryJoined(null !== (OT = aT()) && void 0 !== OT ? OT : 0)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L597` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L605) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L597)

```diff
-           return Vx.isError() ? (!0 === Vx.asError().debugResult.SK && fx.aborted && xE(gx), Vx.asError().forward()) : (Ix.f.afterJoined(Px.endpoint), Ax.l.ap("joinedGame", {
+           return KT.isError() ? (!0 === KT.asError().debugResult.Vd && GT.aborted && Tw(cT), KT.asError().forward()) : (jT.g.afterJoined(WT.endpoint), XT.h.Xh("joinedGame", {
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L600` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L608) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L600)

```diff
-           }), (0, Fx.V)(), (0, yx.f)(), Kx.b.value({
+           }), (0, LT.Z)(), (0, qT.i)(), dT.c.value({
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L611-L612` → after: `L619-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L619-L620) · [Before (L611-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L611-L612)

```diff
-           serverWait: new Jx.e(Bx, (xx => {
-             Ax.l.ap("waitingForServer", xx)
+           serverWait: new pT.d(xT, (TT => {
+             XT.h.Xh("waitingForServer", TT)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L619-L620` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L627-L628) · [Before (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L619-L620)

```diff
-           direct: !(0, Gx.F)(vx),
-           quickPlay: (0, Gx.F)(rx),
+           direct: !(0, DT.s)(rT),
+           quickPlay: (0, DT.s)(yT),
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L622` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L630) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L622)

```diff
-           review: (0, Xx.h)(),
+           review: (0, ET.n)(),
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L639` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L647) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L639)

```diff
-         return console.error("The wasm client did not load:", px), (0, Xx.p)({
+         return console.error("The wasm client did not load:", hT), (0, ET.t)({
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L641` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L649) · [Before (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L641)

```diff
-         }), Kx.b.errorWithCode(String(px), rx.q.CONNECT_TO_GAME_SERVER, {
+         }), dT.c.errorWithCode(String(hT), yT.r.CONNECT_TO_GAME_SERVER, {
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L644` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L652) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L644)

```diff
-           SK: Ex.aborted
+           Vd: wT.aborted
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L659` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L667) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L659)

```diff
-   8866: (xx, Ex, Hx) => {
+   8849: (TT, wT, NT) => {
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L661-L662` → after: `L669-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L669-L670) · [Before (L661-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L661-L662)

```diff
-       b: () => px,
-       f: () => Zx
+       e: () => VT,
+       g: () => WT
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L664-L672` → after: `L672-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L672-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L672-L679) · [Before (L664-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L664-L672)

```diff
-     var Kx = Hx(8873),
-       rx = Hx(42),
-       vx = Hx(799),
-       Bx = Hx(1415),
-       ox = Hx(2308),
-       fx = Hx(8868),
-       cx = Hx(2252);
-     const Tx = Date.UTC(2026, 11, 8),
-       px = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
+     var dT = NT(8857),
+       yT = NT(46),
+       rT = NT(792),
+       xT = NT(1444),
+       YT = NT(2378),
+       GT = NT(8851),
+       oT = NT(2309);
+     const VT = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L684` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L691) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L684)

```diff
-         this.deps = xx, this.autoRetriesLeft = 1, this.armReported = !1, this.pageArm = null, this.aliasFailedAt = null
+         this.deps = TT, this.autoRetriesLeft = 1, this.aliasFailedAt = null
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L687` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L694) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L687)

```diff
-         return (0, Kx.n)(xx) && this.holdsAlias() ? (0, Kx.h)(xx) : xx
+         return (0, dT.j)(TT) && this.holdsAlias() ? (0, dT.f)(TT) : TT
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L693` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L700) · [Before (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L693)

```diff
-         return (0, Kx.k)(rx) ? await this.afterAliasJoinFailed(rx, Ex, Hx) : void 0 !== Ex.gameServerUnreachable && this.checksJoinsTo(rx) && this.settle(await this.check(rx)) ? "reroute" : null
+         return (0, dT.h)(yT) ? await this.afterAliasJoinFailed(yT, wT, NT) : void 0 !== wT.gameServerUnreachable && this.checksJoinsTo(yT) && this.settle(await this.check(yT)) ? "reroute" : null
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L712` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L719) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L712)

```diff
-         this.deps.enabled && this.deps.Dp("game_server_route", "cf_retry_joined", xx)
+         this.deps.enabled && this.deps.Kh("game_server_route", "cf_retry_joined", TT)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L716` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L723) · [Before (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L716)

```diff
-         if (null === xx) return void this.deps.Dp("game_server_route", "cf_retry_failed:matchmake", 0);
+         if (null === TT) return void this.deps.Kh("game_server_route", "cf_retry_failed:matchmake", 0);
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L720` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L727) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L720)

```diff
-         void 0 === Ex ? this.deps.Dp("game_server_route", "cf_retry_failed:other", 0) : "refused" === Ex.at ? this.deps.Dp("game_server_route", "cf_retry_failed:refused", Ex.code) : this.deps.Dp("game_server_route", `cf_retry_failed:${Ex.at}`, Ex.code)
+         void 0 === wT ? this.deps.Kh("game_server_route", "cf_retry_failed:other", 0) : "refused" === wT.at ? this.deps.Kh("game_server_route", "cf_retry_failed:refused", wT.code) : this.deps.Kh("game_server_route", `cf_retry_failed:${wT.at}`, wT.code)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L723-L728` → after: `L730-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L730-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L730-L732) · [Before (L723-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L723-L728)

```diff
-         var Ex;
-         if (!this.deps.enabled) return;
-         const Hx = null === (Ex = this.stored()) || void 0 === Ex ? void 0 : Ex.recoveryArm;
-         if (void 0 !== Hx && null !== this.heldRoute() && this.reportArm(Hx), null === this.aliasFailedAt) return;
-         const rx = (0, Kx.k)(new URL(xx).hostname);
-         this.deps.Dp("game_server_route", rx ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
+         if (!this.deps.enabled || null === this.aliasFailedAt) return;
+         const wT = (0, dT.h)(new URL(TT).hostname);
+         this.deps.Kh("game_server_route", wT ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L738` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L742) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L738)

```diff
-         this.deps.enabled && (this.reportArm(), this.deps.Dp("game_server_route", "cf_join_left", xx))
+         this.deps.enabled && this.deps.Kh("game_server_route", "cf_join_left", TT)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L744-L747` → after: `L748-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L748-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L748-L751) · [Before (L744-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L744-L747)

```diff
-           Hx = (0, Kx.k)(Ex);
-         if (Hx) this.reportArm(), this.deps.Dp("game_server_route", "cf_join", 0);
-         else if (!(0, Kx.n)(Ex) || this.deps.random() >= .01) return;
-         const rx = Hx ? (0, Kx.j)(Ex) : Ex;
+           NT = (0, dT.h)(wT);
+         if (NT) this.deps.Kh("game_server_route", "cf_join", 0);
+         else if (!(0, dT.j)(wT) || this.deps.random() >= .01) return;
+         const yT = NT ? (0, dT.g)(wT) : wT;
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L749` → after: `L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L753) · [Before (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L749)

```diff
-           await this.reportRtt(rx, "direct", "direct_failed"), await this.reportRtt((0, Kx.h)(rx), "cf", "cf_failed")
+           await this.reportRtt(yT, "direct", "direct_failed"), await this.reportRtt((0, dT.f)(yT), "cf", "cf_failed")
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L757-L762` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L762) · [Before (L757-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L757-L762)

```diff
-         if (void 0 === rx) return null;
-         if ("refused" === rx.at) return this.reportArm(), this.deps.Dp("game_server_route", "cf_join_refused", rx.code), null;
-         const vx = this.recoveryArm();
-         if (this.reportArm(vx), this.deps.Dp("game_server_route", `cf_join_failed:${rx.at}`, rx.code), null !== Hx && this.deps.Dp("game_server_route", "cf_failed_since_route", Hx), this.aliasFailedAt = this.deps.now(), void 0 === Kx) return null;
-         const Bx = this.stored();
-         return "cloudflare" !== (null === Bx || void 0 === Bx ? void 0 : Bx.route) || "on" !== vx && Bx.aliasFailedOnce || "ours" !== (await this.probeHost(xx)).answer ? (this.store({
+         return void 0 === rT ? null : "refused" === rT.at ? (this.deps.Kh("game_server_route", "cf_join_refused", rT.code), null) : (this.deps.Kh("game_server_route", `cf_join_failed:${rT.at}`, rT.code), null !== NT && this.deps.Kh("game_server_route", "cf_failed_since_route", NT … [truncated]
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L765-L776` → after: `L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L765) · [Before (L765-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L765-L776)

```diff
-         }), null) : "holdout" === vx ? (this.store({
-           ...Bx,
-           aliasFailedOnce: !0
-         }), null) : "cloudflare" === this.heldRoute() && px.has(rx.at) ? "retry" : null
-       }
-       recoveryArm() {
-         if (this.deps.now() >= Tx) return "on";
-         const xx = this.stored();
-         return void 0 !== (null === xx || void 0 === xx ? void 0 : xx.recoveryArm) ? xx.recoveryArm : (this.pageArm ??= 100 * this.deps.random() < 20 ? "holdout" : "on", null !== xx && this.store(xx), this.pageArm)
-       }
-       reportArm(xx) {
-         this.armReported || this.deps.now() >= Tx || (this.armReported = !0, this.deps.Dp("game_server_route", "holdout" === (null !== xx && void 0 !== xx ? xx : this.recoveryArm()) ? "alias_recovery_holdout" : "alias_recovery_on", 0))
+         }), null))
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L779` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L768) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L779)

```diff
-         return (0, Kx.n)(xx) && "direct" !== this.heldRoute()
+         return (0, dT.j)(TT) && "direct" !== this.heldRoute()
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L786` → after: `L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L775) · [Before (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L786)

```diff
-         return this.deps.Dp("game_server_route", Ex, Hx), "blocked" === Ex && (this.store({
+         return this.deps.Kh("game_server_route", wT, NT), "blocked" === wT && (this.store({
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L792` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L781) · [Before (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L792)

```diff
-         const Ex = this.probeHost((0, Kx.h)(xx));
+         const wT = this.probeHost((0, dT.f)(TT));
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L814` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L803) · [Before (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L814)

```diff
-         "ours" === (null === Kx || void 0 === Kx ? void 0 : Kx.answer) ? this.deps.Dp("game_server_rtt", Ex, Kx.ms): this.deps.Dp("game_server_rtt", Hx, 0)
+         "ours" === (null === dT || void 0 === dT ? void 0 : dT.answer) ? this.deps.Kh("game_server_rtt", wT, dT.ms): this.deps.Kh("game_server_rtt", NT, 0)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L817` → after: `L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L806) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L817)

```diff
-         return this.deps.probe(`https://${xx}/version`, 8e3)
+         return this.deps.probe(`https://${TT}/version`, 8e3)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L824-L826` → after: `L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L813) · [Before (L824-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L824-L826)

```diff
-             until: Hx,
-             aliasFailedOnce: Kx,
-             recoveryArm: rx
+             until: NT
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L830-L836` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L817) · [Before (L830-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L830-L836)

```diff
-             until: Hx,
-             ...!0 === Kx ? {
-               aliasFailedOnce: Kx
-             } : {},
-             ..."on" === rx || "holdout" === rx ? {
-               recoveryArm: rx
-             } : {}
+             until: NT
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L845-L850` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L826) · [Before (L845-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L845-L850)

```diff
-         var Ex, Hx, Kx, rx;
-         const vx = null !== (Ex = null !== (Hx = null !== (Kx = xx.recoveryArm) && void 0 !== Kx ? Kx : null === (rx = this.stored()) || void 0 === rx ? void 0 : rx.recoveryArm) && void 0 !== Hx ? Hx : this.pageArm) && void 0 !== Ex ? Ex : void 0;
-         this.deps.storage.setItem(hx, void 0 === vx ? xx : {
-           ...xx,
-           recoveryArm: vx
-         })
+         this.deps.storage.setItem(hT, TT)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L853` → after: `L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L829) · [Before (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L853)

```diff
-       storage: rx.j,
+       storage: yT.i,
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L856` → after: `L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L832) · [Before (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L856)

```diff
-           Kx = await (0, Bx.q)(xx, {
+           dT = await (0, xT.l)(TT, {
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L865` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L841) · [Before (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L865)

```diff
-         return null !== Kx && void 0 !== Kx ? Kx : {
+         return null !== dT && void 0 !== dT ? dT : {
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L870` → after: `L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L846) · [Before (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L870)

```diff
-       Dp: cx.z,
+       Kh: oT.G,
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L878` → after: `L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L854) · [Before (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L878)

```diff
-       seatLegs: fx.f
+       seatLegs: GT.h
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L881` → after: `L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L857) · [Before (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L881)

```diff
-   40441: (xx, Ex, Hx) => {
+   40218: (TT, wT, NT) => {
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L885-L886` → after: `L861-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L861-L862) · [Before (L885-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L885-L886)

```diff
-       j: () => Px,
-       n: () => px
+       k: () => WT,
+       l: () => hT
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L888-L891` → after: `L864-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L864-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L864-L867) · [Before (L888-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L888-L891)

```diff
-     var Kx = Hx(468),
-       rx = Hx(1105),
-       vx = Hx(1176),
-       Bx = Hx(42);
+     var dT = NT(433),
+       yT = NT(1111),
+       rT = NT(1211),
+       xT = NT(46);
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L901-L902` → after: `L877-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L877-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L877-L878) · [Before (L901-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L901-L902)

```diff
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m;
-       (0, vx.h)(xx, ox)
+       let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k;
+       (0, rT.j)(TT, YT)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L906` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L882) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L906)

```diff
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m).setItem(cx, !0)
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k).setItem(oT, !0)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L910-L911` → after: `L886-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L886-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L886-L887) · [Before (L910-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L910-L911)

```diff
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m;
-       return (0, vx.e)(xx, ox)
+       let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k;
+       return (0, rT.d)(TT, YT)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L915-L916` → after: `L891-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L891-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L891-L892) · [Before (L915-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L915-L916)

```diff
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bx.m;
-       const Hx = (0, vx.e)(Ex, ox),
+       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xT.k;
+       const NT = (0, rT.d)(wT, YT),
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L922` → after: `L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L898) · [Before (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L922)

```diff
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m).getItem(cx)
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k).getItem(oT)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L925-L929` → after: `L901-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L901-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L901-L905) · [Before (L925-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L925-L929)

```diff
-       return hx = null !== Hx && null !== Tx && (0, vx.g)(Ex, ox) && function(xx, Ex, Hx) {
-           const rx = (0, Kx.Vb)(xx),
-             vx = (0, Kx.Vb)(Ex),
-             Bx = (0, Kx.Qb)(xx),
-             ox = (0, Kx.Qb)(Ex);
+       return mT = null !== NT && null !== VT && (0, rT.f)(wT, YT) && function(TT, wT, NT) {
+           const yT = (0, dT._b)(TT),
+             rT = (0, dT._b)(wT),
+             xT = (0, dT.Ub)(TT),
+             YT = (0, dT.Ub)(wT);
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L931` → after: `L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L907) · [Before (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L931)

```diff
-         }(Tx, xx, px) ? Hx : (0, rx.g)(), (0, vx.l)(Ex, ox, hx), Ex.setItem(fx, xx),
+         }(VT, TT, hT) ? NT : (0, yT.e)(), (0, rT.k)(wT, YT, mT), wT.setItem(GT, TT),
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L933` → after: `L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L909) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L933)

```diff
-           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m).removeItem(cx)
+           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k).removeItem(oT)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L937` → after: `L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L913) · [Before (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L937)

```diff
-   40438: (xx, Ex, Hx) => {
+   40212: (TT, wT, NT) => {
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L939-L940` → after: `L915-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L915-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L915-L916) · [Before (L939-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L939-L940)

```diff
-       b: () => Ax,
-       d: () => bx
+       e: () => XT,
+       g: () => UT
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L942-L962` → after: `L918-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L918-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L918-L938) · [Before (L942-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L942-L962)

```diff
-     var Kx = Hx(742),
-       rx = Hx(142),
-       vx = Hx(992),
-       Bx = Hx(738),
-       ox = Hx(3698),
-       fx = Hx(468),
-       cx = Hx(746),
-       Tx = Hx(2275),
-       px = Hx(1530),
-       hx = Hx(6396),
-       Px = Hx(113),
-       Zx = Hx(799),
-       jx = Hx(2185),
-       Yx = Hx(771),
-       Sx = Hx(40441),
-       dx = Hx(42),
- ... (5 more removed lines; see GitHub link above)
+     var dT = NT(741),
+       yT = NT(147),
+       rT = NT(1005),
+       xT = NT(732),
+       YT = NT(3762),
+       GT = NT(433),
+       oT = NT(750),
+       VT = NT(2341),
+       hT = NT(1566),
+       mT = NT(6478),
+       WT = NT(120),
+       BT = NT(792),
+       FT = NT(2230),
+       RT = NT(768),
+       ST = NT(40218),
+       AT = NT(46),
+ ... (5 more added lines; see GitHub link above)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L966` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L942) · [Before (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L966)

```diff
-       return [...null !== (xx = navigator.languages) && void 0 !== xx ? xx : [null !== (Ex = navigator.language) && void 0 !== Ex ? Ex : "none"], "en-gb"]
+       return [...null !== (TT = navigator.languages) && void 0 !== TT ? TT : [null !== (wT = navigator.language) && void 0 !== wT ? wT : "none"], "en-gb"]
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L970-L971` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L946-L947) · [Before (L970-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L970-L971)

```diff
-       const nx = (0, Kx.l)(Ex) ? (0, Kx.p)(Ex) : null,
-         wx = xx.isLoggedIn() && void 0 !== (0, rx.b)(vx.m, Zx.siteUsed) ? (0, ax.i)() : null,
+       const bT = (0, dT.l)(wT) ? (0, dT.s)(wT) : null,
+         gT = TT.isLoggedIn() && void 0 !== (0, yT.b)(rT.m, BT.siteUsed) ? (0, uT.c)() : null,
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L974` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L950) · [Before (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L974)

```diff
-         } = (0, tx.c)(),
+         } = (0, kT.e)(),
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L980-L982` → after: `L956-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L956-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L956-L958) · [Before (L980-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L980-L982)

```diff
-             joinDiscord: !!dx.j.getItem("DiscordPressed"),
-             newGo: hx.c,
-             ...(0, ux.d)(xx.getMetricsCookies()),
+             joinDiscord: !!AT.i.getItem("DiscordPressed"),
+             newGo: mT.e,
+             ...(0, MT.i)(TT.getMetricsCookies()),
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L992` → after: `L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L968) · [Before (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L992)

```diff
-             deviceType: (0, Yx.e)()
+             deviceType: (0, RT.d)()
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L997` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L973) · [Before (L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L997)

```diff
-           version: Bx.d,
+           version: xT.c,
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1000` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L976) · [Before (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L1000)

```diff
-           playSessionId: (0, Sx.j)(Ex),
+           playSessionId: (0, ST.k)(wT),
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1002-L1006` → after: `L978-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L978-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L978-L982) · [Before (L1002-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L1002-L1006)

```diff
-           clientReason: Tx.v.reason,
-           budgetBasis: (0, Rx.j)(),
-           utcOffsetMinutes: (0, ox.k)(),
-           ...null !== px.p && {
-             diagClaim: px.p.claimId
+           clientReason: VT.r.reason,
+           budgetBasis: (0, fT.l)(),
+           utcOffsetMinutes: (0, YT.d)(),
+           ...null !== hT.l && {
+             diagClaim: hT.l.claimId
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1015-L1016` → after: `L991-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L991-L992) · [Before (L1015-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L1015-L1016)

```diff
-       return null !== nx && (0, fx.Tc)(nx) ? (Fx.lobbyName = (0, Kx.h)(nx, (0, Kx.m)(Ex), Hx), {
-         roomName: `classic_${cx.f}`,
+       return null !== bT && (0, GT.Fc)(bT) ? (LT.lobbyName = (0, dT.j)(bT, (0, dT.r)(wT), NT), {
+         roomName: `classic_${oT.f}`,
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1024` → after: `L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L1000) · [Before (L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L1024)

```diff
-   40474: (xx, Ex, Hx) => {
+   40244: (TT, wT, NT) => {
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1026` → after: `L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L1002) · [Before (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L1026)

```diff
-       e: () => rx
+       b: () => yT
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1028` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L1004) · [Before (L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L1028)

```diff
-     var Kx = Hx(1524);
+     var dT = NT(1561);
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1046` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L1022) · [Before (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L1046)

```diff
-   8873: (xx, Ex, Hx) => {
+   8857: (TT, wT, NT) => {
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1050-L1052` → after: `L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L1028) · [Before (L1050-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L1050-L1052)

```diff
-       j: () => vx,
-       k: () => Bx,
-       n: () => ox
+       j: () => YT
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1057` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L1033) · [Before (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L1057)

```diff
-       return `${Kx}${xx}`
+       return `${dT}${TT}`
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1073` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L1049) · [Before (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L1073)

```diff
-   40457: (xx, Ex, Hx) => {
+   40231: (TT, wT, NT) => {
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1075` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L1051) · [Before (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L1075)

```diff
-       d: () => rx
+       e: () => yT
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1077` → after: `L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L1053) · [Before (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L1077)

```diff
-     var Kx = Hx(139);
+     var dT = NT(143);
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1081` → after: `L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/156.js#L1057) · [Before (L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/156.js#L1081)

```diff
-       return null !== (Ex = null === (Hx = (0, Kx.r)(xx)) || void 0 === Hx ? void 0 : Hx.defaultListedVariation) && void 0 !== Ex ? Ex : xx
+       return null !== (wT = null === (NT = (0, dT.k)(TT)) || void 0 === NT ? void 0 : NT.defaultListedVariation) && void 0 !== wT ? wT : TT
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/157.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/157.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94)

#### 1. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L4)

```diff
-   8868: (xx, Ex, Hx) => {
+   8851: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7-L8` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L7-L8) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L7-L8)

```diff
-       d: () => rx,
-       f: () => vx
+       f: () => yT,
+       h: () => rT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L10)

```diff
-     var Kx = Hx(1107);
+     var dT = NT(1118);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L46) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L46)

```diff
-         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new Kx.d(45e3, xx), this.slow = new Kx.d(8e3, (() => {
+         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new dT.e(45e3, TT), this.slow = new dT.e(8e3, (() => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L67) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L67)

```diff
-   39739: (xx, Ex, Hx) => {
+   39539: (TT, wT, NT) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L69-L71` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L69-L71) · [Before (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L69-L71)

```diff
-       b: () => Kx,
-       e: () => rx,
-       g: () => vx
+       d: () => dT,
+       h: () => yT,
+       i: () => rT
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L80)

```diff
-   40002: (xx, Ex, Hx) => {
+   39801: (TT, wT, NT) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L82)

```diff
-       d: () => vx,
+       e: () => rT,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L84-L87` → after: `L84-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L84-L87) · [Before (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L84-L87)

```diff
-       j: () => ox,
-       k: () => Bx,
-       l: () => cx,
-       m: () => Tx
+       i: () => YT,
+       m: () => xT,
+       n: () => oT,
+       p: () => VT
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L89-L90` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L89-L90) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L89-L90)

```diff
-     var Kx = Hx(873);
-     const rx = 32 * Hx(39739).e,
+     var dT = NT(884);
+     const yT = 32 * NT(39539).h,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L95)

```diff
-         const xx = hx(Kx.f.maxChunkHorizAddDistance + 1, Kx.f.maxChunkVertAddDistance + 1);
+         const TT = mT(dT.e.maxChunkHorizAddDistance + 1, dT.e.maxChunkVertAddDistance + 1);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L107-L108` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L107-L108) · [Before (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L107-L108)

```diff
-       let Hx = Kx.f.maxChunkHorizAddDistance,
-         rx = Kx.f.maxChunkVertAddDistance;
+       let NT = dT.e.maxChunkHorizAddDistance,
+         yT = dT.e.maxChunkVertAddDistance;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L133)

```diff
-       return xx === Ex ? vx + Kx * Kx <= xx * xx : xx > Ex ? Math.abs(Kx) <= Ex && vx + Kx * Kx <= xx * xx : vx <= xx * xx && vx + Kx * Kx <= Ex * Ex
+       return TT === wT ? rT + dT * dT <= TT * TT : TT > wT ? Math.abs(dT) <= wT && rT + dT * dT <= TT * TT : rT <= TT * TT && rT + dT * dT <= wT * wT
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L136)

```diff
-   39996: (xx, Ex, Hx) => {
+   39811: (TT, wT, NT) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L139-L140` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L139) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L139-L140)

```diff
-       f: () => Wx,
-       j: () => Ox,
+       k: () => uT,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L142-L143` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L141) · [Before (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L142-L143)

```diff
-       o: () => yx,
-       r: () => mx,
+       q: () => kT,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L146-L446` → after: `L144-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L144-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L144-L151) · [Before (L146-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L146-L446)

```diff
-     var Kx = Hx(873),
-       rx = Hx(113),
-       vx = Hx(799),
-       Bx = Hx(937),
-       ox = Hx(5462),
-       fx = Hx(6306),
-       cx = Hx(1168),
-       Tx = Hx(1534),
-       px = Hx(6310),
-       hx = Hx(2891),
-       Px = Hx(6315),
-       Zx = Hx(40002),
-       jx = Hx(40006),
-       Yx = Hx(40015);
-     const Sx = 1048576,
-       dx = 1024 * Sx,
- ... (285 more removed lines; see GitHub link above)
+     var dT = NT(39539),
+       yT = NT(39801);
+     const rT = 64 * dT.d,
+       xT = 40 * dT.h,
+       YT = 36 * dT.h,
+       GT = 20 * dT.h,
+       oT = 2 * dT.h,
+       VT = 5 * dT.h;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L455-L462` → after: `L160-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L160-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L160-L167) · [Before (L455-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L455-L462)

```diff
-     const Px = 2 * Kx.e,
-       Zx = 4 * Kx.e,
-       jx = 35 * Kx.e + Px + Zx,
-       Yx = 6.5 * Kx.e,
-       Sx = 132.5 * Kx.b;
- 
-     function dx(xx) {
-       const Ex = Yx + (0, rx.l)(xx) + xx * Sx;
+     const WT = 2 * dT.h,
+       BT = 4 * dT.h,
+       FT = 35 * dT.h + WT + BT,
+       RT = 6.5 * dT.h,
+       ST = 132.5 * dT.d;
+ 
+     function AT(TT) {
+       const wT = RT + (0, yT.n)(TT) + TT * ST;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L465` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L170) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L465)

```diff
-     dx(rx.d), Kx.e, Kx.e, Kx.e;
+     AT(yT.e), dT.h, dT.h, dT.h;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L476` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L181) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L476)

```diff
-       return xx >= rx.d ? Gx : ux
+       return TT >= yT.e ? DT : MT
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L500` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L205) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L500)

```diff
-           Dp: Ex,
+           Kh: wT,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L527` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L232) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L527)

```diff
-         return tx(this.memory.memoryBytes(), xx, null !== (Hx = this.ceilingBytes) && void 0 !== Hx ? Hx : Ex)
+         return kT(this.memory.memoryBytes(), TT, null !== (NT = this.ceilingBytes) && void 0 !== NT ? NT : wT)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L536` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L241) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L536)

```diff
-           vx = Math.max(Ex + (this.ballastOn() ? Tx : 0), rx),
+           rT = Math.max(wT + (this.ballastOn() ? VT : 0), yT),
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L540-L541` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L245-L246) · [Before (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L540-L541)

```diff
-           const xx = "least" === Bx ? `took ${rx} bytes instead` : "frames grow it in steps";
-           console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${vx} bytes was refused at ${Kx} bytes; ${xx}`)
+           const TT = "least" === xT ? `took ${yT} bytes instead` : "frames grow it in steps";
+           console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${rT} bytes was refused at ${dT} bytes; ${TT}`)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L563` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L268) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L563)

```diff
-           (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (Ex = this.shedding.readDistanceInUse()) && void 0 !== Ex ? Ex : this.distanceInUse);
+           (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (wT = this.shedding.readDistanceInUse()) && void 0 !== wT ? wT : this.distanceInUse);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L571` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L276) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L571)

```diff
-         this.noteWorker(`Mesh${xx}`, Ex)
+         this.noteWorker(`Mesh${TT}`, wT)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L574` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L279) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L574)

```diff
-         this.workerGone(`Mesh${xx}`)
+         this.workerGone(`Mesh${TT}`)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L597-L598` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L302-L303) · [Before (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L597-L598)

```diff
-             wasmMemoryNow: `${(0,Kx.g)(Hx)} MiB`,
-             wasmMemoryMiB: String(Math.floor(Hx / Kx.e))
+             wasmMemoryNow: `${(0,dT.i)(NT)} MiB`,
+             wasmMemoryMiB: String(Math.floor(NT / dT.h))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L605-L606` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L310-L311) · [Before (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L605-L606)

```diff
-             Ex = 0 === this.peakStoredChunks ? "-" : (xx / this.peakStoredChunks / Kx.b).toFixed(1);
-           rx.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${Ex} KiB`
+             wT = 0 === this.peakStoredChunks ? "-" : (TT / this.peakStoredChunks / dT.d).toFixed(1);
+           yT.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${wT} KiB`
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L611-L612` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L316-L317) · [Before (L611-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L611-L612)

```diff
-           }] of this.workers) rx[`wasmMemory${Kx}`] = Qx(ox) + (fx ? " (gone)" : "");
-         const Bx = null !== (xx = null === (Ex = this.footprint) || void 0 === Ex ? void 0 : Ex.describe()) && void 0 !== xx ? xx : null;
+           }] of this.workers) yT[`wasmMemory${dT}`] = lT(YT) + (GT ? " (gone)" : "");
+         const xT = null !== (TT = null === (wT = this.footprint) || void 0 === wT ? void 0 : wT.describe()) && void 0 !== TT ? TT : null;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L617-L618` → after: `L322-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L322-L323) · [Before (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L617-L618)

```diff
-         let Bx = (null !== (xx = null === (Ex = this.main) || void 0 === Ex ? void 0 : Ex.reservesRefused) && void 0 !== xx ? xx : 0) + this.replacedRefusals.reserves,
-           ox = (null !== (Hx = null === (rx = this.main) || void 0 === rx ? void 0 : rx.allocationsRefused) && void 0 !== Hx ? Hx : 0) + this.replacedRefusals.allocations;
+         let xT = (null !== (TT = null === (wT = this.main) || void 0 === wT ? void 0 : wT.reservesRefused) && void 0 !== TT ? TT : 0) + this.replacedRefusals.reserves,
+           YT = (null !== (NT = null === (yT = this.main) || void 0 === yT ? void 0 : yT.allocationsRefused) && void 0 !== NT ? NT : 0) + this.replacedRefusals.allocations;
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L624-L625` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L329-L330) · [Before (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L624-L625)

```diff
-           wasmMainMiB: Number((0, Kx.g)(this.memory.memoryBytes())),
-           wasmWorkersMiB: Number((0, Kx.g)(this.workersMemoryBytes())),
+           wasmMainMiB: Number((0, dT.i)(this.memory.memoryBytes())),
+           wasmWorkersMiB: Number((0, dT.i)(this.workersMemoryBytes())),
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L669` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L374) · [Before (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L669)

```diff
-         this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${xx}: frames grow on demand from here`)
+         this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${TT}: frames grow on demand from here`)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L682` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L387) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L682)

```diff
-         Ex.Dp(xx, Kx, this.details())
+         wT.Kh(TT, dT, this.details())
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L695-L696` → after: `L400-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/157.js#L400-L401) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/157.js#L695-L696)

```diff
-       const Ex = (xx, Ex) => `${xx}/${(0,Kx.g)(Ex)}`;
-       return `memory ${(0,Kx.g)(xx.memoryBytes)} live ${(0,Kx.g)(xx.liveBytes)} peak ${(0,Kx.g)(xx.peakLiveBytes)} unused ${(0,Kx.g)(xx.unusedBytes)} ceiling ${(0,Kx.g)(xx.ceilingBytes)} MiB; grows upFront ${Ex(xx.grows.upFront,xx.grownBytes.upFront)} ahead ${Ex(xx.grows.ahead,xx … [truncated]
+       const wT = (TT, wT) => `${TT}/${(0,dT.i)(wT)}`;
+       return `memory ${(0,dT.i)(TT.memoryBytes)} live ${(0,dT.i)(TT.liveBytes)} peak ${(0,dT.i)(TT.peakLiveBytes)} unused ${(0,dT.i)(TT.unusedBytes)} ceiling ${(0,dT.i)(TT.ceilingBytes)} MiB; grows upFront ${wT(TT.grows.upFront,TT.grownBytes.upFront)} ahead ${wT(TT.grows.ahead,TT … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/158.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/158.js` (210 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961)

#### 1. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/158.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/158.js#L4)

```diff
-   40180: (xx, Ex, Hx) => {
+   40013: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/158.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/158.js#L6)

```diff
-       c: () => ux
+       e: () => MT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L8-L9` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/158.js#L8) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/158.js#L8-L9)

```diff
-     var Kx = Hx(1475),
-       rx = Hx(1299),
+     var dT = NT(1501),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L12-L22` → after: `L12-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L12-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/158.js#L12-L22) · [Before (L12-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/158.js#L12-L22)

```diff
-       ox = Hx(76),
-       fx = Hx(1834),
-       cx = Hx(4617),
-       Tx = Hx(1391),
-       px = Hx(3806),
-       hx = Hx(1781),
-       Px = Hx(4559),
-       Zx = Hx(4338),
-       jx = Hx(4667),
-       Yx = Hx(1326),
-       Sx = Hx(1482);
+       YT = NT(78),
+       GT = NT(1876),
+       oT = NT(4709),
+       VT = NT(1414),
+       hT = NT(3873),
+       mT = NT(1842),
+       WT = NT(4643),
+       BT = NT(4381),
+       FT = NT(4767),
+       RT = NT(1337),
+       ST = NT(1513);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/158.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/158.js#L35)

```diff
-       } = (0, Tx.J)(), tx = rx.i[Hx], [Ax, bx] = (0, ox.useState)((() => Date.now() >= tx.endsAt.getTime())), [Qx, nx] = (0, ox.useState)("overall"), wx = function(xx, Ex) {
+       } = (0, VT.G)(), kT = yT.g[NT], [XT, UT] = (0, YT.useState)((() => Date.now() >= kT.endsAt.getTime())), [lT, bT] = (0, YT.useState)("overall"), gT = function(TT, wT) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/158.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/158.js#L39)

```diff
-         } = (0, Yx.c)(), rx = `${xx}:${Ex}`, [vx, Bx] = (0, ox.useState)({
+         } = (0, RT.b)(), yT = `${TT}:${wT}`, [rT, xT] = (0, YT.useState)({
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/158.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/158.js#L50)

```diff
-               const Kx = await fx.d.getGameEventLeaderboard(Hx, {
+               const dT = await GT.e.getGameEventLeaderboard(NT, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/158.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/158.js#L62)

```diff
-               ox || Bx((xx => xx.requestKey === rx && "loaded" === xx.leaderboard.status ? xx : {
+               YT || xT((TT => TT.requestKey === yT && "loaded" === TT.leaderboard.status ? TT : {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/158.js#L107) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/158.js#L107)

```diff
-       }(wx), Xx = px.g[`profileEffect_${tx.prizePack}`], qx = Xx ? null : (0, cx.e)(tx.prizePack);
+       }(gT), ET = hT.e[`profileEffect_${kT.prizePack}`], iT = ET ? null : (0, oT.d)(kT.prizePack);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/158.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/158.js#L110)

```diff
-         Vx = null !== (Ex = null === gx || void 0 === gx ? void 0 : gx.entries) && void 0 !== Ex ? Ex : null,
+         KT = null !== (wT = null === cT || void 0 === cT ? void 0 : cT.entries) && void 0 !== wT ? wT : null,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/158.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/158.js#L116)

```diff
-         children: (0, Sx.jsxs)(Kx.b, {
+         children: (0, ST.jsxs)(dT.d, {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/158.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/158.js#L131)

```diff
-                 children: [Rx("gameEvents:endsIn"), (0, Sx.jsx)(Zx.d, {
+                 children: [fT("gameEvents:endsIn"), (0, ST.jsx)(BT.c, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/158.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/158.js#L177)

```diff
-               }), (0, Sx.jsx)(jx.d, {
+               }), (0, ST.jsx)(FT.e, {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/158.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/158.js#L179)

```diff
-                 options: rx.e.map((xx => ({
+                 options: yT.d.map((TT => ({
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/158.js#L181) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/158.js#L181)

```diff
-                   label: Rx(`gameEvents:${xx}Scope`)
+                   label: fT(`gameEvents:${TT}Scope`)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/158.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/158.js#L188)

```diff
-               children: (0, Sx.jsx)(hx.d, {})
+               children: (0, ST.jsx)(mT.b, {})
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L209` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/158.js#L209) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/158.js#L209)

```diff
-                     children: (0, Sx.jsx)(Px.d, {
+                     children: (0, ST.jsx)(WT.i, {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/158.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/158.js#L252)

```diff
-       } = (0, Tx.J)(), rx = null !== Hx && Ex.prizeGoals.some(((xx, Ex) => Hx[Ex] >= xx.target));
+       } = (0, VT.G)(), yT = null !== NT && wT.prizeGoals.some(((TT, wT) => NT[wT] >= TT.target));
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/158.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/158.js#L279)

```diff
-                       width: (null !== rx && void 0 !== rx ? rx : 0) / xx.target * 100 + "%"
+                       width: (null !== yT && void 0 !== yT ? yT : 0) / TT.target * 100 + "%"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/158.js#L293) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/158.js#L293)

```diff
-   40171: (xx, Ex, Hx) => {
+   40004: (TT, wT, NT) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L297-L308` → after: `L297-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L297-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/158.js#L297-L308) · [Before (L297-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/158.js#L297-L308)

```diff
-     var Kx = Hx(1475),
-       rx = Hx(452),
-       vx = Hx(4761),
-       Bx = Hx(4718),
-       ox = Hx(4775),
-       fx = Hx(6012),
-       cx = Hx(1391),
-       Tx = Hx(42),
-       px = Hx(2185),
-       hx = Hx(1670),
-       Px = Hx(1772),
-       Zx = Hx(1311),
+     var dT = NT(1501),
+       yT = NT(425),
+       rT = NT(4863),
+       xT = NT(4825),
+       YT = NT(4880),
+       GT = NT(6070),
+       oT = NT(1414),
+       VT = NT(46),
+       hT = NT(2230),
+       mT = NT(1734),
+       WT = NT(1828),
+       BT = NT(1318),
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L310-L313` → after: `L310-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L310-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/158.js#L310-L313) · [Before (L310-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/158.js#L310-L313)

```diff
-       Yx = Hx(2105),
-       Sx = Hx(76),
-       dx = Hx(89),
-       Gx = Hx(2855),
+       RT = NT(2139),
+       ST = NT(78),
+       AT = NT(93),
+       DT = NT(2938),
```
