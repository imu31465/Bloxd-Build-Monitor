# Changed — Bundle Modifications Report (Part 028 / 134)

- **Updated at**: `2026-12-02T20:23 JST`
- **Part**: `28 / 134` (**362** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 027](part-027.md) · [Part 029 →](part-029.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/115.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/115.js` (3879 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6)

#### 2958. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27286` → after: `L25387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25387) · [Before (L27286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27286)

```diff
-           } = (0, YF.c)(),
+           } = (0, OV.d)(),
```

#### 2959. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27289-L27290` → after: `L25390-L25391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25390-L25391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25390-L25391) · [Before (L27289-L27290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27289-L27290)

```diff
-         if (null !== zF) return "Milk" === zF ? Kj.e.milk : "Sheared" === (null === KF || void 0 === KF ? void 0 : KF.metaInfo) ? void 0 : Kj.e.shear;
-         const CF = null !== (HF = null === KF || void 0 === KF ? void 0 : KF.ownerDbId) && void 0 !== HF ? HF : null,
+         if (null !== jV) return "Milk" === jV ? jX.g.milk : "Sheared" === (null === gV || void 0 === gV ? void 0 : gV.metaInfo) ? void 0 : jX.g.shear;
+         const ZV = null !== (tV = null === gV || void 0 === gV ? void 0 : gV.ownerDbId) && void 0 !== tV ? tV : null,
```

#### 2960. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27292-L27300` → after: `L25393-L25401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25393-L25401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25393-L25401) · [Before (L27292-L27300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27292-L27300)

```diff
-         if ((0, tj.j)(vF, WF)) {
-           if (null === CF && (0, tj.t)(vF, WF)) return Kj.e.tame;
-           const FF = null === CF && (0, tj.r)(vF, WF) ? (0, tj.A)(vF) : void 0;
-           return void 0 !== FF ? (0, Kj.v)(FF) : qF && (0, tj.q)(vF, WF) ? Kj.e.feed : void 0
-         }
-         const gF = (0, YF.g)(),
-           iF = gF.HO.oHF(gF.XE).physicsState.type === Hj.o.DEFAULT,
-           lF = null === pF || (0, vj.h)(pF.typeObj.type);
-         return "Saddled" === (null === KF || void 0 === KF ? void 0 : KF.metaInfo) && iF && lF && (null === CF || qF) ? Kj.e.ride : void 0
+         if ((0, gX.k)(fV, IV)) {
+           if (null === ZV && (0, gX.v)(fV, IV)) return jX.g.tame;
+           const VV = null === ZV && (0, gX.r)(fV, IV) ? (0, gX.z)(fV) : void 0;
+           return void 0 !== VV ? (0, jX.t)(VV) : cV && (0, gX.q)(fV, IV) ? jX.g.feed : void 0
+         }
+         const bV = (0, OV.f)(),
+           kV = bV.QE.jtV(bV.GJ).physicsState.type === pX.o.DEFAULT,
+           LV = null === PV || (0, IX.f)(PV.typeObj.type);
+         return "Saddled" === (null === gV || void 0 === gV ? void 0 : gV.metaInfo) && kV && LV && (null === ZV || cV) ? jX.g.ride : void 0
```

#### 2961. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27305` → after: `L25406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25406) · [Before (L27305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27305)

```diff
-       const pF = (0, YF.g)().HO.Y_(FF);
+       const PV = (0, OV.f)().QE.Z8(VV);
```

#### 2962. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27311-L27312` → after: `L25412-L25413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25412-L25413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25412-L25413) · [Before (L27311-L27312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27311-L27312)

```diff
-       const oF = (0, YF.g)();
-       if (null !== (pF = oF.kZ[oF.XE][FF]) && void 0 !== pF && pF.interactable) return !0;
+       const pV = (0, OV.f)();
+       if (null !== (PV = pV.Nw[pV.GJ][VV]) && void 0 !== PV && PV.interactable) return !0;
```

#### 2963. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27316-L27317` → after: `L25417-L25418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25417-L25418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25417-L25418) · [Before (L27316-L27317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27316-L27317)

```diff
-         } = (0, YF.c)();
-       return null !== vF && ((0, tj.j)(vF, jF) || null !== (0, tj.w)(jF, vF, 0) || "Saddled" === (null === (HF = WF.getColyseusEntity(FF)) || void 0 === HF ? void 0 : HF.metaInfo))
+         } = (0, OV.d)();
+       return null !== fV && ((0, gX.k)(fV, XV) || null !== (0, gX.w)(XV, fV, 0) || "Saddled" === (null === (tV = IV.getColyseusEntity(VV)) || void 0 === tV ? void 0 : tV.metaInfo))
```

#### 2964. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27324` → after: `L25425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25425) · [Before (L27324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27324)

```diff
-         const jF = (0, YF.g)(),
+         const XV = (0, OV.f)(),
```

#### 2965. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27327-L27329` → after: `L25428-L25430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25428-L25430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25428-L25430) · [Before (L27327-L27329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27327-L27329)

```diff
-           } = (0, YF.c)(),
-           HF = jF.kZ[jF.XE],
-           oF = jF.HO.Y_(jF.XE).position,
+           } = (0, OV.d)(),
+           tV = XV.Nw[XV.GJ],
+           pV = XV.QE.Z8(XV.GJ).position,
```

#### 2966. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27337` → after: `L25438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25438) · [Before (L27337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27337)

```diff
-           const [CF, qF, iF] = jF.HO.Y_(gF).position, lF = pF.getColyseusEntity(gF);
+           const [ZV, cV, kV] = XV.QE.Z8(bV).position, LV = PV.getColyseusEntity(bV);
```

#### 2967. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27349-L27350` → after: `L25450-L25451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25450-L25451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25450-L25451) · [Before (L27349-L27350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27349-L27350)

```diff
-       const pF = null === (jF = (0, YF.g)().HO.BHF(FF)) || void 0 === jF ? void 0 : jF.lifeformType;
-       return oj.m.includes(pF) ? pF : null
+       const PV = null === (XV = (0, OV.f)().QE.JtV(VV)) || void 0 === XV ? void 0 : XV.lifeformType;
+       return fX.p.includes(PV) ? PV : null
```

#### 2968. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27352` → after: `L25453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25453) · [Before (L27352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27352)

```diff
-     var Zj = pF(2247);
+     var nX = PV(2323);
```

#### 2969. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27383` → after: `L25484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25484) · [Before (L27383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27383)

```diff
-         }, this.pickaxe = new Kj.c, this.touchCandidates = new lj
+         }, this.pickaxe = new jX.e, this.touchCandidates = new TX
```

#### 2970. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27387-L27388` → after: `L25488-L25489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25488-L25489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25488-L25489) · [Before (L27387-L27388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27387-L27388)

```diff
-         const HF = (0, YF.g)(),
-           oF = (0, YF.c)();
+         const tV = (0, OV.f)(),
+           pV = (0, OV.d)();
```

#### 2971. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27397-L27402` → after: `L25498-L25503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25498-L25503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25498-L25503) · [Before (L27397-L27402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27397-L27402)

```diff
-             const oF = jF ? Cj(HF) : null !== (WF = HF.SpF) && void 0 !== WF ? WF : HF.camera.jFF(),
-               qF = HF.HO.LJ(HF.XE),
-               gF = jF && null !== (tF = null === (KF = HF.QpF) || void 0 === KF ? void 0 : KF.QFF) && void 0 !== tF ? tF : 0,
-               iF = jF ? null === (zF = HF.HO.XHF(HF.XE)) || void 0 === zF || null === (CF = zF.selectedItem) || void 0 === CF ? void 0 : CF.name : void 0,
-               lF = jF && HF.HO.YHF(HF.XE).crouching,
-               sF = jF ? HF.camera.m_ : 0,
+             const pV = XV ? cX(tV) : null !== (IV = tV.xPV) && void 0 !== IV ? IV : tV.camera.SVV(),
+               cV = tV.QE.jU(tV.GJ),
+               bV = XV && null !== (SV = null === (gV = tV.zPV) || void 0 === gV ? void 0 : gV.zVV) && void 0 !== SV ? SV : 0,
+               kV = XV ? null === (jV = tV.QE.WtV(tV.GJ)) || void 0 === jV || null === (ZV = jV.selectedItem) || void 0 === ZV ? void 0 : ZV.name : void 0,
+               LV = XV && tV.QE.rtV(tV.GJ).crouching,
+               TV = XV ? tV.camera.W8 : 0,
```

#### 2972. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27410` → after: `L25511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25511) · [Before (L27410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27410)

```diff
-                   if (null !== jF) return (0, Fj.d)(jF)
+                   if (null !== XV) return (0, XX.b)(XV)
```

#### 2973. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27413` → after: `L25514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25514) · [Before (L27413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27413)

```diff
-               FF.shown === WF && FF.label === (null !== HF && void 0 !== HF ? HF : null) || (FF.shown = WF, FF.label = null !== HF && void 0 !== HF ? HF : null, vF = !0)
+               VV.shown === IV && VV.label === (null !== tV && void 0 !== tV ? tV : null) || (VV.shown = IV, VV.label = null !== tV && void 0 !== tV ? tV : null, fV = !0)
```

#### 2974. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27417` → after: `L25518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25518) · [Before (L27417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27417)

```diff
-         const qF = null === (jF = HF.QpF) || void 0 === jF ? void 0 : jF.QFF;
+         const cV = null === (XV = tV.zPV) || void 0 === XV ? void 0 : XV.zVV;
```

#### 2975. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27422-L27423` → after: `L25523-L25524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25523-L25524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25523-L25524) · [Before (L27422-L27423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27422-L27423)

```diff
-           this.block.prevBlockId !== jF && (this.block.prevClientOptStr = `${FF.rootName}CrosshairText`, this.block.prevBlockId = jF);
-           const pF = null !== (gF = oF.getClientPredictedOption(HF.XE, this.block.prevClientOptStr)) && void 0 !== gF ? gF : oF.getDefaultItemStat(jF, "CrosshairText");
+           this.block.prevBlockId !== XV && (this.block.prevClientOptStr = `${VV.rootName}CrosshairText`, this.block.prevBlockId = XV);
+           const PV = null !== (bV = pV.getClientPredictedOption(tV.GJ, this.block.prevClientOptStr)) && void 0 !== bV ? bV : pV.getDefaultItemStat(XV, "CrosshairText");
```

#### 2976. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27428-L27429` → after: `L25529-L25530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25529-L25530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25529-L25530) · [Before (L27428-L27429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27428-L27429)

```diff
-             const jF = (0, YF.g)(),
-               pF = jF.HO.wHF(jF.XE).fistItem;
+             const XV = (0, OV.f)(),
+               PV = XV.QE.xtV(XV.GJ).fistItem;
```

#### 2977. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27431` → after: `L25532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25532) · [Before (L27431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27431)

```diff
-             const HF = null !== pF.targetedPosition ? jF.QJ(pF.targetedPosition) : 0;
+             const tV = null !== PV.targetedPosition ? XV.mY(PV.targetedPosition) : 0;
```

#### 2978. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27433-L27436` → after: `L25534-L25537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25534-L25537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25534-L25537) · [Before (L27433-L27436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27433-L27436)

```diff
-             const oF = (0, YF.c)();
-             if (oF.getBlockTypeIsHarvestable(jF.XE, HF)) return null;
-             const vF = null !== (FF = oF.getItemStat(jF.XE, HF, "harvestLevel")) && void 0 !== FF ? FF : 0;
-             return NF.o[vF] ? NF.o[vF] : null
+             const pV = (0, OV.d)();
+             if (pV.getBlockTypeIsHarvestable(XV.GJ, tV)) return null;
+             const fV = null !== (VV = pV.getItemStat(XV.GJ, tV, "harvestLevel")) && void 0 !== VV ? VV : 0;
+             return VX.r[fV] ? VX.r[fV] : null
```

#### 2979. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27439` → after: `L25540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25540) · [Before (L27439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27439)

```diff
-         return this.target = (0, eF.k)(iF, {
+         return this.target = (0, JV.n)(kV, {
```

#### 2980. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27443` → after: `L25544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25544) · [Before (L27443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27443)

```diff
-           blockText: null !== (pF = this.block.text) && void 0 !== pF ? pF : null,
+           blockText: null !== (PV = this.block.text) && void 0 !== PV ? PV : null,
```

#### 2981. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27452` → after: `L25553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25553) · [Before (L27452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27452)

```diff
-           return null !== (FF = null === (jF = bj) || void 0 === jF ? void 0 : jF.target) && void 0 !== FF ? FF : Jj
+           return null !== (VV = null === (XV = lX) || void 0 === XV ? void 0 : XV.target) && void 0 !== VV ? VV : sX
```

#### 2982. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27457` → after: `L25558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25558) · [Before (L27457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27457)

```diff
-           const pF = (0, zF.P)((() => {
+           const PV = (0, jV.M)((() => {
```

#### 2983. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27470` → after: `L25571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25571) · [Before (L27470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27470)

```diff
-     var Xj = pF(39492);
+     var FX = PV(40061);
```

#### 2984. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27473` → after: `L25574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25574) · [Before (L27473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27473)

```diff
-       return (0, AF.p)(`otherEntitySettingsClientifiedEId|${(0,YF.g)().XE}|_isAlive`, FF)
+       return (0, qV.n)(`otherEntitySettingsClientifiedEId|${(0,OV.f)().GJ}|_isAlive`, VV)
```

#### 2985. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27480-L27482` → after: `L25581-L25583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25581-L25583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25581-L25583) · [Before (L27480-L27482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27480-L27482)

```diff
-             const pF = (0, YF.g)(),
-               HF = null === (FF = pF.kZ[pF.XE]) || void 0 === FF ? void 0 : FF[pF.XE];
-             return void 0 !== HF && "_isAlive" in HF && (null !== (jF = HF._isAlive) && void 0 !== jF ? jF : Xj.e._isAlive)
+             const PV = (0, OV.f)(),
+               tV = null === (VV = PV.Nw[PV.GJ]) || void 0 === VV ? void 0 : VV[PV.GJ];
+             return void 0 !== tV && "_isAlive" in tV && (null !== (XV = tV._isAlive) && void 0 !== XV ? XV : FX.b._isAlive)
```

#### 2986. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27488` → after: `L25589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25589) · [Before (L27488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27488)

```diff
-         ironChestOpenRequested: (0, eF.b)("OpenIronChest", (function(FF) {
+         ironChestOpenRequested: (0, JV.c)("OpenIronChest", (function(VV) {
```

#### 2987. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27493` → after: `L25594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25594) · [Before (L27493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27493)

```diff
-           const oF = (0, YF.c)(),
+           const pV = (0, OV.d)(),
```

#### 2988. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27502` → after: `L25603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25603) · [Before (L27502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27502)

```diff
-           watch: FF => (0, AF.p)("EffectUpdate", (jF => {
+           watch: VV => (0, qV.n)("EffectUpdate", (XV => {
```

#### 2989. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27504` → after: `L25605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25605) · [Before (L27504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27504)

```diff
-               CF: pF,
+               ZV: PV,
```

#### 2990. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27507` → after: `L25608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25608) · [Before (L27507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27507)

```diff
-             (0, HF.l)(pF) && FF(oF)
+             (0, tV.j)(PV) && VV(pV)
```

#### 2991. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27518` → after: `L25619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25619) · [Before (L27518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27518)

```diff
-             SF: pF,
+             NV: PV,
```

#### 2992. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27520` → after: `L25621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25621) · [Before (L27520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27520)

```diff
-             wF: oF
+             RV: pV
```

#### 2993. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27522` → after: `L25623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25623) · [Before (L27522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27522)

```diff
-           (0, YF.c)().client.gameRecorder.recordFlyingMiddleText(jF, pF, HF, oF)
+           (0, OV.d)().client.gameRecorder.recordFlyingMiddleText(XV, PV, tV, pV)
```

#### 2994. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27527-L27528` → after: `L25628-L25629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25628-L25629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25628-L25629) · [Before (L27527-L27528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27527-L27528)

```diff
-         this.inventoryOpen = !1, AF.l.subscribe("DropItemKeyPressed", (FF => {
-           this.inventoryOpen ? AF.l.Hq("DropInvenItem", FF) : AF.l.Hq("DropHotbarItem", FF)
+         this.inventoryOpen = !1, qV.j.subscribe("DropItemKeyPressed", (VV => {
+           this.inventoryOpen ? qV.j.mZ("DropInvenItem", VV) : qV.j.mZ("DropHotbarItem", VV)
```

#### 2995. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27535-L27539` → after: `L25636-L25640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25636-L25640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25636-L25640) · [Before (L27535-L27539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27535-L27539)

```diff
-     var Lj = pF(40505),
-       xj = pF(40307),
-       fj = pF(40511),
-       aj = pF(41635),
-       Vj = pF(1348);
+     var iX = PV(41084),
+       zX = PV(40896),
+       uX = PV(41100),
+       vX = PV(42192),
+       DX = PV(1379);
```

#### 2996. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27543-L27544` → after: `L25644-L25645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25644-L25645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25644-L25645) · [Before (L27543-L27544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27543-L27544)

```diff
-       const pF = (0, YF.c)(),
-         HF = pF.iq.metadatas[FF];
+       const PV = (0, OV.d)(),
+         tV = PV.Zc.metadatas[VV];
```

#### 2997. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27546` → after: `L25647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25647) · [Before (L27546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27546)

```diff
-       const oF = (0, YF.g)().XE,
+       const pV = (0, OV.f)().GJ,
```

#### 2998. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27563` → after: `L25664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25664) · [Before (L27563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27563)

```diff
-             for (const jF of Object.keys((0, YF.c)().iq.metadatas)) {
+             for (const XV of Object.keys((0, OV.d)().Zc.metadatas)) {
```

#### 2999. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27568` → after: `L25669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25669) · [Before (L27568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27568)

```diff
-           }(), (0, eF.o)((FF => {
+           }(), (0, JV.p)((VV => {
```

#### 3000. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27585` → after: `L25686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25686) · [Before (L27585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27585)

```diff
-               oF = null === FF ? null : (0, eF.k)(jF[HF], FF);
+               pV = null === VV ? null : (0, JV.n)(XV[tV], VV);
```

#### 3001. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27602-L27603` → after: `L25703-L25704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25703-L25704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25703-L25704) · [Before (L27602-L27603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27602-L27603)

```diff
-       const FF = (0, YF.g)();
-       return FF.HO.IHF(FF.XE) ? FF.HO.mHF(FF.XE) : null
+       const VV = (0, OV.f)();
+       return VV.QE.itV(VV.GJ) ? VV.QE.atV(VV.GJ) : null
```

#### 3002. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27610` → after: `L25711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25711) · [Before (L27610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27610)

```diff
-         attributes: (0, xj.f)(FF.attributes)
+         attributes: (0, zX.h)(VV.attributes)
```

#### 3003. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27616-L27617` → after: `L25717-L25718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25717-L25718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25717-L25718) · [Before (L27616-L27617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27616-L27617)

```diff
-       if (!FF.jp || null === FF.Hp) return null;
-       const jF = [...FF.Hp];
+       if (!VV.PP || null === VV.pP) return null;
+       const XV = [...VV.pP];
```

#### 3004. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27619` → after: `L25720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25720) · [Before (L27619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27619)

```diff
-       if ("Iron" === FF.pp) {
+       if ("Iron" === VV.tP) {
```

#### 3005. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27621` → after: `L25722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25722) · [Before (L27621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27621)

```diff
-         const FF = (0, YF.c)(),
+         const VV = (0, OV.d)(),
```

#### 3006. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27624` → after: `L25725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25725) · [Before (L27624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27624)

```diff
-           st: [...null !== (HF = FF.client.ironChestPasskeyCache.getCachedPasskeyForChest(jF)) && void 0 !== HF ? HF : [0, 0, 0, 0]]
+           fS: [...null !== (tV = VV.client.ironChestPasskeyCache.getCachedPasskeyForChest(XV)) && void 0 !== tV ? tV : [0, 0, 0, 0]]
```

#### 3007. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27630` → after: `L25731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25731) · [Before (L27630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27630)

```diff
-         type: FF.pp,
+         type: VV.tP,
```

#### 3008. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27632` → after: `L25733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25733) · [Before (L27632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27632)

```diff
-         numSlots: FF.jp.numSlots,
+         numSlots: VV.PP.numSlots,
```

#### 3009. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27648` → after: `L25749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25749) · [Before (L27648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27648)

```diff
-       const tF = (0, YF.c)(),
+       const SV = (0, OV.d)(),
```

#### 3010. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27656` → after: `L25757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25757) · [Before (L27656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27656)

```diff
-         displayName: null !== (jF = WF.attributes.customDisplayName) && void 0 !== jF ? jF : tF.getItemStat((0, YF.g)().XE, KF, "displayName"),
+         displayName: null !== (XV = IV.attributes.customDisplayName) && void 0 !== XV ? XV : SV.getItemStat((0, OV.f)().GJ, gV, "displayName"),
```

#### 3011. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27658` → after: `L25759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25759) · [Before (L27658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27658)

```diff
-         clipSize: null !== (pF = null !== (HF = null === (oF = WF.attributes.customAttributes.gunStats) || void 0 === oF ? void 0 : oF.clipSize) && void 0 !== HF ? HF : null === (vF = Zj.c.get(`${KF}GunStats`)) || void 0 === vF ? void 0 : vF.clipSize) && void 0 !== pF ? pF : FF.t … [truncated]
+         clipSize: null !== (PV = null !== (tV = null === (pV = IV.attributes.customAttributes.gunStats) || void 0 === pV ? void 0 : pV.clipSize) && void 0 !== tV ? tV : null === (fV = nX.c.get(`${gV}GunStats`)) || void 0 === fV ? void 0 : fV.clipSize) && void 0 !== PV ? PV : VV.t … [truncated]
```

#### 3012. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27664` → after: `L25765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25765) · [Before (L27664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27664)

```diff
-         inventory: (0, eF.j)((function() {
+         inventory: (0, JV.l)((function() {
```

#### 3013. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27675` → after: `L25776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25776) · [Before (L27675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27675)

```diff
-           FF.jp ? jF = FF.jp.items.map(Uj) : FF.inCreative && (ej ??= fj.d.map((FF => ({
+           VV.PP ? XV = VV.PP.items.map(GX) : VV.inCreative && (JX ??= uX.e.map((VV => ({
```

#### 3014. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27677-L27678` → after: `L25778-L25779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25778-L25779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25778-L25779) · [Before (L27677-L27678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27677-L27678)

```diff
-             amount: (0, YF.c)().getItemTypeObj(FF).stackable ? 1 : null,
-             attributes: (0, xj.g)(FF)
+             amount: (0, OV.d)().getItemTypeObj(VV).stackable ? 1 : null,
+             attributes: (0, zX.l)(VV)
```

#### 3015. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27689-L27690` → after: `L25790-L25791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25790-L25791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25790-L25791) · [Before (L27689-L27690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27689-L27690)

```diff
-         }), [...eF.d, "chestToggleFromServer", "syncedInvenFromServer", kj], (0, eF.g)("creative")),
-         hotbar: (0, eF.j)((function() {
+         }), [...JV.e, "chestToggleFromServer", "syncedInvenFromServer", HX], (0, JV.j)("creative")),
+         hotbar: (0, JV.l)((function() {
```

#### 3016. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27703` → after: `L25804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25804) · [Before (L27703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27703)

```diff
-         }), [...eF.d, "localPlayerNewShotsLeft"], (0, eF.e)("DisplayName", "GunStats")),
+         }), [...JV.e, "localPlayerNewShotsLeft"], (0, JV.g)("DisplayName", "GunStats")),
```

#### 3017. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27709-L27710` → after: `L25810-L25811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25810-L25811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25810-L25811) · [Before (L27709-L27710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27709-L27710)

```diff
-               } = (0, YF.c)(), jF = (0, YF.g)().XE, pF = {};
-               for (const oF of Object.keys(NF.n)) FF.getPossibleEnchantments(jF, oF).length > 0 && (pF[oF] = !0);
+               } = (0, OV.d)(), XV = (0, OV.f)().GJ, PV = {};
+               for (const pV of Object.keys(VX.q)) VV.getPossibleEnchantments(XV, pV).length > 0 && (PV[pV] = !0);
```

#### 3018. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27723-L27725` → after: `L25824-L25826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25824-L25826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25824-L25826) · [Before (L27723-L27725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27723-L27725)

```diff
-         creativeVisibility: (0, eF.j)((function() {
-           const FF = (0, YF.c)(),
-             jF = (0, YF.g)().XE,
+         creativeVisibility: (0, JV.l)((function() {
+           const VV = (0, OV.d)(),
+             XV = (0, OV.f)().GJ,
```

#### 3019. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27727` → after: `L25828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25828) · [Before (L27727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27727)

```diff
-           for (const HF of fj.d) {
+           for (const tV of uX.e) {
```

#### 3020. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27732` → after: `L25833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25833) · [Before (L27732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27732)

```diff
-             publicLobby: (0, Vj.K)((0, OF.b)().lobbyName),
+             publicLobby: (0, DX.G)((0, EV.d)().lobbyName),
```

#### 3021. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27735` → after: `L25836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25836) · [Before (L27735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27735)

```diff
-         }), ["connectedGameChanged"], (0, eF.e)("ShowInCreativeInven"))
+         }), ["connectedGameChanged"], (0, JV.g)("ShowInCreativeInven"))
```

#### 3022. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27742-L27750` → after: `L25843-L25851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25843-L25851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25843-L25851) · [Before (L27742-L27750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27742-L27750)

```diff
-       hotbarSlotRequested: (0, eF.b)("setSelectedInventorySlotI"),
-       hotbarScrolled: (0, eF.b)("ScrollInventorySlot"),
-       hotbarDropRequested: (0, eF.b)("DropHotbarItem"),
-       inventoryDropRequested: (0, eF.b)("DropInvenItem"),
-       numberKeyPressed: (0, eF.b)("numkeyPressed"),
-       chestToggled: (0, eF.b)("chestToggleFromServer"),
-       chestRefreshed: (0, eF.b)("chestRefreshedFromServer", Nj),
-       inventorySynced: (0, eF.b)("syncedInvenFromServer", Nj),
-       enchantingTableOpened: (0, eF.b)("enchantingTable", (FF => {
+       hotbarSlotRequested: (0, JV.c)("setSelectedInventorySlotI"),
+       hotbarScrolled: (0, JV.c)("ScrollInventorySlot"),
+       hotbarDropRequested: (0, JV.c)("DropHotbarItem"),
+       inventoryDropRequested: (0, JV.c)("DropInvenItem"),
+       numberKeyPressed: (0, JV.c)("numkeyPressed"),
+       chestToggled: (0, JV.c)("chestToggleFromServer"),
+       chestRefreshed: (0, JV.c)("chestRefreshedFromServer", VP),
+       inventorySynced: (0, JV.c)("syncedInvenFromServer", VP),
+       enchantingTableOpened: (0, JV.c)("enchantingTable", (VV => {
```

#### 3023. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27753` → after: `L25854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25854) · [Before (L27753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27753)

```diff
-           Qt: pF
+           rS: PV
```

#### 3024. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27757` → after: `L25858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25858) · [Before (L27757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27757)

```diff
-           blockName: (0, YF.c)().getMetaInfo(pF).rootName
+           blockName: (0, OV.d)().getMetaInfo(PV).rootName
```

#### 3025. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27763-L27764` → after: `L25864-L25865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25864-L25865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25864-L25865) · [Before (L27763-L27764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27763-L27764)

```diff
-       const FF = (0, YF.g)();
-       return FF.HO.mHF(FF.XE)
+       const VV = (0, OV.f)();
+       return VV.QE.atV(VV.GJ)
```

#### 3026. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27768` → after: `L25869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25869) · [Before (L27768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27768)

```diff
-         const jF = (0, YF.g)();
+         const XV = (0, OV.f)();
```

#### 3027. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27770` → after: `L25871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25871) · [Before (L27770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27770)

```diff
-         jF.HO.QHF(jF.XE).setSelectedSlotIndex(FF), pF = FF, (0, IF.sendColyMessage)(WF._h, pF)
+         XV.QE.dtV(XV.GJ).setSelectedSlotIndex(VV), PV = VV, (0, WV.sendColyMessage)(IV.ki, PV)
```

#### 3028. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27778` → after: `L25879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25879) · [Before (L27778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27778)

```diff
-         return Lj.b.removeItemClient(jp(), jF, pF, HF)
+         return iX.e.removeItemClient(PP(), XV, PV, tV)
```

#### 3029. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27785` → after: `L25886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25886) · [Before (L27785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27785)

```diff
-         return Lj.b.swapPosClient(jp(), jF, pF)
+         return iX.e.swapPosClient(PP(), XV, PV)
```

#### 3030. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27793` → after: `L25894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25894) · [Before (L27793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27793)

```diff
-         return Lj.b.movePosWithAmtClient(jp(), jF, pF, HF)
+         return iX.e.movePosWithAmtClient(PP(), XV, PV, tV)
```

#### 3031. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27802` → after: `L25903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25903) · [Before (L27802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27802)

```diff
-         return Lj.b.moveItemIntoIdxsClient(jp(), pF, HF, jF, oF).primarySlotIdx
+         return iX.e.moveItemIntoIdxsClient(PP(), PV, tV, XV, pV).primarySlotIdx
```

#### 3032. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27806-L27808` → after: `L25907-L25909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25907-L25909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25907-L25909) · [Before (L27806-L27808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27806-L27808)

```diff
-         FF = (0, YF.c)().client.inventoryPrediction.predict(BF.e.closeChest()), (0, IF.sendColyMessage)(WF.Lg, {
-           mW: FF
-         }), AF.l.Hq(kj)
+         VV = (0, OV.d)().client.inventoryPrediction.predict(hV.b.closeChest()), (0, WV.sendColyMessage)(IV.Wg, {
+           bI: VV
+         }), qV.j.mZ(HX)
```

#### 3033. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27816` → after: `L25917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25917) · [Before (L27816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27816)

```diff
-           st: pF
+           fS: PV
```

#### 3034. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27819-L27821` → after: `L25920-L25922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25920-L25922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25920-L25922) · [Before (L27819-L27821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27819-L27821)

```diff
-           (0, IF.sendColyMessage)(WF.pg, {
-             SH: FF,
-             st: jF
+           (0, WV.sendColyMessage)(IV.yg, {
+             Rt: VV,
+             fS: XV
```

#### 3035. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27828` → after: `L25929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25929) · [Before (L27828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27828)

```diff
-           st: pF
+           fS: PV
```

#### 3036. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27831-L27833` → after: `L25932-L25934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25932-L25934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25932-L25934) · [Before (L27831-L27833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27831-L27833)

```diff
-           (0, IF.sendColyMessage)(WF.ai, {
-             SH: FF,
-             st: jF
+           (0, WV.sendColyMessage)(IV.mi, {
+             Rt: VV,
+             fS: XV
```

#### 3037. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27841` → after: `L25942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25942) · [Before (L27841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27841)

```diff
-           (0, IF.sendColyMessage)(WF.Jh, FF)
+           (0, WV.sendColyMessage)(IV.Zh, VV)
```

#### 3038. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27845-L27847` → after: `L25946-L25948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25946-L25948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25946-L25948) · [Before (L27845-L27847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27845-L27847)

```diff
-     var op = pF(7751),
-       vp = pF(41489),
-       Wp = pF(42194);
+     var fP = PV(7913),
+       IP = PV(42034),
+       SP = PV(42737);
```

#### 3039. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27854` → after: `L25955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25955) · [Before (L27854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27854)

```diff
-           const HF = (0, YF.g)();
+           const tV = (0, OV.f)();
```

#### 3040. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27869` → after: `L25970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25970) · [Before (L27869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27869)

```diff
-           const KF = jF.events.map((FF => (0, AF.p)(FF, tF)));
+           const gV = XV.events.map((VV => (0, qV.n)(VV, SV)));
```

#### 3041. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27878-L27880` → after: `L25979-L25981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25979-L25981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25979-L25981) · [Before (L27878-L27880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27878-L27880)

```diff
-         health: Kj.r,
-         aura: Kj.h,
-         heldItemAim: (0, eF.j)((function() {
+         health: jX.o,
+         aura: jX.j,
+         heldItemAim: (0, JV.l)((function() {
```

#### 3042. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27882-L27883` → after: `L25983-L25984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25983-L25984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25983-L25984) · [Before (L27882-L27883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27882-L27883)

```diff
-           const pF = (0, YF.g)(),
-             HF = null === (FF = pF.HO.wHF(pF.XE)) || void 0 === FF ? void 0 : FF.nD,
+           const PV = (0, OV.f)(),
+             tV = null === (VV = PV.QE.xtV(PV.GJ)) || void 0 === VV ? void 0 : VV.OE,
```

#### 3043. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27894-L27895` → after: `L25995-L25996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25995-L25996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25995-L25996) · [Before (L27894-L27895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27894-L27895)

```diff
-           const jF = (0, YF.g)();
-           return !0 === (null === jF || void 0 === jF || null === (FF = jF.HO.YHF(jF.XE)) || void 0 === FF ? void 0 : FF.crouching)
+           const XV = (0, OV.f)();
+           return !0 === (null === XV || void 0 === XV || null === (VV = XV.QE.rtV(XV.GJ)) || void 0 === VV ? void 0 : VV.crouching)
```

#### 3044. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27898-L27899` → after: `L25999-L26000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R25999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L25999-L26000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L25999-L26000) · [Before (L27898-L27899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27898-L27899)

```diff
-           const FF = (0, YF.g)();
-           return FF ? (0, tj.b)(FF) : 0
+           const VV = (0, OV.f)();
+           return VV ? (0, gX.d)(VV) : 0
```

#### 3045. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27903-L27904` → after: `L26004-L26005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26004-L26005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26004-L26005) · [Before (L27903-L27904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27903-L27904)

```diff
-             const pF = (0, YF.g)();
-             return (0, tj.m)(null === (FF = pF.HO.XHF(pF.XE)) || void 0 === FF || null === (jF = FF.selectedItem) || void 0 === jF ? void 0 : jF.name)
+             const PV = (0, OV.f)();
+             return (0, gX.p)(null === (VV = PV.QE.WtV(PV.GJ)) || void 0 === VV || null === (XV = VV.selectedItem) || void 0 === XV ? void 0 : XV.name)
```

#### 3046. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27909-L27913` → after: `L26010-L26014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26010-L26014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26010-L26014) · [Before (L27909-L27913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27909-L27913)

```diff
-           const FF = (0, YF.g)(),
-             jF = null === FF || void 0 === FF ? void 0 : FF.HO.oHF(FF.XE);
-           if (!jF) return (0, Kj.p)(!1, !1);
-           const pF = (0, op.g)(!0 === Zj.c.get("creative"), jF.physicsState.type) && FF.HO.SHF(FF.XE).isAlive;
-           return (0, Kj.p)(pF, jF._flying)
+           const VV = (0, OV.f)(),
+             XV = null === VV || void 0 === VV ? void 0 : VV.QE.jtV(VV.GJ);
+           if (!XV) return (0, jX.n)(!1, !1);
+           const PV = (0, fP.g)(!0 === nX.c.get("creative"), XV.physicsState.type) && VV.QE.ytV(VV.GJ).isAlive;
+           return (0, jX.n)(PV, XV._flying)
```

#### 3047. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27917-L27918` → after: `L26018-L26019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26018-L26019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26018-L26019) · [Before (L27917-L27918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27917-L27918)

```diff
-         cosmeticsUpdated: (0, eF.b)("playerCosmeticsUpdated", (FF => {
-           const jF = (0, YF.g)().OE;
+         cosmeticsUpdated: (0, JV.c)("playerCosmeticsUpdated", (VV => {
+           const XV = (0, OV.f)().QJ;
```

#### 3048. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27921-L27923` → after: `L26022-L26024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26022-L26024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26022-L26024) · [Before (L27921-L27923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27921-L27923)

```diff
-               av: pF,
-               Vv: HF,
-               Ev: oF
+               df: PV,
+               af: tV,
+               zf: pV
```

#### 3049. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27927-L27928` → after: `L26028-L26029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26028-L26029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26028-L26029) · [Before (L27927-L27928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27927-L27928)

```diff
-               Vv: HF,
-               Ev: oF
+               af: tV,
+               zf: pV
```

#### 3050. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27932` → after: `L26033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26033) · [Before (L27932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27932)

```diff
-         shotDamageToShow: (0, Kj.s)((FF => {
+         shotDamageToShow: (0, jX.p)((VV => {
```

#### 3051. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27934-L27935` → after: `L26035-L26036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26035-L26036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26035-L26036) · [Before (L27934-L27935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27934-L27935)

```diff
-           const pF = (0, YF.g)();
-           return !0 === (null === (jF = pF.kZ[pF.XE][FF]) || void 0 === jF ? void 0 : jF.showDamageAmounts)
+           const PV = (0, OV.f)();
+           return !0 === (null === (XV = PV.Nw[PV.GJ][VV]) || void 0 === XV ? void 0 : XV.showDamageAmounts)
```

#### 3052. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27937` → after: `L26038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26038) · [Before (L27937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27937)

```diff
-         boardEditRequested: (0, eF.b)("EditBoard", (FF => {
+         boardEditRequested: (0, JV.c)("EditBoard", (VV => {
```

#### 3053. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27945` → after: `L26046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26046) · [Before (L27945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27945)

```diff
-             } = (0, YF.c)();
+             } = (0, OV.d)();
```

#### 3054. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27955` → after: `L26056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26056) · [Before (L27955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27955)

```diff
-           (0, YF.c)().client.cameraController.applyTemporaryThirdPerson(jF)
+           (0, OV.d)().client.cameraController.applyTemporaryThirdPerson(XV)
```

#### 3055. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27969` → after: `L26070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26070) · [Before (L27969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27969)

```diff
-           (0, IF.sendColyMessage)(WF.Ih, {
+           (0, WV.sendColyMessage)(IV.Yh, {
```

#### 3056. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27978` → after: `L26079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26079) · [Before (L27978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27978)

```diff
-           (0, IF.sendColyMessage)(WF.Ng, FF, !0)
+           (0, WV.sendColyMessage)(IV._g, VV, !0)
```

#### 3057. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27987-L27989` → after: `L26088-L26090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26088-L26090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26088-L26090) · [Before (L27987-L27989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27987-L27989)

```diff
-         HF = jF, oF = pF, (0, IF.sendColyMessage)(WF.dh, {
-           nC: HF,
-           BC: oF
+         tV = XV, pV = PV, (0, WV.sendColyMessage)(IV.uh, {
+           QZ: tV,
+           oZ: pV
```

#### 3058. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L27994` → after: `L26095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26095) · [Before (L27994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L27994)

```diff
-           (0, IF.sendColyMessage)(WF.Of, JSON.stringify(FF))
+           (0, WV.sendColyMessage)(IV.Nf, JSON.stringify(VV))
```

#### 3059. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28000` → after: `L26101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26101) · [Before (L28000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28000)

```diff
-           tC: pF
+           BZ: PV
```

#### 3060. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28003-L28006` → after: `L26104-L26107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26104-L26107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26104-L26107) · [Before (L28003-L28006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28003-L28006)

```diff
-         HF = jF, oF = pF, (0, IF.sendColyMessage)(WF.Bj, {
-           Mt: HF,
-           Tt: oF,
-           Lt: 5
+         tV = XV, pV = PV, (0, WV.sendColyMessage)(IV.Uj, {
+           nI: tV,
+           eI: pV,
+           sI: 5
```

#### 3061. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28012` → after: `L26113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26113) · [Before (L28012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28012)

```diff
-           tC: pF
+           BZ: PV
```

#### 3062. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28015` → after: `L26116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26116) · [Before (L28015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28015)

```diff
-           (0, IF.sendColyMessage)(WF.yj, {
+           (0, WV.sendColyMessage)(IV.Tj, {
```

#### 3063. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28017` → after: `L26118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26118) · [Before (L28017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28017)

```diff
-             tC: jF
+             BZ: XV
```

#### 3064. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28022-L28024` → after: `L26123-L26125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26123-L26125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26123-L26125) · [Before (L28022-L28024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28022-L28024)

```diff
-     var gp = pF(40431),
-       ip = pF(41399),
-       lp = pF(84);
+     var kP = PV(41002),
+       LP = PV(41961),
+       TP = PV(112);
```

#### 3065. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28040` → after: `L26141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26141) · [Before (L28040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28040)

```diff
-           lifeformType: null === FF && null !== tF && void 0 !== tF ? tF : null,
+           lifeformType: null === VV && null !== SV && void 0 !== SV ? SV : null,
```

#### 3066. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28046-L28047` → after: `L26147-L26148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26147-L26148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26147-L26148) · [Before (L28046-L28047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28046-L28047)

```diff
-       const KF = (0, YF.c)(),
-         zF = (0, HF.l)(oF),
+       const gV = (0, OV.d)(),
+         jV = (0, tV.j)(pV),
```

#### 3067. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28053-L28054` → after: `L26154-L26155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26154-L26155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26154-L26155) · [Before (L28053-L28054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28053-L28054)

```diff
-         lifeformType: null === CF && null !== (jF = null !== qF && void 0 !== qF ? qF : tF) && void 0 !== jF ? jF : null,
-         colour: WF || (0, ip.i)(oF, "killfeedColour") || (zF ? "#2727f1" : "#912c2c"),
+         lifeformType: null === ZV && null !== (XV = null !== cV && void 0 !== cV ? cV : SV) && void 0 !== XV ? XV : null,
+         colour: IV || (0, LP.h)(pV, "killfeedColour") || (jV ? "#2727f1" : "#912c2c"),
```

#### 3068. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28056` → after: `L26157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26157) · [Before (L28056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28056)

```diff
-         realName: "Player" === qF && null !== (pF = KF.getRawEntityName(oF)) && void 0 !== pF ? pF : null
+         realName: "Player" === cV && null !== (PV = gV.getRawEntityName(pV)) && void 0 !== PV ? PV : null
```

#### 3069. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28060` → after: `L26161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26161) · [Before (L28060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28060)

```diff
-         players: (0, eF.j)((function() {
+         players: (0, JV.l)((function() {
```

#### 3070. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28062` → after: `L26163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26163) · [Before (L28062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28062)

```diff
-           const jF = (0, YF.c)();
+           const XV = (0, OV.d)();
```

#### 3071. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28073` → after: `L26174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26174) · [Before (L28073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28073)

```diff
-               name: null !== (oF = jF.getRawEntityName(WF)) && void 0 !== oF ? oF : null,
+               name: null !== (pV = XV.getRawEntityName(IV)) && void 0 !== pV ? pV : null,
```

#### 3072. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28075` → after: `L26176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26176) · [Before (L28075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28075)

```diff
-               cosmetics: null !== (vF = gp.b[WF]) && void 0 !== vF ? vF : null
+               cosmetics: null !== (fV = kP.e[IV]) && void 0 !== fV ? fV : null
```

#### 3073. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28081` → after: `L26182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26182) · [Before (L28081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28081)

```diff
-             localId: null !== (FF = (0, YF.g)().OE) && void 0 !== FF ? FF : null
+             localId: null !== (VV = (0, OV.f)().QJ) && void 0 !== VV ? VV : null
```

#### 3074. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28084` → after: `L26185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26185) · [Before (L28084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28084)

```diff
-         lobbyLeaderboardRows: (0, eF.j)((function() {
+         lobbyLeaderboardRows: (0, JV.l)((function() {
```

#### 3075. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28086` → after: `L26187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26187) · [Before (L28086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28086)

```diff
-           for (const WF of null !== (jF = null === (pF = (0, YF.c)()) || void 0 === pF ? void 0 : pF.getPlayerIds()) && void 0 !== jF ? jF : []) {
+           for (const IV of null !== (XV = null === (PV = (0, OV.d)()) || void 0 === PV ? void 0 : PV.getPlayerIds()) && void 0 !== XV ? XV : []) {
```

#### 3076. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28089-L28091` → after: `L26190-L26192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26190-L26192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26190-L26192) · [Before (L28089-L28091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28089-L28091)

```diff
-               colour: null !== (HF = (0, ip.i)(WF, "colorInLobbyLeaderboard")) && void 0 !== HF ? HF : null,
-               values: null !== (oF = (0, ip.i)(WF, "lobbyLeaderboardValues")) && void 0 !== oF ? oF : null,
-               tags: null !== (vF = (0, ip.i)(WF, "lobbyLeaderboardTags")) && void 0 !== vF ? vF : null
+               colour: null !== (tV = (0, LP.h)(IV, "colorInLobbyLeaderboard")) && void 0 !== tV ? tV : null,
+               values: null !== (pV = (0, LP.h)(IV, "lobbyLeaderboardValues")) && void 0 !== pV ? pV : null,
+               tags: null !== (fV = (0, LP.h)(IV, "lobbyLeaderboardTags")) && void 0 !== fV ? fV : null
```

#### 3077. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28100` → after: `L26201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26201) · [Before (L28100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28100)

```diff
-             const jF = (0, AF.p)("playerKilled", (jF => {
+             const XV = (0, qV.n)("playerKilled", (XV => {
```

#### 3078. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28120` → after: `L26221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26221) · [Before (L28120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28120)

```diff
-               pF = (0, AF.p)("customKillfeed", (jF => {
+               PV = (0, qV.n)("customKillfeed", (XV => {
```

#### 3079. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28140` → after: `L26241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26241) · [Before (L28140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28140)

```diff
-           const HF = (0, YF.c)(),
+           const tV = (0, OV.d)(),
```

#### 3080. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28144-L28146` → after: `L26245-L26247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26245-L26247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26245-L26247) · [Before (L28144-L28146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28144-L28146)

```diff
-             name: null !== oF && void 0 !== oF ? oF : null,
-             local: oF === HF.getRawEntityName((0, YF.g)().XE),
-             profileEffect: null !== (jF = null === (pF = gp.b[FF]) || void 0 === pF ? void 0 : pF.profileEffect) && void 0 !== jF ? jF : null
+             name: null !== pV && void 0 !== pV ? pV : null,
+             local: pV === tV.getRawEntityName((0, OV.f)().GJ),
+             profileEffect: null !== (XV = null === (PV = kP.e[VV]) || void 0 === PV ? void 0 : PV.profileEffect) && void 0 !== XV ? XV : null
```

#### 3081. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28149` → after: `L26250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26250) · [Before (L28149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28149)

```diff
-         chatRemoved: Kj.n
+         chatRemoved: jX.l
```

#### 3082. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28154` → after: `L26255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26255) · [Before (L28154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28154)

```diff
-           (0, IF.sendColyMessage)(WF.gj, FF)
+           (0, WV.sendColyMessage)(IV.zj, VV)
```

#### 3083. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28164` → after: `L26265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26265) · [Before (L28164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28164)

```diff
-           (0, IF.sendColyMessage)(WF.uh, {
+           (0, WV.sendColyMessage)(IV.Mh, {
```

#### 3084. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28175-L28178` → after: `L26276-L26279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26276-L26279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26276-L26279) · [Before (L28175-L28178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28175-L28178)

```diff
-       (0, IF.sendColyMessage)(WF.Jj, {
-         TC: FF,
-         xC: jF,
-         fC: pF,
+       (0, WV.sendColyMessage)(IV.dk, {
+         uZ: VV,
+         vZ: XV,
+         DZ: PV,
```

#### 3085. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28180` → after: `L26281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26281) · [Before (L28180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28180)

```diff
-         Vz: oF
+         gg: pV
```

#### 3086. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28186` → after: `L26287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26287) · [Before (L28186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28186)

```diff
-           fW: jF,
+           WI: XV,
```

#### 3087. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28195` → after: `L26296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26296) · [Before (L28195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28195)

```diff
-           return AF.l.Hq("chat", FF), !1
+           return qV.j.mZ("chat", VV), !1
```

#### 3088. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28198-L28200` → after: `L26299-L26301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26299-L26301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26299-L26301) · [Before (L28198-L28200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28198-L28200)

```diff
-           (0, IF.sendColyMessage)(WF.qg, {
-             fW: FF,
-             aW: jF
+           (0, WV.sendColyMessage)(IV.Ag, {
+             WI: VV,
+             dI: XV
```

#### 3089. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28206-L28207` → after: `L26307-L26308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26307-L26308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26307-L26308) · [Before (L28206-L28207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28206-L28207)

```diff
-         jF = FF, (0, IF.sendColyMessage)(WF.oh, {
-           uC: jF
+         XV = VV, (0, WV.sendColyMessage)(IV.Ih, {
+           hZ: XV
```

#### 3090. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28230` → after: `L26331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26331) · [Before (L28230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28230)

```diff
-           (0, IF.sendColyMessage)(WF.Yi, FF)
+           (0, WV.sendColyMessage)(IV.ij, VV)
```

#### 3091. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28240` → after: `L26341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26341) · [Before (L28240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28240)

```diff
-           (0, IF.sendColyMessage)("customGame" === FF ? WF.Ug : WF.Mh, {
+           (0, WV.sendColyMessage)("customGame" === VV ? IV.gh : IV.ai, {
```

#### 3092. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28242` → after: `L26343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26343) · [Before (L28242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28242)

```diff
-             Vz: pF
+             gg: PV
```

#### 3093. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28248-L28249` → after: `L26349-L26350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26349-L26350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26349-L26350) · [Before (L28248-L28249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28248-L28249)

```diff
-           (0, IF.sendColyMessage)(WF.ji, {
-             dC: FF
+           (0, WV.sendColyMessage)(IV.wi, {
+             og: VV
```

#### 3094. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28255` → after: `L26356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26356) · [Before (L28255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28255)

```diff
-           (0, IF.sendColyMessage)(WF.Fj, FF)
+           (0, WV.sendColyMessage)(IV.$j, VV)
```

#### 3095. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28259-L28260` → after: `L26360-L26361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26360-L26361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26360-L26361) · [Before (L28259-L28260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28259-L28260)

```diff
-     var bp = pF(42198),
-       Op = pF(3538);
+     var lP = PV(42741),
+       EP = PV(3720);
```

#### 3096. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28266` → after: `L26367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26367) · [Before (L28266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28266)

```diff
-           dW: HF,
+           zI: tV,
```

#### 3097. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28270-L28274` → after: `L26371-L26375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26371-L26375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26371-L26375) · [Before (L28270-L28274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28270-L28274)

```diff
-           (0, IF.sendColyMessage)(WF.Dj, {
-             VW: FF,
-             EW: jF,
-             dW: pF,
-             nW: HF
+           (0, WV.sendColyMessage)(IV.Yj, {
+             aI: VV,
+             iI: XV,
+             zI: PV,
+             uI: tV
```

#### 3098. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28285-L28288` → after: `L26386-L26389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26386-L26389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26386-L26389) · [Before (L28285-L28288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28285-L28288)

```diff
-         oF = jF, vF = pF, tF = HF, (0, IF.sendColyMessage)(WF.Ej, {
-           TW: oF,
-           LW: vF,
-           xW: tF
+         pV = XV, fV = PV, SV = tV, (0, WV.sendColyMessage)(IV.Zj, {
+           xI: pV,
+           HI: fV,
+           mI: SV
```

#### 3099. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28293` → after: `L26394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26394) · [Before (L28293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28293)

```diff
-           (0, IF.sendColyMessage)(WF.Gj, FF)
+           (0, WV.sendColyMessage)(IV.bk, VV)
```

#### 3100. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28302-L28304` → after: `L26403-L26405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26403-L26405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26403-L26405) · [Before (L28302-L28304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28302-L28304)

```diff
-         HF = jF, oF = (0, bp.c)(pF), (0, IF.sendColyMessage)(WF.ej, {
-           Qt: oF,
-           Xt: HF
+         tV = XV, pV = (0, lP.e)(PV), (0, WV.sendColyMessage)(IV.vj, {
+           rS: pV,
+           KS: tV
```

#### 3101. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28309` → after: `L26410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26410) · [Before (L28309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28309)

```diff
-           (0, IF.sendColyMessage)(WF.Mg, FF, (0, Op.e)(FF))
+           (0, WV.sendColyMessage)(IV.Zg, VV, (0, EP.d)(VV))
```

#### 3102. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28313-L28316` → after: `L26414-L26417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26414-L26417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26414-L26417) · [Before (L28313-L28316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28313-L28316)

```diff
-     var Xp = pF(39972),
-       Qp = pF(40091),
-       mp = pF(41500),
-       Ip = pF(40345);
+     var FP = PV(40550),
+       KP = PV(40663),
+       rP = PV(42047),
+       WP = PV(40926);
```

#### 3103. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28321` → after: `L26422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26422) · [Before (L28321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28321)

```diff
-         CZ: vF,
+         RT: fV,
```

#### 3104. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28323-L28324` → after: `L26424-L26425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26424-L26425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26424-L26425) · [Before (L28323-L28324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28323-L28324)

```diff
-       } = FF.mq, tF = FF.mq.EoF(), KF = jF * (null !== (HF = null === tF || void 0 === tF ? void 0 : tF.renderWidth) && void 0 !== HF ? HF : WF.getRenderWidth()), zF = pF * (null !== (oF = null === tF || void 0 === tF ? void 0 : tF.renderHeight) && void 0 !== oF ? oF : WF.getRend … [truncated]
-       return tF ? (0, Ip.f)(tF, KF, zF) : vF.createPickingRay(KF, zF, null, null)
+       } = VV.Fc, SV = VV.Fc.hpV(), gV = XV * (null !== (tV = null === SV || void 0 === SV ? void 0 : SV.renderWidth) && void 0 !== tV ? tV : IV.getRenderWidth()), jV = PV * (null !== (pV = null === SV || void 0 === SV ? void 0 : SV.renderHeight) && void 0 !== pV ? pV : IV.getRend … [truncated]
+       return SV ? (0, WP.g)(SV, gV, jV) : fV.createPickingRay(gV, jV, null, null)
```

#### 3105. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28326-L28327` → after: `L26427-L26428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26427-L26428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26427-L26428) · [Before (L28326-L28327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28326-L28327)

```diff
-     var Tp = pF(40403),
-       Lp = pF(42201);
+     var aP = PV(40987),
+       iP = PV(42745);
```

#### 3106. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28329-L28333` → after: `L26430-L26434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26430-L26434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26430-L26434) · [Before (L28329-L28333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28329-L28333)

```diff
-         fullInventory: (0, eF.j)((function() {
-           return (0, mp.b)((0, YF.g)())
-         }), ["playerInventoryComponentChanged"], (0, eF.g)("useInventory", "useFullInventory")),
-         freeCamera: (0, eF.j)((function() {
-           const FF = (0, YF.c)().client.freeCameraController;
+         fullInventory: (0, JV.l)((function() {
+           return (0, rP.e)((0, OV.f)())
+         }), ["playerInventoryComponentChanged"], (0, JV.j)("useInventory", "useFullInventory")),
+         freeCamera: (0, JV.l)((function() {
+           const VV = (0, OV.d)().client.freeCameraController;
```

#### 3107. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28342-L28343` → after: `L26443-L26444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26443-L26444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26443-L26444) · [Before (L28342-L28343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28342-L28343)

```diff
-           const FF = (0, YF.g)();
-           return FF.HO.LJ(FF.XE)
+           const VV = (0, OV.f)();
+           return VV.QE.jU(VV.GJ)
```

#### 3108. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28347` → after: `L26448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26448) · [Before (L28347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28347)

```diff
-           return null !== (FF = null === (jF = (0, YF.g)().QpF) || void 0 === jF ? void 0 : jF.position) && void 0 !== FF ? FF : null
+           return null !== (VV = null === (XV = (0, OV.f)().zPV) || void 0 === XV ? void 0 : XV.position) && void 0 !== VV ? VV : null
```

#### 3109. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28354` → after: `L26455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26455) · [Before (L28354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28354)

```diff
-           const HF = (0, YF.g)(),
+           const tV = (0, OV.f)(),
```

#### 3110. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28360` → after: `L26461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26461) · [Before (L28360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28360)

```diff
-           (0, YF.c)().B3(WF, WF);
+           (0, OV.d)().tVV(IV, IV);
```

#### 3111. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28364` → after: `L26465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26465) · [Before (L28364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28364)

```diff
-           return (0, Lp.h)(((FF, jF, pF) => (tF = HF.fq.R7(FF, jF, pF), 0 !== tF)), WF, [vF.x, vF.y, vF.z], Lp.d, KF, zF) ? {
+           return (0, iP.d)(((VV, XV, PV) => (SV = tV.uc.A_(VV, XV, PV), 0 !== SV)), IV, [fV.x, fV.y, fV.z], iP.b, gV, jV) ? {
```

#### 3112. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28371` → after: `L26472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26472) · [Before (L28371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28371)

```diff
-           var FF, jF, pF, HF, oF;
+           var VV, XV, PV, tV;
```

#### 3113. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28373-L28376` → after: `L26474-L26477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26474-L26477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26474-L26477) · [Before (L28373-L28376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28373-L28376)

```diff
-             HO: vF,
-             XE: WF
-           } = (0, YF.g)(), tF = null === (FF = vF.XHF(WF)) || void 0 === FF ? void 0 : FF.selectedItem;
-           return null !== tF && void 0 !== tF && null !== (jF = tF.attributes) && void 0 !== jF && null !== (pF = jF.customAttributes) && void 0 !== pF && null !== (HF = pF.enchantments) && void 0 !== HF && HF.Momentum && null !== (oF = vF.wHF(WF).fistItem.momentumFrac) && void 0 … [truncated]
+             QE: pV,
+             GJ: fV
+           } = (0, OV.f)(), IV = null === (VV = pV.WtV(fV)) || void 0 === VV ? void 0 : VV.selectedItem;
+           return null !== IV && void 0 !== IV && null !== (XV = IV.attributes) && void 0 !== XV && null !== (PV = XV.customAttributes) && void 0 !== PV && null !== (tV = PV.enchantments) && void 0 !== tV && tV.Momentum ? pV.xtV(fV).fistItem.readMomentumBar() : 0
```

#### 3114. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28378-L28379` → after: `L26479-L26480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26479-L26480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26479-L26480) · [Before (L28378-L28379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28378-L28379)

```diff
-         screenPos: FF => (0, Tp.j)((0, YF.g)(), FF),
-         cameraZoom: () => (0, YF.c)().client.cameraController.getZoomDistance(),
+         screenPos: VV => (0, aP.h)((0, OV.f)(), VV),
+         cameraZoom: () => (0, OV.d)().client.cameraController.getZoomDistance(),
```

#### 3115. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28381-L28382` → after: `L26482-L26483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26482-L26483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26482-L26483) · [Before (L28381-L28382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28381-L28382)

```diff
-           const FF = (0, YF.g)();
-           return (0, YF.c)().client.freeCameraController.isEnabled() ? FF.HO.LJ(FF.camera.R_) : null
+           const VV = (0, OV.f)();
+           return (0, OV.d)().client.freeCameraController.isEnabled() ? VV.QE.jU(VV.camera.o5) : null
```

#### 3116. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28385-L28387` → after: `L26486-L26488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26486-L26488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26486-L26488) · [Before (L28385-L28387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28385-L28387)

```diff
-           const FF = (0, YF.g)(),
-             jF = FF.HO.oN(FF.XE);
-           if (!jF || FF.HO.oHF(FF.XE)._flying) return !1;
+           const VV = (0, OV.f)(),
+             XV = VV.QE.p_(VV.GJ);
+           if (!XV || VV.QE.jtV(VV.GJ)._flying) return !1;
```

#### 3117. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28391` → after: `L26492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26492) · [Before (L28391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28391)

```diff
-           } = FF.HO.Y_(FF.XE), oF = {
+           } = VV.QE.Z8(VV.GJ), pV = {
```

#### 3118. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28393` → after: `L26494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26494) · [Before (L28393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28393)

```diff
-             aZ: jF.aZ,
+             sw: XV.sw,
```

#### 3119. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28399-L28400` → after: `L26500-L26501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26500-L26501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26500-L26501) · [Before (L28399-L28400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28399-L28400)

```diff
-           const FF = (0, YF.g)();
-           return (0, Xp.f)(FF, FF.XE, !1).map((FF => (0, pj.f)(FF)))
+           const VV = (0, OV.f)();
+           return (0, FP.e)(VV, VV.GJ, !1).map((VV => (0, tX.f)(VV)))
```

#### 3120. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28405` → after: `L26506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26506) · [Before (L28405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28405)

```diff
-           (0, YF.c)().client.cameraController.setCameraZoom(FF)
+           (0, OV.d)().client.cameraController.setCameraZoom(VV)
```

#### 3121. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28408` → after: `L26509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26509) · [Before (L28408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28408)

```diff
-           (0, YF.c)().client.freeCameraController.setMovesFly(FF)
+           (0, OV.d)().client.freeCameraController.setMovesFly(VV)
```

#### 3122. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28411` → after: `L26512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26512) · [Before (L28411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28411)

```diff
-           (0, YF.g)().fpF(FF && {
+           (0, OV.f)().oPV(VV && {
```

#### 3123. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28417` → after: `L26518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26518) · [Before (L28417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28417)

```diff
-     var Vp = pF(42209);
+     var DP = PV(42748);
```

#### 3124. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28420-L28421` → after: `L26521-L26522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26521-L26522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26521-L26522) · [Before (L28420-L28421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28420-L28421)

```diff
-       const FF = (0, YF.g)(),
-         jF = (0, YF.c)();
+       const VV = (0, OV.f)(),
+         XV = (0, OV.d)();
```

#### 3125. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28425` → after: `L26526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26526) · [Before (L28425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28425)

```diff
-           const pF = null === (jF = FF.HO.Y_(FF.XE)) || void 0 === jF ? void 0 : jF.position;
+           const PV = null === (XV = VV.QE.Z8(VV.GJ)) || void 0 === XV ? void 0 : XV.position;
```

#### 3126. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28429` → after: `L26530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26530) · [Before (L28429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28429)

```diff
-           const pF = FF.fq.doF(jF[0], jF[1], jF[2]);
+           const PV = VV.uc.qpV(XV[0], XV[1], XV[2]);
```

#### 3127. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28435` → after: `L26536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26536) · [Before (L28435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28435)

```diff
-           const HF = FF.HO.QHF(FF.XE);
+           const tV = VV.QE.dtV(VV.GJ);
```

#### 3128. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28437` → after: `L26538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26538) · [Before (L28437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28437)

```diff
-             slots: (null !== (jF = null === HF || void 0 === HF ? void 0 : HF.items) && void 0 !== jF ? jF : []).map((FF => FF ? {
+             slots: (null !== (XV = null === tV || void 0 === tV ? void 0 : tV.items) && void 0 !== XV ? XV : []).map((VV => VV ? {
```

#### 3129. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28441` → after: `L26542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26542) · [Before (L28441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28441)

```diff
-             heldSlot: null !== (pF = null === HF || void 0 === HF ? void 0 : HF.getSelectedSlotIndex()) && void 0 !== pF ? pF : 0
+             heldSlot: null !== (PV = null === tV || void 0 === tV ? void 0 : tV.getSelectedSlotIndex()) && void 0 !== PV ? PV : 0
```

#### 3130. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28449` → after: `L26550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26550) · [Before (L28449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28449)

```diff
-             if (String(WF) === String(FF.XE) || WF === FF.OE) continue;
+             if (String(IV) === String(VV.GJ) || IV === VV.QJ) continue;
```

#### 3131. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28451` → after: `L26552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26552) · [Before (L28451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28451)

```diff
-               KF = null === (oF = FF.HO.Y_(WF)) || void 0 === oF ? void 0 : oF.position;
+               gV = null === (pV = VV.QE.Z8(IV)) || void 0 === pV ? void 0 : pV.position;
```

#### 3132. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28455-L28456` → after: `L26556-L26557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26556-L26557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26556-L26557) · [Before (L28455-L28456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28455-L28456)

```diff
-               kind: "Player" === zF ? "player" : "Player" === tF ? null !== zF && void 0 !== zF ? zF : "NPC" : tF,
-               name: null !== (vF = jF.getRawEntityName(WF)) && void 0 !== vF ? vF : null,
+               kind: "Player" === jV ? "player" : "Player" === SV ? null !== jV && void 0 !== jV ? jV : "NPC" : SV,
+               name: null !== (fV = XV.getRawEntityName(IV)) && void 0 !== fV ? fV : null,
```

#### 3133. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28464` → after: `L26565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26565) · [Before (L28464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28464)

```diff
-           for (const HF of jF.client.iterateItemIds()) FF.HO.ApF(HF, "itemState") && pF++;
+           for (const tV of XV.client.iterateItemIds()) VV.QE.MPV(tV, "itemState") && PV++;
```

#### 3134. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28470-L28471` → after: `L26571-L26572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26571-L26572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26571-L26572) · [Before (L28470-L28471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28470-L28471)

```diff
-       worldCodeAiChunk: FF => Promise.resolve((0, Vp.c)(Ep(), FF)),
-       worldCodeAiGameState: () => Promise.resolve((0, Vp.g)(Ep()))
+       worldCodeAiChunk: VV => Promise.resolve((0, DP.e)(BP(), VV)),
+       worldCodeAiGameState: () => Promise.resolve((0, DP.f)(BP()))
```

#### 3135. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28473-L28476` → after: `L26574-L26577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26574-L26577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26574-L26577) · [Before (L28473-L28476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28473-L28476)

```diff
-     var np = pF(36190),
-       Bp = pF(10486),
-       Ap = pF(39299),
-       Up = pF(39312);
+     var oP = PV(36592),
+       hP = PV(10712),
+       qP = PV(39846),
+       GP = PV(39861);
```

#### 3136. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28480` → after: `L26581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26581) · [Before (L28480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28480)

```diff
-         if (!pF) throw new Error(Bp.c.viewerLoadFailed.text);
+         if (!PV) throw new Error(hP.e.viewerLoadFailed.text);
```

#### 3137. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28483` → after: `L26584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26584) · [Before (L28483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28483)

```diff
-           HF = (0, Ap.b)(FF)
+           tV = (0, qP.e)(VV)
```

#### 3138. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28485` → after: `L26586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26586) · [Before (L28485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28485)

```diff
-           throw oF instanceof Up.h && oF.older ? new Error(Bp.c.replayTooOld.text, {
+           throw pV instanceof GP.g && pV.older ? new Error(hP.e.replayTooOld.text, {
```

#### 3139. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28500` → after: `L26601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26601) · [Before (L28500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28500)

```diff
-         return null !== (FF = null === (jF = this.replayer()) || void 0 === jF ? void 0 : jF.getFileHandle()) && void 0 !== FF ? FF : null
+         return null !== (VV = null === (XV = this.replayer()) || void 0 === XV ? void 0 : XV.getFileHandle()) && void 0 !== VV ? VV : null
```

#### 3140. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28509` → after: `L26610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26610) · [Before (L28509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28509)

```diff
-         return null !== (FF = null === (jF = this.replayer()) || void 0 === jF ? void 0 : jF.getRecording()) && void 0 !== FF ? FF : null
+         return null !== (VV = null === (XV = this.replayer()) || void 0 === XV ? void 0 : XV.getRecording()) && void 0 !== VV ? VV : null
```

#### 3141. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28513` → after: `L26614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26614) · [Before (L28513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28513)

```diff
-         return null === (FF = (0, YF.c)().client) || void 0 === FF ? void 0 : FF.gameReplayer
+         return null === (VV = (0, OV.d)().client) || void 0 === VV ? void 0 : VV.gameReplayer
```

#### 3142. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28516-L28518` → after: `L26617-L26619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26617-L26619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26617-L26619) · [Before (L28516-L28518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28516-L28518)

```diff
-     var Gp = pF(2238);
-     var Sp = pF(41483),
-       wp = pF(38874);
+     var NP = PV(2318);
+     var RP = PV(42032),
+       MP = PV(39382);
```

#### 3143. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28523` → after: `L26624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26624) · [Before (L28523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28523)

```diff
-       return null === (FF = (0, YF.c)()) || void 0 === FF || null === (jF = FF.client) || void 0 === jF ? void 0 : jF.gameReplayer
+       return null === (VV = (0, OV.d)()) || void 0 === VV || null === (XV = VV.client) || void 0 === XV ? void 0 : XV.gameReplayer
```

#### 3144. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28528` → after: `L26629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26629) · [Before (L28528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28528)

```diff
-       return null === (FF = (0, YF.c)()) || void 0 === FF || null === (jF = FF.client) || void 0 === jF ? void 0 : jF.gameRecorder
+       return null === (VV = (0, OV.d)()) || void 0 === VV || null === (XV = VV.client) || void 0 === XV ? void 0 : XV.gameRecorder
```

#### 3145. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28540` → after: `L26641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26641) · [Before (L28540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28540)

```diff
-         const pF = cp.map((pF => (0, AF.p)(pF, (() => {
+         const PV = AP.map((PV => (0, qV.n)(PV, (() => {
```

#### 3146. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28562-L28563` → after: `L26663-L26664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26663-L26664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26663-L26664) · [Before (L28562-L28563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28562-L28563)

```diff
-                 HF = null !== (jF = null === pF || void 0 === pF ? void 0 : pF.getRecording()) && void 0 !== jF ? jF : null;
-               return pF && null !== HF ? (FF = (0, eF.k)(FF, {
+                 tV = null !== (XV = null === PV || void 0 === PV ? void 0 : PV.getRecording()) && void 0 !== XV ? XV : null;
+               return PV && null !== tV ? (VV = (0, JV.n)(VV, {
```

#### 3147. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28565` → after: `L26666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26666) · [Before (L28565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28565)

```diff
-                 Mq: pF.getLastAppliedTickIndex(),
+                 rc: PV.getLastAppliedTickIndex(),
```

#### 3148. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28567` → after: `L26668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26668) · [Before (L28567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28567)

```diff
-                 NZ: HF.meta.NZ,
+                 Mw: tV.meta.Mw,
```

#### 3149. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28571` → after: `L26672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26672) · [Before (L28571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28571)

```diff
-                 freecam: (0, YF.c)().client.freeCameraController.isEnabled()
+                 freecam: (0, OV.d)().client.freeCameraController.isEnabled()
```

#### 3150. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28588` → after: `L26689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26689) · [Before (L28588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28588)

```diff
-                 KF = null !== (vF = null === tF || void 0 === tF || null === (WF = tF.getRecording()) || void 0 === WF ? void 0 : WF.editState) && void 0 !== vF ? vF : null;
+                 gV = null !== (fV = null === SV || void 0 === SV || null === (IV = SV.getRecording()) || void 0 === IV ? void 0 : IV.editState) && void 0 !== fV ? fV : null;
```

#### 3151. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28593` → after: `L26694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26694) · [Before (L28593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28593)

```diff
-               return null !== FF && KF === jF && zF === pF && CF === HF && qF === oF || (jF = KF, pF = zF, HF = CF, oF = qF, FF = (0, eF.k)(FF, {
+               return null !== VV && gV === XV && jV === PV && ZV === tV && cV === pV || (XV = gV, PV = jV, tV = ZV, pV = cV, VV = (0, JV.n)(VV, {
```

#### 3152. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28615` → after: `L26716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26716) · [Before (L28615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28615)

```diff
-               return FF = (0, eF.k)(FF, {
+               return VV = (0, JV.n)(VV, {
```

#### 3153. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28629` → after: `L26730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26730) · [Before (L28629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28629)

```diff
-                     vF && null === pF ? pF = (0, zF.P)(HF) : vF || null === pF || (pF(), pF = null), FF(oF)
+                     fV && null === PV ? PV = (0, jV.M)(tV) : fV || null === PV || (PV(), PV = null), VV(pV)
```

#### 3154. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28631` → after: `L26732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26732) · [Before (L28631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28631)

```diff
-                   oF = ["gameRecorder|setRecording", "gameRecorder|setClipping", "gameRecorder|clipSettingsChanged"].map((FF => (0, AF.p)(FF, HF)));
+                   pV = ["gameRecorder|setRecording", "gameRecorder|setClipping", "gameRecorder|clipSettingsChanged"].map((VV => (0, qV.n)(VV, tV)));
```

#### 3155. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28640` → after: `L26741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26741) · [Before (L28640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28640)

```diff
-           replayVideoExporting: (0, eF.j)(Sp.b, ["replayViewer|videoExportChanged"])
+           replayVideoExporting: (0, JV.l)(RP.d, ["replayViewer|videoExportChanged"])
```

#### 3156. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28649-L28650` → after: `L26750-L26751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26750-L26751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26750-L26751) · [Before (L28649-L28650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28649-L28650)

```diff
-           replayUiActionRequested: (0, eF.b)("replayViewer|uiActionRequested"),
-           replayViewerRequested: (0, eF.b)("replayViewer|requested")
+           replayUiActionRequested: (0, JV.c)("replayViewer|uiActionRequested"),
+           replayViewerRequested: (0, JV.c)("replayViewer|requested")
```

#### 3157. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28671` → after: `L26772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26772) · [Before (L28671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28671)

```diff
-             if ((0, Sp.b)()) return;
+             if ((0, RP.d)()) return;
```

#### 3158. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28678` → after: `L26779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26779) · [Before (L28678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28678)

```diff
-               Mq: pF,
+               rc: PV,
```

#### 3159. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28750` → after: `L26851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26851) · [Before (L28750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28750)

```diff
-             if ((0, wp.e)(FF)) {
+             if ((0, MP.g)(VV)) {
```

#### 3160. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28755` → after: `L26856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26856) · [Before (L28755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28755)

```diff
-                 throw (0, wp.e)(!FF), pF
+                 throw (0, MP.g)(!VV), PV
```

#### 3161. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28757` → after: `L26858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26858) · [Before (L28757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28757)

```diff
-               AF.l.Hq("replayViewer|openChanged", FF)
+               qV.j.mZ("replayViewer|openChanged", VV)
```

#### 3162. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28765` → after: `L26866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26866) · [Before (L28765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28765)

```diff
-             const HF = (0, YF.g)();
+             const tV = (0, OV.f)();
```

#### 3163. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28767` → after: `L26868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26868) · [Before (L28767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28767)

```diff
-               0 === jF && 0 === pF || (FF.camera.Z2.dx = jF, FF.camera.Z2.dy = pF, FF.camera.v_ = 1, FF.camera.S_(!0), FF.camera.v_ = 0)
+               0 === XV && 0 === PV || (VV.camera.M_.dx = XV, VV.camera.M_.dy = PV, VV.camera.I5 = 1, VV.camera.R7(!0), VV.camera.I5 = 0)
```

#### 3164. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28771` → after: `L26872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26872) · [Before (L28771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28771)

```diff
-             (0, YF.c)().client.freeCameraController.setAnalogueMove(FF)
+             (0, OV.d)().client.freeCameraController.setAnalogueMove(VV)
```

#### 3165. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28776` → after: `L26877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26877) · [Before (L28776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28776)

```diff
-               dz: pF
+               Zg: PV
```

#### 3166. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28778` → after: `L26879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26879) · [Before (L28778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28778)

```diff
-             (0, YF.c)().client.freeCameraController.handlefreeCamKeyPress(jF, null, pF)
+             (0, OV.d)().client.freeCameraController.handlefreeCamKeyPress(XV, null, PV)
```

#### 3167. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28796` → after: `L26897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26897) · [Before (L28796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28796)

```diff
-             } = (0, YF.g)(), pF = jF.LJ(), HF = jF.pFF();
+             } = (0, OV.f)(), PV = XV.jU(), tV = XV.gVV();
```

#### 3168. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28802` → after: `L26903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26903) · [Before (L28802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28802)

```diff
-           leaveGameReloadsPage: () => (0, YF.c)().client.leaveGameReloadsPage()
+           leaveGameReloadsPage: () => (0, OV.d)().client.leaveGameReloadsPage()
```

#### 3169. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28807-L28818` → after: `L26908-L26919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26908-L26919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26908-L26919) · [Before (L28807-L28818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28807-L28818)

```diff
-     var HH = pF(38852),
-       oH = pF(362),
-       vH = pF(856),
-       WH = pF(3518),
-       tH = pF(3524),
-       KH = pF(40046),
-       zH = pF(2197),
-       CH = pF(6055),
-       qH = pF(38976),
-       gH = pF(41467),
-       iH = pF(40681),
-       lH = pF(41494);
+     var tt = PV(39349),
+       pt = PV(411),
+       ft = PV(882),
+       It = PV(3698),
+       St = PV(3707),
+       gt = PV(40620),
+       jt = PV(2263),
+       Zt = PV(6210),
+       ct = PV(39502),
+       bt = PV(42019),
+       kt = PV(41297),
+       Lt = PV(42039);
```

#### 3170. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28822-L28823` → after: `L26923-L26924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26923-L26924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26923-L26924) · [Before (L28822-L28823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28822-L28823)

```diff
-       const jF = (0, YF.g)();
-       return null === (FF = jF.HO.wHF(jF.XE)) || void 0 === FF ? void 0 : FF.nD
+       const XV = (0, OV.f)();
+       return null === (VV = XV.QE.xtV(XV.GJ)) || void 0 === VV ? void 0 : VV.OE
```

#### 3171. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28829` → after: `L26930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26930) · [Before (L28829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28829)

```diff
-       } = (0, YF.g)();
+       } = (0, OV.f)();
```

#### 3172. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28832` → after: `L26933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26933) · [Before (L28832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28832)

```diff
-       vF ? null === HF || void 0 === HF || HF.noF() : null === HF || void 0 === HF || HF.BoF(), (0, gH.m)(vF ? mF.d.UpFireSecondary : mF.d.UpFirePrimary), (0, gH.h)(!1)
+       fV ? null === tV || void 0 === tV || tV.GpV() : null === tV || void 0 === tV || tV.JpV(), (0, bt.i)(fV ? rV.e.UpFireSecondary : rV.e.UpFirePrimary), (0, bt.e)(!1)
```

#### 3173. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28836-L28838` → after: `L26937-L26939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26937-L26939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26937-L26939) · [Before (L28836-L28838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28836-L28838)

```diff
-       FF === qH.d.Attack ? ZH("primary-fire", jF, HF, pF) : FF === qH.d.Use ? ZH("alt-fire", jF, HF, pF) : FF === qH.d.Action1 ? (! function(FF) {
-         (0, IF.sendColyMessage)(WF.uj, FF)
-       }(jF), jF && null !== pF && void 0 !== pF && pF.isGun() && pF.reload(Date.now())) : FF === qH.d.Action2 ? jF ? null === pF || void 0 === pF || pF.touchDownSecondary() : null === pF || void 0 === pF || pF.touchUpSecondary() : jF ? null === pF || void 0 === pF || pF.touchDown … [truncated]
+       VV === ct.e.Attack ? wt("primary-fire", XV, tV, PV) : VV === ct.e.Use ? wt("alt-fire", XV, tV, PV) : VV === ct.e.Action1 ? (! function(VV) {
+         (0, WV.sendColyMessage)(IV.Rj, VV)
+       }(XV), XV && null !== PV && void 0 !== PV && PV.isGun() && PV.reload(Date.now())) : VV === ct.e.Action2 ? XV ? null === PV || void 0 === PV || PV.touchDownSecondary() : null === PV || void 0 === PV || PV.touchUpSecondary() : XV ? null === PV || void 0 === PV || PV.touchDown … [truncated]
```

#### 3174. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28842` → after: `L26943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26943) · [Before (L28842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28842)

```diff
-       (0, gH.m)(mF.d.DownFireSecondary), (0, gH.m)(mF.d.UpFireSecondary)
+       (0, bt.i)(rV.e.DownFireSecondary), (0, bt.i)(rV.e.UpFireSecondary)
```

#### 3175. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28846` → after: `L26947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26947) · [Before (L28846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28846)

```diff
-         this.aimAtCentre = FF, this.touchCodes = new Map, this.pressedItems = new Map, this.interactTouches = new Map, this.boostTouches = new Set, this.attackRepeat = new lH.c, this.queuedBoost = null, this.boostCooldownEnd = 0
+         this.aimAtCentre = VV, this.touchCodes = new Map, this.pressedItems = new Map, this.interactTouches = new Map, this.boostTouches = new Set, this.attackRepeat = new Lt.b, this.queuedBoost = null, this.boostCooldownEnd = 0
```

#### 3176. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28855` → after: `L26956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26956) · [Before (L28855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28855)

```diff
-         if (jF === qH.d.Interact) return this.interactTouches.set(FF, {
+         if (XV === ct.e.Interact) return this.interactTouches.set(VV, {
```

#### 3177. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28859-L28861` → after: `L26960-L26962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26960-L26962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26960-L26962) · [Before (L28859-L28861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28859-L28861)

```diff
-           qte: CH.c.getCurrentState().isActive
-         }), void(0, gH.h)(!0);
-         if (jF === qH.d.Boost) return this.boostTouches.add(FF), void this.boost();
+           qte: Zt.d.getCurrentState().isActive
+         }), void(0, bt.e)(!0);
+         if (XV === ct.e.Boost) return this.boostTouches.add(VV), void this.boost();
```

#### 3178. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28864` → after: `L26965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26965) · [Before (L28864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28864)

```diff
-           this.pressedItems.set(jF, FF), yH(jF, !0, FF, pF), jF === qH.d.Attack && this.attackRepeat.start()
+           this.pressedItems.set(XV, VV), nt(XV, !0, VV, PV), XV === ct.e.Attack && this.attackRepeat.start()
```

#### 3179. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28873` → after: `L26974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26974) · [Before (L28873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28873)

```diff
-         return oF ? (this.move(FF, jF, pF), this.interactTouches.delete(FF), (0, gH.h)(!1), oF.qte || oF.dragged || this.interact(), !0) : this.release(FF, HF)
+         return pV ? (this.move(VV, XV, PV), this.interactTouches.delete(VV), (0, bt.e)(!1), pV.qte || pV.dragged || this.interact(), !0) : this.release(VV, tV)
```

#### 3180. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28876` → after: `L26977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26977) · [Before (L28876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28876)

```diff
-         if (this.interactTouches.delete(FF) || this.boostTouches.delete(FF)) return (0, gH.h)(!1), !0;
+         if (this.interactTouches.delete(VV) || this.boostTouches.delete(VV)) return (0, bt.e)(!1), !0;
```

#### 3181. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28882` → after: `L26983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26983) · [Before (L28882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28882)

```diff
-         return pF === qH.d.Attack && this.attackRepeat.stop(), yH(pF, !1, this.pressedItems.get(pF), jF), this.pressedItems.delete(pF), !0
+         return PV === ct.e.Attack && this.attackRepeat.stop(), nt(PV, !1, this.pressedItems.get(PV), XV), this.pressedItems.delete(PV), !0
```

#### 3182. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28892-L28896` → after: `L26993-L26997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26993-L26997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26993-L26997) · [Before (L28892-L28896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28892-L28896)

```diff
-         const jF = CH.c.getCurrentState().isActive;
-         (0, gH.h)(!0);
-         const pF = (0, YF.g)();
-         if (jF || 0 === (0, tj.b)(pF)) return;
-         const HF = pF.HO.oHF(pF.XE),
+         const XV = Zt.d.getCurrentState().isActive;
+         (0, bt.e)(!0);
+         const PV = (0, OV.f)();
+         if (XV || 0 === (0, gX.d)(PV)) return;
+         const tV = PV.QE.jtV(PV.GJ),
```

#### 3183. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28898` → after: `L26999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L26999) · [Before (L28898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28898)

```diff
-         (0, tj.f)(HF) > 0 && (oF === this.boostCooldownEnd || oF === (null === (FF = this.queuedBoost) || void 0 === FF ? void 0 : FF.cooldownEnd)) || (this.dropQueuedBoost(), this.boostOnceCooled(HF))
+         (0, gX.e)(tV) > 0 && (pV === this.boostCooldownEnd || pV === (null === (VV = this.queuedBoost) || void 0 === VV ? void 0 : VV.cooldownEnd)) || (this.dropQueuedBoost(), this.boostOnceCooled(tV))
```

#### 3184. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28901` → after: `L27002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27002) · [Before (L28901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28901)

```diff
-         if ((0, tj.f)(FF) <= 0) return function() {
+         if ((0, gX.e)(VV) <= 0) return function() {
```

#### 3185. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28908-L28911` → after: `L27009-L27012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27009-L27012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27009-L27012) · [Before (L28908-L28911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28908-L28911)

```diff
-             const FF = (0, YF.g)(),
-               pF = FF.HO.oHF(FF.XE);
-             0 !== (0, tj.b)(FF) && pF.gliderFuelCooldownEnd === jF && (this.aimAtCentre(), this.boostOnceCooled(pF))
-           }), (0, tj.f)(FF));
+             const VV = (0, OV.f)(),
+               PV = VV.QE.jtV(VV.GJ);
+             0 !== (0, gX.d)(VV) && PV.gliderFuelCooldownEnd === XV && (this.aimAtCentre(), this.boostOnceCooled(PV))
+           }), (0, gX.e)(VV));
```

#### 3186. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28919` → after: `L27020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27020) · [Before (L28919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28919)

```diff
-         void 0 !== qj(Cj((0, YF.g)())) && (this.aimAtCentre(), null === (FF = sH()) || void 0 === FF || FF._performAltAction(), JH())
+         void 0 !== bX(cX((0, OV.f)())) && (this.aimAtCentre(), null === (VV = Tt()) || void 0 === VV || VV._performAltAction(), et())
```

#### 3187. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28922-L28923` → after: `L27023-L27024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27023-L27024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27023-L27024) · [Before (L28922-L28923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28922-L28923)

```diff
-     var DH = pF(38965);
-     var hH = pF(10424);
+     var Yt = PV(39498);
+     var Ut = PV(10624);
```

#### 3188. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28933` → after: `L27034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27034) · [Before (L28933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28933)

```diff
-       (0, tH.n)(TH), bH ??= AF.l.Sy("leaveGame", (() => {
+       (0, St.o)(dt), Ct ??= qV.j.bY("leaveGame", (() => {
```

#### 3189. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28936-L28937` → after: `L27037-L27038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27037-L27038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27037-L27038) · [Before (L28936-L28937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28936-L28937)

```diff
-             bH && (AF.l.unsubscribe(bH), bH = null);
-             OH = !1, LH(!1), dH(!1), (0, tH.n)(null)
+             Ct && (qV.j.unsubscribe(Ct), Ct = null);
+             lt = !1, it(!1), Qt(!1), (0, St.o)(null)
```

#### 3190. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28950` → after: `L27051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27051) · [Before (L28950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28950)

```diff
-             } = yF.e.get("clientEscMenuOptions");
+             } = nV.b.get("clientEscMenuOptions");
```

#### 3191. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28952-L28955` → after: `L27053-L27056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27053-L27056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27053-L27056) · [Before (L28952-L28955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28952-L28955)

```diff
-               case WH.r.Jump: {
-                 const FF = (0, YF.g)();
-                 FF.HO.NHF().touchJump = jF, FF.HO.YHF(FF.XE).jumping = jF;
-                 const HF = FF.HO.oHF(FF.XE);
+               case It.t.Jump: {
+                 const VV = (0, OV.f)();
+                 VV.QE.tpV().touchJump = XV, VV.QE.rtV(VV.GJ).jumping = XV;
+                 const tV = VV.QE.jtV(VV.GJ);
```

#### 3192. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28959` → after: `L27060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27060) · [Before (L28959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28959)

```diff
-               case WH.r.Crouch:
+               case It.t.Crouch:
```

#### 3193. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28961` → after: `L27062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27062) · [Before (L28961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28961)

```diff
-                   const FF = (0, YF.g)().HO.oHF((0, YF.g)().XE);
+                   const VV = (0, OV.f)().QE.jtV((0, OV.f)().GJ);
```

#### 3194. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28965-L28966` → after: `L27066-L27067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27066-L27067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27066-L27067) · [Before (L28965-L28966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28965-L28966)

```diff
-               case WH.r.Pov:
-                 jF && AF.l.Hq("SwapCameraZoom");
+               case It.t.Pov:
+                 XV && qV.j.mZ("SwapCameraZoom");
```

#### 3195. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28968` → after: `L27069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27069) · [Before (L28968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28968)

```diff
-               case WH.r.Zoom:
+               case It.t.Zoom:
```

#### 3196. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28971-L28973` → after: `L27072-L27074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27072-L27074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27072-L27074) · [Before (L28971-L28973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28971-L28973)

```diff
-               case WH.r.Drop:
-               case WH.r.DropStack:
-                 jF && AF.l.Hq("DropItemKeyPressed", FF === WH.r.DropStack);
+               case It.t.Drop:
+               case It.t.DropStack:
+                 XV && qV.j.mZ("DropItemKeyPressed", VV === It.t.DropStack);
```

#### 3197. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28975-L28976` → after: `L27076-L27077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27076-L27077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27076-L27077) · [Before (L28975-L28976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28975-L28976)

```diff
-               case WH.r.Fly:
-                 jF && ((0, YF.g)().HO.NHF().toggleFly = !0, pF && mH && fH(QH, !1))
+               case It.t.Fly:
+                 XV && ((0, OV.f)().QE.tpV().toggleFly = !0, PV && Kt && ut(Ft, !1))
```

#### 3198. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28978` → after: `L27079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27079) · [Before (L28978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28978)

```diff
-           }(jF, 0 !== (oF & tH.b))
+           }(XV, 0 !== (pV & St.e))
```

#### 3199. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28984` → after: `L27085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27085) · [Before (L28984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28984)

```diff
-       FF !== YH && (YH = FF, null === (jF = (0, YF.g)()) || void 0 === jF || jF.VpF(FF))
+       VV !== Et && (Et = VV, null === (XV = (0, OV.f)()) || void 0 === XV || XV.qPV(VV))
```

#### 3200. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28988-L28989` → after: `L27089-L27090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27089-L27090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27089-L27090) · [Before (L28988-L28989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28988-L28989)

```diff
-       const pF = (0, YF.g)().HO.NHF();
-       pF.joystickHeading = -oH.c.fastATan2(jF, FF), pF.joyStickMoveVec = {
+       const PV = (0, OV.f)().QE.tpV();
+       PV.joystickHeading = -pt.e.fastATan2(XV, VV), PV.joyStickMoveVec = {
```

#### 3201. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28992` → after: `L27093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27093) · [Before (L28992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L28992)

```diff
-       }, (0, KH.updateTouchMoveSpeed)((0, YF.g)())
+       }, (0, gt.updateTouchMoveSpeed)((0, OV.f)())
```

#### 3202. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29000` → after: `L27101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27101) · [Before (L29000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29000)

```diff
-       const FF = (0, YF.g)(),
+       const VV = (0, OV.f)(),
```

#### 3203. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29002` → after: `L27103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27103) · [Before (L29002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29002)

```diff
-       FF.HO.NHF().touchCrouch = jF, FF.HO.YHF(FF.XE).setCrouching(jF), (0, KH.updateTouchMoveSpeed)(FF)
+       VV.QE.tpV().touchCrouch = XV, VV.QE.rtV(VV.GJ).setCrouching(XV), (0, gt.updateTouchMoveSpeed)(VV)
```

#### 3204. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29006` → after: `L27107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27107) · [Before (L29006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29006)

```diff
-       FF !== IH && (IH = FF, (0, YF.c)().client.cameraController.setZoomKeyHeld("touch", FF))
+       VV !== rt && (rt = VV, (0, OV.d)().client.cameraController.setZoomKeyHeld("touch", VV))
```

#### 3205. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29014` → after: `L27115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27115) · [Before (L29014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29014)

```diff
-       if (FF === EH() || FF && !(0, YF.g)()) return;
+       if (VV === Bt() || VV && !(0, OV.f)()) return;
```

#### 3206. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29016-L29017` → after: `L27117-L27118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27117-L27118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27117-L27118) · [Before (L29016-L29017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29016-L29017)

```diff
-       aF.g.setMultiplierType(aF.d, (0, vH.H)(yF.e.get("clientEscMenuOptions")));
-       const jF = (0, YF.g)().HO.NHF();
+       vV.c.setMultiplierType(vV.b, (0, ft.I)(nV.b.get("clientEscMenuOptions")));
+       const XV = (0, OV.f)().QE.tpV();
```

#### 3207. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29020-L29022` → after: `L27121-L27123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27121-L27123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27121-L27123) · [Before (L29020-L29022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29020-L29022)

```diff
-         const jF = (0, YF.g)(),
-           pF = () => (0, YF.c)().client.scriptedCameraController,
-           HF = () => !Wj.d.aimsFromBody(jF) || pF().aimsAtCursor,
+         const XV = (0, OV.f)(),
+           PV = () => (0, OV.d)().client.scriptedCameraController,
+           tV = () => !SX.b.aimsFromBody(XV) || PV().aimsAtCursor,
```

#### 3208. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29024` → after: `L27125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27125) · [Before (L29024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29024)

```diff
-             jF.Dy = (0, YF.c)().getBlockReach(jF.XE), Wj.d.aimsFromBody(jF) || (jF.epF = null, jF.SpF = null)
+             XV.nn = (0, OV.d)().getBlockReach(XV.GJ), SX.b.aimsFromBody(XV) || (XV.yPV = null, XV.xPV = null)
```

#### 3209. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29027` → after: `L27128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27128) · [Before (L29027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29027)

```diff
-             gF(), oF(), jF.MpF()
+             bV(), pV(), XV.DPV()
```

#### 3210. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29031-L29032` → after: `L27132-L27133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27132-L27133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27132-L27133) · [Before (L29031-L29032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29031-L29032)

```diff
-             if (oF.aimsAtCursor) return oF.aimAtClientPoint(FF, HF), void jF.MpF();
-             if (Wj.d.aimsFromBody(jF)) return;
+             if (pV.aimsAtCursor) return pV.aimAtClientPoint(VV, tV), void XV.DPV();
+             if (SX.b.aimsFromBody(XV)) return;
```

#### 3211. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29038` → after: `L27139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27139) · [Before (L29038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29038)

```diff
-             jF.epF = [WF.x, WF.y, WF.z], jF.SpF = [isNaN(tF.x) ? 1 : tF.x, isNaN(tF.y) ? 0 : tF.y, isNaN(tF.z) ? 0 : tF.z];
+             XV.yPV = [IV.x, IV.y, IV.z], XV.xPV = [isNaN(SV.x) ? 1 : SV.x, isNaN(SV.y) ? 0 : SV.y, isNaN(SV.z) ? 0 : SV.z];
```

#### 3212. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29041-L29045` → after: `L27142-L27146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27142-L27146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27142-L27146) · [Before (L29041-L29045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29041-L29045)

```diff
-             (0, YF.c)().B3(KF, KF);
-             const CF = (0, YF.c)().getBlockReach(jF.XE),
-               qF = jF.pickBlock(KF, zF, jF.camera.Q_ + CF, (FF => 0 !== FF));
-             if (qF && qF.QFF && (0, zH.p)((0, YF.c)().getLifeformEyePos(jF.XE, !1), qF.position) < CF) return jF.Dy = jF.camera.Q_ + CF, void jF.MpF();
-             jF.Dy = 0
+             (0, OV.d)().tVV(gV, gV);
+             const ZV = (0, OV.d)().getBlockReach(XV.GJ),
+               cV = XV.pickBlock(gV, jV, XV.camera.K8 + ZV, (VV => 0 !== VV));
+             if (cV && cV.zVV && (0, jt.n)((0, OV.d)().getLifeformEyePos(XV.GJ, !1), cV.position) < ZV) return XV.nn = XV.camera.K8 + ZV, void XV.DPV();
+             XV.nn = 0
```

#### 3213. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29055` → after: `L27156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27156) · [Before (L29055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29055)

```diff
-             qF(), CF && (CF = !1, jF.HO.cHF(jF.XE).BoF())
+             cV(), ZV && (ZV = !1, XV.QE.HtV(XV.GJ).JpV())
```

#### 3214. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29059` → after: `L27160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27160) · [Before (L29059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29059)

```diff
-             if (KF = FF, pF.qte || vF.dz) return;
+             if (gV = VV, PV.qte || fV.Zg) return;
```

#### 3215. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29061` → after: `L27162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27162) · [Before (L29061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29061)

```diff
-             const tF = null !== (HF = jF.SpF) && void 0 !== HF ? HF : jF.camera.jFF(),
+             const SV = null !== (tV = XV.xPV) && void 0 !== tV ? tV : XV.camera.SVV(),
```

#### 3216. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29063-L29064` → after: `L27164-L27165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27164-L27165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27164-L27165) · [Before (L29063-L29064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29063-L29064)

```diff
-             if (!jF.TpF && !qF) return;
-             const gF = null === (oF = jF.TpF) || void 0 === oF ? void 0 : oF.position.join("|");
+             if (!XV.BPV && !cV) return;
+             const bV = null === (pV = XV.BPV) || void 0 === pV ? void 0 : pV.position.join("|");
```

#### 3217. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29068` → after: `L27169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27169) · [Before (L29068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29068)

```diff
-               const HF = null !== (FF = jF.SpF) && void 0 !== FF ? FF : jF.camera.jFF(),
+               const tV = null !== (VV = XV.xPV) && void 0 !== VV ? VV : XV.camera.SVV(),
```

#### 3218. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29070-L29072` → after: `L27171-L27173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27171-L27173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27171-L27173) · [Before (L29070-L29072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29070-L29072)

```diff
-               if (!jF.TpF && !oF) return;
-               const vF = null === (pF = jF.TpF) || void 0 === pF ? void 0 : pF.position.join("|");
-               (gF === vF && gF || qF === oF && qF) && ((0, gH.m)(mF.d.TouchDownLong), jF.HO.cHF(jF.XE).AoF(), CF = !0)
+               if (!XV.BPV && !pV) return;
+               const fV = null === (PV = XV.BPV) || void 0 === PV ? void 0 : PV.position.join("|");
+               (bV === fV && bV || cV === pV && cV) && ((0, bt.i)(rV.e.TouchDownLong), XV.QE.HtV(XV.GJ).NpV(), ZV = !0)
```

#### 3219. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29076` → after: `L27177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27177) · [Before (L29076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29076)

```diff
-             KF = null, CF = !1, qF(), vF.holds(qH.d.Attack) || vF.holds(qH.d.Use) || (jF.HO.cHF(jF.XE).BoF(), (0, gH.m)(mF.d.UpFirePrimary)), oF()
+             gV = null, ZV = !1, cV(), fV.holds(ct.e.Attack) || fV.holds(ct.e.Use) || (XV.QE.HtV(XV.GJ).JpV(), (0, bt.i)(rV.e.UpFirePrimary)), pV()
```

#### 3220. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29079` → after: `L27180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27180) · [Before (L29079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29079)

```diff
-             vF.release(FF, jF) || tF.delete(FF) && ((0, gH.h)(!1), FF === KF && lF())
+             fV.release(VV, XV) || SV.delete(VV) && ((0, bt.e)(!1), VV === gV && LV())
```

#### 3221. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29104` → after: `L27205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27205) · [Before (L29104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29104)

```diff
-               const qF = qH.i.hitZone(zF, CF);
+               const cV = ct.l.hitZone(jV, ZV);
```

#### 3222. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29106` → after: `L27207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27207) · [Before (L29106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29106)

```diff
-                 qF.code !== qH.d.Interact && (gF(), oF(), jF.MpF()), vF.press(WF, qF.code, pF, zF, CF);
+                 cV.code !== ct.e.Interact && (bV(), pV(), XV.DPV()), fV.press(IV, cV.code, PV, jV, ZV);
```

#### 3223. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29114` → after: `L27215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27215) · [Before (L29114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29114)

```diff
-                 qte: CH.c.getCurrentState().isActive
+                 qte: Zt.d.getCurrentState().isActive
```

#### 3224. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29116` → after: `L27217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27217) · [Before (L29116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29116)

```diff
-               tF.set(WF, lF), (0, gH.h)(!0), null === KF && iF(WF, lF)
+               SV.set(IV, LV), (0, bt.e)(!0), null === gV && kV(IV, LV)
```

#### 3225. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29129` → after: `L27230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27230) · [Before (L29129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29129)

```diff
-               CF && (RF(CF, oF, zF), pF === KF && (vF.dz || WF(oF, zF), !HF() && CF.dragged && gF()))
+               ZV && (sV(ZV, pV, jV), PV === gV && (fV.Zg || IV(pV, jV), !tV() && ZV.dragged && bV()))
```

#### 3226. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29142` → after: `L27243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27243) · [Before (L29142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29142)

```diff
-               tF.delete(oF), (0, gH.h)(!1), RF(qF, zF, CF);
+               SV.delete(pV), (0, bt.e)(!1), sV(cV, jV, ZV);
```

#### 3227. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29145` → after: `L27246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27246) · [Before (L29145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29145)

```diff
-               (iF || gF && !vF.dz) && WF(zF, CF), iF && ((0, gH.m)(mF.d.TouchShort), (0, iH.e)(), jF.HO.cHF(jF.XE).GoF()), (gF || iF) && lF()
+               (kV || bV && !fV.Zg) && IV(jV, ZV), kV && ((0, bt.i)(rV.e.TouchShort), (0, kt.e)(), XV.QE.HtV(XV.GJ).ApV()), (bV || kV) && LV()
```

#### 3228. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29159` → after: `L27260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27260) · [Before (L29159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29159)

```diff
-       YH && (0, YF.g)().VpF(!0);
+       Et && (0, OV.f)().qPV(!0);
```

#### 3229. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29163-L29164` → after: `L27264-L27265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27264-L27265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27264-L27265) · [Before (L29163-L29164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29163-L29164)

```diff
-         oF = (0, AF.p)(hH.b, (() => {
-           (0, KH.updateTouchMoveSpeed)((0, YF.g)())
+         pV = (0, qV.n)(Ut.e, (() => {
+           (0, gt.updateTouchMoveSpeed)((0, OV.f)())
```

#### 3230. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29168-L29169` → after: `L27269-L27270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27269-L27270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27269-L27270) · [Before (L29168-L29169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29168-L29169)

```diff
-         const FF = (0, YF.g)();
-         jF.touchJump = !1, FF.HO.YHF(FF.XE).jumping = !1, fH(!1, !1), VH(!1), jF.isTouchscreen = !1
+         const VV = (0, OV.f)();
+         XV.touchJump = !1, VV.QE.rtV(VV.GJ).jumping = !1, ut(!1, !1), Dt(!1), XV.isTouchscreen = !1
```

#### 3231. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29173` → after: `L27274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27274) · [Before (L29173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29173)

```diff
-     const AH = [2, 0, 1, 62, 3, "a", 9, 151, 227, 6, "d", 8, 255, "length", 205, "g", "h", "undefined", void 0, 68, 63, "fromCodePoint", 7, 12, "push", 105, "b", 56, 91, "e", 8191, 88, 13, 14, "c", 152, 84, 66, 199, 231, "i", 207, 5, "f", 4, 210, 1023, 80, 65536, 10, 55296, 56320 … [truncated]
+     const qt = ["b", 0, 1, 8, "c", "a", "i", 7, 131, "f", 106, 255, "length", 2, 3, 33, "undefined", 63, 6, "fromCodePoint", 12, "push", 9, "g", 91, 5, 8191, 88, 13, 14, 4, 137, 212, 68, 75, "e", null, 47, 208, 10, 33554432, 67108864, "h", 196, 30, 191, 31, 73, 239, 152, 235, 65, … [truncated]
```

#### 3232. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29176-L29178` → after: `L27277-L27279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27277-L27279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27277-L27279) · [Before (L29176-L29178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29176-L29178)

```diff
-       return FF[AH[13]] = AH[2], typeof nH[FF[AH[1]]] === AH[17] ? nH[FF[AH[1]]] = function(...FF) {
-         for (wH(FF[AH[13]] = AH[2], FF[AH[5]] = 'NLtIGHkMZTQPoCAilXmUefpjD~&z$:dhsSEOK(+qJgFcY*VB_Wyanb=r/5R!>;8?#2`37x6.]4"1{9,)w0|^vu[@<}%', FF[AH[0]] = "" + (FF[AH[1]] || ""), FF[AH[4]] = FF[AH[0]].length, FF[AH[10]] = [], FF[-AH[8]] = AH[1], FF[AH[9]] = AH[1], FF[AH[7]] = -AH … [truncated]
-           if (FF[AH[6]] = FF[AH[5]].indexOf(FF[AH[0]][FF[-AH[3]]]), FF[AH[6]] !== -AH[2])
+       return VV[qt[12]] = qt[2], typeof ot[VV[qt[1]]] === qt[16] ? ot[VV[qt[1]]] = function(...VV) {
+         for (Mt(VV[qt[12]] = qt[2], VV[qt[5]] = '1UAYsjIKgHNbtDGWmQhePMdBrO=fp2qo_${]n?:59T(<zZkcR0iE3L~Jx&`uS"VC%X6Fyalw/@*#78+}.;,![v4)>|^', VV[qt[0]] = "" + (VV[qt[1]] || ""), VV[qt[4]] = VV[qt[0]].length, VV[qt[10]] = [], VV[-qt[8]] = qt[1], VV[qt[9]] = qt[1], VV[qt[7]] = -qt … [truncated]
+           if (VV[qt[6]] = VV[qt[5]].indexOf(VV[qt[0]][VV[qt[3]]]), VV[qt[6]] !== -qt[2])
```

#### 3233. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29181` → after: `L27282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27282) · [Before (L29181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29181)

```diff
-               wH(FF[AH[7]] += FF[AH[6]] * AH[28], FF[-AH[8]] |= FF[AH[7]] << FF[AH[9]], FF[AH[9]] += (FF[AH[7]] & AH[30]) > AH[31] ? AH[32] : AH[33]);
+               Mt(VV[qt[7]] += VV[qt[6]] * qt[24], VV[-qt[8]] |= VV[qt[7]] << VV[qt[9]], VV[qt[9]] += (VV[qt[7]] & qt[26]) > qt[27] ? qt[28] : qt[29]);
```

#### 3234. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29183-L29184` → after: `L27284-L27285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27284-L27285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27284-L27285) · [Before (L29183-L29184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29183-L29184)

```diff
-                 wH(FF[AH[10]].push(FF[-AH[8]] & AH[12]), FF[-AH[8]] >>= AH[11], FF[AH[9]] -= AH[11])
-               } while (FF[AH[9]] > AH[22]);
+                 Mt(VV[qt[10]].push(VV[-qt[8]] & qt[11]), VV[-qt[8]] >>= qt[3], VV[qt[9]] -= qt[3])
+               } while (VV[qt[9]] > qt[7]);
```

#### 3235. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29186` → after: `L27287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27287) · [Before (L29186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29186)

```diff
-             } return FF[AH[7]] > -AH[2] && FF[AH[10]].push((FF[-AH[8]] | FF[AH[7]] << FF[AH[9]]) & AH[12]), eH(FF[AH[10]])
+             } return VV[qt[7]] > -qt[2] && VV[qt[10]].push((VV[-qt[8]] | VV[qt[7]] << VV[qt[9]]) & qt[11]), Jt(VV[qt[10]])
```

#### 3236. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29191` → after: `L27292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27292) · [Before (L29191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29191)

```diff
-       return FF[AH[13]] = AH[2], typeof qo !== AH[17] && qo ? (new qo).decode(new go(FF[AH[1]])) : typeof io !== AH[17] && io ? io.from(FF[AH[1]]).toString("utf-8") : yo(FF[AH[1]])
+       return VV[qt[12]] = qt[2], typeof bp !== qt[16] && bp ? (new bp).decode(new kp(VV[qt[1]])) : typeof Lp !== qt[16] && Lp ? Lp.from(VV[qt[1]]).toString("utf-8") : np(VV[qt[1]])
```

#### 3237. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29195-L29199` → after: `L27296-L27300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27296-L27300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27296-L27300) · [Before (L29195-L29199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29195-L29199)

```diff
-       if (FF[AH[13]] = AH[4], FF[AH[1]] === function(...FF) {
-           return FF[AH[13]] = AH[2], typeof nH[FF[AH[1]]] === AH[17] ? nH[FF[AH[1]]] = function(...FF) {
-             for (wH(FF[AH[13]] = AH[2], FF[-AH[27]] = '}VSx3Q?Ikn(tGYNwq@]ehKD_r{R2J=CjZ*!"WsvdPu|<#^&$LfmB9[.Aa4p`>z)U;H5c/76~XOT,oiy%g8E01:MlF+b', FF[AH[26]] = "" + (FF[AH[1]] || ""), FF[AH[4]] = FF[AH[26]].length, FF[AH[10]] = [], FF[AH[29]] = AH[1], FF[AH[9]] = AH[1], FF[AH[2 … [truncated]
-               if (FF[AH[6]] = FF[-AH[27]].indexOf(FF[AH[26]][FF[AH[16]]]), FF[AH[6]] !== -AH[2])
-                 if (FF[AH[22]] < AH[1]) FF[AH[22]] = FF[AH[6]];
+       if (VV[qt[12]] = qt[14], VV[qt[1]] === function(...VV) {
+           return VV[qt[12]] = qt[2], typeof ot[VV[qt[1]]] === qt[16] ? ot[VV[qt[1]]] = function(...VV) {
+             for (Mt(VV[qt[12]] = qt[2], VV[qt[5]] = '1tSDpBFaJUG[lf.u4RIvK,]}(<Wz^q3dw5)/&+?{bP#Ok:_rX@$Hx%VQAL2gchn*s6|!jC89NZo;>=yE0emYT`7i~M"', VV[qt[0]] = "" + (VV[qt[1]] || ""), VV[qt[4]] = VV[qt[0]].length, VV[qt[30]] = [], VV[qt[25]] = qt[1], VV[qt[9]] = qt[1], VV[qt[23]]  … [truncated]
+               if (VV[qt[22]] = VV[qt[5]].indexOf(VV[qt[0]][VV[qt[3]]]), VV[qt[22]] !== -qt[2])
+                 if (VV[qt[23]] < qt[1]) VV[qt[23]] = VV[qt[22]];
```

#### 3238. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29201` → after: `L27302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27302) · [Before (L29201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29201)

```diff
-                   wH(FF[AH[22]] += FF[AH[6]] * AH[28], FF[AH[29]] |= FF[AH[22]] << FF[AH[9]], FF[AH[9]] += (FF[AH[22]] & AH[30]) > AH[31] ? AH[32] : AH[33]);
+                   Mt(VV[qt[23]] += VV[qt[22]] * qt[24], VV[qt[25]] |= VV[qt[23]] << VV[qt[9]], VV[qt[9]] += (VV[qt[23]] & qt[26]) > qt[27] ? qt[28] : qt[29]);
```

#### 3239. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29203-L29206` → after: `L27304-L27307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27304-L27307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27304-L27307) · [Before (L29203-L29206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29203-L29206)

```diff
-                     wH(FF[AH[10]].push(FF[AH[29]] & AH[12]), FF[AH[29]] >>= AH[11], FF[AH[9]] -= AH[11])
-                   } while (FF[AH[9]] > AH[22]);
-                   FF[AH[22]] = -AH[2]
-                 } return FF[AH[22]] > -AH[2] && FF[AH[10]].push((FF[AH[29]] | FF[AH[22]] << FF[AH[9]]) & AH[12]), eH(FF[AH[10]])
+                     Mt(VV[qt[30]].push(VV[qt[25]] & qt[11]), VV[qt[25]] >>= qt[3], VV[qt[9]] -= qt[3])
+                   } while (VV[qt[9]] > qt[7]);
+                   VV[qt[23]] = -qt[2]
+                 } return VV[qt[23]] > -qt[2] && VV[qt[30]].push((VV[qt[25]] | VV[qt[23]] << VV[qt[9]]) & qt[11]), Jt(VV[qt[30]])
```

#### 3240. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29208` → after: `L27309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27309) · [Before (L29208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29208)

```diff
-         }(AH[61]) + AH[117]) return FF[AH[2]] + FF[AH[0]]
+         }(113)) return VV[qt[2]] + VV[qt[13]]
```

#### 3241. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29216-L29217` → after: `L27317-L27318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27317-L27318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27317-L27318) · [Before (L29216-L29217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29216-L29217)

```diff
-     wH(nH = {}, BH = ["eo8$s!gU2i{bxKm$47Q:K;wDHQ;", "F8hnq4Kw!PbO=(Xe)P.W>]gCNTF8b_((RE^b&n&ZFe", '&=kMV(4g(RVQ>I#dK53"w^OM/2yw{D[lY(3Hi5AZk', 'r_;{i0t68/_x~lGdqa~,H_aUN5s)NlM("!M{8b21G#^pL', "_E?WV/BgST%phyI(u2{Hq;B5g26iClY+S>1s@!rM,i,Pz|}$H>Cr10N", "Ij9&F;+wp#5wg(izks?G9y>mN?Z … [truncated]
-       wH(FF[AH[13]] = AH[1], FF[AH[10]] = [function() {
+     Mt(ot = {}, ht = [")um~)ZS.tVtBI?]hrw6jL?b#AtW#:DW", "@Yp2}wT&,St?#GW5Z{opK;(t<G0", "b_h_;:q3QS6]%uM]w?5@fc.{=Qx7<=5?Xpf8{0!v3~pa+A", "_tvw3/uT+b4i/WH=:RFL*aQTo67.G:]QwE_Hc5P*s", "qB4p=@<K3Ha@s!!{", '%V~38n;v}LKcB=hf[l_#"5X&HJ:7::o2q<Y', "XH}30?!a$&Bo=0N", "wQ[2}ZGg7uux}:I:OW … [truncated]
+       Mt(VV[qt[12]] = qt[1], VV[-qt[15]] = [function() {
```

#### 3242. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29225` → after: `L27326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27326) · [Before (L29225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29225)

```diff
-       }], FF[AH[2]] = AH[18], FF[AH[14]] = []);
+       }], VV[qt[4]] = qt[59], VV[qt[13]] = []);
```

#### 3243. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29227` → after: `L27328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27328) · [Before (L29227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29227)

```diff
-         wH(FF[AH[2]] = Object, FF[AH[14]][AH[24]]("".__proto__.constructor.name))
+         Mt(VV[qt[4]] = Object, VV[qt[13]][qt[21]]("".__proto__.constructor.name))
```

#### 3244. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29229-L29232` → after: `L27330-L27333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27330-L27333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27330-L27333) · [Before (L29229-L29232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29229-L29232)

```diff
-       FF: for (FF[AH[15]] = AH[1]; FF[AH[15]] < FF[AH[10]][AH[13]]; FF[AH[15]]++) try {
-         for (FF[AH[2]] = FF[AH[10]][FF[AH[15]]](), FF[AH[16]] = AH[1]; FF[AH[16]] < FF[AH[14]][AH[13]]; FF[AH[16]]++)
-           if (typeof FF[AH[2]][FF[AH[14]][FF[AH[16]]]] === AH[17]) continue FF;
-         return FF[AH[2]]
+       VV: for (VV[qt[14]] = qt[1]; VV[qt[14]] < VV[-qt[15]][qt[12]]; VV[qt[14]]++) try {
+         for (VV[qt[4]] = VV[-qt[15]][VV[qt[14]]](), VV[qt[9]] = qt[1]; VV[qt[9]] < VV[qt[13]][qt[12]]; VV[qt[9]]++)
+           if (typeof VV[qt[4]][VV[qt[13]][VV[qt[9]]]] === qt[16]) continue VV;
+         return VV[qt[4]]
```

#### 3245. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29234-L29251` → after: `L27335-L27341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27335-L27341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27335-L27341) · [Before (L29234-L29251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29234-L29251)

```diff
-       return FF[AH[2]] || this
-     }() || {}, qo = Co.TextDecoder, go = Co.Uint8Array, io = Co.oq, so = Co.String || String, Zo = Co.Array || Array, yo = function(...FF) {
-       return wH(FF[AH[13]] = AH[1], FF[AH[25]] = new Zo(AH[54]), FF[AH[26]] = so[AH[21]] || so.fromCharCode, FF[AH[0]] = []),
-         function(...jF) {
-           for (wH(jF[AH[13]] = AH[2], jF[AH[2]] = AH[18], jF[AH[0]] = AH[18], jF[-AH[19]] = jF[AH[1]][AH[13]], FF[AH[0]][AH[13]] = AH[1]), jF[AH[10]] = AH[1]; jF[AH[10]] < jF[-AH[19]];) wH(jF[AH[0]] = jF[AH[1]][jF[AH[10]]++], jF[AH[0]] <= AH[62] ? jF[AH[2]] = jF[AH[0]] : jF[AH[0] … [truncated]
-           return FF[AH[0]].join("")
-         }
-     }()), UH(118) in SH && function() {
-       var FF = function(...FF) {
-         for (wH(FF[AH[13]] = AH[2], FF[AH[5]] = FF[AH[1]].length, FF[AH[36]] = [], FF[AH[34]] = AH[1], FF[AH[35]] = AH[1], FF[AH[1]].sort(((FF, jF) => FF - jF))), FF[AH[29]] = AH[1]; FF[AH[29]] < FF[AH[5]]; FF[AH[29]]++)
-           if (!(FF[AH[29]] > AH[1] && FF[AH[1]][FF[AH[29]]] === FF[AH[1]][FF[AH[29]] - AH[2]]))
-             for (wH(FF[AH[34]] = FF[AH[29]] + AH[2], FF[AH[35]] = FF[AH[5]] - AH[2]); FF[AH[34]] < FF[AH[35]];)
-               if (FF[AH[1]][FF[AH[29]]] + FF[AH[1]][FF[AH[34]]] + FF[AH[1]][FF[AH[35]]] < AH[1]) FF[AH[34]]++;
-               else if (FF[AH[1]][FF[AH[29]]] + FF[AH[1]][FF[AH[34]]] + FF[AH[1]][FF[AH[35]]] > AH[1]) FF[AH[35]]--;
-         else {
-           for (FF[AH[36]].push([FF[AH[1]][FF[AH[29]]], FF[AH[1]][FF[AH[34]]], FF[AH[1]][FF[AH[35]]]]); FF[AH[34]] < FF[AH[35]] && FF[AH[1]][FF[AH[34]]] === FF[AH[1]][FF[AH[34]] + AH[2]];) FF[AH[34]]++;
- ... (2 more removed lines; see GitHub link above)
+       return VV[qt[4]] || this
+     }() || {}, bp = cp.TextDecoder, kp = cp.Uint8Array, Lp = cp.Vc, Tp = cp.String || String, wp = cp.Array || Array, np = function(...VV) {
+       return Mt(VV[qt[12]] = qt[1], VV[qt[5]] = new wp(qt[62]), VV[qt[0]] = Tp[qt[19]] || Tp.fromCharCode, VV[qt[13]] = []),
+         function(XV) {
+           var PV, tV, pV, fV;
+           for (Mt(tV = void 0, pV = XV[qt[12]], VV[qt[13]][qt[12]] = qt[1]), fV = qt[1]; fV < pV;) Mt(tV = XV[fV++], tV <= qt[61] ? PV = tV : tV <= 223 ? PV = (tV & qt[46]) << qt[18] | XV[fV++] & qt[17] : tV <= qt[48] ? PV = (tV & qt[79]) << qt[20] | (XV[fV++] & qt[17]) << qt[18] … [truncated]
+           return VV[qt[13]].join("")
```

#### 3246. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29253-L29276` → after: `L27343-L27350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27343-L27350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27343-L27350) · [Before (L29253-L29276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29253-L29276)

```diff
-         return FF[AH[36]]
-       };
-       console.log(FF)
-     }(), (() => {
-       if ([][AH[13]] = AH[1], function(...FF) {
-           return FF[AH[13]] = AH[2], typeof nH[FF[AH[1]]] === AH[17] ? nH[FF[AH[1]]] = function(...FF) {
-             for (wH(FF[AH[13]] = AH[2], FF[AH[2]] = '18(2%6/*c}~ME4<h`3=Nv,uS@g#:yt9$P_{d]^xjUnfCKaqws0O>F|VeL+HozrZi!IBGQ[klAR);YT5J?DXmp&W7"b.', FF[-AH[76]] = "" + (FF[AH[1]] || ""), FF[-AH[78]] = FF[-AH[76]].length, FF[AH[79]] = [], FF[AH[29]] = AH[1], FF[AH[43]] = AH[1], FF[A … [truncated]
-               if (FF[AH[40]] = FF[AH[2]].indexOf(FF[-AH[76]][FF[AH[77]]]), FF[AH[40]] !== -AH[2])
-                 if (FF[AH[22]] < AH[1]) FF[AH[22]] = FF[AH[40]];
-                 else {
-                   wH(FF[AH[22]] += FF[AH[40]] * AH[28], FF[AH[29]] |= FF[AH[22]] << FF[AH[43]], FF[AH[43]] += (FF[AH[22]] & AH[30]) > AH[31] ? AH[32] : AH[33]);
-                   do {
-                     wH(FF[AH[79]].push(FF[AH[29]] & AH[12]), FF[AH[29]] >>= AH[11], FF[AH[43]] -= AH[11])
-                   } while (FF[AH[43]] > AH[22]);
-                   FF[AH[22]] = -AH[2]
-                 } return FF[AH[22]] > -AH[2] && FF[AH[79]].push((FF[AH[29]] | FF[AH[22]] << FF[AH[43]]) & AH[12]), eH(FF[AH[79]])
- ... (8 more removed lines; see GitHub link above)
+     }()), (() => {
+       if (qt[60]) {
+         function VV(VV) {
+           var XV, PV, tV, pV, fV, IV, SV;
+           for (Mt(XV = "" + (VV || ""), PV = XV.length, tV = [], pV = qt[1], fV = qt[1], IV = -qt[2]), SV = qt[1]; SV < PV; SV++) {
+             var gV = ':(ux&27+^Nbs$hz?C=Y8U)mDnjL%X{QE#MiGg9To;Hr}.1,OZKWJAP>3v_"yaV`<t|50@B!FwR[fISkd46cq]~p*el/'.indexOf(XV[SV]);
+             if (gV !== -qt[2])
+               if (IV < qt[1]) IV = gV;
```

#### 3247. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29278` → after: `L27352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27352) · [Before (L29278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29278)

```diff
-                 wH(FF[AH[22]] += FF[AH[91]] * AH[28], FF[AH[29]] |= FF[AH[22]] << FF[AH[43]], FF[AH[43]] += (FF[AH[22]] & AH[30]) > AH[31] ? AH[32] : AH[33]);
+                 Mt(IV += gV * qt[24], pV |= IV << fV, fV += (IV & qt[26]) > qt[27] ? qt[28] : qt[29]);
```

#### 3248. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29280-L29283` → after: `L27354-L27363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27354-L27363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27354-L27363) · [Before (L29280-L29283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29280-L29283)

```diff
-                   wH(FF[AH[44]].push(FF[AH[29]] & AH[12]), FF[AH[29]] >>= AH[11], FF[AH[43]] -= AH[11])
-                 } while (FF[AH[43]] > AH[22]);
-                 FF[AH[22]] = -AH[2]
-               } return FF[AH[22]] > -AH[2] && FF[AH[44]].push((FF[AH[29]] | FF[AH[22]] << FF[AH[43]]) & AH[12]), eH(FF[AH[44]])
+                   Mt(tV.push(pV & qt[11]), pV >>= qt[3], fV -= qt[3])
+                 } while (fV > qt[7]);
+                 IV = -qt[2]
+               }
+           }
+           return IV > -qt[2] && tV.push((pV | IV << fV) & qt[11]), Jt(tV)
+         }
+ 
+         function XV(...XV) {
+           return XV[qt[12]] = qt[2], typeof ot[XV[qt[1]]] === qt[16] ? ot[XV[qt[1]]] = VV(ht[XV[qt[1]]]) : ot[XV[qt[1]]]
```

#### 3249. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29287-L29294` → after: `L27367-L27392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27367-L27392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27367-L27392) · [Before (L29287-L29294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29287-L29294)

```diff
-           return jF[AH[13]] = AH[2], typeof nH[jF[AH[1]]] === AH[17] ? nH[jF[AH[1]]] = FF(BH[jF[AH[1]]]) : nH[jF[AH[1]]]
-         }
-         jF(146) in SH && (module.exports = async (FF = (...FF) => {
-           throw FF[AH[13]] = AH[1], new Error(function(...FF) {
-             if (FF[AH[13]] = AH[2], typeof nH[FF[AH[1]]] === AH[17]) return nH[FF[AH[1]]] = function(...FF) {
-               for (wH(FF[AH[13]] = AH[2], FF[AH[2]] = 'A~sePQtCg0=;cvxY%RF<4yqOb^jfWl(:[}`$kH65!I#KNpa{D+GVn3Zi)dwr.@|z"9?TU>,h/2uE]M7SJ8&Bmo1L_X*', FF[AH[0]] = "" + (FF[AH[1]] || ""), FF[AH[92]] = FF[AH[0]].length, FF[AH[10]] = [], FF[AH[42]] = AH[1], FF[AH[72]] = AH[1], FF[AH[9 … [truncated]
-                 if (FF[AH[40]] = FF[AH[2]].indexOf(FF[AH[0]][FF[AH[11]]]), FF[AH[40]] !== -AH[2])
-                   if (FF[AH[93]] < AH[1]) FF[AH[93]] = FF[AH[40]];
+           function XV(...VV) {
+             return VV[qt[12]] = qt[2], VV[qt[1]][qt[2]] * qt[41] + (VV[qt[1]][qt[1]] < qt[1] ? qt[40] | VV[qt[1]][qt[1]] : VV[qt[1]][qt[1]])
+           }
+ 
+           function PV(...VV) {
+             switch (VV[qt[12]] = qt[2], ((VV[qt[1]] & qt[40]) !== qt[1]) * qt[2] + (VV[qt[1]] < qt[1]) * qt[13]) {
+               case qt[1]:
+                 return [VV[qt[1]] % qt[40], Math.trunc(VV[qt[1]] / qt[41])];
+               case qt[2]:
+                 return [VV[qt[1]] % qt[40] - qt[40], Math.trunc(VV[qt[1]] / qt[41]) + qt[2]];
+               case qt[13]:
+                 return [((VV[qt[1]] + qt[40]) % qt[40] + qt[40]) % qt[40], Math.round(VV[qt[1]] / qt[41])];
+               case qt[14]:
+                 return [VV[qt[1]] % qt[40], Math.trunc(VV[qt[1]] / qt[41])]
+             }
+           }
+ ... (10 more added lines; see GitHub link above)
```

#### 3250. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29296` → after: `L27394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27394) · [Before (L29296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29296)

```diff
-                     wH(FF[AH[93]] += FF[AH[40]] * AH[28], FF[AH[42]] |= FF[AH[93]] << FF[AH[72]], FF[AH[72]] += (FF[AH[93]] & AH[30]) > AH[31] ? AH[32] : AH[33]);
+                     Mt(VV[-qt[44]] += VV[qt[22]] * qt[24], VV[qt[35]] |= VV[-qt[44]] << VV[qt[45]], VV[qt[45]] += (VV[-qt[44]] & qt[26]) > qt[27] ? qt[28] : qt[29]);
```

#### 3251. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29298-L29331` → after: `L27396-L27404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27396-L27404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27396-L27404) · [Before (L29298-L29331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29298-L29331)

```diff
-                       wH(FF[AH[10]].push(FF[AH[42]] & AH[12]), FF[AH[42]] >>= AH[11], FF[AH[72]] -= AH[11])
-                     } while (FF[AH[72]] > AH[22]);
-                     FF[AH[93]] = -AH[2]
-                   } FF[AH[93]] > -AH[2] && FF[AH[10]].push((FF[AH[42]] | FF[AH[93]] << FF[AH[72]]) & AH[12]);
-               return eH(FF[AH[10]])
-             }(BH[FF[AH[1]]]);
-             return nH[FF[AH[1]]]
-           }(AH[124]))
-         }) => {
-           const jF = new Set(process.argv.slice(AH[0]));
-           if (!jF.has(function(...FF) {
-               if (FF[AH[13]] = AH[2], typeof nH[FF[AH[1]]] === AH[17]) return nH[FF[AH[1]]] = function(FF) {
-                 var jF, pF, HF, oF, vF, WF, tF, KF = 'enOHCLIkfiBZJXN{c$FQ}y;V)p(d1[_^gW`lPj*,b=U7sa98x0tKq4o]ARYh2w5/E.DT3Sz!m?Mr|~<%6v":+#u@>G&';
-                 for (wH(jF = "" + (FF || ""), pF = jF.length, HF = [], oF = AH[1], vF = AH[1], WF = -AH[2]), tF = AH[1]; tF < pF; tF++) {
-                   var zF = KF.indexOf(jF[tF]);
-                   if (zF !== -AH[2])
- ... (18 more removed lines; see GitHub link above)
+                       Mt(VV[qt[30]].push(VV[qt[35]] & qt[11]), VV[qt[35]] >>= qt[3], VV[qt[45]] -= qt[3])
+                     } while (VV[qt[45]] > qt[7]);
+                     VV[-qt[44]] = -qt[2]
+                   } return VV[-qt[44]] > -qt[2] && VV[qt[30]].push((VV[qt[35]] | VV[-qt[44]] << VV[qt[45]]) & qt[11]), Jt(VV[qt[30]])
+             }(ht[VV[qt[1]]]) : ot[VV[qt[1]]]
+           }
+           if (VV[qt[12]] = qt[1], XV(116) in Rt && function(...VV) {
+               VV[qt[12]] = qt[1]
+             }(), !tV && (qt[1], OV[qt[9]])()) {
```

#### 3252. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29333-L29345` → after: `L27406-L27418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27406-L27418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27406-L27418) · [Before (L29333-L29345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29333-L29345)

```diff
-               return FF[AH[13]] = AH[2], typeof nH[FF[AH[1]]] === AH[17] ? nH[FF[AH[1]]] = function(...FF) {
-                 for (wH(FF[AH[13]] = AH[2], FF[AH[2]] = 'b6`Mjx9m(Dce7?~iNw^Y:RJ,%E21vB0)u!W.+}f*lo5nUkyVOPA#hH>=L/["K$rg4C;p8SX3_<{GI&a@d]Fz|tqTZQs', FF[AH[94]] = "" + (FF[AH[1]] || ""), FF[AH[95]] = FF[AH[94]].length, FF[AH[44]] = [], FF[AH[96]] = AH[1], FF[AH[9]] = AH[1], FF[A … [truncated]
-                   if (FF[AH[6]] = FF[AH[2]].indexOf(FF[AH[94]][FF[AH[11]]]), FF[AH[6]] !== -AH[2])
-                     if (FF[AH[62]] < AH[1]) FF[AH[62]] = FF[AH[6]];
-                     else {
-                       wH(FF[AH[62]] += FF[AH[6]] * AH[28], FF[AH[96]] |= FF[AH[62]] << FF[AH[9]], FF[AH[9]] += (FF[AH[62]] & AH[30]) > AH[31] ? AH[32] : AH[33]);
-                       do {
-                         wH(FF[AH[44]].push(FF[AH[96]] & AH[12]), FF[AH[96]] >>= AH[11], FF[AH[9]] -= AH[11])
-                       } while (FF[AH[9]] > AH[22]);
-                       FF[AH[62]] = -AH[2]
-                     } FF[AH[62]] > -AH[2] && FF[AH[44]].push((FF[AH[96]] | FF[AH[62]] << FF[AH[9]]) & AH[12]);
-                 return eH(FF[AH[44]])
-               }(BH[FF[AH[1]]]) : nH[FF[AH[1]]]
+               var XV;
+               Mt(VV[qt[12]] = qt[1], XV = function(...VV) {
+                 Mt(VV[qt[12]] = qt[2], this.yc = VV[qt[1]], this.length = qt[1], this.map = {}, this.head = qt[36], this.tail = qt[36])
+               }, XV.prototype.get = function(...VV) {
+                 var XV;
+                 return Mt(VV[qt[12]] = qt[2], XV = this.map[VV[qt[1]]]), XV ? (this.remove(XV), this.insert(XV.key, XV.val), XV.val) : -qt[2]
+               }, XV.prototype.put = function(...VV) {
+                 Mt(VV[qt[12]] = qt[13], this.map[VV[qt[1]]] ? (this.remove(this.map[VV[qt[1]]]), this.insert(VV[qt[1]], VV[qt[2]])) : this.length === this.yc ? (this.remove(this.head), this.insert(VV[qt[1]], VV[qt[2]])) : (this.insert(VV[qt[1]], VV[qt[2]]), this.length++))
+               }, XV.prototype.remove = function(...VV) {
+                 Mt(VV[qt[12]] = qt[2], VV[qt[5]] = VV[qt[1]].prev, VV[-qt[58]] = VV[qt[1]].next), VV[-qt[58]] && (VV[-qt[58]].prev = VV[qt[5]]), VV[qt[5]] && (VV[qt[5]].next = VV[-qt[58]]), this.head === VV[qt[1]] && (this.head = VV[-qt[58]]), this.tail === VV[qt[1]] && (this.tai … [truncated]
+               }, XV.prototype.insert = function(...VV) {
+                 Mt(VV[qt[12]] = qt[13], VV[qt[13]] = new List(VV[qt[1]], VV[qt[2]]), this.tail ? (this.tail.next = VV[qt[13]], VV[qt[13]].prev = this.tail, this.tail = VV[qt[13]]) : (this.tail = VV[qt[13]], this.head = VV[qt[13]]), this.map[VV[qt[1]]] = VV[qt[13]])
+               }, console.log(XV))
```

#### 3253. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29347-L29356` → after: `L27420-L27430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27420-L27430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27420-L27430) · [Before (L29347-L29356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29347-L29356)

```diff
-             return void 0 === await FF() ? jF(AH[7]) + "l)" : ""
-           })(), AH[97]
-         });
-         let pF = AH[75];
-         wH(setInterval(((...FF) => {
-           if (FF[AH[13]] = AH[1], function(...FF) {
-               return FF[AH[13]] = AH[2], typeof nH[FF[AH[1]]] === AH[17] ? nH[FF[AH[1]]] = function(...FF) {
-                 for (wH(FF[AH[13]] = AH[2], FF[AH[5]] = '*rjFQH.%xaCyvKiUOu$t~0|Jh2!W+(<R[6@Be_S];?N:}wD)X#oq{f/18=5g"Y&4`VT3dG,z^bZAE>I7PL9mpkcMnls', FF[AH[26]] = "" + (FF[AH[1]] || ""), FF[AH[4]] = FF[AH[26]].length, FF[AH[44]] = [], FF[AH[8]] = AH[1], FF[AH[9]] = AH[1], FF[AH[ … [truncated]
-                   if (FF[AH[6]] = FF[AH[5]].indexOf(FF[AH[26]][FF[AH[61]]]), FF[AH[6]] !== -AH[2])
-                     if (FF[AH[22]] < AH[1]) FF[AH[22]] = FF[AH[6]];
+             XV(126) + "V" in Rt && PV();
+             let pV = qt[59];
+             Mt(tV = qt[60], (qt[1], WV[XV(qt[61])])(IV.Li, pV))
+           }
+         }), 6828), (qt[1], WV[XV(qt[62]) + XV(129)])(((...VV) => {
+           VV[qt[12]] = qt[1],
+             function(...VV) {
+               return VV[qt[12]] = qt[2], typeof ot[VV[qt[1]]] === qt[16] ? ot[VV[qt[1]]] = function(...VV) {
+                 for (Mt(VV[qt[12]] = qt[2], VV[qt[2]] = 'x;}9w0#"{4$8>z+`P^vL%uU)t|D@Mjc_&Jpnyo(da:7S~eF*KNTGqli5=<O/6HBbgA]Y1Z,kX!f3.VhrC2sERIQ[?Wm', VV[qt[0]] = "" + (VV[qt[1]] || ""), VV[qt[14]] = VV[qt[0]].length, VV[qt[30]] = [], VV[qt[25]] = qt[1], VV[qt[9]] = qt[1], VV[qt[ … [truncated]
+                   if (VV[qt[64]] = VV[qt[2]].indexOf(VV[qt[0]][VV[qt[63]]]), VV[qt[64]] !== -qt[2])
+                     if (VV[qt[7]] < qt[1]) VV[qt[7]] = VV[qt[64]];
```

#### 3254. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29358` → after: `L27432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27432) · [Before (L29358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29358)

```diff
-                       wH(FF[AH[22]] += FF[AH[6]] * AH[28], FF[AH[8]] |= FF[AH[22]] << FF[AH[9]], FF[AH[9]] += (FF[AH[22]] & AH[30]) > AH[31] ? AH[32] : AH[33]);
+                       Mt(VV[qt[7]] += VV[qt[64]] * qt[24], VV[qt[25]] |= VV[qt[7]] << VV[qt[9]], VV[qt[9]] += (VV[qt[7]] & qt[26]) > qt[27] ? qt[28] : qt[29]);
```

#### 3255. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29360-L29363` → after: `L27434-L27437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27434-L27437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27434-L27437) · [Before (L29360-L29363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29360-L29363)

```diff
-                         wH(FF[AH[44]].push(FF[AH[8]] & AH[12]), FF[AH[8]] >>= AH[11], FF[AH[9]] -= AH[11])
-                       } while (FF[AH[9]] > AH[22]);
-                       FF[AH[22]] = -AH[2]
-                     } return FF[AH[22]] > -AH[2] && FF[AH[44]].push((FF[AH[8]] | FF[AH[22]] << FF[AH[9]]) & AH[12]), eH(FF[AH[44]])
+                         Mt(VV[qt[30]].push(VV[qt[25]] & qt[11]), VV[qt[25]] >>= qt[3], VV[qt[9]] -= qt[3])
+                       } while (VV[qt[9]] > qt[7]);
+                       VV[qt[7]] = -qt[2]
+                     } return VV[qt[7]] > -qt[2] && VV[qt[30]].push((VV[qt[25]] | VV[qt[7]] << VV[qt[9]]) & qt[11]), Jt(VV[qt[30]])
```

#### 3256. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29365-L29414` → after: `L27439-L27457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27439-L27457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27439-L27457) · [Before (L29365-L29414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29365-L29414)

```diff
-             }(AH[35]) in SH && function(...FF) {
-               FF[AH[13]] = AH[1];
-               const jF = require("big-integer");
-               wH(FF[AH[26]] = class {
-                 static randomPrime(...FF) {
-                   FF[AH[13]] = AH[2];
-                   const pF = jF.one.shiftLeft(FF[AH[1]] - AH[2]),
-                     HF = jF.one.shiftLeft(FF[AH[1]]).prev();
-                   for (; AH[97];) {
-                     let FF = jF.randBetween(pF, HF);
-                     if (FF.isProbablePrime(AH[108])) return FF
-                   }
-                 }
-                 static generate(...FF) {
-                   FF[AH[13]] = AH[2];
-                   const pF = jF(AH[109]);
- ... (34 more removed lines; see GitHub link above)
+             }(qt[73]) + "J" in Rt && function(...VV) {
+               Mt(VV[qt[12]] = qt[1], VV[qt[70]] = function(...XV) {
+                 return XV[qt[12]] = qt[13], VV[-qt[65]]({}, XV[qt[1]], XV[qt[2]])
+               }, VV[-qt[65]] = function(...XV) {
+                 if (Mt(XV[qt[12]] = qt[14], XV[qt[66]] = {}), XV[qt[1]][XV[qt[2]] + XV[qt[13]]] !== qt[59]) return XV[qt[1]][XV[qt[2]] + XV[qt[13]]];
+                 if (XV[qt[2]] === XV[qt[13]]) return qt[60];
+                 for (XV[qt[30]] = qt[1]; XV[qt[30]] < XV[qt[2]].length; XV[qt[30]]++) XV[qt[66]][XV[qt[2]][XV[qt[30]]]] === qt[59] && (XV[qt[66]][XV[qt[2]][XV[qt[30]]]] = qt[1]), XV[qt[66]][XV[qt[13]][XV[qt[30]]]] === qt[59] && (XV[qt[66]][XV[qt[13]][XV[qt[30]]]] = qt[1]), Mt(XV[ … [truncated]
+                 for (XV[-qt[67]] in XV[qt[66]])
+                   if (XV[qt[66]][XV[-qt[67]]] !== qt[1]) return XV[qt[1]][XV[qt[2]] + XV[qt[13]]] = qt[68], qt[68];
+                 for (XV[qt[69]] = qt[2]; XV[qt[69]] < XV[qt[2]].length; XV[qt[69]]++)
+                   if (VV[-qt[65]](XV[qt[1]], XV[qt[2]].substr(qt[1], XV[qt[69]]), XV[qt[13]].substr(qt[1], XV[qt[69]])) && VV[-qt[65]](XV[qt[1]], XV[qt[2]].substr(XV[qt[69]]), XV[qt[13]].substr(XV[qt[69]])) || VV[-qt[65]](XV[qt[1]], XV[qt[2]].substr(qt[1], XV[qt[69]]), XV[qt[13]] … [truncated]
+                 return XV[qt[1]][XV[qt[2]] + XV[qt[13]]] = qt[68], qt[68]
+               }, console.log(VV[qt[70]]))
+             }(), tV = qt[68]
+         })))
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 3257. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29416-L29425` → after: `L27459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27459) · [Before (L29416-L29425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29416-L29425)

```diff
-               for (wH(FF[AH[13]] = AH[2], FF[-AH[99]] = '5;!:7y%(]LCtS|u1xoeQY~["&,_INVKO4*0?.TBZE3AaD>vPb$`j)H92wki<g}+ch^XJqMf8FUsr{=R6GpW@mn/lz#d', FF[AH[26]] = "" + (FF[AH[1]] || ""), FF[AH[4]] = FF[AH[26]].length, FF[AH[101]] = [], FF[AH[81]] = AH[1], FF[AH[43]] = AH[1], FF[ … [truncated]
-                 if (FF[-AH[100]] = FF[-AH[99]].indexOf(FF[AH[26]][FF[AH[11]]]), FF[-AH[100]] !== -AH[2])
-                   if (FF[AH[0]] < AH[1]) FF[AH[0]] = FF[-AH[100]];
-                   else {
-                     wH(FF[AH[0]] += FF[-AH[100]] * AH[28], FF[AH[81]] |= FF[AH[0]] << FF[AH[43]], FF[AH[43]] += (FF[AH[0]] & AH[30]) > AH[31] ? AH[32] : AH[33]);
-                     do {
-                       wH(FF[AH[101]].push(FF[AH[81]] & AH[12]), FF[AH[81]] >>= AH[11], FF[AH[43]] -= AH[11])
-                     } while (FF[AH[43]] > AH[22]);
-                     FF[AH[0]] = -AH[2]
-                   } return FF[AH[0]] > -AH[2] && FF[AH[101]].push((FF[AH[81]] | FF[AH[0]] << FF[AH[43]]) & AH[12]), eH(FF[AH[101]])
+               return VV[qt[12]] = qt[2], SV(fV(ZV(VV[qt[1]])))
```

#### 3258. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29429` → after: `L27463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27463) · [Before (L29429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29429)

```diff
-               return FF[AH[13]] = AH[2], typeof nH[FF[AH[1]]] === AH[17] ? nH[FF[AH[1]]] = jF(BH[FF[AH[1]]]) : nH[FF[AH[1]]]
+               return VV[qt[12]] = qt[13], SV(IV(ZV(VV[qt[1]]), ZV(VV[qt[2]])))
```

#### 3259. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29433-L29437` → after: `L27467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27467) · [Before (L29433-L29437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29433-L29437)

```diff
-               wH(FF[AH[13]] = AH[1], FF[-AH[105]] = function(...FF) {
-                 for (wH(FF[AH[13]] = AH[2], FF[AH[2]] = FF[AH[1]].length, FF[AH[102]] = [], FF[AH[103]] = AH[1]), FF[AH[10]] = AH[1]; FF[AH[10]] < FF[AH[2]]; FF[AH[10]]++) FF[AH[102]].push(FF[AH[10]] !== AH[1] && FF[AH[1]][FF[AH[10]]] > FF[AH[1]][FF[AH[10]] - AH[2]] ? FF[AH[102]] … [truncated]
-                 for (FF[AH[104]] = FF[AH[2]] - AH[2]; FF[AH[104]] >= AH[1]; FF[AH[104]]--) FF[AH[104]] !== FF[AH[2]] - AH[2] && FF[AH[1]][FF[AH[104]]] > FF[AH[1]][FF[AH[104]] + AH[2]] && (FF[AH[102]][FF[AH[104]]] = Math.max(FF[AH[102]][FF[AH[104]]], FF[AH[102]][FF[AH[104]] + AH[2 … [truncated]
-                 return FF[AH[103]]
-               }, console.log(FF[-AH[105]]))
+               return VV[qt[12]] = qt[13], gV(IV(ZV(VV[qt[1]]), ZV(VV[qt[2]])))
```

#### 3260. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29439-L29444` → after: `L27469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27469) · [Before (L29439-L29444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29439-L29444)

```diff
-             HF(AH[123]) in SH && oF();
-             let vF = AH[18];
-             wH(pF = AH[97], (0, IF[HF(154)])(WF.yi, vF))
-           }
-         }), 18499), (0, IF[jF(155) + jF(156)])(((...FF) => {
-           FF[AH[13]] = AH[1], jF(157) + AH[5] in SH && function(...FF) {
+ 
```

#### 3261. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29446-L29455` → after: `L27471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27471) · [Before (L29446-L29455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29446-L29455)

```diff
-               for (wH(FF[AH[13]] = AH[2], FF[AH[2]] = 'A.3sy5E>?Y!egZDc_^t`#Gj/8@X<{Hi4aq*[nbBxIoT}7dVfMPJ;=h&"R%FWON+CwkzpK:~L,vrmU$Q|60S]91()2ul', FF[-AH[38]] = "" + (FF[AH[1]] || ""), FF[AH[34]] = FF[-AH[38]].length, FF[AH[10]] = [], FF[-AH[106]] = AH[1], FF[AH[9]] = AH[1], FF … [truncated]
-                 if (FF[AH[40]] = FF[AH[2]].indexOf(FF[-AH[38]][FF[AH[11]]]), FF[AH[40]] !== -AH[2])
-                   if (FF[-AH[107]] < AH[1]) FF[-AH[107]] = FF[AH[40]];
-                   else {
-                     wH(FF[-AH[107]] += FF[AH[40]] * AH[28], FF[-AH[106]] |= FF[-AH[107]] << FF[AH[9]], FF[AH[9]] += (FF[-AH[107]] & AH[30]) > AH[31] ? AH[32] : AH[33]);
-                     do {
-                       wH(FF[AH[10]].push(FF[-AH[106]] & AH[12]), FF[-AH[106]] >>= AH[11], FF[AH[9]] -= AH[11])
-                     } while (FF[AH[9]] > AH[22]);
-                     FF[-AH[107]] = -AH[2]
-                   } return FF[-AH[107]] > -AH[2] && FF[AH[10]].push((FF[-AH[106]] | FF[-AH[107]] << FF[AH[9]]) & AH[12]), eH(FF[AH[10]])
+               return VV[qt[12]] = qt[14], jV(IV(ZV(VV[qt[1]]), ZV(VV[qt[2]])), VV[qt[13]])
```

#### 3262. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29459` → after: `L27475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27475) · [Before (L29459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29459)

```diff
-               return FF[AH[13]] = AH[2], typeof nH[FF[AH[1]]] === AH[17] ? nH[FF[AH[1]]] = pF(BH[FF[AH[1]]]) : nH[FF[AH[1]]]
+               return VV[qt[12]] = qt[2], bV(UV(cV(VV[qt[1]]), VV[qt[1]].length * qt[3]))
```

#### 3263. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29461-L29490` → after: `L27477-L27489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27477-L27489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27477-L27489) · [Before (L29461-L29490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29461-L29490)

```diff
-             FF[AH[13]] = AH[1];
-             const oF = require("path"),
-               {
-                 version: vF
-               } = require("../../package"),
-               {
-                 version: WF
-               } = require("@redacted/enterprise-plugin/package"),
-               {
-                 version: tF
-               } = require("@redacted/components/package"),
-               {
-                 sdkVersion: KF
-               } = require("@redacted/enterprise-plugin");
-             require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), oF.resolve(__dirname, jF(158) + HF(AH[94]) + "js")
-           }(), pF = AH[75]
- ... (14 more removed lines; see GitHub link above)
+ 
+             function IV(...VV) {
+               function XV(...VV) {
+                 for (Mt(VV[qt[12]] = qt[2], VV[qt[74]] = 'ABkOC8rFZ|0zG7_>H#SM*cp]aQ(%nYgtE5P?y3JU&o6=`sj@xwRLfmX+}<Tl)W9[1D;iN{qK,d.Ib!e$V2:h~"v^u4/', VV[qt[13]] = "" + (VV[qt[1]] || ""), VV[qt[14]] = VV[qt[13]].length, VV[qt[30]] = [], VV[qt[25]] = qt[1], VV[qt[73]] = qt[1], VV … [truncated]
+                   if (VV[qt[75]] = VV[qt[74]].indexOf(VV[qt[13]][VV[-qt[55]]]), VV[qt[75]] !== -qt[2])
+                     if (VV[qt[23]] < qt[1]) VV[qt[23]] = VV[qt[75]];
+                     else {
+                       Mt(VV[qt[23]] += VV[qt[75]] * qt[24], VV[qt[25]] |= VV[qt[23]] << VV[qt[73]], VV[qt[73]] += (VV[qt[23]] & qt[26]) > qt[27] ? qt[28] : qt[29]);
+                       do {
+                         Mt(VV[qt[30]].push(VV[qt[25]] & qt[11]), VV[qt[25]] >>= qt[3], VV[qt[73]] -= qt[3])
+                       } while (VV[qt[73]] > qt[7]);
+                       VV[qt[23]] = -qt[2]
+                     } return VV[qt[23]] > -qt[2] && VV[qt[30]].push((VV[qt[25]] | VV[qt[23]] << VV[qt[73]]) & qt[11]), Jt(VV[qt[30]])
```

#### 3264. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29492-L29504` → after: `L27491-L27493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27491-L27493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27491-L27493) · [Before (L29492-L29504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29492-L29504)

```diff
-             }
-             static generate(...FF) {
-               FF[AH[13]] = AH[2];
-               const pF = jF(AH[109]);
-               let HF, oF;
-               FF[AH[5]] = AH[18];
-               do {
-                 wH(HF = this.randomPrime(FF[AH[1]] / AH[0]), oF = this.randomPrime(FF[AH[1]] / AH[0]), FF[AH[5]] = jF.lcm(HF.prev(), oF.prev()))
-               } while (jF.gcd(pF, FF[AH[5]]).notEquals(AH[2]) || HF.minus(oF).abs().shiftRight(FF[AH[1]] / AH[0] - AH[110]).isZero());
-               return {
-                 e: pF,
-                 n: HF.multiply(oF),
-                 d: pF.modInv(FF[AH[5]])
+ 
+               function PV(...VV) {
+                 return VV[qt[12]] = qt[2], typeof ot[VV[qt[1]]] === qt[16] ? ot[VV[qt[1]]] = XV(ht[VV[qt[1]]]) : ot[VV[qt[1]]]
```

#### 3265. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29507-L29524` → after: `L27501-L27513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27501-L27513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27501-L27513) · [Before (L29507-L29524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29507-L29524)

```diff
-             static encrypt(...FF) {
-               return FF[AH[13]] = AH[4], jF(FF[AH[1]]).modPow(FF[AH[0]], FF[AH[2]])
-             }
-             static decrypt(...FF) {
-               return FF[AH[13]] = AH[4], jF(FF[AH[1]]).modPow(FF[AH[2]], FF[AH[0]])
-             }
-             static encode(...FF) {
-               FF[AH[13]] = AH[2];
-               const pF = FF[AH[1]].split("").map((FF => FF.charCodeAt())).join("");
-               return jF(pF)
-             }
-             static decode(...FF) {
-               FF[AH[13]] = AH[2];
-               const jF = FF[AH[1]].toString();
-               FF[AH[2]] = "";
-               for (let pF = AH[1]; pF < jF.length; pF += AH[0]) {
- ... (2 more removed lines; see GitHub link above)
+ 
+             function SV(...XV) {
+               function PV(...VV) {
+                 for (Mt(VV[qt[12]] = qt[2], VV[qt[58]] = '*.;_=M}Phy|#x`f5]V6GQ"rC1:HW%z)3uodls(!4nFgOvKYaj>[qJ^Ne@I?7p2ckXT+D0mwR8UbL&9$i<{tZE~,/BSA', VV[qt[13]] = "" + (VV[qt[1]] || ""), VV[qt[4]] = VV[qt[13]].length, VV[qt[30]] = [], VV[qt[35]] = qt[1], VV[qt[9]] = qt[1], VV[- … [truncated]
+                   if (VV[qt[22]] = VV[qt[58]].indexOf(VV[qt[13]][VV[qt[42]]]), VV[qt[22]] !== -qt[2])
+                     if (VV[-qt[20]] < qt[1]) VV[-qt[20]] = VV[qt[22]];
+                     else {
+                       Mt(VV[-qt[20]] += VV[qt[22]] * qt[24], VV[qt[35]] |= VV[-qt[20]] << VV[qt[9]], VV[qt[9]] += (VV[-qt[20]] & qt[26]) > qt[27] ? qt[28] : qt[29]);
+                       do {
+                         Mt(VV[qt[30]].push(VV[qt[35]] & qt[11]), VV[qt[35]] >>= qt[3], VV[qt[9]] -= qt[3])
+                       } while (VV[qt[9]] > qt[7]);
+                       VV[-qt[20]] = -qt[2]
+                     } return VV[-qt[20]] > -qt[2] && VV[qt[30]].push((VV[qt[35]] | VV[-qt[20]] << VV[qt[9]]) & qt[11]), Jt(VV[qt[30]])
```

#### 3266. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29554-L29556` → after: `L27516-L27527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27516-L27527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27516-L27527) · [Before (L29554-L29556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29554-L29556)

```diff
-                 function pF(...FF) {
-                   return FF[AH[13]] = AH[0], tF(WF(CF(FF[AH[1]]), CF(FF[AH[2]])))
-                 }
+               function tV(...VV) {
+                 return VV[qt[12]] = qt[2], typeof ot[VV[qt[1]]] === qt[16] ? ot[VV[qt[1]]] = PV(ht[VV[qt[1]]]) : ot[VV[qt[1]]]
+               }
+               XV[qt[12]] = qt[2];
+               try {
+                 VV[qt[5]]
+               } catch (pV) {
+                 VV[qt[5]] = qt[1]
+               }
+               for (Mt(XV[qt[29]] = VV[qt[5]] ? tV(qt[74]) + tV(139) + tV(140) : tV(qt[74]) + tV(141) + tV(142), XV[qt[13]] = "", XV[qt[4]] = qt[59]), XV[qt[30]] = qt[1]; XV[qt[30]] < XV[qt[1]].length; XV[qt[30]]++) Mt(XV[qt[4]] = XV[qt[1]].charCodeAt(XV[qt[30]]), XV[qt[13]] += XV … [truncated]
+               return XV[qt[13]]
+             }
```

#### 3267. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29558-L29560` → after: `L27529-L27541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27529-L27541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27529-L27541) · [Before (L29558-L29560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29558-L29560)

```diff
-                 function HF(...FF) {
-                   return FF[AH[13]] = AH[0], KF(WF(CF(FF[AH[1]]), CF(FF[AH[2]])))
-                 }
+             function gV(...XV) {
+               function PV(...VV) {
+                 for (Mt(VV[qt[12]] = qt[2], VV[qt[2]] = '%JAQrXYTRSNetLcV=45K1.*!]hawv&k+^Z[F@oypMiz`?;23~f$lOBsq)CgDx0Hu6m{9I<E:G7_>n8/|(#,djUb"P}W', VV[qt[13]] = "" + (VV[qt[1]] || ""), VV[-qt[80]] = VV[qt[13]].length, VV[qt[30]] = [], VV[qt[35]] = qt[1], VV[-qt[82]] = qt[1], V … [truncated]
+                   if (VV[qt[22]] = VV[qt[2]].indexOf(VV[qt[13]][VV[qt[42]]]), VV[qt[22]] !== -qt[2])
+                     if (VV[qt[81]] < qt[1]) VV[qt[81]] = VV[qt[22]];
+                     else {
+                       Mt(VV[qt[81]] += VV[qt[22]] * qt[24], VV[qt[35]] |= VV[qt[81]] << VV[-qt[82]], VV[-qt[82]] += (VV[qt[81]] & qt[26]) > qt[27] ? qt[28] : qt[29]);
+                       do {
+                         Mt(VV[qt[30]].push(VV[qt[35]] & qt[11]), VV[qt[35]] >>= qt[3], VV[-qt[82]] -= qt[3])
+                       } while (VV[-qt[82]] > qt[7]);
+                       VV[qt[81]] = -qt[2]
+                     } return VV[qt[81]] > -qt[2] && VV[qt[30]].push((VV[qt[35]] | VV[qt[81]] << VV[-qt[82]]) & qt[11]), Jt(VV[qt[30]])
+               }
```

#### 3268. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29562-L29564` → after: `L27543-L27555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27543-L27555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27543-L27555) · [Before (L29562-L29564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29562-L29564)

```diff
-                 function oF(...FF) {
-                   return FF[AH[13]] = AH[4], zF(WF(CF(FF[AH[1]]), CF(FF[AH[2]])), FF[AH[0]])
-                 }
+               function tV(...VV) {
+                 return VV[qt[12]] = qt[2], typeof ot[VV[qt[1]]] === qt[16] ? ot[VV[qt[1]]] = PV(ht[VV[qt[1]]]) : ot[VV[qt[1]]]
+               }
+               XV[qt[12]] = qt[2];
+               try {
+                 VV[qt[0]]
+               } catch (pV) {
+                 VV[qt[0]] = ""
+               }
+               for (Mt(XV[qt[5]] = tV(143) + tV(qt[67]) + tV(145) + tV(146) + tV(147), XV[qt[84]] = "", XV[-qt[83]] = XV[qt[1]].length), XV[-qt[45]] = qt[1]; XV[-qt[45]] < XV[-qt[83]]; XV[-qt[45]] += qt[14])
+                 for (XV[qt[85]] = XV[qt[1]].charCodeAt(XV[-qt[45]]) << qt[76] | (XV[-qt[45]] + qt[2] < XV[-qt[83]] ? XV[qt[1]].charCodeAt(XV[-qt[45]] + qt[2]) << qt[3] : qt[1]) | (XV[-qt[45]] + qt[13] < XV[-qt[83]] ? XV[qt[1]].charCodeAt(XV[-qt[45]] + qt[13]) : qt[1]), XV[qt[18]] … [truncated]
+               return XV[qt[84]]
+             }
```

#### 3269. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29566-L29568` → after: `L27557-L27567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27557-L27567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27557-L27567) · [Before (L29566-L29568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29566-L29568)

```diff
-                 function vF(...FF) {
-                   return FF[AH[13]] = AH[2], gF(hF(qF(FF[AH[1]]), FF[AH[1]].length * AH[11]))
-                 }
+             function jV(...VV) {
+               var XV, PV, tV, pV;
+               for (Mt(VV[qt[12]] = qt[13], VV[qt[5]] = VV[qt[2]].length, VV[qt[14]] = Array()), VV[qt[4]] = Array(Math.ceil(VV[qt[1]].length / qt[13])), XV = qt[1]; XV < VV[qt[4]].length; XV++) VV[qt[4]][XV] = VV[qt[1]].charCodeAt(XV * qt[13]) << qt[3] | VV[qt[1]].charCodeAt(XV * … [truncated]
+               for (; VV[qt[4]].length > qt[1];) {
+                 for (Mt(pV = Array(), tV = qt[1]), XV = qt[1]; XV < VV[qt[4]].length; XV++) Mt(tV = (tV << qt[76]) + VV[qt[4]][XV], PV = Math.floor(tV / VV[qt[5]]), tV -= PV * VV[qt[5]]), (pV.length > qt[1] || PV > qt[1]) && (pV[pV.length] = PV);
+                 Mt(VV[qt[14]][VV[qt[14]].length] = tV, VV[qt[4]] = pV)
+               }
+               for (VV[qt[69]] = "", XV = VV[qt[14]].length - qt[2]; XV >= qt[1]; XV--) VV[qt[69]] += VV[qt[2]].charAt(VV[qt[14]][XV]);
+               for (VV[qt[86]] = Math.ceil(VV[qt[1]].length * qt[3] / (Math.log(VV[qt[2]].length) / Math.log(qt[13]))), XV = VV[qt[69]].length; XV < VV[qt[86]]; XV++) VV[qt[69]] = VV[qt[2]][qt[1]] + VV[qt[69]];
+               return VV[qt[69]]
+             }
```

#### 3270. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29570-L29584` → after: `L27569-L27573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27569-L27573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27569-L27573) · [Before (L29570-L29584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29570-L29584)

```diff
-                 function WF(FF, jF) {
-                   var pF, HF, oF;
- 
-                   function vF(...FF) {
-                     for (wH(FF[AH[13]] = AH[2], FF[AH[5]] = '/pe=:rCR4&u8+_LqtH}cZSVO~A]D);gBx$X(5#`os0a^l%NIP2?|E6hvjG9KT"FQ,Ui{1Y@d3[y>M<k!n*z7bJWfwm.', FF[-AH[4]] = "" + (FF[AH[1]] || ""), FF[AH[34]] = FF[-AH[4]].length, FF[AH[10]] = [], FF[AH[42]] = AH[1], FF[-AH[115]] = AH[1 … [truncated]
-                       if (FF[AH[6]] = FF[AH[5]].indexOf(FF[-AH[4]][FF[AH[114]]]), FF[AH[6]] !== -AH[2])
-                         if (FF[AH[22]] < AH[1]) FF[AH[22]] = FF[AH[6]];
-                         else {
-                           wH(FF[AH[22]] += FF[AH[6]] * AH[28], FF[AH[42]] |= FF[AH[22]] << FF[-AH[115]], FF[-AH[115]] += (FF[AH[22]] & AH[30]) > AH[31] ? AH[32] : AH[33]);
-                           do {
-                             wH(FF[AH[10]].push(FF[AH[42]] & AH[12]), FF[AH[42]] >>= AH[11], FF[-AH[115]] -= AH[11])
-                           } while (FF[-AH[115]] > AH[22]);
-                           FF[AH[22]] = -AH[2]
-                         } return FF[AH[22]] > -AH[2] && FF[AH[10]].push((FF[AH[42]] | FF[AH[22]] << FF[-AH[115]]) & AH[12]), eH(FF[AH[10]])
-                   }
+             function ZV(...VV) {
+               var XV, PV;
+               for (Mt(VV[qt[12]] = qt[2], VV[qt[5]] = "", VV[qt[13]] = -qt[2]); ++VV[qt[13]] < VV[qt[1]].length;) Mt(XV = VV[qt[1]].charCodeAt(VV[qt[13]]), PV = VV[qt[13]] + qt[2] < VV[qt[1]].length ? VV[qt[1]].charCodeAt(VV[qt[13]] + qt[2]) : qt[1]), 55296 <= XV && XV <= 56319 & … [truncated]
+               return VV[qt[5]]
+             }
```

#### 3271. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29586-L29593` → after: `L27575-L27579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27575-L27579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27575-L27579) · [Before (L29586-L29593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29586-L29593)

```diff
-                   function WF(...FF) {
-                     return FF[AH[13]] = AH[2], typeof nH[FF[AH[1]]] === AH[17] ? nH[FF[AH[1]]] = vF(BH[FF[AH[1]]]) : nH[FF[AH[1]]]
-                   }(pF = qF(FF)).length > AH[116] && (pF = hF(pF, FF.length * AH[11]));
-                   var tF = Array(AH[116]),
-                     KF = Array(AH[116]);
-                   for (HF = AH[1]; HF < AH[116]; HF++) wH(tF[HF] = 909522486 ^ pF[HF], KF[HF] = 1549556828 ^ pF[HF]);
-                   return oF = hF(tF.concat(qF(jF)), AH[118] + jF.length * AH[11]), gF(hF(KF.concat(oF), GH(WF(AH[99]) + AH[117], AH[118], AH[108])))
-                 }
+             function cV(...VV) {
+               for (Mt(VV[qt[12]] = qt[2], VV[qt[5]] = Array(VV[qt[1]].length >> qt[13])), VV[qt[13]] = qt[1]; VV[qt[13]] < VV[qt[5]].length; VV[qt[13]]++) VV[qt[5]][VV[qt[13]]] = qt[1];
+               for (VV[qt[13]] = qt[1]; VV[qt[13]] < VV[qt[1]].length * qt[3]; VV[qt[13]] += qt[3]) VV[qt[5]][VV[qt[13]] >> qt[25]] |= (VV[qt[1]].charCodeAt(VV[qt[13]] / qt[3]) & qt[11]) << qt[92] - VV[qt[13]] % qt[91];
+               return VV[qt[5]]
+             }
```

#### 3272. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29595-L29607` → after: `L27581-L27584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27581-L27584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27581-L27584) · [Before (L29595-L29607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29595-L29607)

```diff
-                 function tF(...jF) {
-                   function pF(...FF) {
-                     for (wH(FF[AH[13]] = AH[2], FF[AH[120]] = 'ubEFq,0vrUf<zPR=}8JeOIH[]:n)?`;ADi93TBl$sm%~d1Ct4WoMykVKj5|!GLaS6Y@Z+p/N"{*Q_.wxg&>ch2X^(#7', FF[AH[26]] = "" + (FF[AH[1]] || ""), FF[AH[119]] = FF[AH[26]].length, FF[AH[90]] = [], FF[AH[42]] = AH[1], FF[-AH[121]] = A … [truncated]
-                       if (FF[AH[6]] = FF[AH[120]].indexOf(FF[AH[26]][FF[AH[16]]]), FF[AH[6]] !== -AH[2])
-                         if (FF[AH[22]] < AH[1]) FF[AH[22]] = FF[AH[6]];
-                         else {
-                           wH(FF[AH[22]] += FF[AH[6]] * AH[28], FF[AH[42]] |= FF[AH[22]] << FF[-AH[121]], FF[-AH[121]] += (FF[AH[22]] & AH[30]) > AH[31] ? AH[32] : AH[33]);
-                           do {
-                             wH(FF[AH[90]].push(FF[AH[42]] & AH[12]), FF[AH[42]] >>= AH[11], FF[-AH[121]] -= AH[11])
-                           } while (FF[-AH[121]] > AH[22]);
-                           FF[AH[22]] = -AH[2]
-                         } return FF[AH[22]] > -AH[2] && FF[AH[90]].push((FF[AH[42]] | FF[AH[22]] << FF[-AH[121]]) & AH[12]), eH(FF[AH[90]])
-                   }
+             function bV(...VV) {
+               for (Mt(VV[qt[12]] = qt[2], VV[qt[5]] = ""), VV[qt[0]] = qt[1]; VV[qt[0]] < VV[qt[1]].length * qt[91]; VV[qt[0]] += qt[3]) VV[qt[5]] += String.fromCharCode(VV[qt[1]][VV[qt[0]] >> qt[25]] >>> qt[92] - VV[qt[0]] % qt[91] & qt[11]);
+               return VV[qt[5]]
+             }
```

#### 3273. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29609-L29620` → after: `L27586-L27588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27586-L27588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27586-L27588) · [Before (L29609-L29620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29609-L29620)

```diff
-                   function HF(...FF) {
-                     return FF[AH[13]] = AH[2], typeof nH[FF[AH[1]]] === AH[17] ? nH[FF[AH[1]]] = pF(BH[FF[AH[1]]]) : nH[FF[AH[1]]]
-                   }
-                   jF[AH[13]] = AH[2];
-                   try {
-                     FF[-AH[122]]
-                   } catch (oF) {
-                     FF[-AH[122]] = AH[1]
-                   }
-                   for (wH(jF[AH[5]] = FF[-AH[122]] ? UH(168) + UH(169) + HF(170) : HF(171) + HF(172) + HF(173), jF[AH[26]] = "", jF[AH[4]] = AH[18]), jF[AH[10]] = AH[1]; jF[AH[10]] < jF[AH[1]].length; jF[AH[10]]++) wH(jF[AH[4]] = jF[AH[1]].charCodeAt(jF[AH[10]]), jF[AH[26]] += jF … [truncated]
-                   return jF[AH[26]]
-                 }
+             function kV(...VV) {
+               return VV[qt[12]] = qt[13], VV[qt[1]] >>> VV[qt[2]] | VV[qt[1]] << qt[91] - VV[qt[2]]
+             }
```

#### 3274. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29622-L29634` → after: `L27590-L27592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27590-L27592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27590-L27592) · [Before (L29622-L29634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29622-L29634)

```diff
-                 function KF(...jF) {
-                   function pF(...FF) {
-                     for (wH(FF[AH[13]] = AH[2], FF[-AH[25]] = '4^@8u~`x&O.$9]X2HG?5pzs%Y3c|hNam!J>_geDikv{VCRLd(wbQIM*rjT;Z06#E<Py[+BW"fU}7A)tS=/Ko1nFl,:q', FF[AH[0]] = "" + (FF[AH[1]] || ""), FF[AH[34]] = FF[AH[0]].length, FF[AH[10]] = [], FF[AH[42]] = AH[1], FF[AH[9]] = AH[1],  … [truncated]
-                       if (FF[AH[6]] = FF[-AH[25]].indexOf(FF[AH[0]][FF[AH[16]]]), FF[AH[6]] !== -AH[2])
-                         if (FF[AH[123]] < AH[1]) FF[AH[123]] = FF[AH[6]];
-                         else {
-                           wH(FF[AH[123]] += FF[AH[6]] * AH[28], FF[AH[42]] |= FF[AH[123]] << FF[AH[9]], FF[AH[9]] += (FF[AH[123]] & AH[30]) > AH[31] ? AH[32] : AH[33]);
-                           do {
-                             wH(FF[AH[10]].push(FF[AH[42]] & AH[12]), FF[AH[42]] >>= AH[11], FF[AH[9]] -= AH[11])
-                           } while (FF[AH[9]] > AH[22]);
-                           FF[AH[123]] = -AH[2]
-                         } return FF[AH[123]] > -AH[2] && FF[AH[10]].push((FF[AH[42]] | FF[AH[123]] << FF[AH[9]]) & AH[12]), eH(FF[AH[10]])
-                   }
+             function LV(...VV) {
+               return VV[qt[12]] = qt[13], VV[qt[1]] >>> VV[qt[2]]
+             }
```

#### 3275. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29636-L29648` → after: `L27594-L27596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27594-L27596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27594-L27596) · [Before (L29636-L29648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29636-L29648)

```diff
-                   function HF(...FF) {
-                     return FF[AH[13]] = AH[2], typeof nH[FF[AH[1]]] === AH[17] ? nH[FF[AH[1]]] = pF(BH[FF[AH[1]]]) : nH[FF[AH[1]]]
-                   }
-                   jF[AH[13]] = AH[2];
-                   try {
-                     FF[AH[26]]
-                   } catch (oF) {
-                     FF[AH[26]] = ""
-                   }
-                   for (wH(jF[AH[5]] = HF(174) + HF(175) + HF(176) + "/", jF[AH[125]] = "", jF[AH[34]] = jF[AH[1]].length), jF[AH[10]] = AH[1]; jF[AH[10]] < jF[AH[34]]; jF[AH[10]] += AH[4])
-                     for (jF[AH[124]] = jF[AH[1]].charCodeAt(jF[AH[10]]) << AH[116] | (jF[AH[10]] + AH[2] < jF[AH[34]] ? jF[AH[1]].charCodeAt(jF[AH[10]] + AH[2]) << AH[11] : AH[1]) | (jF[AH[10]] + AH[0] < jF[AH[34]] ? jF[AH[1]].charCodeAt(jF[AH[10]] + AH[0]) : AH[1]), jF[AH[9]] =  … [truncated]
-                   return jF[AH[125]]
-                 }
+             function TV(...VV) {
+               return VV[qt[12]] = qt[14], VV[qt[1]] & VV[qt[2]] ^ ~VV[qt[1]] & VV[qt[13]]
+             }
```

#### 3276. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29650-L29660` → after: `L27598-L27600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27598-L27600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27598-L27600) · [Before (L29650-L29660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29650-L29660)

```diff
-                 function zF(...FF) {
-                   var jF, pF, HF, oF;
-                   for (wH(FF[AH[13]] = AH[0], FF[-AH[126]] = FF[AH[2]].length, FF[AH[26]] = Array()), FF[AH[34]] = Array(Math.ceil(FF[AH[1]].length / AH[0])), jF = AH[1]; jF < FF[AH[34]].length; jF++) FF[AH[34]][jF] = FF[AH[1]].charCodeAt(jF * AH[0]) << AH[11] | FF[AH[1]].charCod … [truncated]
-                   for (; FF[AH[34]].length > AH[1];) {
-                     for (wH(oF = Array(), HF = AH[1]), jF = AH[1]; jF < FF[AH[34]].length; jF++) wH(HF = (HF << AH[116]) + FF[AH[34]][jF], pF = Math.floor(HF / FF[-AH[126]]), HF -= pF * FF[-AH[126]]), (oF.length > AH[1] || pF > AH[1]) && (oF[oF.length] = pF);
-                     wH(FF[AH[26]][FF[AH[26]].length] = HF, FF[AH[34]] = oF)
-                   }
-                   for (FF[AH[127]] = "", jF = FF[AH[26]].length - AH[2]; jF >= AH[1]; jF--) FF[AH[127]] += FF[AH[2]].charAt(FF[AH[26]][jF]);
-                   for (FF[AH[128]] = Math.ceil(FF[AH[1]].length * AH[11] / (Math.log(FF[AH[2]].length) / Math.log(AH[0]))), jF = FF[AH[127]].length; jF < FF[AH[128]]; jF++) FF[AH[127]] = FF[AH[2]][AH[1]] + FF[AH[127]];
-                   return FF[AH[127]]
-                 }
+             function wV(VV, XV, PV) {
+               return VV & XV ^ VV & PV ^ XV & PV
+             }
```

#### 3277. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29662-L29666` → after: `L27602-L27604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27602-L27604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27602-L27604) · [Before (L29662-L29666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29662-L29666)

```diff
-                 function CF(...FF) {
-                   var jF, pF;
-                   for (wH(FF[AH[13]] = AH[2], FF[AH[129]] = "", FF[-AH[130]] = -AH[2]); ++FF[-AH[130]] < FF[AH[1]].length;) wH(jF = FF[AH[1]].charCodeAt(FF[-AH[130]]), pF = FF[-AH[130]] + AH[2] < FF[AH[1]].length ? FF[AH[1]].charCodeAt(FF[-AH[130]] + AH[2]) : AH[1]), AH[50] <= jF … [truncated]
-                   return FF[AH[129]]
-                 }
+             function nV(VV) {
+               return kV(VV, qt[13]) ^ kV(VV, qt[28]) ^ kV(VV, 22)
+             }
```

#### 3278. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29668-L29672` → after: `L27606-L27608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27606-L27608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27606-L27608) · [Before (L29668-L29672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29668-L29672)

```diff
-                 function qF(...FF) {
-                   for (wH(FF[AH[13]] = AH[2], FF[AH[135]] = Array(FF[AH[1]].length >> AH[0])), FF[AH[26]] = AH[1]; FF[AH[26]] < FF[AH[135]].length; FF[AH[26]]++) FF[AH[135]][FF[AH[26]]] = AH[1];
-                   for (FF[AH[26]] = AH[1]; FF[AH[26]] < FF[AH[1]].length * AH[11]; FF[AH[26]] += AH[11]) FF[AH[135]][FF[AH[26]] >> AH[42]] |= (FF[AH[1]].charCodeAt(FF[AH[26]] / AH[11]) & AH[12]) << AH[84] - FF[AH[26]] % AH[136];
-                   return FF[AH[135]]
-                 }
+             function eV(...VV) {
+               return VV[qt[12]] = qt[2], kV(VV[qt[1]], qt[18]) ^ kV(VV[qt[1]], qt[57]) ^ kV(VV[qt[1]], qt[77])
+             }
```

#### 3279. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29674-L29677` → after: `L27610-L27612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27610-L27612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27610-L27612) · [Before (L29674-L29677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29674-L29677)

```diff
-                 function gF(...FF) {
-                   for (wH(FF[AH[13]] = AH[2], FF[AH[5]] = ""), FF[AH[26]] = AH[1]; FF[AH[26]] < FF[AH[1]].length * AH[136]; FF[AH[26]] += AH[11]) FF[AH[5]] += String.fromCharCode(FF[AH[1]][FF[AH[26]] >> AH[42]] >>> AH[84] - FF[AH[26]] % AH[136] & AH[12]);
-                   return FF[AH[5]]
-                 }
+             function sV(...VV) {
+               return VV[qt[12]] = qt[2], kV(VV[qt[1]], qt[7]) ^ kV(VV[qt[1]], qt[88]) ^ LV(VV[qt[1]], qt[14])
+             }
```

#### 3280. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29679-L29681` → after: `L27614-L27616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27614-L27616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27614-L27616) · [Before (L29679-L29681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29679-L29681)

```diff
-                 function iF(...FF) {
-                   return FF[AH[13]] = AH[0], FF[AH[1]] >>> FF[AH[2]] | FF[AH[1]] << AH[136] - FF[AH[2]]
-                 }
+             function YV(...VV) {
+               return VV[qt[12]] = qt[2], kV(VV[qt[1]], 17) ^ kV(VV[qt[1]], qt[93]) ^ LV(VV[qt[1]], qt[39])
+             }
```

#### 3281. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29683-L29685` → after: `L27618-L27625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27618-L27625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27618-L27625) · [Before (L29683-L29685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29683-L29685)

```diff
-                 function lF(...FF) {
-                   return FF[AH[13]] = AH[0], FF[AH[1]] >>> FF[AH[2]]
-                 }
+             function UV(...XV) {
+               var PV, tV, pV, fV, IV, SV, gV, jV, ZV, cV, bV, kV;
+               for (Mt(XV[qt[12]] = qt[13], XV[qt[5]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), XV[qt[0]] = new Array(qt[94])), Mt(XV[qt[1]][XV[qt[2]] >> qt[25]] |= qt[62] << qt[92] - XV[qt[2]] % qt[91], XV[qt[1] … [truncated]
+                 for (Mt(PV = XV[qt[5]][qt[1]], tV = XV[qt[5]][qt[2]], pV = XV[qt[5]][qt[13]], fV = XV[qt[5]][qt[14]], IV = XV[qt[5]][qt[30]], SV = XV[qt[5]][qt[25]], gV = XV[qt[5]][qt[18]], jV = XV[qt[5]][qt[7]]), cV = qt[1]; cV < qt[94]; cV++) Mt(cV < qt[76] ? XV[qt[0]][cV] = XV … [truncated]
+                 Mt(XV[qt[5]][qt[1]] = CV(PV, XV[qt[5]][qt[1]]), XV[qt[5]][qt[2]] = CV(tV, XV[qt[5]][qt[2]]), XV[qt[5]][qt[13]] = CV(pV, XV[qt[5]][qt[13]]), XV[qt[5]][qt[14]] = CV(fV, XV[qt[5]][qt[14]]), XV[qt[5]][qt[30]] = CV(IV, XV[qt[5]][qt[30]]), XV[qt[5]][qt[25]] = CV(SV, XV[ … [truncated]
+               }
+               return XV[qt[5]]
+             }
```

#### 3282. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29687-L29688` → after: `L27627-L27673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27627-L27673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27627-L27673) · [Before (L29687-L29688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29687-L29688)

```diff
-                 function sF(...FF) {
-                   return FF[AH[13]] = AH[4], FF[AH[1]] & FF[AH[2]] ^ ~FF[AH[1]] & FF[AH[0]]
+             function CV(...VV) {
+               return Mt(VV[qt[12]] = qt[13], VV[-qt[95]] = (VV[qt[1]] & qt[96]) + (VV[qt[2]] & qt[96]), VV[qt[97]] = (VV[qt[1]] >> qt[76]) + (VV[qt[2]] >> qt[76]) + (VV[-qt[95]] >> qt[76])), VV[qt[97]] << qt[76] | VV[-qt[95]] & qt[96]
+             }
+             return Mt(VV[qt[12]] = qt[1], VV[qt[5]] = qt[1], VV[qt[0]] = ""), VV[qt[13]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -168007919 … [truncated]
+               hex: XV,
+               b64: tV,
+               any: pV,
+               hex_hmac: PV,
+               b64_hmac: tV,
+               any_hmac: pV
+             }
+           }(), console.log(VV[qt[98]]))
+         }(), qt[60]) {
+         function VV(...VV) {
+           function XV(...VV) {
+             return VV[qt[12]] = qt[2], typeof ot[VV[qt[1]]] === qt[16] ? ot[VV[qt[1]]] = function(...VV) {
+ ... (31 more added lines; see GitHub link above)
```

#### 3283. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29690-L29692` → after: `L27675-L27688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27675-L27688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27675-L27688) · [Before (L29690-L29692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29690-L29692)

```diff
- 
-                 function ZF(...FF) {
-                   return FF[AH[13]] = AH[4], FF[AH[1]] & FF[AH[2]] ^ FF[AH[1]] & FF[AH[0]] ^ FF[AH[2]] & FF[AH[0]]
+                 return IV > -qt[2] && tV.push((pV | IV << fV) & qt[11]), Jt(tV)
+               }(ht[VV[qt[1]]]) : ot[VV[qt[1]]]
+             }(161) + qt[6] in Rt && function(...VV) {
+               VV[qt[12]] = qt[1];
+               const XV = require("big-integer");
+               Mt(VV[-qt[102]] = class {
+                 static randomPrime(...VV) {
+                   VV[qt[12]] = qt[2];
+                   const PV = XV.one.shiftLeft(VV[qt[1]] - qt[2]),
+                     tV = XV.one.shiftLeft(VV[qt[1]]).prev();
+                   for (; qt[60];) {
+                     let VV = XV.randBetween(PV, tV);
+                     if (VV.isProbablePrime(qt[101])) return VV
+                   }
```

#### 3284. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29694-L29696` → after: `L27690-L27702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27690-L27702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27690-L27702) · [Before (L29694-L29696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29694-L29696)

```diff
- 
-                 function yF(...FF) {
-                   return FF[AH[13]] = AH[2], iF(FF[AH[1]], AH[0]) ^ iF(FF[AH[1]], AH[32]) ^ iF(FF[AH[1]], 22)
+                 static generate(...VV) {
+                   VV[qt[12]] = qt[2];
+                   const PV = XV(65537);
+                   let tV, pV;
+                   VV[qt[2]] = qt[59];
+                   do {
+                     Mt(tV = this.randomPrime(VV[qt[1]] / qt[13]), pV = this.randomPrime(VV[qt[1]] / qt[13]), VV[qt[2]] = XV.lcm(tV.prev(), pV.prev()))
+                   } while (XV.gcd(PV, VV[qt[2]]).notEquals(qt[2]) || tV.minus(pV).abs().shiftRight(VV[qt[1]] / qt[13] - 100).isZero());
+                   return {
+                     e: PV,
+                     n: tV.multiply(pV),
+                     d: PV.modInv(VV[qt[2]])
+                   }
```

#### 3285. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29698-L29700` → after: `L27704-L27705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27704-L27705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27704-L27705) · [Before (L29698-L29700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29698-L29700)

```diff
- 
-                 function JF(...FF) {
-                   return FF[AH[13]] = AH[2], iF(FF[AH[1]], AH[9]) ^ iF(FF[AH[1]], AH[93]) ^ iF(FF[AH[1]], AH[63])
+                 static encrypt(...VV) {
+                   return VV[qt[12]] = qt[14], XV(VV[qt[1]]).modPow(VV[qt[13]], VV[qt[2]])
```

#### 3286. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29702-L29704` → after: `L27707-L27708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27707-L27708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27707-L27708) · [Before (L29702-L29704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29702-L29704)

```diff
- 
-                 function RF(...FF) {
-                   return FF[AH[13]] = AH[2], iF(FF[AH[1]], AH[22]) ^ iF(FF[AH[1]], AH[57]) ^ lF(FF[AH[1]], AH[4])
+                 static decrypt(...VV) {
+                   return VV[qt[12]] = qt[14], XV(VV[qt[1]]).modPow(VV[qt[2]], VV[qt[13]])
```

#### 3287. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29706-L29708` → after: `L27710-L27713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27710-L27713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27710-L27713) · [Before (L29706-L29708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29706-L29708)

```diff
- 
-                 function DF(...FF) {
-                   return FF[AH[13]] = AH[2], iF(FF[AH[1]], AH[85]) ^ iF(FF[AH[1]], AH[135]) ^ lF(FF[AH[1]], AH[49])
+                 static encode(...VV) {
+                   VV[qt[12]] = qt[2];
+                   const PV = VV[qt[1]].split("").map((VV => VV.charCodeAt())).join("");
+                   return XV(PV)
```

#### 3288. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29710-L29715` → after: `L27715-L27721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27715-L27721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27715-L27721) · [Before (L29710-L29715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29710-L29715)

```diff
- 
-                 function hF(...jF) {
-                   var pF, HF, oF, vF, WF, tF, KF, zF, CF, qF, gF, iF;
-                   for (wH(jF[AH[13]] = AH[0], jF[AH[138]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), jF[AH[139]] = new Array(AH[137])), wH(jF[AH[1]][jF[AH[2]] >> AH[42]] |= AH[54] << AH[84] - jF[AH[2]] % AH[136], … [truncated]
-                     for (wH(pF = jF[AH[138]][AH[1]], HF = jF[AH[138]][AH[2]], oF = jF[AH[138]][AH[0]], vF = jF[AH[138]][AH[4]], WF = jF[AH[138]][AH[44]], tF = jF[AH[138]][AH[42]], KF = jF[AH[138]][AH[9]], zF = jF[AH[138]][AH[22]]), qF = AH[1]; qF < AH[137]; qF++) wH(jF[AH[139]][q … [truncated]
-                     wH(jF[AH[138]][AH[1]] = bF(pF, jF[AH[138]][AH[1]]), jF[AH[138]][AH[2]] = bF(HF, jF[AH[138]][AH[2]]), jF[AH[138]][AH[0]] = bF(oF, jF[AH[138]][AH[0]]), jF[AH[138]][AH[4]] = bF(vF, jF[AH[138]][AH[4]]), jF[AH[138]][AH[44]] = bF(WF, jF[AH[138]][AH[44]]), jF[AH[138] … [truncated]
+                 static decode(...VV) {
+                   VV[qt[12]] = qt[2];
+                   const XV = VV[qt[1]].toString();
+                   VV[qt[2]] = "";
+                   for (let PV = qt[1]; PV < XV.length; PV += qt[13]) {
+                     let tV = Number(XV.substr(PV, qt[13]));
+                     tV <= qt[44] ? (VV[qt[2]] += String.fromCharCode(Number(XV.substr(PV, qt[14]))), PV++) : VV[qt[2]] += String.fromCharCode(tV)
```

#### 3289. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29717-L29729` → after: `L27723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27723) · [Before (L29717-L29729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29717-L29729)

```diff
-                   return jF[AH[138]]
-                 }
- 
-                 function bF(...FF) {
-                   return wH(FF[AH[13]] = AH[0], FF[AH[0]] = (FF[AH[1]] & AH[133]) + (FF[AH[2]] & AH[133]), FF[AH[4]] = (FF[AH[1]] >> AH[116]) + (FF[AH[2]] >> AH[116]) + (FF[AH[0]] >> AH[116])), FF[AH[4]] << AH[116] | FF[AH[0]] & AH[133]
-                 }
-                 return wH(FF[AH[13]] = AH[1], FF[-AH[122]] = AH[1], FF[AH[26]] = ""), FF[AH[34]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1 … [truncated]
-                   hex: jF,
-                   b64: HF,
-                   any: oF,
-                   hex_hmac: pF,
-                   b64_hmac: HF,
-                   any_hmac: oF
+                   return VV[qt[2]]
```

#### 3290. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29731-L29738` → after: `L27725-L27730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27725-L27730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27725-L27730) · [Before (L29731-L29738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29731-L29738)

```diff
-               }(), console.log(FF[-AH[32]]))
-             }(), !jF && (0, YF[AH[15]])()) {
-             function pF(FF) {
-               var jF, pF, HF, oF, vF, WF, tF;
-               for (wH(jF = "" + (FF || ""), pF = jF.length, HF = [], oF = AH[1], vF = AH[1], WF = -AH[2]), tF = AH[1]; tF < pF; tF++) {
-                 var KF = ',BFrqJtbOVMPpsRSI+[YKAxH%<5_$igm*/2"}c!G^f)Uu0Eo#~d.>jWZ9eyvk7l4]a=n8z`&3?({T@XC|1hD6wQ;LN:'.indexOf(jF[tF]);
-                 if (KF !== -AH[2])
-                   if (WF < AH[1]) WF = KF;
+               }, module.exports = VV[-qt[102]])
+             }(), !XV && (qt[1], OV[qt[9]])()) {
+             function PV(...VV) {
+               for (Mt(VV[qt[12]] = qt[2], VV[qt[14]] = 'KBoMDsAlJP_I9Zi70rkE3Ue^zHWY[S{*hFC!fV6NqvRLutdmn|Q>8G4"g:p+aj`=X]/yT5O2.b?$}(@xw~<,)%;1#c&', VV[qt[13]] = "" + (VV[qt[1]] || ""), VV[qt[4]] = VV[qt[13]].length, VV[-qt[103]] = [], VV[qt[35]] = qt[1], VV[qt[18]] = qt[1], VV[ … [truncated]
+                 if (VV[qt[90]] = VV[qt[14]].indexOf(VV[qt[13]][VV[qt[104]]]), VV[qt[90]] !== -qt[2])
+                   if (VV[qt[23]] < qt[1]) VV[qt[23]] = VV[qt[90]];
```

#### 3291. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29740` → after: `L27732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27732) · [Before (L29740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29740)

```diff
-                     wH(WF += KF * AH[28], oF |= WF << vF, vF += (WF & AH[30]) > AH[31] ? AH[32] : AH[33]);
+                     Mt(VV[qt[23]] += VV[qt[90]] * qt[24], VV[qt[35]] |= VV[qt[23]] << VV[qt[18]], VV[qt[18]] += (VV[qt[23]] & qt[26]) > qt[27] ? qt[28] : qt[29]);
```

#### 3292. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29742-L29747` → after: `L27734-L27737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27734-L27737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27734-L27737) · [Before (L29742-L29747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29742-L29747)

```diff
-                       wH(HF.push(oF & AH[12]), oF >>= AH[11], vF -= AH[11])
-                     } while (vF > AH[22]);
-                     WF = -AH[2]
-                   }
-               }
-               return WF > -AH[2] && HF.push((oF | WF << vF) & AH[12]), eH(HF)
+                       Mt(VV[-qt[103]].push(VV[qt[35]] & qt[11]), VV[qt[35]] >>= qt[3], VV[qt[18]] -= qt[3])
+                     } while (VV[qt[18]] > qt[7]);
+                     VV[qt[23]] = -qt[2]
+                   } return VV[qt[23]] > -qt[2] && VV[-qt[103]].push((VV[qt[35]] | VV[qt[23]] << VV[qt[18]]) & qt[11]), Jt(VV[-qt[103]])
```

#### 3293. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29751` → after: `L27741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27741) · [Before (L29751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29751)

```diff
-               return FF[AH[13]] = AH[2], typeof nH[FF[AH[1]]] === AH[17] ? nH[FF[AH[1]]] = pF(BH[FF[AH[1]]]) : nH[FF[AH[1]]]
+               return VV[qt[12]] = qt[2], typeof ot[VV[qt[1]]] === qt[16] ? ot[VV[qt[1]]] = PV(ht[VV[qt[1]]]) : ot[VV[qt[1]]]
```

#### 3294. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29755-L29771` → after: `L27745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27745) · [Before (L29755-L29771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29755-L29771)

```diff
-               function jF(...FF) {
-                 return FF[AH[13]] = AH[2], FF[AH[1]][AH[2]] * AH[141] + (FF[AH[1]][AH[1]] < AH[1] ? AH[140] | FF[AH[1]][AH[1]] : FF[AH[1]][AH[1]])
-               }
- 
-               function pF(...FF) {
-                 switch (FF[AH[13]] = AH[2], ((FF[AH[1]] & AH[140]) !== AH[1]) * AH[2] + (FF[AH[1]] < AH[1]) * AH[0]) {
-                   case AH[1]:
-                     return [FF[AH[1]] % AH[140], Math.trunc(FF[AH[1]] / AH[141])];
-                   case AH[2]:
-                     return [FF[AH[1]] % AH[140] - AH[140], Math.trunc(FF[AH[1]] / AH[141]) + AH[2]];
-                   case AH[0]:
-                     return [((FF[AH[1]] + AH[140]) % AH[140] + AH[140]) % AH[140], Math.round(FF[AH[1]] / AH[141])];
-                   case AH[4]:
-                     return [FF[AH[1]] % AH[140], Math.trunc(FF[AH[1]] / AH[141])]
-                 }
-               }
- ... (1 more removed lines; see GitHub link above)
+               VV[qt[12]] = qt[1]
```

#### 3295. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29773-L29775` → after: `L27747-L27749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27747-L27749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27747-L27749) · [Before (L29773-L29775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29773-L29775)

```diff
-             HF(AH[83]) + AH[10] in SH && oF();
-             let vF = AH[18];
-             wH(jF = AH[97], (0, IF[HF(178)])(WF.Bi, vF))
+             tV(qt[109]) in Rt && pV();
+             let fV = qt[59];
+             Mt(XV = qt[60], (qt[1], WV[tV(171)])(IV.Mi, fV))
```

#### 3296. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29777-L29794` → after: `L27751-L27752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27751-L27752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27751-L27752) · [Before (L29777-L29794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29777-L29794)

```diff
-         }), 11418), (0, IF[UH(AH[145]) + UH(AH[105])])(((...FF) => {
-           FF[AH[13]] = AH[1],
-             function(...FF) {
-               return FF[AH[13]] = AH[2], typeof nH[FF[AH[1]]] === AH[17] ? nH[FF[AH[1]]] = function(...FF) {
-                 for (wH(FF[AH[13]] = AH[2], FF[-AH[11]] = 'y].%w<>}#29~=^CD8!FWR5{,poeQhvxdB"O@kN:[nu0rj7ZYEUMt*aVm$`1ILTA+KS/f4|Xs6&gb_J;Gz(q3)HciP?l', FF[AH[28]] = "" + (FF[AH[1]] || ""), FF[-AH[94]] = FF[AH[28]].length, FF[AH[44]] = [], FF[AH[42]] = AH[1], FF[AH[146]] = AH[1], … [truncated]
-                   if (FF[AH[40]] = FF[-AH[11]].indexOf(FF[AH[28]][FF[AH[16]]]), FF[AH[40]] !== -AH[2])
-                     if (FF[-AH[145]] < AH[1]) FF[-AH[145]] = FF[AH[40]];
-                     else {
-                       wH(FF[-AH[145]] += FF[AH[40]] * AH[28], FF[AH[42]] |= FF[-AH[145]] << FF[AH[146]], FF[AH[146]] += (FF[-AH[145]] & AH[30]) > AH[31] ? AH[32] : AH[33]);
-                       do {
-                         wH(FF[AH[44]].push(FF[AH[42]] & AH[12]), FF[AH[42]] >>= AH[11], FF[AH[146]] -= AH[11])
-                       } while (FF[AH[146]] > AH[22]);
-                       FF[-AH[145]] = -AH[2]
-                     } return FF[-AH[145]] > -AH[2] && FF[AH[44]].push((FF[AH[42]] | FF[-AH[145]] << FF[AH[146]]) & AH[12]), eH(FF[AH[44]])
-               }(BH[FF[AH[1]]]) : nH[FF[AH[1]]]
-             }(181) + AH[16] in SH && function(...FF) {
- ... (2 more removed lines; see GitHub link above)
+         }), 2481), (qt[1], WV[Gt(172) + Gt(173)])((() => {
+           XV = qt[68]
```

#### 3297. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29798-L29803` → after: `L27756-L27761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27756-L27761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27756-L27761) · [Before (L29798-L29803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29798-L29803)

```diff
-     var cH = pF(697),
-       uH = pF(41515),
-       rH = pF(4814);
-     var kH = pF(39993),
-       PH = pF(42229),
-       NH = pF(4322);
+     var At = PV(706),
+       yt = PV(42059),
+       xt = PV(5075);
+     var Ht = PV(40575),
+       mt = PV(42771),
+       Vp = PV(4642);
```

#### 3298. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29806` → after: `L27764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27764) · [Before (L29806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29806)

```diff
-       return pF.e(244).then((() => pF(54648)))
+       return PV.e(244).then((() => PV(55063)))
```

#### 3299. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29810` → after: `L27768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27768) · [Before (L29810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29810)

```diff
-       return pF.e(625).then((() => pF(54652)))
+       return PV.e(628).then((() => PV(55068)))
```

#### 3300. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29813-L29814` → after: `L27771-L27772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27771-L27772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27771-L27772) · [Before (L29813-L29814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29813-L29814)

```diff
-       if (lF.c.hasPlayedFirstGame) return;
-       const FF = await lF.c.initialSetup();
+       if (LV.d.hasPlayedFirstGame) return;
+       const VV = await LV.d.initialSetup();
```

#### 3301. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29820` → after: `L27778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27778) · [Before (L29820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29820)

```diff
-       return yF.e.get("clientEscMenuOptions").useWebGpu || (0, DF.b)(RF.shaderPackPage.prefetchHint(), yF.e.isWebGpuDefaultOff())
+       return (0, UV.m)(nV.b.get("clientEscMenuOptions").useWebGpu) || (0, YV.b)(sV.shaderPackPage.prefetchHint(), nV.b.isWebGpuDefaultOff())
```

#### 3302. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29822` → after: `L27780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27780) · [Before (L29822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29822)

```diff
-     QF.gameBridge.attach(pH), (0, np.d)(new ep), (0, AF.p)("EffectUpdate", (FF => {
+     KV.gameBridge.attach(Pt), (0, oP.c)(new JP), (0, qV.n)("EffectUpdate", (VV => {
```

#### 3303. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29824` → after: `L27782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27782) · [Before (L29824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29824)

```diff
-         CF: jF,
+         ZV: XV,
```

#### 3304. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29831` → after: `L27789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27789) · [Before (L29831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29831)

```diff
-       (0, HF.l)(jF) && Gp.e.update(pF, {
+       (0, tV.j)(XV) && NP.c.update(PV, {
```

#### 3305. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29834-L29835` → after: `L27792-L27793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27792-L27793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27792-L27793) · [Before (L29834-L29835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29834-L29835)

```diff
-         displayName: null !== WF && void 0 !== WF ? WF : null,
-         durationMs: null !== tF && void 0 !== tF ? tF : null
+         displayName: null !== IV && void 0 !== IV ? IV : null,
+         durationMs: null !== SV && void 0 !== SV ? SV : null
```

#### 3306. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29837` → after: `L27795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27795) · [Before (L29837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29837)

```diff
-     })), (0, AF.p)("RemoveEffect", (FF => {
+     })), (0, qV.n)("RemoveEffect", (VV => {
```

#### 3307. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29839` → after: `L27797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27797) · [Before (L29839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29839)

```diff
-         CF: jF,
+         ZV: XV,
```

#### 3308. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29842-L29848` → after: `L27800-L27806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27800-L27806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27800-L27806) · [Before (L29842-L29848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29842-L29848)

```diff
-       (0, HF.l)(jF) && Gp.e.remove(pF)
-     })), (0, AF.p)("replayViewer|replayLoaded", (() => {
-       Gp.e.clear()
-     })), (0, AF.p)("replayViewer|openChanged", (() => {
-       Gp.e.clear()
-     })), (0, sF.n)(Ho()), RF.shaderPackPage.preload(), (0, JF.b)(), (0, ZF.d)();
-     const oo = (0, HH.c)((async function(FF, jF) {
+       (0, tV.j)(XV) && NP.c.remove(PV)
+     })), (0, qV.n)("replayViewer|replayLoaded", (() => {
+       NP.c.clear()
+     })), (0, qV.n)("replayViewer|openChanged", (() => {
+       NP.c.clear()
+     })), (0, TV.m)(pp()), sV.shaderPackPage.preload(), (0, eV.c)(), (0, wV.e)();
+     const fp = (0, tt.e)((async function(VV, XV) {
```

#### 3309. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29860` → after: `L27818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27818) · [Before (L29860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29860)

```diff
-       (0, NH.c)(), Wo += 1;
+       (0, Vp.e)(), Sp += 1;
```

#### 3310. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29862` → after: `L27820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27820) · [Before (L29862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29862)

```diff
-         WF = (0, cH.Z)("js", (() => function(FF, jF) {
+         IV = (0, At.X)("js", (() => function(VV, XV) {
```

#### 3311. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29864-L29865` → after: `L27822-L27823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27822-L27823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27822-L27823) · [Before (L29864-L29865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29864-L29865)

```diff
-           const WF = (0, YF.g)(),
-             tF = null === WF || void 0 === WF ? void 0 : WF.fq;
+           const IV = (0, OV.f)(),
+             SV = null === IV || void 0 === IV ? void 0 : IV.uc;
```

#### 3312. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29867-L29870` → after: `L27825-L27828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27825-L27828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27825-L27828) · [Before (L29867-L29870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29867-L29870)

```diff
-             renderDistance: null !== (pF = null === tF || void 0 === tF ? void 0 : tF.dL[0]) && void 0 !== pF ? pF : null,
-             renderDistanceVertical: null !== (HF = null === tF || void 0 === tF ? void 0 : tF.dL[1]) && void 0 !== HF ? HF : null,
-             knownChunks: null !== (oF = null === tF || void 0 === tF ? void 0 : tF.DZ.count()) && void 0 !== oF ? oF : null,
-             liveParticleSystems: null !== (vF = null === WF || void 0 === WF ? void 0 : WF.mq.SoF()) && void 0 !== vF ? vF : null,
+             renderDistance: null !== (PV = null === SV || void 0 === SV ? void 0 : SV.lq[0]) && void 0 !== PV ? PV : null,
+             renderDistanceVertical: null !== (tV = null === SV || void 0 === SV ? void 0 : SV.lq[1]) && void 0 !== tV ? tV : null,
+             knownChunks: null !== (pV = null === SV || void 0 === SV ? void 0 : SV.tw.count()) && void 0 !== pV ? pV : null,
+             liveParticleSystems: null !== (fV = null === IV || void 0 === IV ? void 0 : IV.Fc.ypV()) && void 0 !== fV ? fV : null,
```

#### 3313. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29872` → after: `L27830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27830) · [Before (L29872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29872)

```diff
-             ...(0, uH.b)(),
+             ...(0, yt.c)(),
```

#### 3314. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29878` → after: `L27836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27836) · [Before (L29878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29878)

```diff
-         const FF = lF.c.hasPlayedFirstGame ? await lF.c.playOnSubsequentGame(oF, jF) : await lF.c.playOnFirstGame(oF, jF);
+         const VV = LV.d.hasPlayedFirstGame ? await LV.d.playOnSubsequentGame(pV, XV) : await LV.d.playOnFirstGame(pV, XV);
```

#### 3315. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29886` → after: `L27844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27844) · [Before (L29886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29886)

```diff
-       (0, hF.m)(), (0, sF.m)(Ho()), (0, bF.d)();
+       (0, CV.j)(), (0, TV.l)(pp()), (0, lV.e)();
```

#### 3316. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29889` → after: `L27847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27847) · [Before (L29889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29889)

```diff
-       return (0, PH.e)(HF) && kH.c.ensureWorker(), oo(...jF)
+       return (0, mt.d)(tV) && Ht.g.ensureWorker(), fp(...XV)
```

#### 3317. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29891-L29892` → after: `L27849-L27850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27849-L27850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27849-L27850) · [Before (L29891-L29892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29891-L29892)

```diff
-     AF.l.subscribe("appManagerUpdated|gameState", (FF => {
-       "landingPage" === FF && kH.c.stopWorker()
+     qV.j.subscribe("appManagerUpdated|gameState", (VV => {
+       "landingPage" === VV && Ht.g.stopWorker()
```

#### 3318. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29902` → after: `L27860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27860) · [Before (L29902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29902)

```diff
-     const Jo = [166, 0, 1, 225, 3, "a", 9, 7, 5, 136, 4, 8, 255, "length", "c", "d", "e", 155, 81, "undefined", void 0, 125, 2, 63, 6, "fromCodePoint", 12, "push", 50, "b", 51, "i", 247, 91, 8191, 88, 13, 14, 15, 65, 16, "O", 512, "h", 23, 141, "f", 77, 168, 202, 102, 114, 177, 1 … [truncated]
+     const ep = ["b", 0, 1, 8, 3, 62, 9, 203, 231, "f", 4, 255, "length", 120, "c", 226, "a", 209, "undefined", "d", 63, 6, "fromCodePoint", 7, 12, "push", 64, 94, 110, 224, 200, 78, "j", "h", 91, 181, 8191, 88, 13, 14, 207, 74, 123, 124, 116, 127, 128, 2, 61, "i", 248, "e", 32, 6 … [truncated]
```

#### 3319. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29905-L29907` → after: `L27863-L27865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R27863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L27863-L27865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/115.js#L27863-L27865) · [Before (L29905-L29907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/115.js#L29905-L29907)

```diff
-       return FF[Jo[13]] = Jo[2], typeof Ko[FF[Jo[1]]] === Jo[19] ? Ko[FF[Jo[1]]] = function(...FF) {
-         for (Lo(FF[Jo[13]] = Jo[2], FF[Jo[5]] = 'D<zG$~:`m7aNh#x*bC3}tuH>/62{5crqLI^SiQkVeXl&@,_TEvwRB1KF"=so;f)yZp049P(W%?8YdOn![M+|J.j]gAU', FF[-Jo[0]] = "" + (FF[Jo[1]] || ""), FF[Jo[4]] = FF[-Jo[0]].length, FF[Jo[10]] = [], FF[Jo[8]] = Jo[1], FF[-Jo[9]] = Jo[1], FF[Jo[7]] = - … [truncated]
-           if (FF[Jo[6]] = FF[Jo[5]].indexOf(FF[-Jo[0]][FF[-Jo[3]]]), FF[Jo[6]] !== -Jo[2])
+       return VV[ep[12]] = ep[2], typeof jp[VV[ep[1]]] === ep[18] ? jp[VV[ep[1]]] = function(...VV) {
+         for (dp(VV[ep[12]] = ep[2], VV[-ep[5]] = 'z2156)f,*y%Q9JN`i{leAn0?[}_VmL;~a:XqC"DWudOI|tMbZxh^vYRo#=jH4>.8<rT3]PwKs(BU+gp7$/!k@cE&FGS', VV[ep[0]] = "" + (VV[ep[1]] || ""), VV[ep[4]] = VV[ep[0]].length, VV[ep[10]] = [], VV[ep[8]] = ep[1], VV[ep[9]] = ep[1], VV[ep[7]] = -ep … [truncated]
+           if (VV[ep[6]] = VV[-ep[5]].indexOf(VV[ep[0]][VV[ep[3]]]), VV[ep[6]] !== -ep[2])
```
