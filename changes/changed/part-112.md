# Changed — Bundle Modifications Report (Part 112 / 175)

- **Updated at**: `2026-12-05T00:12 JST`
- **Part**: `112 / 175` (**401** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 111](part-111.md) · [Part 113 →](part-113.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/98.js` (0vgmun.d6cc5321 → d74n7s.47e0d8cb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/98.js` (4890 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec)

#### 865. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7518` → after: `L7101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7101) · [Before (L7518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7518)

```diff
-       return !II || "object" !== typeof II || Array.isArray(II) ? null : "animTextures" in II ? II : null
+       return !ss || "object" !== typeof ss || Array.isArray(ss) ? null : "animTextures" in ss ? ss : null
```

#### 866. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7523-L7526` → after: `L7106-L7109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7106-L7109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7106-L7109) · [Before (L7523-L7526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7523-L7526)

```diff
-       const WI = `cuboidBlock|${sI.name}|${RI.key}|${(0,PI.j)(II)}`;
-       if ((0, MR.h)().dA.hU.hasType(WI)) return WI;
-       const QI = LR(WI, RI, FR, (0, zR.p)(RI, CR));
-       return QI.material = sI, (0, DI.g)(QI), QI.lH(!1), QI.uq = !1, mR.set(WI, QI), nR(WI, QI, II, ZR)
+       const fs = `cuboidBlock|${xs.name}|${ds.key}|${(0,Ds.k)(ss)}`;
+       if ((0, rj.e)().CE.B_.hasType(fs)) return fs;
+       const Bs = yj(fs, ds, Cj, (0, wj.u)(ds, Zj));
+       return Bs.material = xs, (0, ls.k)(Bs), Bs.dW(!1), Bs.jL = !1, zj.set(fs, Bs), Uj(fs, Bs, ss, Tj)
```

#### 867. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7531-L7532` → after: `L7114-L7115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7114-L7115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7114-L7115) · [Before (L7531-L7532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7531-L7532)

```diff
-       if (II.dA.Qq || !(0, bI.j)()) return !0;
-       const RI = kI.c.getBlockAtlasMaterial(II.dA.rU(), !1, !1),
+       if (ss.CE.Ew || !(0, us.h)()) return !0;
+       const ds = ps.b.getBlockAtlasMaterial(ss.CE.x_(), !1, !1),
```

#### 868. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7534` → after: `L7117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7117) · [Before (L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7534)

```diff
-       return !(sI && !(0, sR.f)(sI)) || function(II) {
+       return !(xs && !(0, fj.h)(xs)) || function(ss) {
```

#### 869. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7536-L7537` → after: `L7119-L7120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7119-L7120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7119-L7120) · [Before (L7536-L7537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7536-L7537)

```diff
-         if (!RI || II.rC()) return !1;
-         const sI = new((0, yI.d)().SubMesh)(0, 0, 0, 0, 0, II, void 0, !1, !1),
+         if (!ds || ss.vy()) return !1;
+         const xs = new((0, sj.e)().SubMesh)(0, 0, 0, 0, 0, ss, void 0, !1, !1),
```

#### 870. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7551-L7552` → after: `L7134-L7135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7134-L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7134-L7135) · [Before (L7551-L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7551-L7552)

```diff
-         II.once("nA", (() => {
-           const WI = II.dA.rU().onAfterRenderObservable;
+         ss.once("zE", (() => {
+           const fs = ss.CE.x_().onAfterRenderObservable;
```

#### 871. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7572` → after: `L7155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7155) · [Before (L7572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7572)

```diff
-       return Array.isArray(II) ? lR.VJ.FromArray(II) : new lR.VJ(II, II, II)
+       return Array.isArray(ss) ? qj.kK.FromArray(ss) : new qj.kK(ss, ss, ss)
```

#### 872. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7577-L7578` → after: `L7160-L7161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7160-L7161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7160-L7161) · [Before (L7577-L7578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7577-L7578)

```diff
-         this.bakeInScaling = void 0, this.name = void 0, this.Uq = void 0, this.weight = void 0, this.heldItemScale = void 0, this.heldItemGlb = void 0, this.stackable = void 0, this.textureInfo = void 0, this.itemTexture = void 0, this.solid = void 0, this.droppedMeshOffset = vo … [truncated]
-         const gI = (0, MR.d)().JA.metadatas[II];
+         this.bakeInScaling = void 0, this.name = void 0, this.Dw = void 0, this.weight = void 0, this.heldItemScale = void 0, this.heldItemGlb = void 0, this.stackable = void 0, this.textureInfo = void 0, this.itemTexture = void 0, this.solid = void 0, this.droppedMeshOffset = vo … [truncated]
+         const Xs = (0, rj.d)().pE.metadatas[ss];
```

#### 873. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7580` → after: `L7163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7163) · [Before (L7580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7580)

```diff
-         this.bakeInScaling = 1, this.name = II, this.Uq = RI, this.weight = null !== (sI = gI.weight) && void 0 !== sI ? sI : 1, this.heldItemScale = null !== (WI = gI.heldItemScale) && void 0 !== WI ? WI : 1, this.stackable = null === (QI = gI.stackable) || void 0 === QI || QI,  … [truncated]
+         this.bakeInScaling = 1, this.name = ss, this.Dw = ds, this.weight = null !== (xs = Xs.weight) && void 0 !== xs ? xs : 1, this.heldItemScale = null !== (fs = Xs.heldItemScale) && void 0 !== fs ? fs : 1, this.stackable = null === (Bs = Xs.stackable) || void 0 === Bs || Bs,  … [truncated]
```

#### 874. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7606` → after: `L7189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7189) · [Before (L7606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7606)

```diff
-         return (0, PI.j)(II.flippedWinding)
+         return (0, Ds.k)(ss.flippedWinding)
```

#### 875. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7610-L7612` → after: `L7193-L7195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7193-L7195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7193-L7195) · [Before (L7610-L7612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7610-L7612)

```diff
-           const TI = `item|${II}|${RI}|${sI.uniqueId}`;
-           sI.material || console.error(`${II} thin base has no material`);
-           const eI = sI.clone(`${II}ThinBase|${RI}`, null);
+           const Gs = `item|${ss}|${ds}|${xs.uniqueId}`;
+           xs.material || console.error(`${ss} thin base has no material`);
+           const Ys = xs.clone(`${ss}ThinBase|${ds}`, null);
```

#### 876. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7619` → after: `L7202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7202) · [Before (L7619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7619)

```diff
-         const WI = (0, MR.h)().dA.hU,
+         const fs = (0, rj.e)().CE.B_,
```

#### 877. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7621-L7622` → after: `L7204-L7205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7204-L7205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7204-L7205) · [Before (L7621-L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7621-L7622)

```diff
-         if (WI.set(QI, "aLightLevels", WR.e), WI.set(QI, "aOpacity", 1), (0, MR.h)().XJ) {
-           const sI = II.GO ? hI.e.GO : II.dropped ? hI.e.dropped : 0;
+         if (fs.set(Bs, "aLightLevels", Jj.e), fs.set(Bs, "aOpacity", 1), (0, rj.e)().eK) {
+           const xs = ss.er ? jj.c.er : ss.dropped ? jj.c.dropped : 0;
```

#### 878. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7631` → after: `L7214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7214) · [Before (L7631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7631)

```diff
-         return [(0, hI.p)(this.KU() | II, (0, SI.d)(RI)), ...this.shaderPackLocalFrame()]
+         return [(0, jj.m)(this.j_() | ss, (0, es.b)(ds)), ...this.shaderPackLocalFrame()]
```

#### 879. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7634-L7635` → after: `L7217-L7218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7217-L7218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7217-L7218) · [Before (L7634-L7635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7634-L7635)

```diff
-         const II = WI.l[this.name];
-         if (null === II || void 0 === II || !II.blockModelItem) return [CI.e / this.bakeInScaling, 0, 0];
+         const ss = fs.f[this.name];
+         if (null === ss || void 0 === ss || !ss.blockModelItem) return [Zs.b / this.bakeInScaling, 0, 0];
```

#### 880. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7641-L7642` → after: `L7224-L7225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7224-L7225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7224-L7225) · [Before (L7641-L7642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7641-L7642)

```diff
-         } = (0, CI.k)((0, CI.r)(II));
-         return [RI / this.bakeInScaling, sI, (0, hI.l)(QI, TI)]
+         } = (0, Zs.i)((0, Zs.l)(ss));
+         return [ds / this.bakeInScaling, xs, (0, jj.k)(Bs, Gs)]
```

#### 881. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7645` → after: `L7228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7228) · [Before (L7645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7645)

```diff
-         (0, MR.h)().XJ && (II.lN.aShaderPackItem = lR.Vector4.FromArray(this.shaderPackItem(RI, sI)))
+         (0, rj.e)().eK && (ss.y_.aShaderPackItem = qj.Vector4.FromArray(this.shaderPackItem(ds, xs)))
```

#### 882. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7654` → after: `L7237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7237) · [Before (L7654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7654)

```diff
-         const RI = WI.l[this.name],
+         const ds = fs.f[this.name],
```

#### 883. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7656` → after: `L7239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7239) · [Before (L7656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7656)

```diff
-         return sI && RI.blockModelItem ? sI * this.bakeInScaling / (0, CI.h)(RI) : 0
+         return xs && ds.blockModelItem ? xs * this.bakeInScaling / (0, Zs.e)(ds) : 0
```

#### 884. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7663-L7665` → after: `L7246-L7248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7246-L7248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7246-L7248) · [Before (L7663-L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7663-L7665)

```diff
-         const TI = (0, MR.h)().dA.hU,
-           eI = null !== (WI = KI.n[RI]) && void 0 !== WI ? WI : KI.n.None;
-         TI.set(II, "aEnchantmentColour", eI.r, eI.g, eI.b), TI.set(II, "aEnchantmentSpeed", null !== (QI = zI.ub[RI]) && void 0 !== QI ? QI : zI.ub.None)
+         const Gs = (0, rj.e)().CE.B_,
+           Ys = null !== (fs = Ws.n[ds]) && void 0 !== fs ? fs : Ws.n.None;
+         Gs.set(ss, "aEnchantmentColour", Ys.r, Ys.g, Ys.b), Gs.set(ss, "aEnchantmentSpeed", null !== (Bs = ws.Ib[ds]) && void 0 !== Bs ? Bs : ws.Ib.None)
```

#### 885. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7673` → after: `L7256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7256) · [Before (L7673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7673)

```diff
-           sI.lN.aEnchantmentColour = null !== (WI = KI.n[II]) && void 0 !== WI ? WI : KI.n.None, sI.lN.aEnchantmentSpeed = null !== (QI = zI.ub[II]) && void 0 !== QI ? QI : zI.ub.None, this._markForShaderPack(sI, JR, II)
+           xs.y_.aEnchantmentColour = null !== (fs = Ws.n[ss]) && void 0 !== fs ? fs : Ws.n.None, xs.y_.aEnchantmentSpeed = null !== (Bs = ws.Ib[ss]) && void 0 !== Bs ? Bs : ws.Ib.None, this._markForShaderPack(xs, Lj, ss)
```

#### 886. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7683-L7684` → after: `L7266-L7267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7266-L7267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7266-L7267) · [Before (L7683-L7684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7683-L7684)

```diff
-           const sI = (0, RR.n)((0, MR.h)().dA, `${this.name}AbstractMeshParent${this._meshCounter++}`);
-           return sI.KA = YR(II), this._attachNewMeshInstanceToParent(sI, RI), sI
+           const xs = (0, xj.u)((0, rj.e)().CE, `${this.name}AbstractMeshParent${this._meshCounter++}`);
+           return xs.yE = Qj(ss), this._attachNewMeshInstanceToParent(xs, ds), xs
```

#### 887. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7687-L7688` → after: `L7270-L7271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7270-L7271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7270-L7271) · [Before (L7687-L7688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7687-L7688)

```diff
-           const sI = (0, RR.n)((0, MR.h)().dA, `earlyLoaded${this.name}AbstractMeshParent${this._meshParents.length}`);
-           return sI.KA = YR(II), this._sourceMeshLoadFailed || this._meshParents.push({
+           const xs = (0, xj.u)((0, rj.e)().CE, `earlyLoaded${this.name}AbstractMeshParent${this._meshParents.length}`);
+           return xs.yE = Qj(ss), this._sourceMeshLoadFailed || this._meshParents.push({
```

#### 888. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7695` → after: `L7278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7278) · [Before (L7695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7695)

```diff
-         II.hG("aEnchantmentColour", 3), II.hG("aEnchantmentSpeed", 1), II.lN.aEnchantmentColour = (0, KI.i)(0, 0, 0), II.lN.aEnchantmentSpeed = 0, (0, DI.g)(II), (0, BI.e)(II), vR(II, this.shaderPackItem(0, void 0))
+         ss.T_("aEnchantmentColour", 3), ss.T_("aEnchantmentSpeed", 1), ss.y_.aEnchantmentColour = (0, Ws.f)(0, 0, 0), ss.y_.aEnchantmentSpeed = 0, (0, ls.k)(ss), (0, os.c)(ss), bj(ss, this.shaderPackItem(0, void 0))
```

#### 889. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7703` → after: `L7286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7286) · [Before (L7703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7703)

```diff
-           const QI = WI === mI.k.BASE64;
+           const Bs = fs === zs.m.BASE64;
```

#### 890. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7705` → after: `L7288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7288) · [Before (L7705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7705)

```diff
-             source: QI ? sI : "",
+             source: Bs ? xs : "",
```

#### 891. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7728` → after: `L7311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7311) · [Before (L7728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7728)

```diff
-         } = this.modelGlbLoad(RI), TI = (await (0, FI.c)(sI, II, WI, QI)).meshes.filter((II => II.getTotalVertices() > 0));
+         } = this.modelGlbLoad(ds), Gs = (await (0, Cs.b)(xs, ss, fs, Bs)).meshes.filter((ss => ss.getTotalVertices() > 0));
```

#### 892. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7732-L7733` → after: `L7315-L7316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7315-L7316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7315-L7316) · [Before (L7732-L7733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7732-L7733)

```diff
-         const eI = (0, RR.j)(TI, !RI, !1);
-         return eI.name = `${this.name}GlbModel`, eI.uq = !1, (0, oI.h)(eI, this.bakeInScaling), eI
+         const Ys = (0, xj.o)(Gs, !ds, !1);
+         return Ys.name = `${this.name}GlbModel`, Ys.jL = !1, (0, hs.i)(Ys, this.bakeInScaling), Ys
```

#### 893. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7738` → after: `L7321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7321) · [Before (L7738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7738)

```diff
-         this.loadModel(this.Uq, !!RI).then((II => {
+         this.loadModel(this.Dw, !!ds).then((ss => {
```

#### 894. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7741-L7744` → after: `L7324-L7327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7324-L7327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7324-L7327) · [Before (L7741-L7744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7741-L7744)

```diff
-             for (const RI of II.material.tsI) RI.name = `${this.name}ItemMat`;
-           (0, aI.b)(II.material, (II => {
-             (0, QR.C)((0, QR.Y)(II)), (0, uI.e)(II, (() => {
-               (0, QR.o)((0, QR.Y)(II), fI.i)
+             for (const ds of ss.material.dfs) ds.name = `${this.name}ItemMat`;
+           (0, ts.e)(ss.material, (ss => {
+             (0, Bj.N)((0, Bj.jb)(ss)), (0, ns.c)(ss, (() => {
+               (0, Bj.w)((0, Bj.jb)(ss), Is.c)
```

#### 895. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7746` → after: `L7329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7329) · [Before (L7746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7746)

```diff
-           })), II.lH(!1), this._registerSourceMeshBuffers(II), (0, aI.b)(II.material, uI.h), this._sourceMesh = II;
+           })), ss.dW(!1), this._registerSourceMeshBuffers(ss), (0, ts.e)(ss.material, ns.e), this._sourceMesh = ss;
```

#### 896. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7751` → after: `L7334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7334) · [Before (L7751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7751)

```diff
-             of this._meshParents) RI.rC() || this._attachNewMeshInstanceToParent(RI, WI);
+             of this._meshParents) ds.vy() || this._attachNewMeshInstanceToParent(ds, fs);
```

#### 897. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7772-L7774` → after: `L7355-L7357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7355-L7357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7355-L7357) · [Before (L7772-L7774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7772-L7774)

```diff
-           dA: WI
-         } = (0, MR.h)();
-         WI.aq(sI, !1), (0, TR.n)(sI, 0, 0, 0), null === RI || void 0 === RI || RI(II, sI)
+           CE: fs
+         } = (0, rj.e)();
+         fs.xL(xs, !1), (0, Gj.s)(xs, 0, 0, 0), null === ds || void 0 === ds || ds(ss, xs)
```

#### 898. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7780` → after: `L7363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7363) · [Before (L7780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7780)

```diff
-               WI = sI.JA.metadatas;
+               fs = xs.pE.metadatas;
```

#### 899. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7783` → after: `L7366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7366) · [Before (L7783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7783)

```diff
-               for (const RI in (0, JI.X)(qI.w)) {
+               for (const ds in (0, Ls.T)(Vs.s)) {
```

#### 900. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7793` → after: `L7376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7376) · [Before (L7793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7793)

```diff
-             return null !== (RI = GR.byRoot.get(II)) && void 0 !== RI ? RI : uR
+             return null !== (ds = Pj.byRoot.get(ss)) && void 0 !== ds ? ds : nj
```

#### 901. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7805` → after: `L7388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7388) · [Before (L7805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7805)

```diff
-         const sI = (0, MR.d)().JA.metadatas[II];
+         const xs = (0, rj.d)().pE.metadatas[ss];
```

#### 902. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7810` → after: `L7393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7393) · [Before (L7810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7810)

```diff
-         return null !== (II = (0, MR.h)().JA.VRI(this.id)) && void 0 !== II ? II : 0
+         return null !== (ss = (0, rj.e)().pE.dxs(this.id)) && void 0 !== ss ? ss : 0
```

#### 903. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7816` → after: `L7399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7399) · [Before (L7816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7816)

```diff
-         const sI = WI.l[II];
+         const xs = fs.f[ss];
```

#### 904. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7832` → after: `L7415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7415) · [Before (L7832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7832)

```diff
-         if (this.usesBlockAtlasMaterial()) WI = kI.c.getBlockAtlasMaterial(II, this.transTex, null !== (QI = this.unlitStandaloneMesh) && void 0 !== QI && QI);
+         if (this.usesBlockAtlasMaterial()) fs = ps.b.getBlockAtlasMaterial(ss, this.transTex, null !== (Bs = this.unlitStandaloneMesh) && void 0 !== Bs && Bs);
```

#### 905. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7836-L7837` → after: `L7419-L7420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7419-L7420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7419-L7420) · [Before (L7836-L7837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7836-L7837)

```diff
-             name: `${RI}BlockMaterial`,
-             Uq: II,
+             name: `${ds}BlockMaterial`,
+             Dw: ss,
```

#### 906. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7843` → after: `L7426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7426) · [Before (L7843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7843)

```diff
-                 transparencyMode: QR.l.alphaTest,
+                 transparencyMode: Bj.s.alphaTest,
```

#### 907. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7849` → after: `L7432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7432) · [Before (L7849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7849)

```diff
-               (0, tI.e)(II, !0), (0, QR.C)(II)
+               (0, ms.d)(ss, !0), (0, Bj.N)(ss)
```

#### 908. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7864` → after: `L7447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7447) · [Before (L7864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7864)

```diff
-           GO: !0
+           er: !0
```

#### 909. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7869` → after: `L7452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7452) · [Before (L7869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7869)

```diff
-         return this._needsHeldBase(II) ? `${RI}|held` : RI
+         return this._needsHeldBase(ss) ? `${ds}|held` : ds
```

#### 910. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7872` → after: `L7455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7455) · [Before (L7872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7872)

```diff
-         if (!II.GO || this._canShareThinBase()) return !1;
+         if (!ss.er || this._canShareThinBase()) return !1;
```

#### 911. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7882` → after: `L7465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7465) · [Before (L7882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7882)

```diff
-         return this._shareThinBase ??= this.usesBlockAtlasMaterial() && (0, bI.j)() && null !== (II = null === (RI = this._perFaceAtlasIdx(!1)) || void 0 === RI ? void 0 : RI.every(Number.isFinite)) && void 0 !== II && II, this._shareThinBase
+         return this._shareThinBase ??= this.usesBlockAtlasMaterial() && (0, us.h)() && null !== (ss = null === (ds = this._perFaceAtlasIdx(!1)) || void 0 === ds ? void 0 : ds.every(Number.isFinite)) && void 0 !== ss && ss, this._shareThinBase
```

#### 912. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7889-L7890` → after: `L7472-L7473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7472-L7473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7472-L7473) · [Before (L7889-L7890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7889-L7890)

```diff
-         const WI = this._perFaceAtlasIdx(sI.GO),
-           QI = (0, MR.h)().dA.hU;
+         const fs = this._perFaceAtlasIdx(xs.er),
+           Bs = (0, rj.e)().CE.B_;
```

#### 913. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7894` → after: `L7477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7477) · [Before (L7894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7894)

```diff
-         const RI = II ? GI : UI,
+         const ds = ss ? Ps : ks,
```

#### 914. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7901` → after: `L7484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7484) · [Before (L7901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7901)

```diff
-           return RI.map((II => WI.E[(0, XI.k)(sI[QI[II]])]))
+           return ds.map((ss => fs.u[(0, Fs.j)(xs[Bs[ss]])]))
```

#### 915. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7903` → after: `L7486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7486) · [Before (L7903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7903)

```diff
-         const TI = "string" === typeof sI ? sI : iR(sI);
+         const Gs = "string" === typeof xs ? xs : Aj(xs);
```

#### 916. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7905` → after: `L7488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7488) · [Before (L7905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7905)

```diff
-           const II = WI.E[(0, XI.k)(TI)];
+           const ss = fs.u[(0, Fs.j)(Gs)];
```

#### 917. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7921-L7923` → after: `L7504-L7506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7504-L7506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7504-L7506) · [Before (L7921-L7923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7921-L7923)

```diff
-             dA: QI
-           } = (0, MR.h)();
-         QI.aq(WI, !1);
+             CE: Bs
+           } = (0, rj.e)();
+         Bs.xL(fs, !1);
```

#### 918. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7925` → after: `L7508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7508) · [Before (L7925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7925)

```diff
-         return (0, TR.n)(WI, 0, 0, 0), WI.KA.set(TI.x, TI.y, TI.z), WI.lN.aLightLevels === (null === (II = this._sourceMesh.lN) || void 0 === II ? void 0 : II.aLightLevels) && (WI.lN.aLightLevels = (0, WR.j)()), null === sI || void 0 === sI || sI(WI, WI), WI
+         return (0, Gj.s)(fs, 0, 0, 0), fs.yE.set(Gs.x, Gs.y, Gs.z), fs.y_.aLightLevels === (null === (ss = this._sourceMesh.y_) || void 0 === ss ? void 0 : ss.aLightLevels) && (fs.y_.aLightLevels = (0, Jj.q)()), null === xs || void 0 === xs || xs(fs, fs), fs
```

#### 919. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7931` → after: `L7514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7514) · [Before (L7931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7931)

```diff
-           const RI = (0, MR.h)().dA.rU();
+           const ds = (0, rj.e)().CE.x_();
```

#### 920. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7933` → after: `L7516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7516) · [Before (L7933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7933)

```diff
-             materialOverride: kI.c.getBlockAtlasMaterialForGrowing(RI, this.transTex, null !== (II = this.unlitStandaloneMesh) && void 0 !== II && II)
+             materialOverride: ps.b.getBlockAtlasMaterialForGrowing(ds, this.transTex, null !== (ss = this.unlitStandaloneMesh) && void 0 !== ss && ss)
```

#### 921. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7938-L7940` → after: `L7521-L7523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7521-L7523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7521-L7523) · [Before (L7938-L7940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7938-L7940)

```diff
-             dA: sI
-           } = (0, MR.h)();
-         return sI.aq(RI, !1), (0, TR.n)(RI, 0, 0, 0), RI
+             CE: xs
+           } = (0, rj.e)();
+         return xs.xL(ds, !1), (0, Gj.s)(ds, 0, 0, 0), ds
```

#### 922. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7945` → after: `L7528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7528) · [Before (L7945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7945)

```diff
-           GO: sI = !1,
+           er: xs = !1,
```

#### 923. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7948` → after: `L7531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7531) · [Before (L7948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7948)

```diff
-         } = null !== II && void 0 !== II ? II : {}, TI = [], eI = (0, bI.j)(), gI = this._perFaceAtlasIdx(sI);
+         } = null !== ss && void 0 !== ss ? ss : {}, Gs = [], Ys = (0, us.h)(), Xs = this._perFaceAtlasIdx(xs);
```

#### 924. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7952-L7953` → after: `L7535-L7536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7535-L7536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7535-L7536) · [Before (L7952-L7953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7952-L7953)

```diff
-               RI = (0, bI.h)(II, 0, eI),
-               sI = (0, bI.h)(II, 1, eI);
+               ds = (0, us.e)(ss, 0, Ys),
+               xs = (0, us.e)(ss, 1, Ys);
```

#### 925. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7957-L7959` → after: `L7540-L7542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7540-L7542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7540-L7542) · [Before (L7957-L7959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7957-L7959)

```diff
-         const MI = gI ? (0, zR.p)(WI, gI) : void 0,
-           OI = LR(`${this.name}${sI?"Held":""}Block`, WI, TI, MI, QI);
-         return OI.material = null !== RI && void 0 !== RI ? RI : this.meshMaterial, RI || ((0, DI.g)(OI), (0, BI.e)(OI), vR(OI, this.shaderPackItem(0, void 0))), OI.lH(!1), OI.uq = !1, OI
+         const rs = Xs ? (0, wj.u)(fs, Xs) : void 0,
+           Es = yj(`${this.name}${xs?"Held":""}Block`, fs, Gs, rs, Bs);
+         return Es.material = null !== ds && void 0 !== ds ? ds : this.meshMaterial, ds || ((0, ls.k)(Es), (0, os.c)(Es), bj(Es, this.shaderPackItem(0, void 0))), Es.dW(!1), Es.jL = !1, Es
```

#### 926. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7964` → after: `L7547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7547) · [Before (L7964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7964)

```diff
-         super(II, RI), this.type = "SlabBlock", this.cuboidShape = zR.e
+         super(ss, ds), this.type = "SlabBlock", this.cuboidShape = wj.f
```

#### 927. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7969` → after: `L7552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7552) · [Before (L7969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7969)

```diff
-         super(II, RI), this.type = "StairsBlock", this.cuboidShape = zR.g
+         super(ss, ds), this.type = "StairsBlock", this.cuboidShape = wj.j
```

#### 928. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7975-L7977` → after: `L7558-L7560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7558-L7560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7558-L7560) · [Before (L7975-L7977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7975-L7977)

```diff
-         super(II, RI), this.droppedMeshTypeScale = .8 * lI.i.droppedBlockSize, this.droppedMeshOffset = 1.3 * lI.i.droppedBlockSize, this.bakeInScaling = 1 / 4 * (null !== (sI = this.heldItemScale) && void 0 !== sI ? sI : 1);
-         const QI = WI.l[II];
-         QI.blockModelItem && (console.assert(void 0 !== QI.blockModel, `If blockModelItem is true blockModel must be defined: Failed for ${II}`), this.modelDefault = {
+         super(ss, ds), this.droppedMeshTypeScale = .8 * qs.e.droppedBlockSize, this.droppedMeshOffset = 1.3 * qs.e.droppedBlockSize, this.bakeInScaling = 1 / 4 * (null !== (xs = this.heldItemScale) && void 0 !== xs ? xs : 1);
+         const Bs = fs.f[ss];
+         Bs.blockModelItem && (console.assert(void 0 !== Bs.blockModel, `If blockModelItem is true blockModel must be defined: Failed for ${ss}`), this.modelDefault = {
```

#### 929. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7986` → after: `L7569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7569) · [Before (L7986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7986)

```diff
-         super(II, RI), this.droppedMeshTypeScale = .8 * lI.i.droppedBlockSize, this.droppedMeshOffset = 1.3 * lI.i.droppedBlockSize, this.bakeInScaling = 1 / 4 * (null !== (sI = this.heldItemScale) && void 0 !== sI ? sI : 1), this.type = "TwoDItem"
+         super(ss, ds), this.droppedMeshTypeScale = .8 * qs.e.droppedBlockSize, this.droppedMeshOffset = 1.3 * qs.e.droppedBlockSize, this.bakeInScaling = 1 / 4 * (null !== (xs = this.heldItemScale) && void 0 !== xs ? xs : 1), this.type = "TwoDItem"
```

#### 930. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7991` → after: `L7574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7574) · [Before (L7991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7991)

```diff
-         super(II, RI), this.armourReduction = void 0, this.type = "TwoDArmour", this.armourReduction = qI.r[II].armourReduction
+         super(ss, ds), this.armourReduction = void 0, this.type = "TwoDArmour", this.armourReduction = Vs.n[ss].armourReduction
```

#### 931. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L7996` → after: `L7579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7579) · [Before (L7996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L7996)

```diff
-       (0, LI.i)(), MR.k.itemsClient = ss, MR.k.blocksClient = Ws, MR.k.nonBlocksClient = Qs
+       (0, ys.l)(), rj.g.itemsClient = fd, rj.g.blocksClient = Jd, rj.g.nonBlocksClient = Bd
```

#### 932. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8005-L8007` → after: `L7588-L7590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7588-L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7588-L7590) · [Before (L8005-L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8005-L8007)

```diff
-             super(II, RI), this.gunType = void 0, this.fireRate = void 0, this.fireRateWithHeldTouch = void 0, this.equipDelay = void 0, this.shotPelletCount = void 0, this.msPerRound = void 0, this.cadenceMs = void 0, this.reloadTime = void 0, this.clipSize = void 0, this.reload … [truncated]
-             const MI = qI.r[II];
-             this.gunType = MI.gunType, this.scopeType = MI.scopeType, this.fireRate = MI.fireRate, this.fireRateWithHeldTouch = MI.fireRateWithHeldTouch, this.equipDelay = MI.equipDelay, this.damage = MI.damage, this.shotPelletCount = MI.shotPelletCount, this.msPerRound = MI.msPe … [truncated]
+             super(ss, ds), this.gunType = void 0, this.fireRate = void 0, this.fireRateWithHeldTouch = void 0, this.equipDelay = void 0, this.shotPelletCount = void 0, this.msPerRound = void 0, this.cadenceMs = void 0, this.reloadTime = void 0, this.clipSize = void 0, this.reload … [truncated]
+             const rs = Vs.n[ss];
+             this.gunType = rs.gunType, this.scopeType = rs.scopeType, this.fireRate = rs.fireRate, this.fireRateWithHeldTouch = rs.fireRateWithHeldTouch, this.equipDelay = rs.equipDelay, this.damage = rs.damage, this.shotPelletCount = rs.shotPelletCount, this.msPerRound = rs.msPe … [truncated]
```

#### 933. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8009-L8010` → after: `L7592-L7593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7592-L7593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7592-L7593) · [Before (L8009-L8010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8009-L8010)

```diff
-                 name: `${II}BulletMeshMaterial`,
-                 Uq: RI,
+                 name: `${ss}BulletMeshMaterial`,
+                 Dw: ds,
```

#### 934. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8019-L8021` → after: `L7602-L7604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7602-L7604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7602-L7604) · [Before (L8019-L8021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8019-L8021)

```diff
-                 dA: lI
-               } = (0, MR.h)();
-             this.bulletCasingMesh = (0, RR.m)(lI, `${this.name}BulletCasingMesh`, (0, gR.d)({
+                 CE: qs
+               } = (0, rj.e)();
+             this.bulletCasingMesh = (0, xj.q)(qs, `${this.name}BulletCasingMesh`, (0, Xj.b)({
```

#### 935. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8025` → after: `L7608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7608) · [Before (L8025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8025)

```diff
-             })), this.bulletCasingMesh.material = OI, this.bulletCasingMesh.uq = !1;
+             })), this.bulletCasingMesh.material = Es, this.bulletCasingMesh.jL = !1;
```

#### 936. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8027-L8028` → after: `L7610-L7611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7610-L7611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7610-L7611) · [Before (L8027-L8028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8027-L8028)

```diff
-               name: `${II}BulletHitBillboard`,
-               Uq: RI,
+               name: `${ss}BulletHitBillboard`,
+               Dw: ds,
```

#### 937. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8035` → after: `L7618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7618) · [Before (L8035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8035)

```diff
-             this.bulletHitBillboardPlane = (0, RR.m)(lI, `${this.name}BulletHitBillboardPlane`, (0, gR.l)({
+             this.bulletHitBillboardPlane = (0, xj.q)(qs, `${this.name}BulletHitBillboardPlane`, (0, Xj.f)({
```

#### 938. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8038` → after: `L7621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7621) · [Before (L8038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8038)

```diff
-             })), this.bulletHitBillboardPlane.uq = !1, this.bulletHitBillboardPlane.material = AI;
+             })), this.bulletHitBillboardPlane.jL = !1, this.bulletHitBillboardPlane.material = Ns;
```

#### 939. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8040-L8041` → after: `L7623-L7624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7623-L7624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7623-L7624) · [Before (L8040-L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8040-L8041)

```diff
-               name: `${II}BulletMeshMaterial`,
-               Uq: RI,
+               name: `${ss}BulletMeshMaterial`,
+               Dw: ds,
```

#### 940. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8050` → after: `L7633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7633) · [Before (L8050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8050)

```diff
-             this.movingBulletMesh = (0, RR.m)(lI, `${this.name}MovingBulletMesh`, (0, gR.d)({
+             this.movingBulletMesh = (0, xj.q)(qs, `${this.name}MovingBulletMesh`, (0, Xj.b)({
```

#### 941. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8054` → after: `L7637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7637) · [Before (L8054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8054)

```diff
-             })), this.movingBulletMesh.material = cI, this.movingBulletMesh.uq = !1, this.bakeInScaling = .19 * this.heldItemScale, this.droppedMeshTypeScale = .1, this.droppedMeshOffset = .5
+             })), this.movingBulletMesh.material = Ks, this.movingBulletMesh.jL = !1, this.bakeInScaling = .19 * this.heldItemScale, this.droppedMeshTypeScale = .1, this.droppedMeshOffset = .5
```

#### 942. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8073` → after: `L7656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7656) · [Before (L8073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8073)

```diff
-             super(II, RI), this.harvests = void 0, this.multiplier = void 0, this.level = void 0, this.type = "TwoDTool", this.harvests = qI.r[II].harvests, this.multiplier = qI.r[II].multiplier, this.level = qI.r[II].level
+             super(ss, ds), this.harvests = void 0, this.multiplier = void 0, this.level = void 0, this.type = "TwoDTool", this.harvests = Vs.n[ss].harvests, this.multiplier = Vs.n[ss].multiplier, this.level = Vs.n[ss].level
```

#### 943. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8080-L8081` → after: `L7663-L7664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7663-L7664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7663-L7664) · [Before (L8080-L8081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8080-L8081)

```diff
-             super(II, RI), this._armourTint = void 0, this.type = "GrayscaleTwoDArmour", this._armourTint = null !== (sI = (0, wI.h)(II)) && void 0 !== sI ? sI : [255, 255, 255];
-             const WI = `Wood ${(0,zI.Qb)(II)}`;
+             super(ss, ds), this._armourTint = void 0, this.type = "GrayscaleTwoDArmour", this._armourTint = null !== (xs = (0, is.g)(ss)) && void 0 !== xs ? xs : [255, 255, 255];
+             const fs = `Wood ${(0,ws.Xb)(ss)}`;
```

#### 944. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8083-L8084` → after: `L7666-L7667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7666-L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7666-L7667) · [Before (L8083-L8084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8083-L8084)

```diff
-               type: mI.k.HTTP,
-               url: this.isCustom ? `${VI.clientSideServerUrls.staticUrl}/models/${(0,zI.gc)((0,OR.b)().gameNameWithVariation)}/${WI}.glb` : `${VI.clientSideServerUrls.staticUrl}/models/${WI}.glb`
+               type: zs.m.HTTP,
+               url: this.isCustom ? `${as.clientSideServerUrls.staticUrl}/models/${(0,ws.rc)((0,Ej.d)().gameNameWithVariation)}/${fs}.glb` : `${as.clientSideServerUrls.staticUrl}/models/${fs}.glb`
```

#### 945. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8090` → after: `L7673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7673) · [Before (L8090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8090)

```diff
-               Uq: RI
+               Dw: ds
```

#### 946. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8094` → after: `L7677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7677) · [Before (L8094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8094)

```diff
-             } = xI.b;
+             } = gs.e;
```

#### 947. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8097` → after: `L7680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7680) · [Before (L8097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8097)

```diff
-               Uq: RI,
+               Dw: ds,
```

#### 948. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8101` → after: `L7684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7684) · [Before (L8101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8101)

```diff
-                   url: qR[(0, zI.Qb)(II)],
+                   url: Vj[(0, ws.Xb)(ss)],
```

#### 949. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8104` → after: `L7687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7687) · [Before (L8104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8104)

```diff
-                   samplingMode: eR.k.nearestNearestMipLinear,
+                   samplingMode: Yj.i.nearestNearestMipLinear,
```

#### 950. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8115` → after: `L7698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7698) · [Before (L8115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8115)

```diff
-                 (0, QR.o)(II, YI.d, {
+                 (0, Bj.w)(ss, Qs.d, {
```

#### 951. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8122` → after: `L7705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7705) · [Before (L8122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8122)

```diff
-             super._registerSourceMeshBuffers(II), II.hG("aArmourTint", 4), II.hG("aAtlasIdx1", 1), II.lN.aArmourTint = (0, KI.m)(...this._armourTint, 0), II.lN.aAtlasIdx1 = 0
+             super._registerSourceMeshBuffers(ss), ss.T_("aArmourTint", 4), ss.T_("aAtlasIdx1", 1), ss.y_.aArmourTint = (0, Ws.j)(...this._armourTint, 0), ss.y_.aAtlasIdx1 = 0
```

#### 952. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8133` → after: `L7716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7716) · [Before (L8133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8133)

```diff
-             const WI = (0, MR.h)().dA.hU,
+             const fs = (0, rj.e)().CE.B_,
```

#### 953. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8154` → after: `L7737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7737) · [Before (L8154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8154)

```diff
-       if (II in WI.l) {
+       if (ss in fs.f) {
```

#### 954. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8156-L8157` → after: `L7739-L7740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7739-L7740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7739-L7740) · [Before (L8156-L8157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8156-L8157)

```diff
-         const QI = null === (eI = WI.l[II].model) || void 0 === eI ? void 0 : eI.split("|")[0];
-         TI = WI.l[II].model || WI.l[II].twoDBlockItem ? Ts[QI] ? new Ts[QI](II, sI) : new yR(II, sI) : new aR(II, sI), Ws[II] = TI, Ws[RI] = TI
+         const Bs = null === (Ys = fs.f[ss].model) || void 0 === Ys ? void 0 : Ys.split("|")[0];
+         Gs = fs.f[ss].model || fs.f[ss].twoDBlockItem ? Gd[Bs] ? new Gd[Bs](ss, xs) : new sd(ss, xs) : new tj(ss, xs), Jd[ss] = Gs, Jd[ds] = Gs
```

#### 955. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8162` → after: `L7745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7745) · [Before (L8162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8162)

```diff
-   41322: (II, RI, sI) => {
+   41388: (ss, ds, xs) => {
```

#### 956. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8164-L8166` → after: `L7747-L7749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7747-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7747-L7749) · [Before (L8164-L8166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8164-L8166)

```diff
-       e: () => EI,
-       h: () => MI,
-       i: () => wI
+       c: () => Os,
+       d: () => rs,
+       g: () => is
```

#### 957. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8168-L8172` → after: `L7751-L7755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7751-L7755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7751-L7755) · [Before (L8168-L8172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8168-L8172)

```diff
-     var WI = sI(40238),
-       QI = sI(40513),
-       TI = sI(41081),
-       eI = sI(40654),
-       gI = sI(40331);
+     var fs = xs(40271),
+       Bs = xs(40542),
+       Gs = xs(41142),
+       Ys = xs(40704),
+       Xs = xs(40375);
```

#### 958. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8175` → after: `L7758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7758) · [Before (L8175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8175)

```diff
-         this.modelUrl = II, this.container = RI, this.adoptedNodes = sI, this.Uq = WI
+         this.modelUrl = ss, this.container = ds, this.adoptedNodes = xs, this.Dw = fs
```

#### 959. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8180` → after: `L7763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7763) · [Before (L8180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8180)

```diff
-         if (!QI) throw new Error(`Could not find root node in model: ${WI}`);
+         if (!Bs) throw new Error(`Could not find root node in model: ${fs}`);
```

#### 960. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8182` → after: `L7765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7765) · [Before (L8182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8182)

```diff
-         QI.KA.set(-QI.KA.x, QI.KA.y, QI.KA.z), AI(QI, TI);
+         Bs.yE.set(-Bs.yE.x, Bs.yE.y, Bs.yE.z), Ns(Bs, Gs);
```

#### 961. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8192` → after: `L7775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7775) · [Before (L8192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8192)

```diff
-         return TI.KA.set(-TI.KA.x, TI.KA.y, TI.KA.z), {
+         return Gs.yE.set(-Gs.yE.x, Gs.yE.y, Gs.yE.z), {
```

#### 962. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8203` → after: `L7786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7786) · [Before (L8203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8203)

```diff
-         if (0 === WI.length) return void console.warn(`Mesh "${sI}" not found in model: ${this.modelUrl}`);
+         if (0 === fs.length) return void console.warn(`Mesh "${xs}" not found in model: ${this.modelUrl}`);
```

#### 963. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8205` → after: `L7788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7788) · [Before (L8205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8205)

```diff
-         if (!QI) throw new Error(`Could not merge the meshes named ${sI} in model: ${this.modelUrl}`);
+         if (!Bs) throw new Error(`Could not merge the meshes named ${xs} in model: ${this.modelUrl}`);
```

#### 964. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8219` → after: `L7802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7802) · [Before (L8219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8219)

```diff
-             const II = cI(sI, TI, this.Uq),
+             const ss = Ks(xs, Gs, this.Dw),
```

#### 965. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8224` → after: `L7807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7807) · [Before (L8224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8224)

```diff
-         else console.warn(`Node "${sI}" not found in model: ${this.modelUrl}`)
+         else console.warn(`Node "${xs}" not found in model: ${this.modelUrl}`)
```

#### 966. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8234` → after: `L7817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7817) · [Before (L8234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8234)

```diff
-             const II = "string" === typeof gI ? gI : gI.nodeName;
+             const ss = "string" === typeof Xs ? Xs : Xs.nodeName;
```

#### 967. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8240` → after: `L7823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7823) · [Before (L8240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8240)

```diff
-         if (0 === OI.length) return void console.warn(`No descendant meshes under "${WI}" to merge in model: ${this.modelUrl}`);
+         if (0 === Es.length) return void console.warn(`No descendant meshes under "${fs}" to merge in model: ${this.modelUrl}`);
```

#### 968. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8254` → after: `L7837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7837) · [Before (L8254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8254)

```diff
-         if (!qI) return void console.warn(`Merge failed for "${WI}" in model: ${this.modelUrl}`);
+         if (!Vs) return void console.warn(`Merge failed for "${fs}" in model: ${this.modelUrl}`);
```

#### 969. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8260-L8261` → after: `L7843-L7844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7843-L7844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7843-L7844) · [Before (L8260-L8261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8260-L8261)

```diff
-           of cI) null === zI || zI.rC() || (zI.computeWorldMatrix(!0), JI(gI, zI), lI(gI, XI.multiply(zI.getWorldMatrix().clone().invert())));
-         qI.name = QI, (0, gI.o)(qI, (() => {
+           of Ks) null === ws || ws.vy() || (ws.computeWorldMatrix(!0), Ls(Xs, ws), qs(Xs, Fs.multiply(ws.getWorldMatrix().clone().invert())));
+         Vs.name = Bs, (0, Xs.x)(Vs, (() => {
```

#### 970. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8270` → after: `L7853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7853) · [Before (L8270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8270)

```diff
-         return null !== (RI = null !== (sI = this.container.transformNodes.find((RI => RI.name === II))) && void 0 !== sI ? sI : this.container.meshes.find((RI => RI.name === II))) && void 0 !== RI ? RI : null
+         return null !== (ds = null !== (xs = this.container.transformNodes.find((ds => ds.name === ss))) && void 0 !== xs ? xs : this.container.meshes.find((ds => ds.name === ss))) && void 0 !== ds ? ds : null
```

#### 971. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8279` → after: `L7862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7862) · [Before (L8279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8279)

```diff
-         for (const RI of [...II]) RI.rC() || this.adoptedNodes.has(RI) || RI.dispose()
+         for (const ds of [...ss]) ds.vy() || this.adoptedNodes.has(ds) || ds.dispose()
```

#### 972. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8288` → after: `L7871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7871) · [Before (L8288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8288)

```diff
-       const sI = new WI.VJ,
+       const xs = new fs.kK,
```

#### 973. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8290-L8291` → after: `L7873-L7874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7873-L7874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7873-L7874) · [Before (L8290-L8291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8290-L8291)

```diff
-         TI = new WI.VJ;
-       RI.decompose(TI, QI, sI), II.position = sI, II.rotationQuaternion = QI, II.KA = TI
+         Gs = new fs.kK;
+       ds.decompose(Gs, Bs, xs), ss.position = xs, ss.rotationQuaternion = Bs, ss.yE = Gs
```

#### 974. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8296` → after: `L7879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7879) · [Before (L8296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8296)

```diff
-       RI.position = II.position.clone(), sI ? RI.rotationQuaternion = new WI.Quaternion(sI.x, sI.y, sI.z, sI.w) : RI.rotation = II.rotation.clone(), RI.KA = II.KA.clone()
+       ds.position = ss.position.clone(), xs ? ds.rotationQuaternion = new fs.Quaternion(xs.x, xs.y, xs.z, xs.w) : ds.rotation = ss.rotation.clone(), ds.yE = ss.yE.clone()
```

#### 975. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8300` → after: `L7883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7883) · [Before (L8300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8300)

```diff
-       return (0, QI.f)(RI) ? (0, TI.n)(RI.dA, II) : new((0, eI.d)().TransformNode)(II, sI)
+       return (0, Bs.h)(ds) ? (0, Gs.u)(ds.CE, ss) : new((0, Ys.e)().TransformNode)(ss, xs)
```

#### 976. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8304` → after: `L7887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7887) · [Before (L8304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8304)

```diff
-       return (0, QI.f)(II[0]) ? (0, TI.j)(II, !1) : (0, gI.r)(II)
+       return (0, Bs.h)(ss[0]) ? (0, Gs.o)(ss, !1) : (0, Xs.A)(ss)
```

#### 977. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8312` → after: `L7895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7895) · [Before (L8312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8312)

```diff
-       return ["Mesh", "LiteMesh"].includes(II.getClassName()) && II.getTotalVertices() > 0 ? II : null
+       return ["Mesh", "LiteMesh"].includes(ss.getClassName()) && ss.getTotalVertices() > 0 ? ss : null
```

#### 978. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8332` → after: `L7915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7915) · [Before (L8332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8332)

```diff
-   41095: (II, RI, sI) => {
+   41164: (ss, ds, xs) => {
```

#### 979. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8335` → after: `L7918-L7919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7918-L7919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7918-L7919) · [Before (L8335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8335)

```diff
-       d: () => SI,
+       C: () => Ss,
+       e: () => es,
```

#### 980. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8338-L8342` → after: `L7922-L7925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7922-L7925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7922-L7925) · [Before (L8338-L8342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8338-L8342)

```diff
-       m: () => LI,
-       n: () => VI,
-       p: () => KI,
-       t: () => FI,
-       w: () => iI,
+       o: () => ys,
+       s: () => as,
+       u: () => Ws,
+       v: () => Cs,
```

#### 981. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8345-L8351` → after: `L7928-L7934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7928-L7934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7928-L7934) · [Before (L8345-L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8345-L8351)

```diff
-     var WI = sI(3432),
-       QI = sI(11309),
-       TI = sI(237),
-       eI = sI(1511),
-       gI = sI(2399),
-       MI = sI(5109),
-       OI = sI(437),
+     var fs = xs(3409),
+       Bs = xs(11351),
+       Gs = xs(856),
+       Ys = xs(776),
+       Xs = xs(2304),
+       rs = xs(5046),
+       Es = xs(467),
```

#### 982. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8353-L8356` → after: `L7936-L7939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7936-L7939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7936-L7939) · [Before (L8353-L8356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8353-L8356)

```diff
-       AI = sI(2854),
-       cI = sI(41040),
-       zI = sI(40430),
-       JI = sI(40238),
+       Ns = xs(2807),
+       Ks = xs(41102),
+       ws = xs(40451),
+       Ls = xs(40271),
```

#### 983. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8358` → after: `L7941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7941) · [Before (L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8358)

```diff
-       XI = sI(41100);
+       Fs = xs(41170);
```

#### 984. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8366-L8368` → after: `L7949-L7951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7949-L7951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7949-L7951) · [Before (L8366-L8368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8366-L8368)

```diff
-         this.pSystem = void 0, this.startedSystem = !1, this.dc = void 0, this.boxWidth = .8, this.currentRampColoursBlockId = void 0, this.dc = II;
-         const RI = II.dA.iG("breakingParticles", 430);
-         this.pSystem = RI, RI.texture = (0, zI.q)(II.dA.rU(), bI), RI.blendMode = WI.i.Standard, this.pSystem.addColorGradient(1, (0, cI.m)(255, 255, 255, xI), (0, cI.m)(255, 255, 255, 1)), this.pSystem.useRampGradients = !0, this.pSystem.addColorRemapGradient(0, xI, 1), this.pSy … [truncated]
+         this.pSystem = void 0, this.startedSystem = !1, this.lq = void 0, this.boxWidth = .8, this.currentRampColoursBlockId = void 0, this.lq = ss;
+         const ds = ss.CE.v_("breakingParticles", 430);
+         this.pSystem = ds, ds.texture = (0, ws.o)(ss.CE.x_(), us), ds.blendMode = fs.f.Standard, this.pSystem.addColorGradient(1, (0, Ks.j)(255, 255, 255, gs), (0, Ks.j)(255, 255, 255, 1)), this.pSystem.useRampGradients = !0, this.pSystem.addColorRemapGradient(0, gs, 1), this.pSy … [truncated]
```

#### 985. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8371-L8372` → after: `L7954-L7955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7954-L7955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7954-L7955) · [Before (L8371-L8372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8371-L8372)

```diff
-         if (!II || null === this.dc.SWI) return void(this.startedSystem && (this.pSystem.stop(), this.startedSystem = !1));
-         const RI = this.dc.SWI,
+         if (!ss || null === this.lq.lfs) return void(this.startedSystem && (this.pSystem.stop(), this.startedSystem = !1));
+         const ds = this.lq.lfs,
```

#### 986. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8376-L8377` → after: `L7959-L7960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7959-L7960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7959-L7960) · [Before (L8376-L8377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8376-L8377)

```diff
-           } = (0, XI.b)(RI.position, QI.l[RI.kRI].cX, 0, this.boxWidth);
-         (0, cI.r)(this.pSystem, sI, WI), this.updateParticleSystemColour();
+           } = (0, Fs.d)(ds.position, Bs.f[ds.vds].uL, 0, this.boxWidth);
+         (0, Ks.p)(this.pSystem, xs, fs), this.updateParticleSystemColour();
```

#### 987. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8380` → after: `L7963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7963) · [Before (L8380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8380)

```diff
-         TI.x = this.dc.SWI.normal[0] + 1, TI.y = this.dc.SWI.normal[1] + 1, TI.z = this.dc.SWI.normal[2] + 1, eI.x = this.dc.SWI.normal[0] - 1, eI.y = this.dc.SWI.normal[1] - 1, eI.z = this.dc.SWI.normal[2] - 1, 0 !== this.dc.SWI.normal[0] ? (TI.x = this.dc.SWI.normal[0], eI.x =  … [truncated]
+         Gs.x = this.lq.lfs.normal[0] + 1, Gs.y = this.lq.lfs.normal[1] + 1, Gs.z = this.lq.lfs.normal[2] + 1, Ys.x = this.lq.lfs.normal[0] - 1, Ys.y = this.lq.lfs.normal[1] - 1, Ys.z = this.lq.lfs.normal[2] - 1, 0 !== this.lq.lfs.normal[0] ? (Gs.x = this.lq.lfs.normal[0], Ys.x =  … [truncated]
```

#### 988. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8383` → after: `L7966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7966) · [Before (L8383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8383)

```diff
-         const II = this.dc.Wk(this.dc.SWI.position);
+         const ss = this.lq.kF(this.lq.lfs.position);
```

#### 989. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8385` → after: `L7968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7968) · [Before (L8385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8385)

```diff
-         const RI = SI.getUniqueColoursForParticleSystem(this.dc.SWI.position);
+         const ds = es.getUniqueColoursForParticleSystem(this.lq.lfs.position);
```

#### 990. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8395` → after: `L7978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7978) · [Before (L8395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8395)

```diff
-         II.addRampGradient(0, (0, cI.f)(WI));
+         ss.addRampGradient(0, (0, Ks.d)(fs));
```

#### 991. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8399` → after: `L7982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7982) · [Before (L8399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8399)

```diff
-           II.addRampGradient(TI / RI.length - 1e-4, (0, cI.f)(sI)), II.addRampGradient(TI / RI.length, (0, cI.f)(WI))
+           ss.addRampGradient(Gs / ds.length - 1e-4, (0, Ks.d)(xs)), ss.addRampGradient(Gs / ds.length, (0, Ks.d)(fs))
```

#### 992. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8402` → after: `L7985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7985) · [Before (L8402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8402)

```diff
-         II.addRampGradient(1, (0, cI.f)(QI))
+         ss.addRampGradient(1, (0, Ks.d)(Bs))
```

#### 993. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8405` → after: `L7988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7988) · [Before (L8405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8405)

```diff
-         const RI = (0, AI.h)().Wk(II);
+         const ds = (0, Ns.e)().kF(ss);
```

#### 994. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8407` → after: `L7990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7990) · [Before (L8407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8407)

```diff
-         console.error(new Error(`getPosColourForParticleSystem called on air block ${JSON.stringify(II)}`).stack)
+         console.error(new Error(`getPosColourForParticleSystem called on air block ${JSON.stringify(ss)}`).stack)
```

#### 995. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8416-L8421` → after: `L7999-L8004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR7999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L7999-L8004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L7999-L8004) · [Before (L8416-L8421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8416-L8421)

```diff
-       const RI = II.dA.iG("sprintParticles", 50);
-       RI.texture = (0, zI.q)(II.dA.rU(), HI), RI.blendMode = WI.i.Standard, RI.addColorGradient(0, (0, cI.m)(213, 237, 255, 1), (0, cI.m)(109, 170, 238, 1)), RI.addColorGradient(.2, (0, cI.m)(213, 237, 255, 1), (0, cI.m)(109, 170, 238, 1)), RI.addColorGradient(1, (0, cI.m)(213, 2 … [truncated]
-       RI.minLifeTime = .2, RI.maxLifeTime = .4, RI.minEmitPower = 30, RI.maxEmitPower = 50, RI.emitRate = 5, RI.gravity = new JI.VJ(0, -100, 0), RI.minSize = .15, RI.maxSize = .3, RI.addVelocityGradient(0, .075, .15), RI.addVelocityGradient(1, .075, .15), (0, cI.v)(II, RI), RI.cr … [truncated]
-       const sI = II.dA.iG("QR", 50);
-       sI.texture = (0, zI.q)(II.dA.rU(), vI), sI.blendMode = WI.i.Standard, sI.addColorGradient(0, (0, cI.m)(255, 167, 0, 1), (0, cI.m)(255, 103, 0, 1)), sI.addColorGradient(.2, (0, cI.m)(255, 167, 0, 1), (0, cI.m)(255, 103, 0, 1)), sI.addColorGradient(1, (0, cI.m)(255, 167, 0, 0 … [truncated]
-       sI.minLifeTime = .15, sI.maxLifeTime = .3, sI.minEmitPower = 30, sI.maxEmitPower = 50, sI.emitRate = 5, sI.gravity = new JI.VJ(0, -100, 0), sI.minSize = .15, sI.maxSize = .3, sI.addVelocityGradient(0, .075, .15), sI.addVelocityGradient(1, .075, .15), (0, cI.v)(II, sI), sI.c … [truncated]
+       const ds = ss.CE.v_("sprintParticles", 50);
+       ds.texture = (0, ws.o)(ss.CE.x_(), Rs), ds.blendMode = fs.f.Standard, ds.addColorGradient(0, (0, Ks.j)(213, 237, 255, 1), (0, Ks.j)(109, 170, 238, 1)), ds.addColorGradient(.2, (0, Ks.j)(213, 237, 255, 1), (0, Ks.j)(109, 170, 238, 1)), ds.addColorGradient(1, (0, Ks.j)(213, 2 … [truncated]
+       ds.minLifeTime = .2, ds.maxLifeTime = .4, ds.minEmitPower = 30, ds.maxEmitPower = 50, ds.emitRate = 5, ds.gravity = new Ls.kK(0, -100, 0), ds.minSize = .15, ds.maxSize = .3, ds.addVelocityGradient(0, .075, .15), ds.addVelocityGradient(1, .075, .15), (0, Ks.r)(ss, ds), ds.cr … [truncated]
+       const xs = ss.CE.v_("AJ", 50);
+       xs.texture = (0, ws.o)(ss.CE.x_(), bs), xs.blendMode = fs.f.Standard, xs.addColorGradient(0, (0, Ks.j)(255, 167, 0, 1), (0, Ks.j)(255, 103, 0, 1)), xs.addColorGradient(.2, (0, Ks.j)(255, 167, 0, 1), (0, Ks.j)(255, 103, 0, 1)), xs.addColorGradient(1, (0, Ks.j)(255, 167, 0, 0 … [truncated]
+       xs.minLifeTime = .15, xs.maxLifeTime = .3, xs.minEmitPower = 30, xs.maxEmitPower = 50, xs.emitRate = 5, xs.gravity = new Ls.kK(0, -100, 0), xs.minSize = .15, xs.maxSize = .3, xs.addVelocityGradient(0, .075, .15), xs.addVelocityGradient(1, .075, .15), (0, Ks.r)(ss, xs), xs.c … [truncated]
```

#### 996. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8443` → after: `L8026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8026) · [Before (L8443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8443)

```diff
-         blendMode: WI.i.Standard
+         blendMode: fs.f.Standard
```

#### 997. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8480` → after: `L8063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8063) · [Before (L8480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8480)

```diff
-         blendMode: WI.i.Standard
+         blendMode: fs.f.Standard
```

#### 998. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8517` → after: `L8100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8100) · [Before (L8517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8517)

```diff
-         blendMode: WI.i.Standard
+         blendMode: fs.f.Standard
```

#### 999. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8522` → after: `L8105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8105) · [Before (L8522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8522)

```diff
-         this.pSystem = II, this.maxLifetimeSecs = RI, this.stopTimeout = null, this.started = !1, this.stopAt = 0, this.pJ = !1, II.manualEmitCount = 0
+         this.pSystem = ss, this.maxLifetimeSecs = ds, this.stopTimeout = null, this.started = !1, this.stopAt = 0, this.UK = !1, ss.manualEmitCount = 0
```

#### 1000. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8525` → after: `L8108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8108) · [Before (L8525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8525)

```diff
-         this.pJ || (this.pSystem.manualEmitCount = II, this.started || (this.pSystem.start(), this.started = !0), this.stopAt = performance.now() + 1e3 * this.maxLifetimeSecs, null === this.stopTimeout && this.scheduleStop(1e3 * this.maxLifetimeSecs))
+         this.UK || (this.pSystem.manualEmitCount = ss, this.started || (this.pSystem.start(), this.started = !0), this.stopAt = performance.now() + 1e3 * this.maxLifetimeSecs, null === this.stopTimeout && this.scheduleStop(1e3 * this.maxLifetimeSecs))
```

#### 1001. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8528` → after: `L8111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8111) · [Before (L8528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8528)

```diff
-         this.pJ = !0, null !== this.stopTimeout && (clearTimeout(this.stopTimeout), this.stopTimeout = null), this.pSystem.dispose()
+         this.UK = !0, null !== this.stopTimeout && (clearTimeout(this.stopTimeout), this.stopTimeout = null), this.pSystem.dispose()
```

#### 1002. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8540` → after: `L8123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8123) · [Before (L8540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8540)

```diff
-       (0, cI.v)(II, RI.pSystem), (0, cI.u)(RI.pSystem, sI), RI.emitAmount(WI)
+       (0, Ks.r)(ss, ds.pSystem), (0, Ks.q)(ds.pSystem, xs), ds.emitAmount(fs)
```

#### 1003. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8542` → after: `L8125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8125) · [Before (L8542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8542)

```diff
-     const CI = (0, QI.p)("Fat Brown Mushroom");
+     const Zs = (0, Bs.j)("Fat Brown Mushroom");
```

#### 1004. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8546` → after: `L8129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8129) · [Before (L8546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8546)

```diff
-       iI(II, RI === CI ? eI.f.BounceBrownMushroom : eI.f.BounceRedMushroom, sI)
+       As(ss, ds === Zs ? Ys.h.BounceBrownMushroom : Ys.h.BounceRedMushroom, xs)
```

#### 1005. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8550` → after: `L8133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8133) · [Before (L8550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8550)

```diff
-       const WI = RI === eI.f.Bunnyhop || RI === eI.f.JumpPad;
+       const fs = ds === Ys.h.Bunnyhop || ds === Ys.h.JumpPad;
```

#### 1006. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8552-L8553` → after: `L8135-L8136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8135-L8136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8135-L8136) · [Before (L8552-L8553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8552-L8553)

```diff
-       RI === eI.f.Bunnyhop ? (QI = [213, 237, 255], gI = [109, 170, 238]) : RI === eI.f.BounceRedMushroom ? (QI = [196, 63, 63], gI = [148, 53, 53]) : RI === eI.f.BounceBrownMushroom ? (QI = [186, 132, 91], gI = [153, 107, 72]) : RI === eI.f.BunnyhopBounce ? (QI = [217, 170, 2],  … [truncated]
-       const MI = II.zK.Fk(II.pU);
+       ds === Ys.h.Bunnyhop ? (Bs = [213, 237, 255], Xs = [109, 170, 238]) : ds === Ys.h.BounceRedMushroom ? (Bs = [196, 63, 63], Xs = [148, 53, 53]) : ds === Ys.h.BounceBrownMushroom ? (Bs = [186, 132, 91], Xs = [153, 107, 72]) : ds === Ys.h.BunnyhopBounce ? (Bs = [217, 170, 2],  … [truncated]
+       const rs = ss.uH.JR(ss.I5);
```

#### 1007. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8556` → after: `L8139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8139) · [Before (L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8556)

```diff
-         const II = 1 === sI[1] ? TI.i.gw - .4 : 0;
+         const ss = 1 === xs[1] ? Gs.e.gV - .4 : 0;
```

#### 1008. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8564` → after: `L8147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8147) · [Before (L8564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8564)

```diff
-       const AI = WI ? dI : jI;
+       const Ns = fs ? Hs : vs;
```

#### 1009. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8585` → after: `L8168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8168) · [Before (L8585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8585)

```diff
-         this.dc = II, this.cfg = sI, this.pool = [], this.currentIndex = 0;
+         this.lq = ss, this.cfg = xs, this.pool = [], this.currentIndex = 0;
```

#### 1010. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8596` → after: `L8179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8179) · [Before (L8596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8596)

```diff
-         const JI = this.dc.camera.Fk();
+         const Ls = this.lq.camera.JR();
```

#### 1011. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8598` → after: `L8181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8181) · [Before (L8598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8598)

```diff
-         const qI = null !== (sI = RI.hideDist) && void 0 !== sI ? sI : this.cfg.hideDist;
+         const Vs = null !== (xs = ds.hideDist) && void 0 !== xs ? xs : this.cfg.hideDist;
```

#### 1012. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8603` → after: `L8186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8186) · [Before (L8603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8603)

```diff
-         (0, cI.r)(bI, EI, kI), bI.minEmitPower = null !== (WI = RI.minEmitPower) && void 0 !== WI ? WI : bI.minEmitPower, bI.maxEmitPower = null !== (QI = RI.maxEmitPower) && void 0 !== QI ? QI : bI.maxEmitPower, bI.minSize = null !== (TI = RI.minSize) && void 0 !== TI ? TI : bI. … [truncated]
+         (0, Ks.p)(us, Os, ps), us.minEmitPower = null !== (fs = ds.minEmitPower) && void 0 !== fs ? fs : us.minEmitPower, us.maxEmitPower = null !== (Bs = ds.maxEmitPower) && void 0 !== Bs ? Bs : us.maxEmitPower, us.minSize = null !== (Gs = ds.minSize) && void 0 !== Gs ? Gs : us. … [truncated]
```

#### 1013. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8607` → after: `L8190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8190) · [Before (L8607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8607)

```diff
-           sI = this.dc.dA.iG(`particlePool_${II}`, 50),
+           xs = this.lq.CE.v_(`particlePool_${ss}`, 50),
```

#### 1014. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8609` → after: `L8192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8192) · [Before (L8609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8609)

```diff
-         sI.texture = (0, zI.q)(this.dc.dA.rU(), WI), sI.blendMode = RI.blendMode, sI.minLifeTime = RI.minLifeTime, sI.maxLifeTime = RI.maxLifeTime, sI.minEmitPower = RI.minEmitPower, sI.maxEmitPower = RI.maxEmitPower, sI.minSize = RI.minSize, sI.maxSize = RI.maxSize, sI.gravity = … [truncated]
+         xs.texture = (0, ws.o)(this.lq.CE.x_(), fs), xs.blendMode = ds.blendMode, xs.minLifeTime = ds.minLifeTime, xs.maxLifeTime = ds.maxLifeTime, xs.minEmitPower = ds.minEmitPower, xs.maxEmitPower = ds.maxEmitPower, xs.minSize = ds.minSize, xs.maxSize = ds.maxSize, xs.gravity = … [truncated]
```

#### 1015. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8611` → after: `L8194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8194) · [Before (L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8611)

```diff
-         this.applyColorGradients(sI, RI.colorGradients), (0, cI.v)(this.dc, sI), sI.createBoxEmitter(new JI.VJ(Math.min(RI.dir1[0], RI.dir2[0]), Math.min(RI.dir1[1], RI.dir2[1]), Math.min(RI.dir1[2], RI.dir2[2])), new JI.VJ(Math.max(RI.dir1[0], RI.dir2[0]), Math.max(RI.dir1[1], R … [truncated]
+         this.applyColorGradients(xs, ds.colorGradients), (0, Ks.r)(this.lq, xs), xs.createBoxEmitter(new Ls.kK(Math.min(ds.dir1[0], ds.dir2[0]), Math.min(ds.dir1[1], ds.dir2[1]), Math.min(ds.dir1[2], ds.dir2[2])), new Ls.kK(Math.max(ds.dir1[0], ds.dir2[0]), Math.max(ds.dir1[1], d … [truncated]
```

#### 1016. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8621` → after: `L8204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8204) · [Before (L8621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8621)

```diff
-             const RI = (0, cI.m)(TI.color[0], TI.color[1], TI.color[2], 1);
+             const ds = (0, Ks.j)(Gs.color[0], Gs.color[1], Gs.color[2], 1);
```

#### 1017. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8625-L8626` → after: `L8208-L8209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8208-L8209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8208-L8209) · [Before (L8625-L8626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8625-L8626)

```diff
-             const RI = (0, cI.m)(TI.minColor[0], TI.minColor[1], TI.minColor[2], null !== (WI = TI.minColor[3]) && void 0 !== WI ? WI : 1),
-               sI = (0, cI.m)(TI.maxColor[0], TI.maxColor[1], TI.maxColor[2], null !== (QI = TI.maxColor[3]) && void 0 !== QI ? QI : 1);
+             const ds = (0, Ks.j)(Gs.minColor[0], Gs.minColor[1], Gs.minColor[2], null !== (fs = Gs.minColor[3]) && void 0 !== fs ? fs : 1),
+               xs = (0, Ks.j)(Gs.maxColor[0], Gs.maxColor[1], Gs.maxColor[2], null !== (Bs = Gs.maxColor[3]) && void 0 !== Bs ? Bs : 1);
```

#### 1018. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8632-L8633` → after: `L8215-L8216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8215-L8216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8215-L8216) · [Before (L8632-L8633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8632-L8633)

```diff
-     function VI(II, RI) {
-       if (!(0, qI.L)(RI.hideDist)) {
+     function as(ss, ds) {
+       if (!(0, Vs.P)(ds.hideDist)) {
```

#### 1019. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8635-L8636` → after: `L8218-L8219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8218-L8219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8218-L8219) · [Before (L8635-L8636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8635-L8636)

```diff
-         for (let II = 0; II < 3; II++) sI.push((0, gI.u)(RI.pos1[II], RI.pos2[II], .5));
-         const WI = II.zK.Fk(II.pU),
+         for (let ss = 0; ss < 3; ss++) xs.push((0, Xs.A)(ds.pos1[ss], ds.pos2[ss], .5));
+         const fs = ss.uH.JR(ss.I5),
```

#### 1020. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8643` → after: `L8226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8226) · [Before (L8643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8643)

```diff
-   40958: (II, RI, sI) => {
+   41035: (ss, ds, xs) => {
```

#### 1021. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8645` → after: `L8228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8228) · [Before (L8645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8645)

```diff
-       c: () => wI
+       b: () => is
```

#### 1022. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8647-L8659` → after: `L8230-L8242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8230-L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8230-L8242) · [Before (L8647-L8659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8647-L8659)

```diff
-     var WI = sI(40412),
-       QI = sI(40982),
-       TI = sI(41011),
-       eI = sI(40494),
-       gI = sI(40998),
-       MI = sI(41020),
-       OI = sI(5109),
-       lI = sI(40970),
-       AI = sI(40967),
-       cI = sI(40474),
-       zI = sI(40401),
-       JI = sI(40432),
-       qI = sI(2854);
+     var fs = xs(40434),
+       Bs = xs(41057),
+       Gs = xs(41083),
+       Ys = xs(40522),
+       Xs = xs(41070),
+       rs = xs(41086),
+       Es = xs(5046),
+       qs = xs(41045),
+       Ns = xs(41042),
+       Ks = xs(40505),
+       ws = xs(40422),
+       Ls = xs(40455),
+       Vs = xs(2807);
```

#### 1023. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8670-L8671` → after: `L8253-L8254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8253-L8254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8253-L8254) · [Before (L8670-L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8670-L8671)

```diff
-           ambientLevel: AI.b.ambient,
-           diffuseLevel: AI.b.diffuse
+           ambientLevel: Ns.e.ambient,
+           diffuseLevel: Ns.e.diffuse
```

#### 1024. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8692` → after: `L8275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8275) · [Before (L8692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8692)

```diff
-           alpha: lI.l
+           alpha: qs.k
```

#### 1025. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8710-L8711` → after: `L8293-L8294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8293-L8294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8293-L8294) · [Before (L8710-L8711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8710-L8711)

```diff
-           name: `${SI}${AI}`,
-           Uq: RI,
+           name: `${es}${Ns}`,
+           Dw: ds,
```

#### 1026. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8714` → after: `L8297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8297) · [Before (L8714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8714)

```diff
-         XI && (0, WI.C)(HI);
+         Fs && (0, fs.N)(Rs);
```

#### 1027. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8716` → after: `L8299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8299) · [Before (L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8716)

```diff
-         if ((0, zI.i)(pI, {
+         if ((0, ws.g)(Ss, {
```

#### 1028. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8718` → after: `L8301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8301) · [Before (L8718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8718)

```diff
-               transparencyMode: WI.l.alphaTest,
+               transparencyMode: fs.s.alphaTest,
```

#### 1029. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8732` → after: `L8315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8315) · [Before (L8732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8732)

```diff
-               transparencyMode: WI.l.alphaBlend
+               transparencyMode: fs.s.alphaBlend
```

#### 1030. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8734` → after: `L8317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8317) · [Before (L8734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8734)

```diff
-           }), wI && (0, eI.c)(HI, (0, qI.h)().dA), EI && (0, cI.e)(HI, !0), vI.length > 0) {
+           }), is && (0, Ys.d)(Rs, (0, Vs.e)().CE), Os && (0, Ks.d)(Rs, !0), bs.length > 0) {
```

#### 1031. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8740` → after: `L8323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8323) · [Before (L8740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8740)

```diff
-           (0, WI.o)(HI, gI.k, (0, TI.j)(II, vI, void 0, this.Aq(), !1))
+           (0, fs.w)(Rs, Xs.k, (0, Gs.l)(ss, bs, void 0, this.Vw(), !1))
```

#### 1032. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8742` → after: `L8325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8325) · [Before (L8742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8742)

```diff
-         return (0, JI.j)(pI), II[SI] = pI, pI
+         return (0, Ls.i)(Ss), ss[es] = Ss, Ss
```

#### 1033. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8751` → after: `L8334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8334) · [Before (L8751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8751)

```diff
-     (0, MI.o)(XI);
+     (0, rs.h)(Fs);
```

#### 1034. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8754` → after: `L8337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8337) · [Before (L8754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8754)

```diff
-   41258: (II, RI, sI) => {
+   41320: (ss, ds, xs) => {
```

#### 1035. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8756-L8757` → after: `L8339-L8340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8339-L8340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8339-L8340) · [Before (L8756-L8757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8756-L8757)

```diff
-       d: () => mI,
-       h: () => DI
+       e: () => zs,
+       f: () => ls
```

#### 1036. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8759` → after: `L8342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8342) · [Before (L8759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8759)

```diff
-     var WI = sI(40743);
+     var fs = xs(40795);
```

#### 1037. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8780` → after: `L8363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8363) · [Before (L8780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8780)

```diff
-     var eI = sI(40281);
+     var Ys = xs(40323);
```

#### 1038. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8808-L8809` → after: `L8391-L8392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8391-L8392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8391-L8392) · [Before (L8808-L8809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8808-L8809)

```diff
-             WI = Number.isNaN(WI) ? II : WI, RI += this.childWeights[QI], sI += this.childWeights[QI] * II
-           } return RI > 0 ? sI / RI : Number.isNaN(WI) ? 0 : WI
+             fs = Number.isNaN(fs) ? ss : fs, ds += this.childWeights[Bs], xs += this.childWeights[Bs] * ss
+           } return ds > 0 ? xs / ds : Number.isNaN(fs) ? 0 : fs
```

#### 1039. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8821` → after: `L8404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8404) · [Before (L8821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8821)

```diff
-         WI = sI > 0 ? WI / sI : 1 / QI;
+         fs = xs > 0 ? fs / xs : 1 / Bs;
```

#### 1040. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8836` → after: `L8419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8419) · [Before (L8836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8836)

```diff
-           const II = this.gaitPhase + this.restGap() * (0, eI.p)(8 * sI, RI);
+           const ss = this.gaitPhase + this.restGap() * (0, Ys.t)(8 * xs, ds);
```

#### 1041. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8853` → after: `L8436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8436) · [Before (L8853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8853)

```diff
-         eI !== (null !== (WI = null === (QI = this.current) || void 0 === QI ? void 0 : QI.state) && void 0 !== WI ? WI : null) && (this.current = null === eI ? null : this.enter(eI, TI)), this.updateWeights(RI, sI)
+         Ys !== (null !== (fs = null === (Bs = this.current) || void 0 === Bs ? void 0 : Bs.state) && void 0 !== fs ? fs : null) && (this.current = null === Ys ? null : this.enter(Ys, Gs)), this.updateWeights(ds, xs)
```

#### 1042. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8868` → after: `L8451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8451) · [Before (L8868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8868)

```diff
-           const II = this.instances.reduce(((II, RI) => RI !== WI && (II === WI || RI.weight < II.weight) ? RI : II));
+           const ss = this.instances.reduce(((ss, ds) => ds !== fs && (ss === fs || ds.weight < ss.weight) ? ds : ss));
```

#### 1043. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8883` → after: `L8466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8466) · [Before (L8883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8883)

```diff
-         for (const AI of this.instances) AI.weight = AI === WI ? eI : AI.weight * OI, (AI === WI || AI.weight > gI) && (this.instances[lI++] = AI);
+         for (const Ns of this.instances) Ns.weight = Ns === fs ? Ys : Ns.weight * Es, (Ns === fs || Ns.weight > Xs) && (this.instances[qs++] = Ns);
```

#### 1044. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8890` → after: `L8473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8473) · [Before (L8890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8890)

```diff
-         this.inputs = new Float64Array(WI.k.Count), this.states = [], this.sleptSeconds = 0
+         this.inputs = new Float64Array(fs.g.Count), this.states = [], this.sleptSeconds = 0
```

#### 1045. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8893` → after: `L8476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8476) · [Before (L8893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8893)

```diff
-         for (let sI = 0; sI < WI.k.Count; sI++) this.inputs[sI] = II[sI];
+         for (let xs = 0; xs < fs.g.Count; xs++) this.inputs[xs] = ss[xs];
```

#### 1046. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8938-L8939` → after: `L8521-L8522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8521-L8522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8521-L8522) · [Before (L8938-L8939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8938-L8939)

```diff
-     var XI = sI(40692),
-       wI = sI(40750);
+     var Fs = xs(40753),
+       is = xs(40800);
```

#### 1047. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8957` → after: `L8540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8540) · [Before (L8957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8957)

```diff
-         return null !== (RI = this.indexByLowerName.get(II.toLowerCase())) && void 0 !== RI ? RI : -1
+         return null !== (ds = this.indexByLowerName.get(ss.toLowerCase())) && void 0 !== ds ? ds : -1
```

#### 1048. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8960-L8961` → after: `L8543-L8544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8543-L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8543-L8544) · [Before (L8960-L8961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8960-L8961)

```diff
-     var bI = sI(40707),
-       xI = sI(40718);
+     var us = xs(40764),
+       gs = xs(40772);
```

#### 1049. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8966` → after: `L8549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8549) · [Before (L8966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8966)

```diff
-         this.name = II, this.clip = RI, this.pool = sI, this.mode = QI, this.mask = TI, this.fadeInSeconds = eI, this.fadeOutSeconds = gI, this.speed = MI, this.elapsed = void 0, this.weight = 0, this.stopping = !1, this.heldInputs = new Float64Array(WI.e.length), this.elapsed =  … [truncated]
+         this.name = ss, this.clip = ds, this.pool = xs, this.mode = Bs, this.mask = Gs, this.fadeInSeconds = Ys, this.fadeOutSeconds = Xs, this.speed = rs, this.elapsed = void 0, this.weight = 0, this.stopping = !1, this.heldInputs = new Float64Array(fs.c.length), this.elapsed =  … [truncated]
```

#### 1050. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8974` → after: `L8557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8557) · [Before (L8974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L8974)

```diff
-         return II === xI.f.Once && (sI > 0 ? this.elapsed >= WI : this.elapsed > WI)
+         return ss === gs.l.Once && (xs > 0 ? this.elapsed >= fs : this.elapsed > fs)
```

#### 1051. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9005` → after: `L8588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8588) · [Before (L9005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9005)

```diff
-           sI.elapsed < RI.startDelaySeconds || (sI.weight = sI.fadeInSeconds > 0 ? Math.min(1, sI.weight + II / sI.fadeInSeconds) : 1, RI.loop === xI.f.Once && sI.weight >= 1 && sI.elapsed >= RI.startDelaySeconds + RI.lengthSeconds - sI.fadeOutSeconds * sI.speed && (sI.stopping = … [truncated]
+           xs.elapsed < ds.startDelaySeconds || (xs.weight = xs.fadeInSeconds > 0 ? Math.min(1, xs.weight + ss / xs.fadeInSeconds) : 1, ds.loop === gs.l.Once && xs.weight >= 1 && xs.elapsed >= ds.startDelaySeconds + ds.lengthSeconds - xs.fadeOutSeconds * xs.speed && (xs.stopping = … [truncated]
```

#### 1052. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9017-L9020` → after: `L8600-L8603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8600-L8603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8600-L8603) · [Before (L9017-L9020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9017-L9020)

```diff
-     var pI = sI(40733),
-       vI = sI(40755),
-       KI = sI(40304),
-       rI = sI(40724);
+     var Ss = xs(40781),
+       bs = xs(40804),
+       Ws = xs(40342),
+       cs = xs(40779);
```

#### 1053. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9027` → after: `L8610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8610) · [Before (L9027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9027)

```diff
-         this.pose = new KI.f(sI), this.accumulator = new KI.d(sI), this.inputs = new Float64Array(WI.k.Count + RI.filters.length), this.layers = RI.layers.map(((RI, sI) => new OI(RI, II.layerMasks[sI]))), this.runtimes = RI.pools.map((II => ({
+         this.pose = new Ws.f(xs), this.accumulator = new Ws.e(xs), this.inputs = new Float64Array(fs.g.Count + ds.filters.length), this.layers = ds.layers.map(((ds, xs) => new Es(ds, ss.layerMasks[xs]))), this.runtimes = ds.pools.map((ss => ({
```

#### 1054. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9032` → after: `L8615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8615) · [Before (L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9032)

```diff
-           return null !== (sI = II.variables.slots.get(RI.name)) && void 0 !== sI ? sI : -1
+           return null !== (xs = ss.variables.slots.get(ds.name)) && void 0 !== xs ? xs : -1
```

#### 1055. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9036` → after: `L8619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8619) · [Before (L9036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9036)

```diff
-             const TI = WI.e.indexOf(RI.variables[QI].input);
+             const Gs = fs.c.indexOf(ds.variables[Bs].input);
```

#### 1056. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9048` → after: `L8631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8631) · [Before (L9048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9048)

```diff
-         this.inputs[II] = Number.isFinite(RI) ? RI : 0
+         this.inputs[ss] = Number.isFinite(ds) ? ds : 0
```

#### 1057. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9066` → after: `L8649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8649) · [Before (L9066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9066)

```diff
-         for (let RI = 0; RI < WI.e.length; RI++) II.heldInputs[RI] = this.inputs[WI.e[RI]];
+         for (let ds = 0; ds < fs.c.length; ds++) ss.heldInputs[ds] = this.inputs[fs.c[ds]];
```

#### 1058. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9075` → after: `L8658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8658) · [Before (L9075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9075)

```diff
-           gI = (0, pI.j)(this.rigged.binding.pools, II);
+           Xs = (0, Ss.i)(this.rigged.binding.pools, ss);
```

#### 1059. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9080` → after: `L8663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8663) · [Before (L9080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9080)

```diff
-         } = gI, lI = LI(sI, 0, 1), AI = (lI > 0 || 0 === eI ? MI.startDelaySeconds + lI * MI.lengthSeconds : 0) + LI(QI, 0, ZI) * eI, cI = new SI(dI + MI.id, MI, OI, bI.l.Add, null, TI, TI, eI, AI);
+         } = Xs, qs = ys(xs, 0, 1), Ns = (qs > 0 || 0 === Ys ? rs.startDelaySeconds + qs * rs.lengthSeconds : 0) + ys(Bs, 0, Ts) * Ys, Ks = new es(Hs + rs.id, rs, Es, us.e.Add, null, Gs, Gs, Ys, Ns);
```

#### 1060. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9084` → after: `L8667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8667) · [Before (L9084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9084)

```diff
-         const RI = (0, pI.j)(this.rigged.binding.pools, II);
+         const ds = (0, Ss.i)(this.rigged.binding.pools, ss);
```

#### 1061. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9088` → after: `L8671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8671) · [Before (L9088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9088)

```diff
-         const RI = (0, pI.j)(this.rigged.binding.pools, II);
+         const ds = (0, Ss.i)(this.rigged.binding.pools, ss);
```

#### 1062. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9099` → after: `L8682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8682) · [Before (L9099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9099)

```diff
-         const sI = Math.max(0, Number.isFinite(II) ? II : 0);
+         const xs = Math.max(0, Number.isFinite(ss) ? ss : 0);
```

#### 1063. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9106` → after: `L8689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8689) · [Before (L9106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9106)

```diff
-         const TI = this.travelBacklog * (0, eI.p)(20, sI);
+         const Gs = this.travelBacklog * (0, Ys.t)(20, xs);
```

#### 1064. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9114` → after: `L8697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8697) · [Before (L9114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9114)

```diff
-               for (let sI = 0; sI < II.length; sI++) RI[WI.k.Count + sI] = (0, WI.l)(II[sI], RI)
+               for (let xs = 0; xs < ss.length; xs++) ds[fs.g.Count + xs] = (0, fs.h)(ss[xs], ds)
```

#### 1065. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9132-L9133` → after: `L8715-L8716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8715-L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8715-L8716) · [Before (L9132-L9133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9132-L9133)

```diff
-               const QI = (0, WI.l)(II[sI], RI);
-               if (Math.abs(RI[WI.k.Count + sI] - QI) > 1e-6 * Math.max(1, Math.abs(QI))) return !1
+               const Bs = (0, fs.h)(ss[xs], ds);
+               if (Math.abs(ds[fs.g.Count + xs] - Bs) > 1e-6 * Math.max(1, Math.abs(Bs))) return !1
```

#### 1066. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9146-L9147` → after: `L8729-L8730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8729-L8730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8729-L8730) · [Before (L9146-L9147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9146-L9147)

```diff
-             gI = (0, WI.l)(TI, this.inputs),
-             MI = WI.k.Count + QI,
+             Xs = (0, fs.h)(Gs, this.inputs),
+             rs = fs.g.Count + Bs,
```

#### 1067. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9150` → after: `L8733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8733) · [Before (L9150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9150)

```diff
-           this.inputs[MI] = RI ? gI : OI + (gI - OI) * (0, eI.p)(lI, II)
+           this.inputs[rs] = ds ? Xs : Es + (Xs - Es) * (0, Ys.t)(qs, ss)
```

#### 1068. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9158` → after: `L8741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8741) · [Before (L9158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9158)

```diff
-           (0, WI.n)(QI, this.inputs, this.ageSeconds, II, this.travelled);
+           (0, fs.j)(Bs, this.inputs, this.ageSeconds, ss, this.travelled);
```

#### 1069. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9187` → after: `L8770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8770) · [Before (L9187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9187)

```diff
-         MI && this.accumulator.applyTo(this.pose, II.weight, TI.mode === bI.l.Override), this.accumulator.clear()
+         rs && this.accumulator.applyTo(this.pose, ss.weight, Gs.mode === us.e.Override), this.accumulator.clear()
```

#### 1070. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9200` → after: `L8783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8783) · [Before (L9200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9200)

```diff
-           WI.strideBlocks > 0 ? zI = II.gaitPhase * TI.lengthSeconds : (II.elapsed[OI] = cI ? nI(TI, II.elapsed[OI], sI * MI, lI) : II.elapsed[OI] + sI * MI, zI = (0, vI.e)(TI, II.elapsed[OI])), II.childTimes[OI] = zI, cI && !Number.isNaN(zI) && this.sampleClip(TI, lI, zI, AI, RI … [truncated]
+           fs.strideBlocks > 0 ? ws = ss.gaitPhase * Gs.lengthSeconds : (ss.elapsed[Es] = Ks ? Us(Gs, ss.elapsed[Es], xs * rs, qs) : ss.elapsed[Es] + xs * rs, ws = (0, bs.f)(Gs, ss.elapsed[Es])), ss.childTimes[Es] = ws, Ks && !Number.isNaN(ws) && this.sampleClip(Gs, qs, ws, Ns, ds … [truncated]
```

#### 1071. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9212` → after: `L8795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8795) · [Before (L9212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9212)

```diff
-               QI = (0, vI.e)(WI.clip, WI.elapsed);
+               Bs = (0, bs.f)(fs.clip, fs.elapsed);
```

#### 1072. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9220` → after: `L8803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8803) · [Before (L9220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9220)

```diff
-           this.accumulator.applyTo(this.pose, 1, II.mode === bI.l.Override, !0), this.accumulator.clear()
+           this.accumulator.applyTo(this.pose, 1, ss.mode === us.e.Override, !0), this.accumulator.clear()
```

#### 1073. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9225` → after: `L8808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8808) · [Before (L9225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9225)

```diff
-         const TI = WI * Math.max(0, (0, vI.b)(II.blendWeight, RI));
+         const Gs = fs * Math.max(0, (0, bs.c)(ss.blendWeight, ds));
```

#### 1074. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9228` → after: `L8811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8811) · [Before (L9228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9228)

```diff
-           MI = II.loop === xI.f.Loop,
+           rs = ss.loop === gs.l.Loop,
```

#### 1075. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9237` → after: `L8820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8820) · [Before (L9237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9237)

```diff
-             (0, vI.f)(AI.rotation, sI, MI, RI, lI);
+             (0, bs.h)(Ns.rotation, xs, rs, ds, qs);
```

#### 1076. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9241` → after: `L8824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8824) · [Before (L9241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9241)

```diff
-             (0, vI.f)(AI.position, sI, MI, RI, lI);
+             (0, bs.h)(Ns.position, xs, rs, ds, qs);
```

#### 1077. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9245` → after: `L8828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8828) · [Before (L9245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9245)

```diff
-             (0, vI.f)(AI.scale, sI, MI, RI, lI);
+             (0, bs.h)(Ns.scale, xs, rs, ds, qs);
```

#### 1078. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9256` → after: `L8839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8839) · [Before (L9256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9256)

```diff
-         return sI < 0 ? II.constant : sI < WI.k.Count ? RI[sI] : this.inputs[sI]
+         return xs < 0 ? ss.constant : xs < fs.g.Count ? ds[xs] : this.inputs[xs]
```

#### 1079. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9270` → after: `L8853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8853) · [Before (L9270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9270)

```diff
-           inputs: [...[...WI.g].map((II => {
+           inputs: [...[...fs.f].map((ss => {
```

#### 1080. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9279-L9280` → after: `L8862-L8863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8862-L8863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8862-L8863) · [Before (L9279-L9280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9279-L9280)

```diff
-             raw: (0, WI.l)(II, this.inputs),
-             value: this.inputs[WI.k.Count + RI]
+             raw: (0, fs.h)(ss, this.inputs),
+             value: this.inputs[fs.g.Count + ds]
```

#### 1081. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9319` → after: `L8902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8902) · [Before (L9319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9319)

```diff
-       return Number.isNaN(II) ? WI : Math.min(sI, Math.max(RI, II))
+       return Number.isNaN(ss) ? fs : Math.min(xs, Math.max(ds, ss))
```

#### 1082. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9321-L9322` → after: `L8904-L8905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8904-L8905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8904-L8905) · [Before (L9321-L9322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9321-L9322)

```diff
-     var CI = sI(40699),
-       FI = sI(5196);
+     var Zs = xs(40757),
+       Cs = xs(5140);
```

#### 1083. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9326` → after: `L8909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8909) · [Before (L9326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9326)

```diff
-     function VI(II, RI) {
+     function as(ss, ds) {
```

#### 1084. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9328` → after: `L8911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8911) · [Before (L9328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9328)

```diff
-         (sI.severity === xI.b.Error ? console.error : console.warn)(`Animation for ${II}: ${sI.source}: ${sI.message}`)
+         (xs.severity === gs.e.Error ? console.error : console.warn)(`Animation for ${ss}: ${xs.source}: ${xs.message}`)
```

#### 1085. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9333` → after: `L8916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8916) · [Before (L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9333)

```diff
-           this.bindings = new Map, this.pack = null, this.drawnWithPlayerRig = () => !1, this.rigged = new WeakMap, this.o_ = 0
+           this.bindings = new Map, this.pack = null, this.drawnWithPlayerRig = () => !1, this.rigged = new WeakMap, this.Rss = 0
```

#### 1086. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9336` → after: `L8919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8919) · [Before (L9336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9336)

```diff
-           return this.o_
+           return this.Rss
```

#### 1087. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9339` → after: `L8922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8922) · [Before (L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9339)

```diff
-           this.o_++
+           this.Rss++
```

#### 1088. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9362` → after: `L8945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8945) · [Before (L9362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9362)

```diff
-           return [sI, WI].some((sI => null !== sI && new wI.b(sI, new kI(II, RI)).animatesAnyBone))
+           return [xs, fs].some((xs => null !== xs && new is.c(xs, new ps(ss, ds)).animatesAnyBone))
```

#### 1089. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9372` → after: `L8955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8955) · [Before (L9372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9372)

```diff
-             for (const II of null === QI ? [] : (0, wI.f)(QI)) WI.add(II);
+             for (const ss of null === Bs ? [] : (0, is.g)(Bs)) fs.add(ss);
```

#### 1090. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9388` → after: `L8971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8971) · [Before (L9388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9388)

```diff
-               WI = Array.from(QI, (II => null !== II && void 0 !== II ? II : "")), BI.set(sI, WI)
+               fs = Array.from(Bs, (ss => null !== ss && void 0 !== ss ? ss : "")), os.set(xs, fs)
```

#### 1091. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9405` → after: `L8988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8988) · [Before (L9405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9405)

```diff
-             QI = new wI.b(RI, new kI(II, sI));
+             Bs = new is.c(ds, new ps(ss, xs));
```

#### 1092. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9407` → after: `L8990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8990) · [Before (L9407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9407)

```diff
-             VI(TI ? `${II} (texture pack)` : II, QI.diagnostics), TI && !QI.animatesAnyBone && console.error(`Animation for ${II} (texture pack): its clips move none of the model's bones (Root alone, the whole model, doesn't count), so it plays its own animation`), WI.set(sI, QI)
+             as(Gs ? `${ss} (texture pack)` : ss, Bs.diagnostics), Gs && !Bs.animatesAnyBone && console.error(`Animation for ${ss} (texture pack): its clips move none of the model's bones (Root alone, the whole model, doesn't count), so it plays its own animation`), fs.set(xs, Bs)
```

#### 1093. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9416-L9419` → after: `L8999-L9002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8999-L9002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L8999-L9002) · [Before (L9416-L9419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9416-L9419)

```diff
-           const RI = (0, XI.d)(),
-             sI = CI.c.has(II) || this.drawnWithPlayerRig(II),
-             WI = (0, CI.l)(RI, sI ? mI : II, []);
-           VI(II, WI.diagnostics);
+           const ds = (0, Fs.e)(),
+             xs = Zs.h.has(ss) || this.drawnWithPlayerRig(ss),
+             fs = (0, Zs.n)(ds, xs ? zs : ss, []);
+           as(ss, fs.diagnostics);
```

#### 1094. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9422-L9423` → after: `L9005-L9006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9005-L9006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9005-L9006) · [Before (L9422-L9423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9422-L9423)

```diff
-             const sI = (0, CI.o)(this.getPack(), RI, II);
-             VI(`${II} (texture pack)`, sI.diagnostics), QI = sI.binding
+             const xs = (0, Zs.q)(this.getPack(), ds, ss);
+             as(`${ss} (texture pack)`, xs.diagnostics), Bs = xs.binding
```

#### 1095. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9431` → after: `L9014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9014) · [Before (L9431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9431)

```diff
-           null === this.pack && (this.pack = (0, CI.s)(null !== null ? null : (0, FI.e)(), "texturePack"), VI("the texture pack", this.pack.diagnostics));
+           null === this.pack && (this.pack = (0, Zs.u)(null !== null ? null : (0, Cs.d)(), "texturePack"), as("the texture pack", this.pack.diagnostics));
```

#### 1096. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9437` → after: `L9020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9020) · [Before (L9437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9437)

```diff
-   40685: (II, RI, sI) => {
+   40745: (ss, ds, xs) => {
```

#### 1097. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9439-L9444` → after: `L9022-L9027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9022-L9027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9022-L9027) · [Before (L9439-L9444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9439-L9444)

```diff
-       e: () => JI,
-       f: () => qI,
-       i: () => AI,
-       k: () => lI,
-       o: () => zI,
-       q: () => cI
+       b: () => Ls,
+       c: () => Vs,
+       d: () => Ns,
+       g: () => qs,
+       h: () => ws,
+       k: () => Ks
```

#### 1098. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9446-L9450` → after: `L9029-L9033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9029-L9033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9029-L9033) · [Before (L9446-L9450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9446-L9450)

```diff
-     var WI = sI(40692),
-       QI = sI(40755),
-       TI = sI(40718),
-       eI = sI(40281),
-       gI = sI(40724);
+     var fs = xs(40753),
+       Bs = xs(40804),
+       Gs = xs(40772),
+       Ys = xs(40323),
+       Xs = xs(40779);
```

#### 1099. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9459` → after: `L9042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9042) · [Before (L9459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9459)

```diff
-           null !== RI ? (WI.push(eI), QI.push(RI)) : console.warn(`${II.id} animates ${eI.name}, which the model has no node for`)
+           null !== ds ? (fs.push(Ys), Bs.push(ds)) : console.warn(`${ss.id} animates ${Ys.name}, which the model has no node for`)
```

#### 1100. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9467` → after: `L9050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9050) · [Before (L9467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9467)

```diff
-           (0, eI.f)(II.x, II.y, II.z, II.w, TI), this.restEuler.set(TI, 3 * gI)
+           (0, Ys.g)(ss.x, ss.y, ss.z, ss.w, Gs), this.restEuler.set(Gs, 3 * Xs)
```

#### 1101. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9498` → after: `L9081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9081) · [Before (L9498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9498)

```diff
-         } = this, qI = (0, QI.e)(RI, II);
+         } = this, Vs = (0, Bs.f)(ds, ss);
```

#### 1102. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9500` → after: `L9083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9083) · [Before (L9500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9500)

```diff
-         const XI = RI.loop === TI.f.Loop,
+         const Fs = ds.loop === Gs.l.Loop,
```

#### 1103. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9508` → after: `L9091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9091) · [Before (L9508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9508)

```diff
-           if (null !== II && (wI ? WI.fill(0) : (0, QI.f)(II, qI, XI, sI, WI), (0, eI.l)(lI[EI] + WI[0], lI[EI + 1] + WI[1], lI[EI + 2] + WI[2], this.trigs[TI], OI), AI.set(OI, 4 * TI)), null !== RI) {
+           if (null !== ss && (is ? fs.fill(0) : (0, Bs.h)(ss, Vs, Fs, xs, fs), (0, Ys.m)(qs[Os] + fs[0], qs[Os + 1] + fs[1], qs[Os + 2] + fs[2], this.trigs[Gs], Es), Ns.set(Es, 4 * Gs)), null !== ds) {
```

#### 1104. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9512` → after: `L9095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9095) · [Before (L9512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9512)

```diff
-             wI ? WI.fill(0) : (0, QI.f)(RI, qI, XI, sI, WI), cI[EI] = II.x + WI[0] * MI, cI[EI + 1] = II.y + WI[1] * MI, cI[EI + 2] = II.z + WI[2] * MI
+             is ? fs.fill(0) : (0, Bs.h)(ds, Vs, Fs, xs, fs), Ks[Os] = ss.x + fs[0] * rs, Ks[Os + 1] = ss.y + fs[1] * rs, Ks[Os + 2] = ss.z + fs[2] * rs
```

#### 1105. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9518` → after: `L9101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9101) · [Before (L9518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9518)

```diff
-             wI ? WI.fill(1) : (0, QI.f)(gI, qI, XI, sI, WI), zI[EI] = II.x * WI[0], zI[EI + 1] = II.y * WI[1], zI[EI + 2] = II.z * WI[2]
+             is ? fs.fill(1) : (0, Bs.h)(Xs, Vs, Fs, xs, fs), ws[Os] = ss.x * fs[0], ws[Os + 1] = ss.y * fs[1], ws[Os + 2] = ss.z * fs[2]
```

#### 1106. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9527-L9528` → after: `L9110-L9111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9110-L9111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9110-L9111) · [Before (L9527-L9528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9527-L9528)

```diff
-       } = (0, WI.d)(), QI = sI.find(II);
-       return null === QI ? (console.warn(`Cosmetic clip ${II} is not a built-in clip`), null) : new OI(QI, sI.variables.createValues(), RI)
+       } = (0, fs.e)(), Bs = xs.find(ss);
+       return null === Bs ? (console.warn(`Cosmetic clip ${ss} is not a built-in clip`), null) : new Es(Bs, xs.variables.createValues(), ds)
```

#### 1107. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9535` → after: `L9118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9118) · [Before (L9535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9535)

```diff
-         scale: II.KA.clone()
+         scale: ss.yE.clone()
```

#### 1108. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9549` → after: `L9132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9132) · [Before (L9549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9549)

```diff
-         gI.rotationQuaternion.set(sI[II], sI[II + 1], sI[II + 2], sI[II + 3]), gI.position.set(WI[eI], WI[eI + 1], WI[eI + 2]), gI.KA.set(QI[eI], QI[eI + 1], QI[eI + 2])
+         Xs.rotationQuaternion.set(xs[ss], xs[ss + 1], xs[ss + 2], xs[ss + 3]), Xs.position.set(fs[Ys], fs[Ys + 1], fs[Ys + 2]), Xs.yE.set(Bs[Ys], Bs[Ys + 1], Bs[Ys + 2])
```

#### 1109. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9572` → after: `L9155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9155) · [Before (L9572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9572)

```diff
-           return null !== (RI = WI.get(II)) && void 0 !== RI ? RI : null
+           return null !== (ds = fs.get(ss)) && void 0 !== ds ? ds : null
```

#### 1110. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9608` → after: `L9191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9191) · [Before (L9608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9608)

```diff
-   41292: (II, RI, sI) => {
+   41356: (ss, ds, xs) => {
```

#### 1111. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9610` → after: `L9193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9193) · [Before (L9610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9610)

```diff
-       e: () => MI
+       c: () => rs
```

#### 1112. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9612-L9613` → after: `L9195-L9196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9195-L9196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9195-L9196) · [Before (L9612-L9613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9612-L9613)

```diff
-     var WI = sI(40238),
-       QI = sI(40235);
+     var fs = xs(40271),
+       Bs = xs(40264);
```

#### 1113. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9616` → after: `L9199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9199) · [Before (L9616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9616)

```diff
-       gI = new WI.VJ;
+       Xs = new fs.kK;
```

#### 1114. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9620` → after: `L9203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9203) · [Before (L9620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9620)

```diff
-       const OI = II.zK.getState(RI, "animator");
+       const Es = ss.uH.getState(ds, "animator");
```

#### 1115. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9624` → after: `L9207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9207) · [Before (L9624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9624)

```diff
-         sG: AI
+         Y_: Ns
```

#### 1116. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9627` → after: `L9210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9210) · [Before (L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9627)

```diff
-       const cI = null !== (MI = OI.getDrawnNode(TI)) && void 0 !== MI ? MI : OI.getDrawnNode(eI);
+       const Ks = null !== (rs = Es.getDrawnNode(Gs)) && void 0 !== rs ? rs : Es.getDrawnNode(Ys);
```

#### 1117. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9630` → after: `L9213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9213) · [Before (L9630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9630)

```diff
-       null !== zI && (WI.VJ.TransformNormalFromFloatsToRef(cI.currentPosX, cI.currentPosY, cI.currentPosZ, lI.getNodeWorldMatrix(AI, zI), gI), sI[0] += gI.x, sI[1] += gI.y, sI[2] += gI.z)
+       null !== ws && (fs.kK.TransformNormalFromFloatsToRef(Ks.currentPosX, Ks.currentPosY, Ks.currentPosZ, qs.getNodeWorldMatrix(Ns, ws), Xs), xs[0] += Xs.x, xs[1] += Xs.y, xs[2] += Xs.z)
```

#### 1118. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9633` → after: `L9216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9216) · [Before (L9633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9633)

```diff
-   41028: (II, RI, sI) => {
+   41091: (ss, ds, xs) => {
```

#### 1119. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9636-L9637` → after: `L9220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9220) · [Before (L9636-L9637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9636-L9637)

```diff
-       h: () => gI,
-       j: () => eI
+       h: () => Ys
```

#### 1120. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9639-L9640` → after: `L9222-L9223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9222-L9223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9222-L9223) · [Before (L9639-L9640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9639-L9640)

```diff
-     var WI = sI(5109),
-       QI = sI(40958);
+     var fs = xs(5046),
+       Bs = xs(41035);
```

#### 1121. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9644` → after: `L9227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9227) · [Before (L9644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9644)

```diff
-       return WI.c.getImagesPerAtlas().length > 1 && QI.c.Aq()
+       return fs.c.getImagesPerAtlas().length > 1 && Bs.b.Vw()
```

#### 1122. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9649` → after: `L9232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9232) · [Before (L9649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9649)

```diff
-       return sI ? QI : (II + QI) / WI.c.getImagesPerAtlas()[0]
+       return xs ? Bs : (ss + Bs) / fs.c.getImagesPerAtlas()[0]
```

#### 1123. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9652` → after: `L9235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9235) · [Before (L9652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9652)

```diff
-   41063: (II, RI, sI) => {
+   41121: (ss, ds, xs) => {
```

#### 1124. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9656-L9658` → after: `L9241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9241) · [Before (L9656-L9658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9656-L9658)

```diff
-       h: () => CI,
-       n: () => UI,
-       r: () => iI
+       l: () => As
```

#### 1125. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9660-L9662` → after: `L9243-L9245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9243-L9245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9243-L9245) · [Before (L9660-L9662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9660-L9662)

```diff
-     var WI = sI(40238),
-       QI = sI(5964),
-       TI = sI(11309),
+     var fs = xs(40271),
+       Bs = xs(5860),
+       Gs = xs(11351),
```

#### 1126. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9664-L9674` → after: `L9247-L9257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9247-L9257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9247-L9257) · [Before (L9664-L9674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9664-L9674)

```diff
-       gI = sI(40338),
-       MI = sI(40432),
-       OI = sI(41081),
-       lI = sI(40412),
-       AI = sI(40989),
-       cI = sI(41078),
-       zI = sI(5149),
-       JI = sI(41066),
-       qI = sI(40331),
-       XI = sI(5109),
-       wI = sI(5114);
+       Xs = xs(40380),
+       rs = xs(40455),
+       Es = xs(41142),
+       qs = xs(40434),
+       Ns = xs(41064),
+       Ks = xs(41139),
+       ws = xs(5090),
+       Ls = xs(41124),
+       Vs = xs(40375),
+       Fs = xs(5046),
+       is = xs(5051);
```

#### 1127. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9692` → after: `L9275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9275) · [Before (L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9692)

```diff
-               const WI = [...null !== (RI = II.extensionsUsed) && void 0 !== RI ? RI : [], ...null !== (sI = II.extensionsRequired) && void 0 !== sI ? sI : []];
+               const fs = [...null !== (ds = ss.extensionsUsed) && void 0 !== ds ? ds : [], ...null !== (xs = ss.extensionsRequired) && void 0 !== xs ? xs : []];
```

#### 1128. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9695-L9696` → after: `L9278-L9279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9278-L9279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9278-L9279) · [Before (L9695-L9696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9695-L9696)

```diff
-           const zI = null !== (RI = AI.materials) && void 0 !== RI ? RI : [],
-             JI = null !== (sI = AI.meshes) && void 0 !== sI ? sI : [];
+           const ws = null !== (ds = Ns.materials) && void 0 !== ds ? ds : [],
+             Ls = null !== (xs = Ns.meshes) && void 0 !== xs ? xs : [];
```

#### 1129. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9698` → after: `L9281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9281) · [Before (L9698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9698)

```diff
-           const qI = null !== (WI = JI[0].primitives) && void 0 !== WI ? WI : [];
+           const Vs = null !== (fs = Ls[0].primitives) && void 0 !== fs ? fs : [];
```

#### 1130. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9702` → after: `L9285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9285) · [Before (L9702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9702)

```diff
-               const sI = null !== (RI = II.nodes) && void 0 !== RI ? RI : [];
+               const xs = null !== (ds = ss.nodes) && void 0 !== ds ? ds : [];
```

#### 1131. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9706` → after: `L9289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9289) · [Before (L9706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9706)

```diff
-             wI = null !== (QI = XI.pbrMetallicRoughness) && void 0 !== QI ? QI : {},
+             is = null !== (Bs = Fs.pbrMetallicRoughness) && void 0 !== Bs ? Bs : {},
```

#### 1132. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9710` → after: `L9293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9293) · [Before (L9710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9710)

```diff
-           return JSON.stringify([EI, kI, null !== (TI = wI.baseColorFactor) && void 0 !== TI ? TI : [1, 1, 1, 1], null !== (eI = XI.emissiveFactor) && void 0 !== eI ? eI : [0, 0, 0], null !== (gI = XI.doubleSided) && void 0 !== gI && gI, null !== (MI = XI.alphaMode) && void 0 !== … [truncated]
+           return JSON.stringify([Os, ps, null !== (Gs = is.baseColorFactor) && void 0 !== Gs ? Gs : [1, 1, 1, 1], null !== (Ys = Fs.emissiveFactor) && void 0 !== Ys ? Ys : [0, 0, 0], null !== (Xs = Fs.doubleSided) && void 0 !== Xs && Xs, null !== (rs = Fs.alphaMode) && void 0 !== … [truncated]
```

#### 1133. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9739` → after: `L9322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9322) · [Before (L9739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9739)

```diff
-         if ("extensions" === RI && Object.keys(null !== sI && void 0 !== sI ? sI : {}).some((II => !HI.has(II))) || vI(sI)) return !0
+         if ("extensions" === ds && Object.keys(null !== xs && void 0 !== xs ? xs : {}).some((ss => !Rs.has(ss))) || bs(xs)) return !0
```

#### 1134. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9751` → after: `L9334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9334) · [Before (L9751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9751)

```diff
-       const qI = null !== (eI = JI.byteOffset) && void 0 !== eI ? eI : 0,
+       const Vs = null !== (Ys = Ls.byteOffset) && void 0 !== Ys ? Ys : 0,
```

#### 1135. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9757` → after: `L9340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9340) · [Before (L9757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9757)

```diff
-       return [(kI = RI.subarray(qI, qI + XI), `${rI(kI,2166136261).toString(16)}-${rI(kI,1867293075).toString(16)}-${kI.length}`), zI.mimeType, null !== (gI = sI.texCoord) && void 0 !== gI ? gI : 0, null !== (MI = wI.wrapS) && void 0 !== MI ? MI : xI, null !== (OI = wI.wrapT) &&  … [truncated]
+       return [(ps = ds.subarray(Vs, Vs + Fs), `${cs(ps,2166136261).toString(16)}-${cs(ps,1867293075).toString(16)}-${ps.length}`), ws.mimeType, null !== (Xs = xs.texCoord) && void 0 !== Xs ? Xs : 0, null !== (rs = is.wrapS) && void 0 !== rs ? rs : gs, null !== (Es = is.wrapT) &&  … [truncated]
```

#### 1136. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9765-L9768` → after: `L9348-L9351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9348-L9351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9348-L9351) · [Before (L9765-L9768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9765-L9768)

```diff
-     var dI = sI(41073),
-       jI = sI(40449),
-       nI = sI(40401),
-       ZI = sI(2854);
+     var Hs = xs(41131),
+       vs = xs(40469),
+       Us = xs(40422),
+       Ts = xs(2807);
```

#### 1137. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9773` → after: `L9356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9356) · [Before (L9773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9773)

```diff
-       return LI * (null !== (RI = II.modelScale) && void 0 !== RI ? RI : 1)
+       return ys * (null !== (ds = ss.modelScale) && void 0 !== ds ? ds : 1)
```

#### 1138. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9782` → after: `L9365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9365) · [Before (L9782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9782)

```diff
-       } = null !== (RI = II.customModelInfo) && void 0 !== RI ? RI : {}, MI = null !== (sI = null === (WI = II.model) || void 0 === WI ? void 0 : WI.split("|")) && void 0 !== sI ? sI : [], OI = MI.includes("rotatable") && QI.f.includes(MI[0]), lI = OI || "CustomModel" === MI[0];
+       } = null !== (ds = ss.customModelInfo) && void 0 !== ds ? ds : {}, rs = null !== (xs = null === (fs = ss.model) || void 0 === fs ? void 0 : fs.split("|")) && void 0 !== xs ? xs : [], Es = rs.includes("rotatable") && Bs.f.includes(rs[0]), qs = Es || "CustomModel" === rs[0];
```

#### 1139. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9785-L9787` → after: `L9368-L9370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9368-L9370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9368-L9370) · [Before (L9785-L9787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9785-L9787)

```diff
-         yOffset: lI ? TI : 0,
-         yRotation: OI ? eI : 0,
-         xRotation: OI ? gI : 0
+         yOffset: qs ? Gs : 0,
+         yRotation: Es ? Ys : 0,
+         xRotation: Es ? Xs : 0
```

#### 1140. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9792-L9793` → after: `L9375-L9376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9375-L9376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9375-L9376) · [Before (L9792-L9793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9792-L9793)

```diff
-       const RI = TI.l[II.meta.rootName];
-       return (0, eI.L)(II.blockModel) || II.blockModel === RI.blockModel ? RI : II
+       const ds = Gs.f[ss.meta.rootName];
+       return (0, Ys.P)(ss.blockModel) || ss.blockModel === ds.blockModel ? ds : ss
```

#### 1141. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9796` → after: `L9379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9379) · [Before (L9796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9796)

```diff
-       VI = new Map,
+       as = new Map,
```

#### 1142. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9820-L9821` → after: `L9403-L9404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9403-L9404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9403-L9404) · [Before (L9820-L9821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9820-L9821)

```diff
-         emissiveColor: null !== (RI = null === (sI = II.emissiveColor) || void 0 === sI ? void 0 : sI.join(",")) && void 0 !== RI ? RI : "",
-         textureAnimation: II.textureAnimation ? `${II.textureAnimation.frames}x${II.textureAnimation.animationInterval}` : ""
+         emissiveColor: null !== (ds = null === (xs = ss.emissiveColor) || void 0 === xs ? void 0 : xs.join(",")) && void 0 !== ds ? ds : "",
+         textureAnimation: ss.textureAnimation ? `${ss.textureAnimation.frames}x${ss.textureAnimation.animationInterval}` : ""
```

#### 1143. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9839` → after: `L9422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9422) · [Before (L9839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9839)

```diff
-           WI = pI((0, zI.b)(sI.base64))
+           fs = Ss((0, ws.d)(xs.base64))
```

#### 1144. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9845` → after: `L9428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9428) · [Before (L9845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9845)

```diff
-       return null === WI ? null : `${WI}|${tI(sI)}`
+       return null === fs ? null : `${fs}|${ms(xs)}`
```

#### 1145. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9849` → after: `L9432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9432) · [Before (L9849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9849)

```diff
-       if ((0, JI.d)(II), !RI.blockModel) throw new Error(`"${RI.name}" has a GLB model type ("${RI.model}") but no blockModel`);
+       if ((0, Ls.b)(ss), !ds.blockModel) throw new Error(`"${ds.name}" has a GLB model type ("${ds.model}") but no blockModel`);
```

#### 1146. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9879` → after: `L9462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9462) · [Before (L9879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9879)

```diff
-         zI = null === eI ? void 0 : VI.get(eI),
+         ws = null === Ys ? void 0 : as.get(Ys),
```

#### 1147. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9897` → after: `L9480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9480) · [Before (L9897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9897)

```diff
-           const xI = await (0, jI.i)("", II, EI, kI, (async RI => {
+           const gs = await (0, vs.j)("", ss, Os, ps, (async ds => {
```

#### 1148. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9912-L9913` → after: `L9495-L9496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9495-L9496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9495-L9496) · [Before (L9912-L9913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9912-L9913)

```diff
-                   name: `${TI}BlockModelMeshMat`,
-                   Uq: II,
+                   name: `${Gs}BlockModelMeshMat`,
+                   Dw: ss,
```

#### 1149. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9915` → after: `L9498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9498) · [Before (L9915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9915)

```diff
-                     ...(0, dI.b)(RI, QI, GI, !!zI.unlit),
+                     ...(0, Hs.d)(ds, Bs, Ps, !!ws.unlit),
```

#### 1150. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9922` → after: `L9505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9505) · [Before (L9922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9922)

```diff
-                     fillMode: 0 === WI.primitive.mode ? gI.e.PointListDrawMode : gI.e.TriangleFillMode
+                     fillMode: 0 === fs.primitive.mode ? Xs.b.PointListDrawMode : Xs.b.TriangleFillMode
```

#### 1151. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9925` → after: `L9508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9508) · [Before (L9925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9925)

```diff
-                     (0, lI.o)(II, AI.d, (0, AI.i)(JI.frames, JI.animationInterval))
+                     (0, qs.w)(ss, Ns.c, (0, Ns.i)(Ls.frames, Ls.animationInterval))
```

#### 1152. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9932` → after: `L9515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9515) · [Before (L9932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9932)

```diff
-             const cI = (await Promise.allSettled([RI.decodeGeometries(), OI && (0, MI.q)(OI)])).find((II => "rejected" === II.status));
+             const Ks = (await Promise.allSettled([ds.decodeGeometries(), Es && (0, rs.o)(Es)])).find((ss => "rejected" === ss.status));
```

#### 1153. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9942` → after: `L9525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9525) · [Before (L9942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9942)

```diff
-           if (!bI) throw new Error(`"${TI}" imported no renderable mesh`);
+           if (!us) throw new Error(`"${Gs}" imported no renderable mesh`);
```

#### 1154. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9946` → after: `L9529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9529) · [Before (L9946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9946)

```diff
-           } = bI, pI = null !== (QI = bI.material) && void 0 !== QI ? QI : await sI, vI = (0, qI.l)(xI, SI);
+           } = us, Ss = null !== (Bs = us.material) && void 0 !== Bs ? Bs : await xs, bs = (0, Vs.r)(gs, es);
```

#### 1155. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9949` → after: `L9532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9532) · [Before (L9949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9949)

```diff
-           (0, cI.f)(vI, xI.worldMatrix(SI, !0, eI.scale), !0);
+           (0, Ks.m)(bs, gs.worldMatrix(es, !0, Ys.scale), !0);
```

#### 1156. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9958` → after: `L9541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9541) · [Before (L9958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9958)

```diff
-           KI.isIdentity() || (0, cI.f)(vI, KI.m, !0);
+           Ws.isIdentity() || (0, Ks.m)(bs, Ws.m, !0);
```

#### 1157. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9960-L9962` → after: `L9543-L9545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9543-L9545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9543-L9545) · [Before (L9960-L9962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9960-L9962)

```diff
-           zI.unlit || HI || (vI.named.color = (0, qI.k)(vI.positions.length / 3, qI.c, vI.named.color));
-           const rI = (0, OI.m)((0, ZI.h)().dA, `${TI}blockGlbMesh`, vI);
-           return rI.sideOrientation = gI.e.ClockWiseSideOrientation, rI.rotationQuaternion = SI.part ? null : WI.Quaternion.Identity(), rI.hasVertexAlpha = !SI.primitive.draco && (0, dI.c)(SI.primitive), rI.material = pI, rI.uq = !1, rI
+           ws.unlit || Rs || (bs.named.color = (0, Vs.n)(bs.positions.length / 3, Vs.c, bs.named.color));
+           const cs = (0, Es.q)((0, Ts.e)().CE, `${Gs}blockGlbMesh`, bs);
+           return cs.sideOrientation = Xs.b.ClockWiseSideOrientation, cs.rotationQuaternion = es.part ? null : fs.Quaternion.Identity(), cs.hasVertexAlpha = !es.primitive.draco && (0, Hs.g)(es.primitive), cs.material = Ss, cs.jL = !1, cs
```

#### 1158. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9968` → after: `L9551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9551) · [Before (L9968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9968)

```diff
-         II.catch((() => {})), VI.set(eI, II)
+         ss.catch((() => {})), as.set(Ys, ss)
```

#### 1159. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9971` → after: `L9554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9554) · [Before (L9971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9971)

```diff
-         mI.delete(QI), DI.delete(QI), kI && VI.delete(eI)
+         zs.delete(Bs), ls.delete(Bs), ps && as.delete(Ys)
```

#### 1160. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9981` → after: `L9564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9564) · [Before (L9981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9981)

```diff
-   41066: (II, RI, sI) => {
+   41124: (ss, ds, xs) => {
```

#### 1161. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9983` → after: `L9566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9566) · [Before (L9983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9983)

```diff
-       d: () => WI
+       b: () => fs
```

#### 1162. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9988` → after: `L9571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9571) · [Before (L9988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9988)

```diff
-   41100: (II, RI, sI) => {
+   41170: (ss, ds, xs) => {
```

#### 1163. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9990` → after: `L9573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9573) · [Before (L9990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9990)

```diff
-       b: () => QI
+       d: () => Bs
```

#### 1164. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L9992` → after: `L9575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9575) · [Before (L9992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L9992)

```diff
-     var WI = sI(40567);
+     var fs = xs(40586);
```

#### 1165. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10009` → after: `L9592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9592) · [Before (L10009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10009)

```diff
-   41232: (II, RI, sI) => {
+   41300: (ss, ds, xs) => {
```

#### 1166. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10012-L10013` → after: `L9595-L9596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9595-L9596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9595-L9596) · [Before (L10012-L10013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10012-L10013)

```diff
-       f: () => MI,
-       h: () => lI
+       g: () => rs,
+       j: () => qs
```

#### 1167. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10015-L10018` → after: `L9598-L9601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9598-L9601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9598-L9601) · [Before (L10015-L10018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10015-L10018)

```diff
-     var WI = sI(40567),
-       QI = sI(40521),
-       TI = sI(40331),
-       eI = sI(41226);
+     var fs = xs(40586),
+       Bs = xs(40546),
+       Gs = xs(40375),
+       Ys = xs(41298);
```

#### 1168. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10022-L10024` → after: `L9605-L9607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9605-L9607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9605-L9607) · [Before (L10022-L10024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10022-L10024)

```diff
-       const eI = II.dA.mlI[sI];
-       eI.lH(!0);
-       const MI = II.JA.h_(II.Wk(RI)),
+       const Ys = ss.CE.Oqs[xs];
+       Ys.dW(!0);
+       const rs = ss.pE.bss(ss.kF(ds)),
```

#### 1169. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10026-L10027` → after: `L9609-L9610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9609-L9610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9609-L9610) · [Before (L10026-L10027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10026-L10027)

```diff
-         lI = RI.map(((RI, sI) => RI + (OI[sI] + OI[sI + 3]) / 2 - II.uc[sI]));
-       eI.KA.set(OI[3] - OI[0], OI[4] - OI[1], OI[5] - OI[2]);
+         qs = ds.map(((ds, xs) => ds + (Es[xs] + Es[xs + 3]) / 2 - ss.fN[xs]));
+       Ys.yE.set(Es[3] - Es[0], Es[4] - Es[1], Es[5] - Es[2]);
```

#### 1170. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10035-L10037` → after: `L9618-L9620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9618-L9620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9618-L9620) · [Before (L10035-L10037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10035-L10037)

```diff
-             TI = WI ? eI.KA.y : QI ? eI.KA.z : eI.KA.x,
-             gI = WI ? eI.KA.z : QI ? eI.KA.x : eI.KA.y;
-           return .5 + (II - .5) * (RI % 2 === 0 ? TI : gI)
+             Gs = fs ? Ys.yE.y : Bs ? Ys.yE.z : Ys.yE.x,
+             Xs = fs ? Ys.yE.z : Bs ? Ys.yE.x : Ys.yE.y;
+           return .5 + (ss - .5) * (ds % 2 === 0 ? Gs : Xs)
```

#### 1171. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10039` → after: `L9622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9622) · [Before (L10039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10039)

```diff
-       return (0, TI.o)(eI, (() => {
+       return (0, Gs.x)(Ys, (() => {
```

#### 1172. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10041` → after: `L9624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9624) · [Before (L10041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10041)

```diff
-       })), (0, QI.n)(eI, lI[0], lI[1], lI[2]), eI
+       })), (0, Bs.s)(Ys, qs[0], qs[1], qs[2]), Ys
```

#### 1173. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10048-L10050` → after: `L9631-L9633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9631-L9633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9631-L9633) · [Before (L10048-L10050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10048-L10050)

```diff
-       const WI = eI.l,
-         QI = eI.x / RI,
-         TI = eI.x / sI,
+       const fs = Ys.m,
+         Bs = Ys.u / ds,
+         Gs = Ys.u / xs,
```

#### 1174. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10057` → after: `L9640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9640) · [Before (L10057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10057)

```diff
-   40235: (II, RI, sI) => {
+   40264: (ss, ds, xs) => {
```

#### 1175. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10065-L10070` → after: `L9648-L9653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9648-L9653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9648-L9653) · [Before (L10065-L10070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10065-L10070)

```diff
-     var WI = sI(421),
-       QI = sI(2399),
-       TI = sI(40288),
-       eI = sI(40311),
-       gI = sI(40238),
-       MI = sI(40281);
+     var fs = xs(456),
+       Bs = xs(2304),
+       Gs = xs(40330),
+       Ys = xs(40344),
+       Xs = xs(40271),
+       rs = xs(40323);
```

#### 1176. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10115` → after: `L9698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9698) · [Before (L10115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10115)

```diff
-         this.restQuat.set([RI, sI, WI, QI]), (0, MI.f)(RI, sI, WI, QI, this.restEuler)
+         this.restQuat.set([ds, xs, fs, Bs]), (0, rs.g)(ds, xs, fs, Bs, this.restEuler)
```

#### 1177. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10137` → after: `L9720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9720) · [Before (L10137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10137)

```diff
-           } = lI, cI = AI.currentAnimationType, JI = null !== cI && cI !== TI.e.Movement;
+           } = qs, Ks = Ns.currentAnimationType, Ls = null !== Ks && Ks !== Gs.f.Movement;
```

#### 1178. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10161` → after: `L9744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9744) · [Before (L10161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10161)

```diff
-         xI || (0, MI.l)(eI[0] + zI, eI[1] + XI, eI[2] + kI, II.eulerTrig, wI);
+         gs || (0, rs.m)(Ys[0] + ws, Ys[1] + Fs, Ys[2] + ps, ss.eulerTrig, is);
```

#### 1179. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10168` → after: `L9751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9751) · [Before (L10168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10168)

```diff
-             EI[0] = -cI[0], EI[1] = -cI[1], EI[2] = -cI[2], EI[3] = cI[3], II.takeoverRotation.set([RI.x, RI.y, RI.z, RI.w]), (0, MI.j)(EI, II.takeoverRotation, II.takeoverRotation), II.takeoverPosition.set([TI.currentPosX, TI.currentPosY, TI.currentPosZ]);
+             Os[0] = -Ks[0], Os[1] = -Ks[1], Os[2] = -Ks[2], Os[3] = Ks[3], ss.takeoverRotation.set([ds.x, ds.y, ds.z, ds.w]), (0, rs.i)(Os, ss.takeoverRotation, ss.takeoverRotation), ss.takeoverPosition.set([Gs.currentPosX, Gs.currentPosY, Gs.currentPosZ]);
```

#### 1180. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10172` → after: `L9755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9755) · [Before (L10172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10172)

```diff
-           if (II.takeover += (1 - II.takeover) * (0, MI.p)(12, QI), II.takeover > .999) II.takeover = 1;
+           if (ss.takeover += (1 - ss.takeover) * (0, rs.t)(12, Bs), ss.takeover > .999) ss.takeover = 1;
```

#### 1181. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10195` → after: `L9778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9778) · [Before (L10195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10195)

```diff
-           (0, MI.j)(cI, wI, wI);
+           (0, rs.i)(Ks, is, is);
```

#### 1182. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10212` → after: `L9795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9795) · [Before (L10212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10212)

```diff
-         return (WI[0] !== RI.baseRotX || WI[1] !== RI.baseRotY || WI[2] !== RI.baseRotZ) && (WI[0] = RI.baseRotX, WI[1] = RI.baseRotY, WI[2] = RI.baseRotZ, gI.Quaternion.RotationYawPitchRollToRef(RI.baseRotY, RI.baseRotX, RI.baseRotZ, kI), sI[0] = kI.x, sI[1] = kI.y, sI[2] = kI.z … [truncated]
+         return (fs[0] !== ds.baseRotX || fs[1] !== ds.baseRotY || fs[2] !== ds.baseRotZ) && (fs[0] = ds.baseRotX, fs[1] = ds.baseRotY, fs[2] = ds.baseRotZ, Xs.Quaternion.RotationYawPitchRollToRef(ds.baseRotY, ds.baseRotX, ds.baseRotZ, ps), xs[0] = ps.x, xs[1] = ps.y, xs[2] = ps.z … [truncated]
```

#### 1183. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10237-L10238` → after: `L9820-L9821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9820-L9821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9820-L9821) · [Before (L10237-L10238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10237-L10238)

```diff
-         const [eI, gI, MI] = WI.b.eulerYXZFromQuaternion(TI.thinNode.rotationQuat);
-         TI.currentRotX = WI.b.computeShortestRotation(TI.baseRotX, eI), TI.currentRotY = WI.b.computeShortestRotation(TI.baseRotY, gI), TI.currentRotZ = WI.b.computeShortestRotation(TI.baseRotZ, MI), QI ? (II.heldForClip = !0, TI.rotX = TI.currentRotX, TI.rotY = TI.currentRotY, T … [truncated]
+         const [Ys, Xs, rs] = fs.e.eulerYXZFromQuaternion(Gs.thinNode.rotationQuat);
+         Gs.currentRotX = fs.e.computeShortestRotation(Gs.baseRotX, Ys), Gs.currentRotY = fs.e.computeShortestRotation(Gs.baseRotY, Xs), Gs.currentRotZ = fs.e.computeShortestRotation(Gs.baseRotZ, rs), Bs ? (ss.heldForClip = !0, Gs.rotX = Gs.currentRotX, Gs.rotY = Gs.currentRotY, G … [truncated]
```

#### 1184. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10259` → after: `L9842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9842) · [Before (L10259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10259)

```diff
-     var pI = sI(40296);
+     var Ss = xs(40334);
```

#### 1185. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10263` → after: `L9846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9846) · [Before (L10263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10263)

```diff
-       const TI = II.dA.hU,
+       const Gs = ss.CE.B_,
```

#### 1186. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10265` → after: `L9848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9848) · [Before (L10265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10265)

```diff
-           pU: eI
+           I5: Ys
```

#### 1187. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10267` → after: `L9850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9850) · [Before (L10267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10267)

```diff
-       return TI.has(sI) && TI.getCulledForEntity(sI, RI) && RI !== eI && (null === (WI = II.zK.hQI(RI)) || void 0 === WI ? void 0 : WI.EJ) !== eI && (null === (QI = II.zK.hQI(eI)) || void 0 === QI ? void 0 : QI.EJ) !== RI
+       return Gs.has(xs) && Gs.getCulledForEntity(xs, ds) && ds !== Ys && (null === (fs = ss.uH.wBs(ds)) || void 0 === fs ? void 0 : fs.SK) !== Ys && (null === (Bs = ss.uH.wBs(Ys)) || void 0 === Bs ? void 0 : Bs.SK) !== ds
```

#### 1188. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10271` → after: `L9854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9854) · [Before (L10271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10271)

```diff
-         this.pG = void 0, this.dc = void 0, this.thinInstMgr = void 0, this.sG = null, this.STI = null, this.paused = !1, this.pausedDt = 0, this.idle = !1, this.manualRotationEpoch = 0, this.rigPose = null, this.rigFrame = 0, this.writeRigNodePosition = II => {
+         this.e_ = void 0, this.lq = void 0, this.thinInstMgr = void 0, this.Y_ = null, this.zBs = null, this.paused = !1, this.pausedDt = 0, this.idle = !1, this.manualRotationEpoch = 0, this.rigPose = null, this.rigFrame = 0, this.writeRigNodePosition = ss => {
```

#### 1189. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10281` → after: `L9864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9864) · [Before (L10281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10281)

```diff
-           mI: QI
+           eJ: Bs
```

#### 1190. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10283` → after: `L9866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9866) · [Before (L10283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10283)

```diff
-         QI && this.updateNodeAnimations(QI, RI, TI.d.Start)
+         Bs && this.updateNodeAnimations(Bs, ds, Gs.b.Start)
```

#### 1191. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10290` → after: `L9873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9873) · [Before (L10290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10290)

```diff
-           mI: WI
+           eJ: fs
```

#### 1192. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10292` → after: `L9875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9875) · [Before (L10292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10292)

```diff
-         RI.reset(), WI && this.updateNodeAnimations(WI, II, TI.d.Stop)
+         ds.reset(), fs && this.updateNodeAnimations(fs, ss, Gs.b.Stop)
```

#### 1193. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10302` → after: `L9885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9885) · [Before (L10302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10302)

```diff
-         (null === (RI = this.rigPose) || void 0 === RI ? void 0 : RI.controller) !== II && (null === (sI = this.rigPose) || void 0 === sI || sI.releaseAll(this.thinInstMgr, this.sG), this.rigPose = null === II ? null : new xI(II, ((II, RI) => this.getRigNodeTransform(II, RI)), (( … [truncated]
+         (null === (ds = this.rigPose) || void 0 === ds ? void 0 : ds.controller) !== ss && (null === (xs = this.rigPose) || void 0 === xs || xs.releaseAll(this.thinInstMgr, this.Y_), this.rigPose = null === ss ? null : new gs(ss, ((ss, ds) => this.getRigNodeTransform(ss, ds)), (( … [truncated]
```

#### 1194. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10308` → after: `L9891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9891) · [Before (L10308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10308)

```diff
-         return null !== (II = null === (RI = this.rigPose) || void 0 === RI ? void 0 : RI.controller) && void 0 !== II ? II : null
+         return null !== (ss = null === (ds = this.rigPose) || void 0 === ds ? void 0 : ds.controller) && void 0 !== ss ? ss : null
```

#### 1195. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10312` → after: `L9895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9895) · [Before (L10312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10312)

```diff
-         return null !== (RI = this.nodeTransforms[this.getAliasedNodeName(II)]) && void 0 !== RI ? RI : null
+         return null !== (ds = this.nodeTransforms[this.getAliasedNodeName(ss)]) && void 0 !== ds ? ds : null
```

#### 1196. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10316-L10317` → after: `L9899-L9900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9899-L9900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9899-L9900) · [Before (L10316-L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10316-L10317)

```diff
-           if (this.thinInstMgr.getNamedNodeOrNull(this.sG, CI) !== RI) return null;
-           const II = `${CI}#${RI}`;
+           if (this.thinInstMgr.getNamedNodeOrNull(this.Y_, Zs) !== ds) return null;
+           const ss = `${Zs}#${ds}`;
```

#### 1197. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10320-L10321` → after: `L9903-L9904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9903-L9904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9903-L9904) · [Before (L10320-L10321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10320-L10321)

```diff
-         const sI = this.getOrCreateTransformIfNodeExists(RI === FI ? CI : II);
-         return (null === sI || void 0 === sI ? void 0 : sI.thinNodeIndex) === RI ? sI : null
+         const xs = this.getOrCreateTransformIfNodeExists(ds === Cs ? Zs : ss);
+         return (null === xs || void 0 === xs ? void 0 : xs.thinNodeIndex) === ds ? xs : null
```

#### 1198. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10324` → after: `L9907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9907) · [Before (L10324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10324)

```diff
-         if (this.thinInstMgr.has(this.sG))
+         if (this.thinInstMgr.has(this.Y_))
```

#### 1199. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10336` → after: `L9919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9919) · [Before (L10336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10336)

```diff
-             sI || this.thinInstMgr.setNodePosition(this.sG, RI, WI, QI, TI), this.thinInstMgr.setNodeRotationEuler(this.sG, RI, eI, gI, MI), zI(II, this.thinInstMgr, this.sG)
+             xs || this.thinInstMgr.setNodePosition(this.Y_, ds, fs, Bs, Gs), this.thinInstMgr.setNodeRotationEuler(this.Y_, ds, Ys, Xs, rs), ws(ss, this.thinInstMgr, this.Y_)
```

#### 1200. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10353` → after: `L9936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9936) · [Before (L10353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10353)

```diff
-         null !== QI && void 0 !== QI && QI.scaleBase ? (QI.scaleBase = [RI, sI, WI], cI(QI, this.thinInstMgr, this.sG)) : this.thinInstMgr.setNodeScale(this.sG, II, RI, sI, WI)
+         null !== Bs && void 0 !== Bs && Bs.scaleBase ? (Bs.scaleBase = [ds, xs, fs], Ks(Bs, this.thinInstMgr, this.Y_)) : this.thinInstMgr.setNodeScale(this.Y_, ss, ds, xs, fs)
```

#### 1201. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10358` → after: `L9941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9941) · [Before (L10358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10358)

```diff
-           if (!this.STI.HTI) return;
+           if (!this.zBs.aBs) return;
```

#### 1202. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10362-L10363` → after: `L9945-L9946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9945-L9946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9945-L9946) · [Before (L10362-L10363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10362-L10363)

```diff
-         if (!this.STI.HTI) return;
-         const WI = QI.c.lerpWeight(nI * (II + this.pausedDt)),
+         if (!this.zBs.aBs) return;
+         const fs = Bs.e.lerpWeight(Us * (ss + this.pausedDt)),
```

#### 1203. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10366` → after: `L9949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9949) · [Before (L10366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10366)

```diff
-         null !== TI && (this.rigFrame++, eI = TI.apply((II + this.pausedDt) / 1e3, this.rigFrame, this.thinInstMgr, this.sG, this.writeRigNodePosition, RI)), this.paused = !1, this.pausedDt = 0;
+         null !== Gs && (this.rigFrame++, Ys = Gs.apply((ss + this.pausedDt) / 1e3, this.rigFrame, this.thinInstMgr, this.Y_, this.writeRigNodePosition, ds)), this.paused = !1, this.pausedDt = 0;
```

#### 1204. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10370` → after: `L9953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9953) · [Before (L10370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10370)

```diff
-           if (!QI.thinNode.HTI) {
+           if (!Bs.thinNode.aBs) {
```

#### 1205. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10377` → after: `L9960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9960) · [Before (L10377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10377)

```diff
-           null !== II && 0 !== II.rotation.length ? this.renderNodeAnimatedRotation(QI, WI) : QI.isRotDirty && this.flushNodeRotation(QI, WI), null !== II && 0 !== II.position.length ? this.renderNodeAnimatedPosition(QI, WI) : QI.isPosDirty && this.flushNodePosition(QI, WI), null … [truncated]
+           null !== ss && 0 !== ss.rotation.length ? this.renderNodeAnimatedRotation(Bs, fs) : Bs.isRotDirty && this.flushNodeRotation(Bs, fs), null !== ss && 0 !== ss.position.length ? this.renderNodeAnimatedPosition(Bs, fs) : Bs.isPosDirty && this.flushNodePosition(Bs, fs), null … [truncated]
```

#### 1206. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10391` → after: `L9974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9974) · [Before (L10391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10391)

```diff
-           if (WI.nA(II), !WI.hasCurrentAnimationFinished()) {
+           if (fs.zE(ss), !fs.hasCurrentAnimationFinished()) {
```

#### 1207. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10396` → after: `L9979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9979) · [Before (L10396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10396)

```diff
-           QI.iI !== TI.h.LoopOnLastFrame ? (this.snapNodesToFinalKeyframes(QI, sI), this.stopAnimation(sI)) : (WI.rewindPastLoops(), this.rewindNodeAnimationTimelines(QI, sI), RI = !0)
+           Bs.gJ !== Gs.m.LoopOnLastFrame ? (this.snapNodesToFinalKeyframes(Bs, xs), this.stopAnimation(xs)) : (fs.rewindPastLoops(), this.rewindNodeAnimationTimelines(Bs, xs), ds = !0)
```

#### 1208. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10402` → after: `L9985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9985) · [Before (L10402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10402)

```diff
-           mI: sI
+           eJ: xs
```

#### 1209. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10412` → after: `L9995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR9995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L9995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L9995) · [Before (L10412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10412)

```diff
-           mI: sI
+           eJ: xs
```

#### 1210. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10434` → after: `L10017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10017) · [Before (L10434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10434)

```diff
-               II[0] = RI[0], II[1] = RI[1], II[2] = RI[2], cI(QI, this.thinInstMgr, this.sG)
+               ss[0] = ds[0], ss[1] = ds[1], ss[2] = ds[2], Ks(Bs, this.thinInstMgr, this.Y_)
```

#### 1211. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10440` → after: `L10023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10023) · [Before (L10440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10440)

```diff
-           sI = RI ? CI : this.getAliasedNodeName(II);
+           xs = ds ? Zs : this.getAliasedNodeName(ss);
```

#### 1212. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10444` → after: `L10027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10027) · [Before (L10444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10444)

```diff
-         const QI = RI ? FI : this.thinInstMgr.getNamedNodeOrNull(this.sG, sI);
+         const Bs = ds ? Cs : this.thinInstMgr.getNamedNodeOrNull(this.Y_, xs);
```

#### 1213. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10456` → after: `L10039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10039) · [Before (L10456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10456)

```diff
-             return [eI, null === WI ? null : null !== (RI = null === gI || void 0 === gI || null === (sI = gI.mI) || void 0 === sI ? void 0 : sI[WI]) && void 0 !== RI ? RI : null]
+             return [Ys, null === fs ? null : null !== (ds = null === Xs || void 0 === Xs || null === (xs = Xs.eJ) || void 0 === xs ? void 0 : xs[fs]) && void 0 !== ds ? ds : null]
```

#### 1214. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10458` → after: `L10041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10041) · [Before (L10458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10458)

```diff
-           eI = this.thinInstMgr.mTI(this.sG, RI),
+           Ys = this.thinInstMgr.dGs(this.Y_, ds),
```

#### 1215. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10464` → after: `L10047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10047) · [Before (L10464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10464)

```diff
-           restRotation: this.thinInstMgr.getRestRotation(this.sG, RI),
+           restRotation: this.thinInstMgr.getRestRotation(this.Y_, ds),
```

#### 1216. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10500` → after: `L10083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10083) · [Before (L10500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10500)

```diff
-         return null !== (RI = null === (sI = this.nodeNameAliases) || void 0 === sI ? void 0 : sI[II]) && void 0 !== RI ? RI : II
+         return null !== (ds = null === (xs = this.nodeNameAliases) || void 0 === xs ? void 0 : xs[ss]) && void 0 !== ds ? ds : ss
```

#### 1217. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10506` → after: `L10089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10089) · [Before (L10506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10506)

```diff
-           null !== eI && (eI.animationByType[RI] = sI === TI.d.Start && null !== (WI = II[QI]) && void 0 !== WI ? WI : null, this.updateCurrentNodeAnimation(eI), eI.currentAnimationType === RI && (eI.rotAnimationIndex = 0, eI.posAnimationIndex = 0, eI.scaleAnimationIndex = 0))
+           null !== Ys && (Ys.animationByType[ds] = xs === Gs.b.Start && null !== (fs = ss[Bs]) && void 0 !== fs ? fs : null, this.updateCurrentNodeAnimation(Ys), Ys.currentAnimationType === ds && (Ys.rotAnimationIndex = 0, Ys.posAnimationIndex = 0, Ys.scaleAnimationIndex = 0))
```

#### 1218. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10531` → after: `L10114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10114) · [Before (L10531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10531)

```diff
-         const sI = VI[RI],
+         const xs = as[ds],
```

#### 1219. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10547` → after: `L10130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10130) · [Before (L10547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10547)

```diff
-             OI = eI.fI,
+             Es = Ys.cJ,
```

#### 1220. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10549-L10551` → after: `L10132-L10134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10132-L10134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10132-L10134) · [Before (L10549-L10551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10549-L10551)

```diff
-             AI = eI.tI;
-           switch (eI.BI) {
-             case TI.g.Linear: {
+             Ns = Ys.WJ;
+           switch (Ys.bJ) {
+             case Gs.j.Linear: {
```

#### 1221. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10561` → after: `L10144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10144) · [Before (L10561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10561)

```diff
-             case TI.g.CatmullRomSpline: {
+             case Gs.j.CatmullRomSpline: {
```

#### 1222. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10575-L10577` → after: `L10158-L10160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10158-L10160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10158-L10160) · [Before (L10575-L10577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10575-L10577)

```diff
-                   UI: eI,
-                   GI: gI
-                 } = OI[TI], lI = Number.isFinite(eI) ? eI : 0, AI = Number.isFinite(gI) ? gI : 0;
+                   vJ: Ys,
+                   UJ: Xs
+                 } = Es[Gs], qs = Number.isFinite(Ys) ? Ys : 0, Ns = Number.isFinite(Xs) ? Xs : 0;
```

#### 1223. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10583-L10584` → after: `L10166-L10167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10166-L10167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10166-L10167) · [Before (L10583-L10584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10583-L10584)

```diff
-               const II = eI.BI;
-               throw new Error(`Unimplemented lerp mode: ${II}`)
+               const ss = Ys.bJ;
+               throw new Error(`Unimplemented lerp mode: ${ss}`)
```

#### 1224. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10607-L10609` → after: `L10190-L10192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10190-L10192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10190-L10192) · [Before (L10607-L10609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10607-L10609)

```diff
-         const eI = null !== RI ? WI.b.computeShortestRotation(II.currentRotX, RI) : 0,
-           gI = null !== sI ? WI.b.computeShortestRotation(II.currentRotY, sI) : 0,
-           MI = null !== QI ? WI.b.computeShortestRotation(II.currentRotZ, QI) : 0,
+         const Ys = null !== ds ? fs.e.computeShortestRotation(ss.currentRotX, ds) : 0,
+           Xs = null !== xs ? fs.e.computeShortestRotation(ss.currentRotY, xs) : 0,
+           rs = null !== Bs ? fs.e.computeShortestRotation(ss.currentRotZ, Bs) : 0,
```

#### 1225. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10632` → after: `L10215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10215) · [Before (L10632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10632)

```diff
-         this.thinInstMgr.setNodeRotationEuler(this.sG, RI, sI + TI, WI + eI, QI + gI)
+         this.thinInstMgr.setNodeRotationEuler(this.Y_, ds, xs + Gs, fs + Ys, Bs + Xs)
```

#### 1226. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10639` → after: `L10222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10222) · [Before (L10639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10639)

```diff
-         this.thinInstMgr.setNodePosition(this.sG, II.thinNodeIndex, RI, sI, WI)
+         this.thinInstMgr.setNodePosition(this.Y_, ss.thinNodeIndex, ds, xs, fs)
```

#### 1227. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10643-L10645` → after: `L10226-L10228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10226-L10228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10226-L10228) · [Before (L10643-L10645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10643-L10645)

```diff
-           dc: RI,
-           pG: sI
-         } = this, WI = void 0 === RI || void 0 === sI ? void 0 : RI.zK.MQI(sI);
+           lq: ds,
+           e_: xs
+         } = this, fs = void 0 === ds || void 0 === xs ? void 0 : ds.uH.RJs(xs);
```

#### 1228. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10647` → after: `L10230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10230) · [Before (L10647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10647)

```diff
-         const QI = RI.zK.bII(sI).BII,
+         const Bs = ds.uH.gjs(xs).Pjs,
```

#### 1229. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10660` → after: `L10243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10243) · [Before (L10660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10660)

```diff
-         this.currentAnimationScript = null, this.elapsedAnimationTimeMs = 0, this.elapsedAnimationTimeFraction = 0, this.nI = 1
+         this.currentAnimationScript = null, this.elapsedAnimationTimeMs = 0, this.elapsedAnimationTimeFraction = 0, this.FJ = 1
```

#### 1230. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10663` → after: `L10246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10246) · [Before (L10663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10663)

```diff
-         this.currentAnimationScript = II, this.elapsedAnimationTimeMs = RI * II.FI, this.elapsedAnimationTimeFraction = RI, this.nI = sI
+         this.currentAnimationScript = ss, this.elapsedAnimationTimeMs = ds * ss.uJ, this.elapsedAnimationTimeFraction = ds, this.FJ = xs
```

#### 1231. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10666` → after: `L10249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10249) · [Before (L10666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10666)

```diff
-         this.currentAnimationScript = null, this.elapsedAnimationTimeMs = 0, this.elapsedAnimationTimeFraction = 0, this.nI = 1
+         this.currentAnimationScript = null, this.elapsedAnimationTimeMs = 0, this.elapsedAnimationTimeFraction = 0, this.FJ = 1
```

#### 1232. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10675` → after: `L10258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10258) · [Before (L10675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10675)

```diff
-         this.nI = II
+         this.FJ = ss
```

#### 1233. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10680-L10681` → after: `L10263-L10264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10263-L10264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10263-L10264) · [Before (L10680-L10681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10680-L10681)

```diff
-           FI: RI,
-           iI: sI
+           uJ: ds,
+           gJ: xs
```

#### 1234. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10683` → after: `L10266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10266) · [Before (L10683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10683)

```diff
-         this.elapsedAnimationTimeMs += II * this.nI, this.elapsedAnimationTimeFraction = this.elapsedAnimationTimeMs / RI, this.elapsedAnimationTimeFraction >= 1 && sI !== TI.h.LoopOnLastFrame && (this.elapsedAnimationTimeMs = RI, this.elapsedAnimationTimeFraction = 1)
+         this.elapsedAnimationTimeMs += ss * this.FJ, this.elapsedAnimationTimeFraction = this.elapsedAnimationTimeMs / ds, this.elapsedAnimationTimeFraction >= 1 && xs !== Gs.m.LoopOnLastFrame && (this.elapsedAnimationTimeMs = ds, this.elapsedAnimationTimeFraction = 1)
```

#### 1235. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10687` → after: `L10270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10270) · [Before (L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10687)

```diff
-           FI: II
+           uJ: ss
```

#### 1236. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10693` → after: `L10276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10276) · [Before (L10693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10693)

```diff
-         return this.elapsedAnimationTimeFraction >= 1 && (null === (II = this.currentAnimationScript) || void 0 === II ? void 0 : II.iI) !== TI.h.HoldOnLastFrame
+         return this.elapsedAnimationTimeFraction >= 1 && (null === (ss = this.currentAnimationScript) || void 0 === ss ? void 0 : ss.gJ) !== Gs.m.HoldOnLastFrame
```

#### 1237. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10702` → after: `L10285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10285) · [Before (L10702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10702)

```diff
-         WK: function(RI, sI) {
+         pH: function(ds, xs) {
```

#### 1238. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10704` → after: `L10287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10287) · [Before (L10704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10704)

```diff
-           sI.dc = II, sI.thinInstMgr = II.dA.hU, sI.nodeNameAliases = null !== (WI = null === (QI = (0, eI.b)(sI.modelLifeformType)) || void 0 === QI ? void 0 : QI.nodeNameAliases) && void 0 !== WI ? WI : null, (0, pI.b)(II).animations.restore(RI, sI)
+           xs.lq = ss, xs.thinInstMgr = ss.CE.B_, xs.nodeNameAliases = null !== (fs = null === (Bs = (0, Ys.e)(xs.modelLifeformType)) || void 0 === Bs ? void 0 : Bs.nodeNameAliases) && void 0 !== fs ? fs : null, (0, Ss.c)(ss).animations.restore(ds, xs)
```

#### 1239. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10706` → after: `L10289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10289) · [Before (L10706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10706)

```diff
-         lB: function(II, RI) {
+         rD: function(ss, ds) {
```

#### 1240. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10709` → after: `L10292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10292) · [Before (L10709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10709)

```diff
-         bK: function(RI, sI) {
+         UH: function(ds, xs) {
```

#### 1241. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10713-L10715` → after: `L10296-L10298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10296-L10298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10296-L10298) · [Before (L10713-L10715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10713-L10715)

```diff
-               sG: sI
-             } = QI, TI = null !== sI && vI(II, QI.pG, sI);
-             TI ? QI.renderPaused(RI) : QI.render(RI), null === (WI = II.zK.getState(QI.pG, "genericLifeform")) || void 0 === WI || WI.followLimbs(TI)
+               Y_: xs
+             } = Bs, Gs = null !== xs && bs(ss, Bs.e_, xs);
+             Gs ? Bs.renderPaused(ds) : Bs.render(ds), null === (fs = ss.uH.getState(Bs.e_, "genericLifeform")) || void 0 === fs || fs.followLimbs(Gs)
```

#### 1242. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10727` → after: `L10310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10310) · [Before (L10727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10727)

```diff
-       VI = {
+       as = {
```

#### 1243. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10733` → after: `L10316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10316) · [Before (L10733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10733)

```diff
-   41571: (II, RI, sI) => {
+   41639: (ss, ds, xs) => {
```

#### 1244. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10742` → after: `L10325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10325) · [Before (L10742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10742)

```diff
-     var WI = sI(437),
+     var fs = xs(467),
```

#### 1245. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10744-L10750` → after: `L10327-L10333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10327-L10333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10327-L10333) · [Before (L10744-L10750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10744-L10750)

```diff
-       TI = sI(41276),
-       eI = sI(40346),
-       gI = sI(40651),
-       MI = sI(41527),
-       OI = sI(40483);
-     const lI = new eI.e(1, 0, 0, .5),
-       AI = new eI.e(0, 0, 0, 0),
+       Gs = xs(41338),
+       Ys = xs(40387),
+       Xs = xs(40699),
+       rs = xs(41611),
+       Es = xs(40511);
+     const qs = new Ys.b(1, 0, 0, .5),
+       Ns = new Ys.b(0, 0, 0, 0),
```

#### 1246. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10756-L10757` → after: `L10339-L10340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10339-L10340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10339-L10340) · [Before (L10756-L10757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10756-L10757)

```diff
-       const TI = null !== II && void 0 !== II ? II : QI().create();
-       return QI().max(TI, null !== RI && void 0 !== RI ? RI : QI().ZERO, null !== sI && void 0 !== sI ? sI : QI().ZERO), QI().max(TI, TI, null !== WI && void 0 !== WI ? WI : QI().ZERO), QI().scale(TI, TI, cI), TI
+       const Gs = null !== ss && void 0 !== ss ? ss : Bs().create();
+       return Bs().max(Gs, null !== ds && void 0 !== ds ? ds : Bs().ZERO, null !== xs && void 0 !== xs ? xs : Bs().ZERO), Bs().max(Gs, Gs, null !== fs && void 0 !== fs ? fs : Bs().ZERO), Bs().scale(Gs, Gs, Ks), Gs
```

#### 1247. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10762` → after: `L10345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10345) · [Before (L10762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10762)

```diff
-       const TI = null === (QI = II.zK.mQI(RI)) || void 0 === QI ? void 0 : QI._heldLightTintFloor;
+       const Gs = null === (Bs = ss.uH.jBs(ds)) || void 0 === Bs ? void 0 : Bs._heldLightTintFloor;
```

#### 1248. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10768` → after: `L10351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10351) · [Before (L10768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10768)

```diff
-         this.lifeformType = null, this.sG = null, this.STI = null, this.lastHurtTime = -1 / 0, this.overlayColourOverride = null, this.isReplayLocalPlayer = !1, this._hurtOverlaySet = !1, this._defaultOverlayColour = AI, this._lightLevels = gI.e.slice(), this._transformPaused = ! … [truncated]
+         this.lifeformType = null, this.Y_ = null, this.zBs = null, this.lastHurtTime = -1 / 0, this.overlayColourOverride = null, this.isReplayLocalPlayer = !1, this._hurtOverlaySet = !1, this._defaultOverlayColour = Ns, this._lightLevels = Xs.e.slice(), this._transformPaused = ! … [truncated]
```

#### 1249. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10771` → after: `L10354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10354) · [Before (L10771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10771)

```diff
-         this.STI.HTI && (this._transformPaused = II, II || TI.c[this.lifeformType].meshApi.updateTransform(this.pG, this.sG))
+         this.zBs.aBs && (this._transformPaused = ss, ss || Gs.b[this.lifeformType].meshApi.updateTransform(this.e_, this.Y_))
```

#### 1250. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10784-L10785` → after: `L10367-L10368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10367-L10368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10367-L10368) · [Before (L10784-L10785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10784-L10785)

```diff
-         bK: function(RI, sI) {
-           const WI = II.RD - 300;
+         UH: function(ds, xs) {
+           const fs = ss.Zk - 300;
```

#### 1251. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10788-L10792` → after: `L10371-L10375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10371-L10375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10371-L10375) · [Before (L10788-L10792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10788-L10792)

```diff
-               sG: RI,
-               STI: sI
-             } = eI, gI = sI.HTI;
-             if (!gI && eI.pG !== II.pU && !eI.isReplayLocalPlayer) continue;
-             const cI = TI.c[eI.lifeformType].meshApi;
+               Y_: ds,
+               zBs: xs
+             } = Ys, Xs = xs.aBs;
+             if (!Xs && Ys.e_ !== ss.I5 && !Ys.isReplayLocalPlayer) continue;
+             const Ks = Gs.b[Ys.lifeformType].meshApi;
```

#### 1252. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10796-L10797` → after: `L10379-L10380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10379-L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10379-L10380) · [Before (L10796-L10797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10796-L10797)

```diff
-                 sI = null !== (QI = eI.overlayColourOverride) && void 0 !== QI ? QI : AI;
-               eI._hurtOverlaySet !== II ? (cI.updateMeshOverlayColour(RI, II ? lI : sI), eI._hurtOverlaySet = II, eI._defaultOverlayColour = sI) : sI !== eI._defaultOverlayColour && (eI._defaultOverlayColour = sI, II || cI.updateMeshOverlayColour(RI, sI))
+                 xs = null !== (Bs = Ys.overlayColourOverride) && void 0 !== Bs ? Bs : Ns;
+               Ys._hurtOverlaySet !== ss ? (Ks.updateMeshOverlayColour(ds, ss ? qs : xs), Ys._hurtOverlaySet = ss, Ys._defaultOverlayColour = xs) : xs !== Ys._defaultOverlayColour && (Ys._defaultOverlayColour = xs, ss || Ks.updateMeshOverlayColour(ds, xs))
```

#### 1253. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10799` → after: `L10382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10382) · [Before (L10799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10799)

```diff
-             if (II.dA.Dq) {
+             if (ss.CE.Pw) {
```

#### 1254. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10801-L10803` → after: `L10384-L10386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10384-L10386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10384-L10386) · [Before (L10801-L10803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10801-L10803)

```diff
-                 WI = (0, MI.j)(II, eI.pG),
-                 QI = qI(II, eI.pG, WI, XI);
-               (0, OI.cb)(sI[0], sI[1], sI[2], sI[3], QI) && (sI.set(QI), cI.updateMeshLightLevels(RI, sI))
+                 fs = (0, rs.k)(ss, Ys.e_),
+                 Bs = Vs(ss, Ys.e_, fs, Fs);
+               (0, Es.Z)(xs[0], xs[1], xs[2], xs[3], Bs) && (xs.set(Bs), Ks.updateMeshLightLevels(ds, xs))
```

#### 1255. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10810` → after: `L10393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10393) · [Before (L10810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10810)

```diff
-   41332: (II, RI, sI) => {
+   41401: (ss, ds, xs) => {
```

#### 1256. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10817` → after: `L10400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10400) · [Before (L10817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10817)

```diff
-     var WI = sI(437),
+     var fs = xs(467),
```

#### 1257. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10819-L10821` → after: `L10402-L10404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10402-L10404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10402-L10404) · [Before (L10819-L10821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10819-L10821)

```diff
-       TI = sI(40955),
-       eI = sI(5984),
-       gI = sI(2835);
+       Gs = xs(41027),
+       Ys = xs(5881),
+       Xs = xs(2793);
```

#### 1258. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10824` → after: `L10407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10407) · [Before (L10824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10824)

```diff
-         this.zoomXYOffsetLerpFactor = .2, this.dc = void 0, this.dc = II
+         this.zoomXYOffsetLerpFactor = .2, this.lq = void 0, this.lq = ss
```

#### 1259. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10830` → after: `L10413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10413) · [Before (L10830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10830)

```diff
-         const II = this.dc.dA.TRI().eRI;
+         const ss = this.lq.CE.Lds().Vds;
```

#### 1260. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10834` → after: `L10417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10417) · [Before (L10834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10834)

```diff
-         const II = this.dc.dA.TRI().eRI;
+         const ss = this.lq.CE.Lds().Vds;
```

#### 1261. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10871` → after: `L10454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10454) · [Before (L10871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10871)

```diff
-           if (II.zoom >= this.dc.camera.xII) return void this._adjustTowardsZoomLevel(II)
+           if (ss.zoom >= this.lq.camera.ejs) return void this._adjustTowardsZoomLevel(ss)
```

#### 1262. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10878` → after: `L10461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10461) · [Before (L10878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10878)

```diff
-         const WI = this.dc.bloxd.fII(this.dc.pU),
+         const fs = this.lq.bloxd.hjs(this.lq.I5),
```

#### 1263. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10885-L10898` → after: `L10468-L10481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10468-L10481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10468-L10481) · [Before (L10885-L10898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10885-L10898)

```diff
-           gI = this.dc.dA.TRI().eRI;
-         Math.abs(gI[0] - QI) < 1e-4 ? eI.x = QI : eI.x = gI[0] + (QI - gI[0]) * this.zoomXYOffsetLerpFactor, Math.abs(gI[1] - TI) < 1e-4 ? eI.y = TI : eI.y = gI[1] + (TI - gI[1]) * this.zoomXYOffsetLerpFactor, gI[0] = eI.x, gI[1] = eI.y, this.dc.camera.targetX = eI.x, this.dc.cam … [truncated]
-       }
-     }
-     var lI = sI(41186),
-       AI = sI(421),
-       cI = sI(35),
-       zI = sI(2854),
-       JI = sI(41339),
-       qI = sI(41554),
-       XI = sI(40238),
-       wI = sI(40521),
-       EI = sI(41548),
-       kI = sI(40281);
+           Xs = this.lq.CE.Lds().Vds;
+         Math.abs(Xs[0] - Bs) < 1e-4 ? Ys.x = Bs : Ys.x = Xs[0] + (Bs - Xs[0]) * this.zoomXYOffsetLerpFactor, Math.abs(Xs[1] - Gs) < 1e-4 ? Ys.y = Gs : Ys.y = Xs[1] + (Gs - Xs[1]) * this.zoomXYOffsetLerpFactor, Xs[0] = Ys.x, Xs[1] = Ys.y, this.lq.camera.targetX = Ys.x, this.lq.cam … [truncated]
+       }
+     }
+     var qs = xs(41260),
+       Ns = xs(456),
+       Ks = xs(19),
+       ws = xs(2807),
+       Ls = xs(41407),
+       Vs = xs(41634),
+       Fs = xs(40271),
+       is = xs(40546),
+       Os = xs(41631),
+       ps = xs(40323);
```

#### 1264. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10905-L10906` → after: `L10488-L10489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10488-L10489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10488-L10489) · [Before (L10905-L10906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10905-L10906)

```diff
-     var KI = sI(41249);
-     const rI = new XI.VJ(1, 0, 0),
+     var Ws = xs(41315);
+     const cs = new Fs.kK(1, 0, 0),
```

#### 1265. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L10910` → after: `L10493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR10493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L10493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/98.js#L10493) · [Before (L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/98.js#L10910)

```diff
-     class ZI extends JI.b {
+     class Ts extends Ls.d {
```
