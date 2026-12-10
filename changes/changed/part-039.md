# Changed — Bundle Modifications Report (Part 039 / 168)

- **Updated at**: `2026-12-10T21:20 JST`
- **Part**: `39 / 168` (**423** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 038](part-038.md) · [Part 040 →](part-040.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/117.js` (hvkwon.28d2233f → usu52f.2792ba6c · continued)

- **File**: `bundles/bloxd.io/chunks/js/117.js` (3937 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41)

#### 2888. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24747` → after: `L24635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24635) · [Before (L24747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24747)

```diff
-             const jN = ON().Uu(HN.lastPos, dN);
+             const ks = ns().YE(bs.lastPos, Ps);
```

#### 2889. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24749` → after: `L24637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24637) · [Before (L24749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24749)

```diff
-             const TN = (0, fN.getRigFootfallPhase)(NN, HN.Z2);
+             const Qs = (0, Zs.getRigFootfallPhase)(ss, bs.lX);
```

#### 2890. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24751-L24754` → after: `L24639-L24642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24639-L24642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24639-L24642) · [Before (L24751-L24754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24751-L24754)

```diff
-             const hN = Number.isNaN(TN) ? HN.distSinceLastSound > rN : HN.stepPending;
-             if (nN.isOnGround() && 0 !== BN && (hN && !KN.j[BN].IL)) {
-               const NN = (0, VN.e)(`step_${(0,FN.d)(BN,!1)}`);
-               void 0 !== NN && uN.e.play(NN, .15), HN.distSinceLastSound = 0, HN.stepPending = !1
+             const Ms = Number.isNaN(Qs) ? bs.distSinceLastSound > Us : bs.stepPending;
+             if (ws.isOnGround() && 0 !== qs && (Ms && !Ks.i[qs].tU)) {
+               const ss = (0, cs.f)(`step_${(0,os.c)(qs,!1)}`);
+               void 0 !== ss && Es.c.play(ss, .15), bs.distSinceLastSound = 0, bs.stepPending = !1
```

#### 2891. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24767` → after: `L24655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24655) · [Before (L24767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24767)

```diff
-   43271: (NN, nN, eN) => {
+   43002: (ss, ws, Gs) => {
```

#### 2892. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24773-L24774` → after: `L24661-L24662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24661-L24662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24661-L24662) · [Before (L24773-L24774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24773-L24774)

```diff
-         sG: function(NN, nN) {},
-         FQ: function(NN, nN) {},
+         uF: function(ss, ws) {},
+         uL: function(ss, ws) {},
```

#### 2893. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24782` → after: `L24670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24670) · [Before (L24782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24782)

```diff
-   43160: (NN, nN, eN) => {
+   42879: (ss, ws, Gs) => {
```

#### 2894. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24787-L24788` → after: `L24675-L24676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24675-L24676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24675-L24676) · [Before (L24787-L24788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24787-L24788)

```diff
-     var tN = eN(3112),
-       ON = eN(456),
+     var us = Gs(2979),
+       ns = Gs(431),
```

#### 2895. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24790-L24794` → after: `L24678-L24682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24678-L24682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24678-L24682) · [Before (L24790-L24794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24790-L24794)

```diff
-       uN = eN(3224),
-       KN = eN(43135),
-       HN = eN(1490),
-       FN = eN(41839),
-       fN = eN(41793);
+       Es = Gs(3099),
+       Ks = Gs(42860),
+       bs = Gs(1442),
+       os = Gs(41621),
+       Zs = Gs(41579);
```

#### 2896. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24803` → after: `L24691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24691) · [Before (L24803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24803)

```diff
-           if (console.assert(1 === eN.length, "There should only be one entity with updateServerOfMovement."), NN.pG.BVN(NN.cW).isAlive)
+           if (console.assert(1 === Gs.length, "There should only be one entity with updateServerOfMovement."), ss.JF.Wcs(ss.FY).isAlive)
```

#### 2897. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24806` → after: `L24694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24694) · [Before (L24806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24806)

```diff
-               const nN = NN.pG.PNN(NN.cW).JON;
+               const ws = ss.JF.Gws(ss.FY).Rns;
```

#### 2898. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24808-L24809` → after: `L24696-L24697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24696-L24697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24696-L24697) · [Before (L24808-L24809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24808-L24809)

```diff
-               const eN = NN.pG.aON(KN.Z2),
-                 dN = NN.pG.wON(KN.Z2),
+               const Gs = ss.JF.Ucs(Ks.lX),
+                 Ps = ss.JF.Vns(Ks.lX),
```

#### 2899. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24811-L24828` → after: `L24699-L24716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24699-L24716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24699-L24716) · [Before (L24811-L24828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24811-L24828)

```diff
-                   CH: nN[0],
-                   DH: nN[1],
-                   pH: nN[2],
-                   IH: (0, FN.m)(NN.bloxd.getResolvedPhysicsSettings(KN.Z2, dN.physicsState), dN.steeringHeading, fN.e.getPlayerFacingHeading(NN)),
-                   vH: eN.heading,
-                   SH: eN.speed,
-                   kH: eN.jumping,
-                   UH: eN.crouching,
-                   QH: eN.cameraPitch,
-                   lH: eN.armSwinging,
-                   xH: null !== (ON = NN.fON) && void 0 !== ON ? ON : VN().copy(rN, NN.camera.inN()),
-                   aH: eN.cameraDirection,
-                   PH: (0, tN.getLastReceivedPacketId)(),
-                   EH: NN.KL,
-                   mH: eN.bunnyHopDisabled,
-                   WH: eN.toggleFly,
- ... (2 more removed lines; see GitHub link above)
+                   hK: ws[0],
+                   SK: ws[1],
+                   tK: ws[2],
+                   WK: (0, os.r)(ss.bloxd.getResolvedPhysicsSettings(Ks.lX, Ps.physicsState), Ps.steeringHeading, Zs.e.getPlayerFacingHeading(ss)),
+                   RK: Gs.heading,
+                   VK: Gs.speed,
+                   LK: Gs.jumping,
+                   pK: Gs.crouching,
+                   vK: Gs.cameraPitch,
+                   YK: Gs.armSwinging,
+                   aK: null !== (ns = ss.yns) && void 0 !== ns ? ns : cs().copy(Us, ss.camera.Iws()),
+                   fK: Gs.cameraDirection,
+                   NK: (0, us.getLastReceivedPacketId)(),
+                   XK: ss.KU,
+                   AK: Gs.bunnyHopDisabled,
+                   dK: Gs.toggleFly,
+ ... (2 more added lines; see GitHub link above)
```

#### 2900. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24830` → after: `L24718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24718) · [Before (L24830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24830)

```diff
-               isNaN(LN.SH) && (console.error("speed was NaN! Setting to 0"), LN.SH = 0);
+               isNaN(xs.VK) && (console.error("speed was NaN! Setting to 0"), xs.VK = 0);
```

#### 2901. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24844` → after: `L24732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24732) · [Before (L24844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24844)

```diff
-               BN.pitch = NN.camera.pitch, jN.speed = eN.speed, 0 === BN.pitch && (jN.speed *= 1.3), (0, tN.sendColyMessage)(uN.Ph, LN)
+               qs.pitch = ss.camera.pitch, ks.speed = Gs.speed, 0 === qs.pitch && (ks.speed *= 1.3), (0, us.sendColyMessage)(Es.li, xs)
```

#### 2902. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24854` → after: `L24742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24742) · [Before (L24854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24854)

```diff
-   43280: (NN, nN, eN) => {
+   43004: (ss, ws, Gs) => {
```

#### 2903. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24858-L24868` → after: `L24746-L24756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24746-L24756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24746-L24756) · [Before (L24858-L24868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24858-L24868)

```diff
-     var tN = eN(41986),
-       ON = eN(8931),
-       VN = eN(2892),
-       uN = eN(40324),
-       KN = eN(27),
-       HN = eN(40316),
-       FN = eN(40369),
-       fN = eN(3125),
-       rN = eN(43289),
-       dN = eN(43300),
-       LN = eN(43307);
+     var us = Gs(41768),
+       ns = Gs(8698),
+       cs = Gs(2745),
+       Es = Gs(40179),
+       Ks = Gs(25),
+       bs = Gs(40176),
+       os = Gs(40235),
+       Zs = Gs(2998),
+       Us = Gs(43006),
+       Ps = Gs(43016),
+       xs = Gs(43018);
```

#### 2904. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24872` → after: `L24760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24760) · [Before (L24872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24872)

```diff
-       return "water" === (0, tN.k)(NN)
+       return "water" === (0, us.q)(ss)
```

#### 2905. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24909-L24910` → after: `L24797-L24798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24797-L24798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24797-L24798) · [Before (L24909-L24910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24909-L24910)

```diff
-         sG: (NN, nN) => {
-           const eN = new LN.k({
+         uF: (ss, ws) => {
+           const Gs = new xs.j({
```

#### 2906. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24912-L24913` → after: `L24800-L24801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24800-L24801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24800-L24801) · [Before (L24912-L24913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24912-L24913)

```diff
-                 const tN = (0, uN.e)(NN);
-                 (0, VN.n)("audio") && (0, VN.l)("audio", `water: play ${null!==tN&&void 0!==tN?tN:NN} volume ${nN.toFixed(2)}`), tN && HN.e.play(tN, nN).rate(eN)
+                 const us = (0, Es.f)(ss);
+                 (0, cs.p)("audio") && (0, cs.l)("audio", `water: play ${null!==us&&void 0!==us?us:ss} volume ${ws.toFixed(2)}`), us && bs.c.play(us, ws).rate(Gs)
```

#### 2907. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24918` → after: `L24806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24806) · [Before (L24918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24918)

```diff
-                 null === (tN = ON.sound) || void 0 === tN || tN.stop(), ON.sound = HN.e.play(eN, 0, NN, void 0, void 0, !0), (0, VN.n)("audio") && (0, VN.l)("audio", `water: play ${eN} loop`), RN(ON, 0), ON.target = 0
+                 null === (us = ns.sound) || void 0 === us || us.stop(), ns.sound = bs.c.play(Gs, 0, ss, void 0, void 0, !0), (0, cs.p)("audio") && (0, cs.l)("audio", `water: play ${Gs} loop`), ls(ns, 0), ns.target = 0
```

#### 2908. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24938` → after: `L24826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24826) · [Before (L24938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24938)

```diff
-               muffle: FN.d,
+               muffle: os.g,
```

#### 2909. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24941` → after: `L24829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24829) · [Before (L24941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24941)

```diff
-             tN = new rN.h({
+             us = new Us.g({
```

#### 2910. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24943` → after: `L24831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24831) · [Before (L24943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24943)

```diff
-                 (0, VN.n)("audio") && (0, VN.l)("audio", `lava: play ${NN} volume ${nN.toFixed(2)}`), HN.e.play(NN, nN).rate(eN)
+                 (0, cs.p)("audio") && (0, cs.l)("audio", `lava: play ${ss} volume ${ws.toFixed(2)}`), bs.c.play(ss, ws).rate(Gs)
```

#### 2911. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24950-L24951` → after: `L24838-L24839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24838-L24839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24838-L24839) · [Before (L24950-L24951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24950-L24951)

```diff
-           }, HN.e.preloadAtIdle(dN.d), nN.volumeWatch = KN.k.subscribe("appManagerUpdated|soundVolume", (() => {
-             for (const NN of LN.d) {
+           }, bs.c.preloadAtIdle(Ps.d), ws.volumeWatch = Ks.j.subscribe("appManagerUpdated|soundVolume", (() => {
+             for (const ss of xs.c) {
```

#### 2912. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24957` → after: `L24845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24845) · [Before (L24957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24957)

```diff
-         FQ: (NN, nN) => {
+         uL: (ss, ws) => {
```

#### 2913. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24959` → after: `L24847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24847) · [Before (L24959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24959)

```diff
-           null === (eN = nN.sounds) || void 0 === eN || eN.water.reset(), null === (tN = nN.sounds) || void 0 === tN || tN.lava.reset(), nN.sounds = null, nN.volumeWatch && (KN.k.unsubscribe(nN.volumeWatch), nN.volumeWatch = null)
+           null === (Gs = ws.sounds) || void 0 === Gs || Gs.water.reset(), null === (us = ws.sounds) || void 0 === us || us.lava.reset(), ws.sounds = null, ws.volumeWatch && (Ks.j.unsubscribe(ws.volumeWatch), ws.volumeWatch = null)
```

#### 2914. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24964` → after: `L24852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24852) · [Before (L24964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24964)

```diff
-             VN = null !== (tN = NN.Ir.tuN) && void 0 !== tN ? tN : 0;
+             cs = null !== (us = ss.Vo.zEs) && void 0 !== us ? us : 0;
```

#### 2915. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24967` → after: `L24855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24855) · [Before (L24967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24967)

```diff
-               eN = NN.pG.wON(uN.Z2);
+               Gs = ss.JF.Vns(Es.lX);
```

#### 2916. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24972` → after: `L24860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24860) · [Before (L24972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24972)

```diff
-             } = nN, FN = NN.pG.VNN(uN.Z2), fN = NN.pG.EY(uN.Z2);
+             } = ws, os = ss.JF.Kss(Es.lX), Zs = ss.JF.zC(Es.lX);
```

#### 2917. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24984-L24985` → after: `L24872-L24873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24872-L24873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24872-L24873) · [Before (L24984-L24985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24984-L24985)

```diff
-               const nN = FN.Md.base,
-                 eN = NN.KL,
+               const ws = os.SZ.base,
+                 Gs = ss.KU,
```

#### 2918. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L24996` → after: `L24884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24884) · [Before (L24996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L24996)

```diff
-               for (const NN of LN.d) HN.e.preload(NN)
+               for (const ss of xs.c) bs.c.preload(ss)
```

#### 2919. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25000` → after: `L24888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24888) · [Before (L25000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25000)

```diff
-               iN = (gN || JN) && hN(NN, uN.Z2, eN),
+               Ds = (gs || rs) && Ms(ss, Es.lX, Gs),
```

#### 2920. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25003` → after: `L24891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24891) · [Before (L25003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25003)

```diff
-               bN = FN.oT,
+               zs = os.Vq,
```

#### 2921. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25006` → after: `L24894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24894) · [Before (L25006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25006)

```diff
-             KN.kr({
+             Ks.vo({
```

#### 2922. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25010` → after: `L24898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24898) · [Before (L25010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25010)

```diff
-               jU: GN,
+               VV: Os,
```

#### 2923. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25013` → after: `L24901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24901) · [Before (L25013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25013)

```diff
-             }), tN.kr({
+             }), us.vo({
```

#### 2924. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25019` → after: `L24907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24907) · [Before (L25019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25019)

```diff
-               jU: GN,
+               VV: Os,
```

#### 2925. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25023` → after: `L24911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24911) · [Before (L25023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25023)

```diff
-               Uu: rN,
+               YE: Us,
```

#### 2926. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25032` → after: `L24920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24920) · [Before (L25032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25032)

```diff
-       return NN.pG.BVN(nN).isAlive && eN.physicsState.type === ON.p.DEFAULT && !eN._flying && !NN.bloxd.getResolvedPhysicsSettings(nN, eN.physicsState).disableFootstepSounds
+       return ss.JF.Wcs(ws).isAlive && Gs.physicsState.type === ns.r.DEFAULT && !Gs._flying && !ss.bloxd.getResolvedPhysicsSettings(ws, Gs.physicsState).disableFootstepSounds
```

#### 2927. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25040-L25043` → after: `L24928-L24931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24928-L24931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24928-L24931) · [Before (L25040-L25043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25040-L25043)

```diff
-       const ON = (0, fN.c)(),
-         VN = (0, tN.k)(ON.FY(NN, nN, eN)),
-         uN = (0, tN.k)(ON.FY(NN, nN + 1, eN));
-       return "water" === VN || "water" === uN ? "water" : null !== VN && void 0 !== VN ? VN : uN
+       const ns = (0, Zs.e)(),
+         cs = (0, us.q)(ns.uC(ss, ws, Gs)),
+         Es = (0, us.q)(ns.uC(ss, ws + 1, Gs));
+       return "water" === cs || "water" === Es ? "water" : null !== cs && void 0 !== cs ? cs : Es
```

#### 2928. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25046` → after: `L24934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24934) · [Before (L25046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25046)

```diff
-   43458: (NN, nN, eN) => {
+   43160: (ss, ws, Gs) => {
```

#### 2929. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25048-L25049` → after: `L24936-L24937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24936-L24937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24936-L24937) · [Before (L25048-L25049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25048-L25049)

```diff
-       e: () => YN,
-       f: () => XN
+       b: () => ms,
+       c: () => Cs
```

#### 2930. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25051-L25062` → after: `L24939-L24950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24939-L24950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24939-L24950) · [Before (L25051-L25062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25051-L25062)

```diff
-     var tN = eN(888),
-       ON = eN(3143),
-       VN = eN(1546),
-       uN = eN(2205),
-       KN = eN(37233),
-       HN = eN(6454),
-       FN = eN(3140),
-       fN = eN(6060),
-       rN = eN(39648),
-       dN = eN(39976),
-       LN = eN(39989),
-       BN = eN(27);
+     var us = Gs(838),
+       ns = Gs(3018),
+       cs = Gs(1510),
+       Es = Gs(2135),
+       Ks = Gs(37098),
+       bs = Gs(6304),
+       os = Gs(3015),
+       Zs = Gs(5891),
+       Us = Gs(39497),
+       Ps = Gs(39856),
+       xs = Gs(39868),
+       qs = Gs(25);
```

#### 2931. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25069` → after: `L24957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24957) · [Before (L25069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25069)

```diff
-       let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LN.p,
+       let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xs.t,
```

#### 2932. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25084-L25085` → after: `L24972-L24973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24972-L24973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24972-L24973) · [Before (L25084-L25085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25084-L25085)

```diff
-         XN = new LN.e(uN, (() => 0), (NN => {
-           (0, FN.i)("memory", NN)
+         Cs = new xs.b(Es, (() => 0), (ss => {
+           (0, os.c)("memory", ss)
```

#### 2933. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25089` → after: `L24977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24977) · [Before (L25089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25089)

```diff
-           const [nN, eN] = NN.ar.Xk, ON = Math.max(tN.d.defaultChunkHorizAddDistance, nN - jN);
+           const [ws, Gs] = ss.Xo.oV, ns = Math.max(us.i.defaultChunkHorizAddDistance, ws - ks);
```

#### 2934. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25095` → after: `L24983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24983) · [Before (L25095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25095)

```diff
-           return (0, HN.t)(ON), (0, HN.e)(NN.ar, VN), (0, dN.n)(...(0, HN.i)(VN), !1)
+           return (0, bs.q)(ns), (0, bs.e)(ss.Xo, cs), (0, Ps.l)(...(0, bs.g)(cs), !1)
```

#### 2935. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25097` → after: `L24985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24985) · [Before (L25097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25097)

```diff
-         return null === eN ? (0, LN.j)(nN) && (KN = nN) : VN = -1 / 0, eN
+         return null === Gs ? (0, xs.l)(ws) && (Ks = ws) : cs = -1 / 0, Gs
```

#### 2936. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25099-L25100` → after: `L24987-L24988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24987-L24988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24987-L24988) · [Before (L25099-L25100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25099-L25100)

```diff
-         1 === eN ? gN("shed", NN, tN, nN.memoryBytes()) : console.warn(`wasm memory: shed again (${NN}): shed ${eN}`, tN.wasmMemoryShed)
-       }), (() => NN.ar.Xk[0])), (0, ON.R)((() => {
+         1 === Gs ? gs("shed", ss, us, ws.memoryBytes()) : console.warn(`wasm memory: shed again (${ss}): shed ${Gs}`, us.wasmMemoryShed)
+       }), (() => ss.Xo.oV[0])), (0, ns.O)((() => {
```

#### 2937. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25107-L25108` → after: `L24995-L24996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R24995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L24995-L24996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L24995-L24996) · [Before (L25107-L25108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25107-L25108)

```diff
-       const YN = BN.k.subscribe("appManagerUpdated|gameState", (NN => {
-         "inGame" === NN && (BN.k.unsubscribe(YN), (0, fN.c)((() => {
+       const ms = qs.j.subscribe("appManagerUpdated|gameState", (ss => {
+         "inGame" === ss && (qs.j.unsubscribe(ms), (0, Zs.d)((() => {
```

#### 2938. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25133-L25135` → after: `L25021-L25023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25021-L25023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25021-L25023) · [Before (L25133-L25135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25133-L25135)

```diff
-         HN = `${(0,LN.q)(nN)} (${nN}): ${ON}`,
-         FN = `wasm_memory_${NN}_${nN}_m${(0,rN.g)(tN)}`;
-       (0, VN.Qj)(new Error(HN), {
+         bs = `${(0,xs.u)(ws)} (${ws}): ${ns}`,
+         os = `wasm_memory_${ss}_${ws}_m${(0,Us.g)(us)}`;
+       (0, cs.Yx)(new Error(bs), {
```

#### 2939. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25143` → after: `L25031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25031) · [Before (L25143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25143)

```diff
-   43011: (NN, nN, eN) => {
+   42746: (ss, ws, Gs) => {
```

#### 2940. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25145-L25146` → after: `L25033-L25034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25033-L25034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25033-L25034) · [Before (L25145-L25146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25145-L25146)

```diff
-       d: () => VN,
-       f: () => uN
+       b: () => cs,
+       d: () => Es
```

#### 2941. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25148-L25149` → after: `L25036-L25037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25036-L25037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25036-L25037) · [Before (L25148-L25149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25148-L25149)

```diff
-     var tN = eN(41455),
-       ON = eN(5257);
+     var us = Gs(41254),
+       ns = Gs(5130);
```

#### 2942. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25154-L25155` → after: `L25042-L25043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25042-L25043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25042-L25043) · [Before (L25154-L25155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25154-L25155)

```diff
-       } = NN.Ir;
-       return "WB" in nN && nN._gl.isContextLost()
+       } = ss.Vo;
+       return "fP" in ws && ws._gl.isContextLost()
```

#### 2943. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25162` → after: `L25050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25050) · [Before (L25162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25162)

```diff
-       if (!("xW" in NN)) {
+       if (!("VY" in ss)) {
```

#### 2944. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25165` → after: `L25053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25053) · [Before (L25165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25165)

```diff
-         const NN = (0, ON.n)();
+         const ss = (0, ns.m)();
```

#### 2945. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25168` → after: `L25056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25056) · [Before (L25168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25168)

```diff
-           KN = (0, tN.b)(nN);
+           Ks = (0, us.d)(ws);
```

#### 2946. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25173-L25174` → after: `L25061-L25062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25061-L25062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25061-L25062) · [Before (L25173-L25174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25173-L25174)

```diff
-       const uN = NN.zB(),
-         KN = uN.WB.add((() => {
+       const Es = ss.NP(),
+         Ks = Es.fP.add((() => {
```

#### 2947. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25181-L25182` → after: `L25069-L25070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25069-L25070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25069-L25070) · [Before (L25181-L25182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25181-L25182)

```diff
-         HN = NN.xW.addOnce((() => {
-           uN.WB.remove(KN)
+         bs = ss.VY.addOnce((() => {
+           Es.fP.remove(Ks)
```

#### 2948. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25185` → after: `L25073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25073) · [Before (L25185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25185)

```diff
-         uN.WB.remove(KN), NN.xW.remove(HN)
+         Es.fP.remove(Ks), ss.VY.remove(bs)
```

#### 2949. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25189` → after: `L25077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25077) · [Before (L25189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25189)

```diff
-   43585: (NN, nN, eN) => {
+   43274: (ss, ws, Gs) => {
```

#### 2950. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25195-L25202` → after: `L25083-L25090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25083-L25090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25083-L25090) · [Before (L25195-L25202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25195-L25202)

```diff
-     var tN = eN(730),
-       ON = eN(880),
-       VN = eN(1853),
-       uN = eN(2196),
-       KN = eN(1862),
-       HN = eN(40539),
-       FN = eN(1079),
-       fN = eN(5279);
+     var us = Gs(676),
+       ns = Gs(824),
+       cs = Gs(1789),
+       Es = Gs(2132),
+       Ks = Gs(1798),
+       bs = Gs(40365),
+       os = Gs(1005),
+       Zs = Gs(5141);
```

#### 2951. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25205` → after: `L25093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25093) · [Before (L25205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25205)

```diff
-       (0, uN.reportClientError)("matchmake_failed", NN, tN.n[tN.n.SHADER_PACK])
+       (0, Es.reportClientError)("matchmake_failed", ss, us.p[us.p.SHADER_PACK])
```

#### 2952. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25213` → after: `L25101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25101) · [Before (L25213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25213)

```diff
-           } = await eN.e(162).then((() => eN(9138)));
+           } = await Gs.e(162).then((() => Gs(8917)));
```

#### 2953. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25223-L25224` → after: `L25111-L25112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25111-L25112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25111-L25112) · [Before (L25223-L25224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25223-L25224)

```diff
-         uN = (0, HN.e)();
-       tN && null !== uN && await KN.d.reportShaderPackSession(NN, {
+         Es = (0, bs.b)();
+       us && null !== Es && await Ks.e.reportShaderPackSession(ss, {
```

#### 2954. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25227` → after: `L25115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25115) · [Before (L25227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25227)

```diff
-         game: (0, VN.d)(nN, ON.t, "other"),
+         game: (0, cs.i)(ws, ns.y, "other"),
```

#### 2955. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25233` → after: `L25121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25121) · [Before (L25233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25233)

```diff
-   37321: (NN, nN, eN) => {
+   37202: (ss, ws, Gs) => {
```

#### 2956. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25238` → after: `L25126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25126) · [Before (L25238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25238)

```diff
-       b: () => tN
+       d: () => us
```

#### 2957. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25241` → after: `L25129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25129) · [Before (L25241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25241)

```diff
-   43992: (NN, nN, eN) => {
+   43721: (ss, ws, Gs) => {
```

#### 2958. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25243-L25245` → after: `L25131-L25133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25131-L25133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25131-L25133) · [Before (L25243-L25245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25243-L25245)

```diff
-       b: () => uN,
-       e: () => KN,
-       g: () => HN
+       d: () => Es,
+       g: () => Ks,
+       k: () => bs
```

#### 2959. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25256` → after: `L25144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25144) · [Before (L25256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25256)

```diff
-       return tN.set(NN, (null !== (nN = tN.get(NN)) && void 0 !== nN ? nN : 0) + 1), VN(), () => {
+       return us.set(ss, (null !== (ws = us.get(ss)) && void 0 !== ws ? ws : 0) + 1), cs(), () => {
```

#### 2960. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25270` → after: `L25158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25158) · [Before (L25270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25270)

```diff
-   44186: (NN, nN, eN) => {
+   43896: (ss, ws, Gs) => {
```

#### 2961. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25272-L25273` → after: `L25160-L25161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25160-L25161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25160-L25161) · [Before (L25272-L25273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25272-L25273)

```diff
-       d: () => tN,
-       h: () => VN,
+       e: () => us,
+       g: () => cs,
```

#### 2962. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25308` → after: `L25196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25196) · [Before (L25308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25308)

```diff
-   7200: (NN, nN, eN) => {
+   7055: (ss, ws, Gs) => {
```

#### 2963. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25310-L25311` → after: `L25198-L25199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25198-L25199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25198-L25199) · [Before (L25310-L25311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25310-L25311)

```diff
-       b: () => YN,
-       c: () => hN
+       c: () => ms,
+       g: () => Ms
```

#### 2964. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25313-L25320` → after: `L25201-L25208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25201-L25208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25201-L25208) · [Before (L25313-L25320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25313-L25320)

```diff
-     var tN = eN(1626),
-       ON = eN(27);
-     var VN = eN(448);
-     var uN = eN(742);
-     var KN = eN(3970),
-       HN = eN(7204),
-       FN = eN(7222),
-       fN = eN(7235);
+     var us = Gs(1575),
+       ns = Gs(25);
+     var cs = Gs(418);
+     var Es = Gs(701);
+     var Ks = Gs(3853),
+       bs = Gs(7058),
+       os = Gs(7083),
+       Zs = Gs(7093);
```

#### 2965. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25331` → after: `L25219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25219) · [Before (L25331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25331)

```diff
-         if (!uN) throw console.error(`No QTE implementation registered for type: ${nN}`), new Error(`No QTE implementation registered for type: ${nN}`);
+         if (!Es) throw console.error(`No QTE implementation registered for type: ${ws}`), new Error(`No QTE implementation registered for type: ${ws}`);
```

#### 2966. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25337` → after: `L25225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25225) · [Before (L25337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25337)

```diff
-         this.mouseSub = ON.k.subscribe("QTEMouseState", (NN => {
+         this.mouseSub = ns.j.subscribe("QTEMouseState", (ss => {
```

#### 2967. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25343-L25344` → after: `L25231-L25232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25231-L25232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25231-L25232) · [Before (L25343-L25344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25343-L25344)

```diff
-           this.isCompleted || !dN.has(NN.action) && !(0, FN.f)(NN) || this.implementation.handleMouseInput(NN.down)
-         })), this.tickSub = ON.k.subscribe("noaTick", (NN => {
+           this.isCompleted || !Ps.has(ss.action) && !(0, os.e)(ss) || this.implementation.handleMouseInput(ss.down)
+         })), this.tickSub = ns.j.subscribe("noaTick", (ss => {
```

#### 2968. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25348-L25349` → after: `L25236-L25237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25236-L25237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25236-L25237) · [Before (L25348-L25349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25348-L25349)

```diff
-         })), this.stopShellTicks = (0, HN.u)((() => {
-           this.isCompleted || this.implementation.handleTick(KN.s / 1e3)
+         })), this.stopShellTicks = (0, bs.x)((() => {
+           this.isCompleted || this.implementation.handleTick(Ks.z / 1e3)
```

#### 2969. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25354` → after: `L25242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25242) · [Before (L25354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25354)

```diff
-         this.mouseSub && (ON.k.unsubscribe(this.mouseSub), this.mouseSub = null), null === (NN = this.stopInputActions) || void 0 === NN || NN.call(this), this.stopInputActions = null, null === (nN = this.stopShellTicks) || void 0 === nN || nN.call(this), this.stopShellTicks = nu … [truncated]
+         this.mouseSub && (ns.j.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ss = this.stopInputActions) || void 0 === ss || ss.call(this), this.stopInputActions = null, null === (ws = this.stopShellTicks) || void 0 === ws || ws.call(this), this.stopShellTicks = nu … [truncated]
```

#### 2970. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25373` → after: `L25261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25261) · [Before (L25373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25373)

```diff
-           this.resolveRequest = nN, this.tearDownNotification = eN, this.progress = 0, this.IO = void 0, this.SO = void 0, this.kO = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
+           this.resolveRequest = ws, this.tearDownNotification = Gs, this.progress = 0, this.Hn = void 0, this.Tn = void 0, this.hn = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
```

#### 2971. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25375` → after: `L25263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25263) · [Before (L25375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25375)

```diff
-           this.IO = null !== (tN = KN.IO) && void 0 !== tN ? tN : .075, this.SO = null !== (ON = KN.SO) && void 0 !== ON ? ON : 1, this.progress = null !== (VN = KN.vO) && void 0 !== VN ? VN : 30, this.kO = null !== (uN = KN.kO) && void 0 !== uN && uN, this.parameters = KN
+           this.Hn = null !== (us = Ks.Hn) && void 0 !== us ? us : .075, this.Tn = null !== (ns = Ks.Tn) && void 0 !== ns ? ns : 1, this.progress = null !== (cs = Ks.Bn) && void 0 !== cs ? cs : 30, this.hn = null !== (Es = Ks.hn) && void 0 !== Es && Es, this.parameters = Ks
```

#### 2972. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25378` → after: `L25266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25266) · [Before (L25378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25378)

```diff
-           NN && !this.isCompleted && (this.clickCount++, this.progress += this.SO, this.progress >= 100 && this.complete(!0))
+           ss && !this.isCompleted && (this.clickCount++, this.progress += this.Tn, this.progress >= 100 && this.complete(!0))
```

#### 2973. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25382` → after: `L25270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25270) · [Before (L25382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25382)

```diff
-             if (this.progress -= this.IO, this.kO && this.progress <= 0) this.complete(!1);
+             if (this.progress -= this.Hn, this.hn && this.progress <= 0) this.complete(!1);
```

#### 2974. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25407` → after: `L25295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25295) · [Before (L25407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25407)

```diff
-           this.resolveRequest = nN, this.tearDownNotification = eN, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = NN, this.timeWindowMs = null !== (tN = this.parameters.lO) && void … [truncated]
+           this.resolveRequest = ws, this.tearDownNotification = Gs, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ss, this.timeWindowMs = null !== (us = this.parameters.Rn) && void … [truncated]
```

#### 2975. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25428` → after: `L25316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25316) · [Before (L25428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25428)

```diff
-               lO: this.timeWindowMs
+               Rn: this.timeWindowMs
```

#### 2976. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25444-L25445` → after: `L25332-L25333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25332-L25333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25332-L25333) · [Before (L25444-L25445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25444-L25445)

```diff
-             EO: VN.d.clamp(ON.EO, .05, 1)
-           }, this.progress = null !== (tN = ON.vO) && void 0 !== tN ? tN : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+             pn: cs.b.clamp(ns.pn, .05, 1)
+           }, this.progress = null !== (us = ns.Bn) && void 0 !== us ? us : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
```

#### 2977. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25456` → after: `L25344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25344) · [Before (L25456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25456)

```diff
-           this.moverPosition += NN * this.parameters.mO * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
+           this.moverPosition += ss * this.parameters.vn * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
```

#### 2978. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25462` → after: `L25350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25350) · [Before (L25462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25462)

```diff
-           const NN = VN.d.clamp(1 - .7 * this.parameters.WO, 0, 1.4);
+           const ss = cs.b.clamp(1 - .7 * this.parameters.Yn, 0, 1.4);
```

#### 2979. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25466-L25467` → after: `L25354-L25355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25354-L25355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25354-L25355) · [Before (L25466-L25467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25466-L25467)

```diff
-           this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.zO : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = VN.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZon … [truncated]
-           const NN = this.parameters.EO / 2,
+           this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.fn : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = cs.b.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZon … [truncated]
+           const ss = this.parameters.pn / 2,
```

#### 2980. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25473` → after: `L25361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25361) · [Before (L25473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25473)

```diff
-           const NN = this.parameters.EO / 2;
+           const ss = this.parameters.pn / 2;
```

#### 2981. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25477` → after: `L25365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25365) · [Before (L25477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25477)

```diff
-           this.isMoverInCatchZone() ? this.progress += this.parameters.qO * NN : this.progress -= this.parameters.AO * NN, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.kO && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.pr … [truncated]
+           this.isMoverInCatchZone() ? this.progress += this.parameters.Nn * ss : this.progress -= this.parameters.Xn * ss, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.hn && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.pr … [truncated]
```

#### 2982. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25488` → after: `L25376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25376) · [Before (L25488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25488)

```diff
-               EO: this.parameters.EO,
+               pn: this.parameters.pn,
```

#### 2983. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25503` → after: `L25391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25391) · [Before (L25503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25503)

```diff
-           this.resolveRequest = nN, this.tearDownNotification = eN, this.startTime = void 0, this.speed = void 0, this.nV = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           this.resolveRequest = ws, this.tearDownNotification = Gs, this.startTime = void 0, this.speed = void 0, this.sc = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
```

#### 2984. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25507-L25509` → after: `L25395-L25397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25395-L25397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25395-L25397) · [Before (L25507-L25509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25507-L25509)

```diff
-             speed: null !== (tN = FN.speed) && void 0 !== tN ? tN : .5,
-             nV: VN.d.clamp(FN.nV, .05, 1),
-             label: null !== (ON = FN.label) && void 0 !== ON ? ON : [{
+             speed: null !== (us = os.speed) && void 0 !== us ? us : .5,
+             sc: cs.b.clamp(os.sc, .05, 1),
+             label: null !== (ns = os.label) && void 0 !== ns ? ns : [{
```

#### 2985. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25512-L25515` → after: `L25400-L25403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25400-L25403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25400-L25403) · [Before (L25512-L25515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25512-L25515)

```diff
-             icon: null !== (uN = FN.icon) && void 0 !== uN ? uN : null,
-             scale: null !== (KN = FN.scale) && void 0 !== KN ? KN : 1,
-             rotation: null !== (HN = FN.rotation) && void 0 !== HN ? HN : 0
-           }, this.speed = this.parameters.speed, this.nV = this.parameters.nV, this.startTime = Date.now()
+             icon: null !== (Es = os.icon) && void 0 !== Es ? Es : null,
+             scale: null !== (Ks = os.scale) && void 0 !== Ks ? Ks : 1,
+             rotation: null !== (bs = os.rotation) && void 0 !== bs ? bs : 0
+           }, this.speed = this.parameters.speed, this.sc = this.parameters.sc, this.startTime = Date.now()
```

#### 2986. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25520` → after: `L25408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25408) · [Before (L25520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25520)

```diff
-             const NN = Math.abs(this.markerPosition - .5) <= this.nV / 2;
+             const ss = Math.abs(this.markerPosition - .5) <= this.sc / 2;
```

#### 2987. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25529` → after: `L25417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25417) · [Before (L25529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25529)

```diff
-           this.markerPosition = NN <= .5 ? 2 * NN : 2 - 2 * NN
+           this.markerPosition = ss <= .5 ? 2 * ss : 2 - 2 * ss
```

#### 2988. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25555-L25556` → after: `L25443-L25444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25443-L25444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25443-L25444) · [Before (L25555-L25556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25555-L25556)

```diff
-           if (nN <= this.parameters.VV && nN >= -this.parameters.VV) {
-             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.tV) return void this.complete(!0)
+           if (ws <= this.parameters.nc && ws >= -this.parameters.nc) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Gc) return void this.complete(!0)
```

#### 2989. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25561` → after: `L25449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25449) · [Before (L25561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25561)

```diff
-           this.misses++, this.lastClickResult = !1, !(0, uN.G)(this.parameters.uV) && this.misses > this.parameters.uV ? this.complete(!1) : this.shrinkStartTime = Date.now()
+           this.misses++, this.lastClickResult = !1, !(0, Es.H)(this.parameters.Ec) && this.misses > this.parameters.Ec ? this.complete(!1) : this.shrinkStartTime = Date.now()
```

#### 2990. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25565` → after: `L25453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25453) · [Before (L25565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25565)

```diff
-           this.getOuterCircleProgress() < -this.parameters.VV && this.handleMiss()
+           this.getOuterCircleProgress() < -this.parameters.nc && this.handleMiss()
```

#### 2991. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25568` → after: `L25456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25456) · [Before (L25568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25568)

```diff
-           return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.OV
+           return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.uc
```

#### 2992. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25580` → after: `L25468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25468) · [Before (L25580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25580)

```diff
-               tV: this.parameters.tV,
+               Gc: this.parameters.Gc,
```

#### 2993. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25594` → after: `L25482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25482) · [Before (L25594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25594)

```diff
-       (0, fN.h)(KN.v.Qte, TN ? KN.v.Qte : 0), TN ? ON.k.dr("qteStateUpdated", TN.getState()) : ON.k.dr("qteStateUpdated", {
+       (0, Zs.f)(Ks.D.Qte, Qs ? Ks.D.Qte : 0), Qs ? ns.j.bo("qteStateUpdated", Qs.getState()) : ns.j.bo("qteStateUpdated", {
```

#### 2994. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25628` → after: `L25516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25516) · [Before (L25628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25628)

```diff
-         if (TN || BN.yr()) return void(BN.yr() && TN && (TN = null, RN()));
+         if (Qs || qs.eo()) return void(qs.eo() && Qs && (Qs = null, ls()));
```

#### 2995. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25661` → after: `L25549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25549) · [Before (L25661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25661)

```diff
-   44160: (NN, nN, eN) => {
+   43875: (ss, ws, Gs) => {
```

#### 2996. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25663` → after: `L25551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25551) · [Before (L25663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25663)

```diff
-       e: () => ON
+       b: () => ns
```

#### 2997. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25665` → after: `L25553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25553) · [Before (L25665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25665)

```diff
-     var tN = eN(2378);
+     var us = Gs(2269);
```

#### 2998. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25668` → after: `L25556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25556) · [Before (L25668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25668)

```diff
-       return (0, tN.j)(NN, nN) < eN
+       return (0, us.o)(ss, ws) < Gs
```

#### 2999. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25671` → after: `L25559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25559) · [Before (L25671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25671)

```diff
-   41185: (NN, nN, eN) => {
+   41021: (ss, ws, Gs) => {
```

#### 3000. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25673` → after: `L25561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25561) · [Before (L25673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25673)

```diff
-       c: () => tN.j
+       e: () => us.i
```

#### 3001. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25675` → after: `L25563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25563) · [Before (L25675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25675)

```diff
-     var tN = eN(12141)
+     var us = Gs(11861)
```

#### 3002. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25677` → after: `L25565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25565) · [Before (L25677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25677)

```diff
-   41192: (NN, nN, eN) => {
+   41023: (ss, ws, Gs) => {
```

#### 3003. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25679` → after: `L25567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25567) · [Before (L25679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25679)

```diff
-       e: () => tN.s
+       b: () => us.m
```

#### 3004. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25681` → after: `L25569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25569) · [Before (L25681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25681)

```diff
-     var tN = eN(41197)
+     var us = Gs(41027)
```

#### 3005. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25683` → after: `L25571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25571) · [Before (L25683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25683)

```diff
-   41177: (NN, nN, eN) => {
+   41016: (ss, ws, Gs) => {
```

#### 3006. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25687` → after: `L25575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25575) · [Before (L25687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25687)

```diff
-     const tN = [() => eN(41185).c, () => eN(41192).e, () => eN(40590).e, () => eN(41244).e, () => eN(41821).getCaughtUpMeshRotation, () => eN(41855).tickMovementPrePhysics, () => eN(41879).e, () => [eN(41935).tickMovementInputsPrePhysics, eN(41998).B, eN(42232).b, eN(42240).e], ( … [truncated]
+     const us = [() => Gs(41021).e, () => Gs(41023).b, () => Gs(40419).d, () => Gs(41073).g, () => Gs(41609).getCaughtUpMeshRotation, () => Gs(41633).tickMovementPrePhysics, () => Gs(41664).d, () => [Gs(41724).tickMovementInputsPrePhysics, Gs(41783).s, Gs(41993).c, Gs(42013).d], ( … [truncated]
```

#### 3007. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25690` → after: `L25578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25578) · [Before (L25690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25690)

```diff
-       return await NN(), eN(44157)
+       return await ss(), Gs(43866)
```

#### 3008. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25693` → after: `L25581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25581) · [Before (L25693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25693)

```diff
-   44157: (NN, nN, eN) => {
+   43866: (ss, ws, Gs) => {
```

#### 3009. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25695-L25696` → after: `L25583-L25584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25583-L25584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25583-L25584) · [Before (L25695-L25696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25695-L25696)

```diff
-       InGameUi: () => ON.d,
-       LobbyLeaderboard: () => GN.c,
+       InGameUi: () => ns.c,
+       LobbyLeaderboard: () => Os.e,
```

#### 3010. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25703-L25710` → after: `L25591-L25598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25591-L25598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25591-L25598) · [Before (L25703-L25710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25703-L25710)

```diff
-     var tN = eN(40340),
-       ON = eN(40569),
-       VN = eN(1375),
-       uN = eN(3224),
-       KN = eN(12002),
-       HN = eN(1459),
-       FN = eN(1542),
-       fN = eN(8963);
+     var us = Gs(40192),
+       ns = Gs(40391),
+       cs = Gs(1315),
+       Es = Gs(3099),
+       Ks = Gs(11723),
+       bs = Gs(1412),
+       os = Gs(1505),
+       Zs = Gs(8727);
```

#### 3011. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25726-L25727` → after: `L25614-L25615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25614-L25615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25614-L25615) · [Before (L25726-L25727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25726-L25727)

```diff
-         const nN = "string" === typeof NN ? NN : JSON.stringify(NN);
-         return Promise.reject(new Error(`Matchmake answer holds no seat (${typeof NN}): ${String(nN).slice(0,150)}`))
+         const ws = "string" === typeof ss ? ss : JSON.stringify(ss);
+         return Promise.reject(new Error(`Matchmake answer holds no seat (${typeof ss}): ${String(ws).slice(0,150)}`))
```

#### 3012. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25732` → after: `L25620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25620) · [Before (L25732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25732)

```diff
-           if (NN.aborted) return void tN((0, HN.f)(NN));
+           if (ss.aborted) return void us((0, bs.g)(ss));
```

#### 3013. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25735` → after: `L25623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25623) · [Before (L25735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25735)

```diff
-               ON.giveUp((0, HN.f)(NN))
+               ns.giveUp((0, bs.g)(ss))
```

#### 3014. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25746` → after: `L25634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25634) · [Before (L25746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25746)

```diff
-         return null !== (NN = null === (nN = this.seatRequest) || void 0 === nN ? void 0 : nN.leg) && void 0 !== NN ? NN : this.lastLeg
+         return null !== (ss = null === (ws = this.seatRequest) || void 0 === ws ? void 0 : ws.leg) && void 0 !== ss ? ss : this.lastLeg
```

#### 3015. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25757` → after: `L25645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25645) · [Before (L25757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25757)

```diff
-         this.reject = NN, this.room = null, this.opened = !1, this.wasGivenUp = !1, this.countdown = void 0, this.countdown = new fN.e((() => {
+         this.reject = ss, this.room = null, this.opened = !1, this.wasGivenUp = !1, this.countdown = void 0, this.countdown = new Zs.d((() => {
```

#### 3016. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25772` → after: `L25660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25660) · [Before (L25772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25772)

```diff
-             this.opened = !0, this.countdown.socketOpened(), (0, FN.I)("wasm_socket_open", performance.now())
+             this.opened = !0, this.countdown.socketOpened(), (0, os.N)("wasm_socket_open", performance.now())
```

#### 3017. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25789-L25807` → after: `L25677-L25695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25677-L25695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25677-L25695) · [Before (L25789-L25807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25789-L25807)

```diff
-     var LN = eN(1448),
-       BN = eN(42979),
-       jN = eN(43052),
-       TN = eN(39634),
-       hN = eN(21),
-       RN = eN(40515),
-       XN = eN(40523),
-       YN = eN(5279),
-       gN = eN(37321),
-       JN = eN(1143),
-       iN = eN(41471),
-       wN = eN(6710),
-       ZN = eN(1650),
-       bN = eN(3125),
-       GN = eN(41165),
-       sN = eN(2428),
- ... (3 more removed lines; see GitHub link above)
+     var xs = Gs(1396),
+       qs = Gs(42706),
+       ks = Gs(42783),
+       Qs = Gs(39480),
+       Ms = Gs(22),
+       ls = Gs(40349),
+       Cs = Gs(40358),
+       ms = Gs(5141),
+       gs = Gs(37202),
+       rs = Gs(1083),
+       Ds = Gs(41269),
+       ys = Gs(6547),
+       Fs = Gs(1593),
+       zs = Gs(2998),
+       Os = Gs(41008),
+       Is = Gs(2309),
+ ... (3 more added lines; see GitHub link above)
```

#### 3018. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25811-L25814` → after: `L25699-L25702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25699-L25702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25699-L25702) · [Before (L25811-L25814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25811-L25814)

```diff
-           const eN = (0, bN.g)();
-           if (!eN || null !== (nN = eN.pG.aON(eN.cW)) && void 0 !== nN && nN.crouching) return !1;
-           const tN = (0, bN.c)();
-           return (0, yN.e)(tN.getLifeformEyePos(eN.cW, !1), NN, tN.getBlockReach(eN.cW))
+           const Gs = (0, zs.i)();
+           if (!Gs || null !== (ws = Gs.JF.Ucs(Gs.FY)) && void 0 !== ws && ws.crouching) return !1;
+           const us = (0, zs.e)();
+           return (0, Hs.b)(us.getLifeformEyePos(Gs.FY, !1), ss, us.getBlockReach(Gs.FY))
```

#### 3019. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25821-L25823` → after: `L25709-L25711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25709-L25711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25709-L25711) · [Before (L25821-L25823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25821-L25823)

```diff
-               wu: !1,
-               hu: NN,
-               Ru: null
+               yE: !1,
+               ME: ss,
+               lE: null
```

#### 3020. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25825` → after: `L25713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25713) · [Before (L25825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25825)

```diff
-             (0, oN.sendColyMessage)(uN.rh, {
+             (0, Bs.sendColyMessage)(Es.Qh, {
```

#### 3021. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25827-L25828` → after: `L25715-L25716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25715-L25716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25715-L25716) · [Before (L25827-L25828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25827-L25828)

```diff
-               iu: cN.b.DownFirePrimary
-             }, !0), (0, oN.sendColyMessage)(uN.rh, {
+               DE: es.c.DownFirePrimary
+             }, !0), (0, Bs.sendColyMessage)(Es.Qh, {
```

#### 3022. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25830` → after: `L25718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25718) · [Before (L25830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25830)

```diff
-               iu: cN.b.UpFirePrimary
+               DE: es.c.UpFirePrimary
```

#### 3023. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25835` → after: `L25723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25723) · [Before (L25835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25835)

```diff
-     var DN = eN(456),
+     var Ss = Gs(431),
```

#### 3024. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25837` → after: `L25725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25725) · [Before (L25837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25837)

```diff
-       vN = eN(42654);
+       Rs = Gs(42395);
```

#### 3025. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25841` → after: `L25729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25729) · [Before (L25841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25841)

```diff
-       (0, oN.sendColyMessage)(uN.zh, NN, !0)
+       (0, Bs.sendColyMessage)(Es._h, ss, !0)
```

#### 3026. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25845-L25846` → after: `L25733-L25734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25733-L25734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25733-L25734) · [Before (L25845-L25846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25845-L25846)

```diff
-       (0, oN.sendColyMessage)(uN.Ah, {
-         Mu: NN,
+       (0, Bs.sendColyMessage)(Es.bi, {
+         tE: ss,
```

#### 3027. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25852` → after: `L25740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25740) · [Before (L25852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25852)

```diff
-         const nN = (0, bN.g)();
+         const ws = (0, zs.i)();
```

#### 3028. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25875` → after: `L25763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25763) · [Before (L25875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25875)

```diff
-         vN.c.setMultiplierType(vN.b, NN)
+         Rs.d.setMultiplierType(Rs.b, ss)
```

#### 3029. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25878-L25881` → after: `L25766-L25769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25766-L25769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25766-L25769) · [Before (L25878-L25881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25878-L25881)

```diff
-         (0, oN.sendColyMessage)(uN.bj);
-         const NN = (0, bN.g)(),
-           nN = NN.pG.VNN(NN.cW);
-         nN && (pN().set(nN.oT, 0, 0, 0), pN().set(nN.W4, 0, 0, 0), pN().set(nN.q4, 0, 0, 0))
+         (0, Bs.sendColyMessage)(Es.Aj);
+         const ss = (0, zs.i)(),
+           ws = ss.JF.Kss(ss.FY);
+         ws && (ts().set(ws.Vq, 0, 0, 0), ts().set(ws.W4, 0, 0, 0), ts().set(ws.f4, 0, 0, 0))
```

#### 3030. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25885-L25886` → after: `L25773-L25774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25773-L25774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25773-L25774) · [Before (L25885-L25886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25885-L25886)

```diff
-         nN = NN, (0, oN.sendColyMessage)(uN.rj, {
-           Uf: nN
+         ws = ss, (0, Bs.sendColyMessage)(Es.Tj, {
+           tb: ws
```

#### 3031. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25890-L25893` → after: `L25778-L25781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25778-L25781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25778-L25781) · [Before (L25890-L25893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25890-L25893)

```diff
-     var QN = eN(42396),
-       lN = eN(27),
-       xN = eN(40939),
-       aN = eN(2482);
+     var vs = Gs(42165),
+       Ys = Gs(25),
+       as = Gs(40772),
+       fs = Gs(2349);
```

#### 3032. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25919` → after: `L25807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25807) · [Before (L25919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25919)

```diff
-         NF: VN
+         Gj: cs
```

#### 3033. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25921` → after: `L25809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25809) · [Before (L25921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25921)

```diff
-       const uN = (0, bN.c)(),
+       const Es = (0, zs.e)(),
```

#### 3034. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25946` → after: `L25834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25834) · [Before (L25946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25946)

```diff
-         NF: VN,
+         Gj: cs,
```

#### 3035. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25955` → after: `L25843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25843) · [Before (L25955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25955)

```diff
-       crafting: (0, aN.j)((function() {
+       crafting: (0, fs.l)((function() {
```

#### 3036. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25960-L25962` → after: `L25848-L25850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25848-L25850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25848-L25850) · [Before (L25960-L25962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25960-L25962)

```diff
-         const NN = (0, bN.g)(),
-           nN = NN.cW;
-         if (!NN.pG.zON(nN)) return EN = {
+         const ss = (0, zs.i)(),
+           ws = ss.FY;
+         if (!ss.JF.Qcs(ws)) return Xs = {
```

#### 3037. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25967` → after: `L25855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25855) · [Before (L25967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25967)

```diff
-         const eN = NN.pG.EON(nN),
+         const Gs = ss.JF.qcs(ws),
```

#### 3038. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25970` → after: `L25858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25858) · [Before (L25970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25970)

```diff
-           } = (0, bN.c)(),
+           } = (0, zs.e)(),
```

#### 3039. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25975` → after: `L25863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25863) · [Before (L25975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25975)

```diff
-             } = tN.getRecipesForItem(nN, NN.name)[NN.NF];
+             } = us.getRecipesForItem(ws, ss.name)[ss.Gj];
```

#### 3040. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L25978` → after: `L25866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25866) · [Before (L25978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L25978)

```diff
-               NF: NN.NF,
+               Gj: ss.Gj,
```

#### 3041. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26001` → after: `L25889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25889) · [Before (L26001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26001)

```diff
-         } = (0, bN.c)(), VN = (0, bN.g)().cW;
+         } = (0, zs.e)(), cs = (0, zs.i)().FY;
```

#### 3042. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26012` → after: `L25900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25900) · [Before (L26012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26012)

```diff
-         for (let HN = 0; HN < xN.f; HN++) {
+         for (let bs = 0; bs < as.e; bs++) {
```

#### 3043. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26034` → after: `L25922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25922) · [Before (L26034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26034)

```diff
-         PN = NN, lN.k.dr(mN)
+         Ns = ss, Ys.j.bo(As)
```

#### 3044. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26039` → after: `L25927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25927) · [Before (L26039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26039)

```diff
-           NF: eN,
+           Gj: Gs,
```

#### 3045. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26042-L26046` → after: `L25930-L25934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25930-L25934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25930-L25934) · [Before (L26042-L26046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26042-L26046)

```diff
-         const ON = (0, bN.g)(),
-           VN = (0, bN.c)(),
-           KN = VN.craftingManager.craftItem(ON.cW, ON.pG.EON(ON.cW), nN, eN, null !== tN && void 0 !== tN ? tN : 1 / 0);
-         if (KN.nF > 0) {
-           const NN = VN.client.inventoryPrediction.record(QN.b.craft(VN.craftingManager, ON.cW, nN, eN, KN.nF));
+         const ns = (0, zs.i)(),
+           cs = (0, zs.e)(),
+           Ks = cs.craftingManager.craftItem(ns.FY, ns.JF.qcs(ns.FY), ws, Gs, null !== us && void 0 !== us ? us : 1 / 0);
+         if (Ks.uj > 0) {
+           const ss = cs.client.inventoryPrediction.record(vs.e.craft(cs.craftingManager, ns.FY, ws, Gs, Ks.uj));
```

#### 3046. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26048-L26052` → after: `L25936-L25940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25936-L25940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25936-L25940) · [Before (L26048-L26052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26048-L26052)

```diff
-             (0, oN.sendColyMessage)(uN.Og, {
-               AH: NN,
-               NF: nN,
-               nF: eN,
-               Ju: tN
+             (0, Bs.sendColyMessage)(Es.lh, {
+               wj: ss,
+               Gj: ws,
+               uj: Gs,
+               rE: us
```

#### 3047. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26054` → after: `L25942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25942) · [Before (L26054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26054)

```diff
-           }(nN, eN, KN.nF, NN)
+           }(ws, Gs, Ks.uj, ss)
```

#### 3048. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26064-L26066` → after: `L25952-L25954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25952-L25954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25952-L25954) · [Before (L26064-L26066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26064-L26066)

```diff
-         const ON = (0, bN.c)(),
-           VN = (0, bN.g)(),
-           KN = ON.craftingManager.salvageItem(VN.pG.EON(VN.cW), nN, eN, tN);
+         const ns = (0, zs.e)(),
+           cs = (0, zs.i)(),
+           Ks = ns.craftingManager.salvageItem(cs.JF.qcs(cs.FY), ws, Gs, us);
```

#### 3049. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26068-L26071` → after: `L25956-L25959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25956-L25959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25956-L25959) · [Before (L26068-L26071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26068-L26071)

```diff
-         return KN && (HN = nN, FN = tN, fN = ON.client.inventoryPrediction.record(QN.b.salvage(ON.craftingManager, nN, tN)), (0, oN.sendColyMessage)(uN.dj, {
-           yu: HN,
-           Cu: FN,
-           Ju: fN
+         return Ks && (bs = ws, os = us, Zs = ns.client.inventoryPrediction.record(vs.e.salvage(ns.craftingManager, ws, us)), (0, Bs.sendColyMessage)(Es.Bj, {
+           hE: bs,
+           SE: os,
+           rE: Zs
```

#### 3050. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26081-L26084` → after: `L25969-L25972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25969-L25972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25969-L25972) · [Before (L26081-L26084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26081-L26084)

```diff
-         ON = nN, VN = eN, KN = tN, (0, oN.sendColyMessage)(uN.Ug, {
-           ur: ON,
-           Hr: VN,
-           Kr: KN
+         ns = ws, cs = Gs, Ks = us, (0, Bs.sendColyMessage)(Es.qh, {
+           co: ns,
+           Jo: cs,
+           Eo: Ks
```

#### 3051. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26088-L26098` → after: `L25976-L25986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25976-L25986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25976-L25986) · [Before (L26088-L26098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26088-L26098)

```diff
-     var nn = eN(41197),
-       en = eN(41782),
-       tn = eN(888),
-       On = eN(12141),
-       Vn = eN(8931),
-       un = eN(740),
-       Kn = eN(6433),
-       Hn = eN(41793),
-       Fn = eN(42378),
-       fn = eN(44163);
-     const rn = tn.d.entityInteractReach + 1;
+     var uw = Gs(41027),
+       nw = Gs(41570),
+       Ew = Gs(838),
+       Jw = Gs(11861),
+       Kw = Gs(8698),
+       jw = Gs(692),
+       bw = Gs(6285),
+       ow = Gs(41579),
+       Zw = Gs(42153),
+       Uw = Gs(43883);
+     const Pw = Ew.i.entityInteractReach + 1;
```

#### 3052. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26102` → after: `L25990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25990) · [Before (L26102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26102)

```diff
-       return null !== (nN = Hn.e.aimsFromBody(NN) ? NN.fON : null) && void 0 !== nN ? nN : NN.camera.inN()
+       return null !== (ws = ow.e.aimsFromBody(ss) ? ss.yns : null) && void 0 !== ws ? ws : ss.camera.Iws()
```

#### 3053. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26107-L26108` → after: `L25995-L25996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25995-L25996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25995-L25996) · [Before (L26107-L26108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26107-L26108)

```diff
-       const ON = (0, bN.g)(),
-         VN = null !== (nN = null === (eN = ON.pG.PON(ON.cW)) || void 0 === eN ? void 0 : eN.selectedItem) && void 0 !== nN ? nN : null,
+       const ns = (0, zs.i)(),
+         cs = null !== (ws = null === (Gs = ns.JF.xcs(ns.FY)) || void 0 === Gs ? void 0 : Gs.selectedItem) && void 0 !== ws ? ws : null,
```

#### 3054. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26110` → after: `L25998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R25998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L25998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L25998) · [Before (L26110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26110)

```diff
-       if ((0, Kn.g)(null === VN || void 0 === VN ? void 0 : VN.typeObj.type) && ON.pG.aON(ON.cW).crouching) return;
+       if ((0, bw.d)(null === cs || void 0 === cs ? void 0 : cs.typeObj.type) && ns.JF.Ucs(ns.FY).crouching) return;
```

#### 3055. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26112-L26113` → after: `L26000-L26001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26000-L26001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26000-L26001) · [Before (L26112-L26113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26112-L26113)

```diff
-         const nN = (0, bN.g)().pG.PNN((0, bN.g)().cW).position;
-         for (const eN of (0, bN.c)().client.iterateEntityIds())
+         const ws = (0, zs.i)().JF.Gws((0, zs.i)().FY).position;
+         for (const Gs of (0, zs.e)().client.iterateEntityIds())
```

#### 3056. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26116-L26120` → after: `L26004-L26008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26004-L26008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26004-L26008) · [Before (L26116-L26120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26116-L26120)

```diff
-       }(uN) ? bN.h.localPlayerPickActionHelper.pickCameraRayEntity(NN, tn.d.entityInteractReach) : null;
-       return KN && (0, en.f)(KN.eId) ? (0, en.c)(KN.eId) : null !== (tN = function(NN) {
-         const nN = (0, bN.g)(),
-           eN = (0, bN.c)(),
-           tN = null === nN.fON || NN === nN.fON ? nN.atN : nN.pickBlock(null, NN, eN.getBlockReach(nN.cW), nN.xtN);
+       }(Es) ? zs.k.localPlayerPickActionHelper.pickCameraRayEntity(ss, Ew.i.entityInteractReach) : null;
+       return Ks && (0, nw.f)(Ks.eId) ? (0, nw.b)(Ks.eId) : null !== (us = function(ss) {
+         const ws = (0, zs.i)(),
+           Gs = (0, zs.e)(),
+           us = null === ws.yns || ss === ws.yns ? ws.Kns : ws.pickBlock(null, ss, Gs.getBlockReach(ws.FY), ws.Jns);
```

#### 3057. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26123` → after: `L26011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26011) · [Before (L26123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26123)

```diff
-           EnN: ON,
+           nGs: ns,
```

#### 3058. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26126` → after: `L26014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26014) · [Before (L26126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26126)

```diff
-         if ((0, On.t)((0, On.h)(ON))) return On.j[ON].meta.open ? fn.d.close : fn.d.open;
+         if ((0, Jw.p)((0, Jw.e)(ns))) return Jw.i[ns].meta.open ? Uw.g.close : Uw.g.open;
```

#### 3059. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26130` → after: `L26018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26018) · [Before (L26130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26130)

```diff
-         if ((0, Fn.i)(uN) || (0, Fn.y)(uN, eN.playerCanChangePos(nN.cW, ...VN))) return fn.d.open;
+         if ((0, Zw.p)(Es) || (0, Zw.E)(Es, Gs.playerCanChangePos(ws.FY, ...cs))) return Uw.g.open;
```

#### 3060. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26132` → after: `L26020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26020) · [Before (L26132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26132)

```diff
-       }(NN)) && void 0 !== tN ? tN : KN ? function(NN, nN, eN) {
+       }(ss)) && void 0 !== us ? us : Ks ? function(ss, ws, Gs) {
```

#### 3061. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26139` → after: `L26027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26027) · [Before (L26139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26139)

```diff
-           } = (0, bN.c)(),
+           } = (0, zs.e)(),
```

#### 3062. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26141-L26143` → after: `L26029-L26031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26029-L26031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26029-L26031) · [Before (L26141-L26143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26141-L26143)

```diff
-           FN = (0, Fn.u)(uN, VN, nN);
-         if (null !== FN) return "Milk" === FN ? fn.d.milk : "Sheared" === (null === HN || void 0 === HN ? void 0 : HN.metaInfo) ? void 0 : fn.d.shear;
-         const fN = null !== (tN = null === HN || void 0 === HN ? void 0 : HN.ownerDbId) && void 0 !== tN ? tN : null,
+           os = (0, Zw.B)(Es, cs, ws);
+         if (null !== os) return "Milk" === os ? Uw.g.milk : "Sheared" === (null === bs || void 0 === bs ? void 0 : bs.metaInfo) ? void 0 : Uw.g.shear;
+         const Zs = null !== (us = null === bs || void 0 === bs ? void 0 : bs.ownerDbId) && void 0 !== us ? us : null,
```

#### 3063. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26145-L26153` → after: `L26033-L26041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26033-L26041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26033-L26041) · [Before (L26145-L26153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26145-L26153)

```diff
-         if ((0, Fn.h)(VN, uN)) {
-           if (null === fN && (0, Fn.t)(VN, uN)) return fn.d.tame;
-           const NN = null === fN && (0, Fn.q)(VN, uN) ? (0, Fn.w)(VN) : void 0;
-           return void 0 !== NN ? (0, fn.p)(NN) : rN && (0, Fn.m)(VN, uN) ? fn.d.feed : void 0
-         }
-         const dN = (0, bN.g)(),
-           LN = dN.pG.wON(dN.cW).physicsState.type === Vn.p.DEFAULT,
-           BN = null === eN || (0, Kn.g)(eN.typeObj.type);
-         return "Saddled" === (null === HN || void 0 === HN ? void 0 : HN.metaInfo) && LN && BN && (null === fN || rN) ? fn.d.ride : void 0
+         if ((0, Zw.l)(cs, Es)) {
+           if (null === Zs && (0, Zw.y)(cs, Es)) return Uw.g.tame;
+           const ss = null === Zs && (0, Zw.u)(cs, Es) ? (0, Zw.D)(cs) : void 0;
+           return void 0 !== ss ? (0, Uw.A)(ss) : Us && (0, Zw.t)(cs, Es) ? Uw.g.feed : void 0
+         }
+         const Ps = (0, zs.i)(),
+           xs = Ps.JF.Vns(Ps.FY).physicsState.type === Kw.r.DEFAULT,
+           qs = null === Gs || (0, bw.d)(Gs.typeObj.type);
+         return "Saddled" === (null === bs || void 0 === bs ? void 0 : bs.metaInfo) && xs && qs && (null === Zs || Us) ? Uw.g.ride : void 0
```

#### 3064. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26158` → after: `L26046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26046) · [Before (L26158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26158)

```diff
-       const eN = (0, bN.g)().pG.PNN(NN);
+       const Gs = (0, zs.i)().JF.Gws(ss);
```

#### 3065. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26164-L26165` → after: `L26052-L26053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26052-L26053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26052-L26053) · [Before (L26164-L26165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26164-L26165)

```diff
-       const ON = (0, bN.g)();
-       if (null !== (eN = ON.WT[ON.cW][NN]) && void 0 !== eN && eN.interactable) return !0;
+       const ns = (0, zs.i)();
+       if (null !== (Gs = ns.Kk[ns.FY][ss]) && void 0 !== Gs && Gs.interactable) return !0;
```

#### 3066. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26169-L26170` → after: `L26057-L26058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26057-L26058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26057-L26058) · [Before (L26169-L26170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26169-L26170)

```diff
-         } = (0, bN.c)();
-       return null !== VN && ((0, Fn.h)(VN, nN) || null !== (0, Fn.u)(nN, VN, 0) || "Saddled" === (null === (tN = uN.getColyseusEntity(NN)) || void 0 === tN ? void 0 : tN.metaInfo))
+         } = (0, zs.e)();
+       return null !== cs && ((0, Zw.l)(cs, ws) || null !== (0, Zw.B)(ws, cs, 0) || "Saddled" === (null === (us = Es.getColyseusEntity(ss)) || void 0 === us ? void 0 : us.metaInfo))
```

#### 3067. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26177` → after: `L26065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26065) · [Before (L26177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26177)

```diff
-         const nN = (0, bN.g)(),
+         const ws = (0, zs.i)(),
```

#### 3068. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26180-L26182` → after: `L26068-L26070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26068-L26070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26068-L26070) · [Before (L26180-L26182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26180-L26182)

```diff
-           } = (0, bN.c)(),
-           tN = nN.WT[nN.cW],
-           ON = nN.pG.PNN(nN.cW).position,
+           } = (0, zs.e)(),
+           us = ws.Kk[ws.FY],
+           ns = ws.JF.Gws(ws.FY).position,
```

#### 3069. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26190` → after: `L26078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26078) · [Before (L26190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26190)

```diff
-           const [fN, rN, LN] = nN.pG.PNN(dN).position, BN = eN.getColyseusEntity(dN);
+           const [Zs, Us, xs] = ws.JF.Gws(Ps).position, qs = Gs.getColyseusEntity(Ps);
```

#### 3070. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26202-L26203` → after: `L26090-L26091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26090-L26091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26090-L26091) · [Before (L26202-L26203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26202-L26203)

```diff
-       const eN = null === (nN = (0, bN.g)().pG.HVN(NN)) || void 0 === nN ? void 0 : nN.lifeformType;
-       return un.m.includes(eN) ? eN : null
+       const Gs = null === (ws = (0, zs.i)().JF.Tcs(ss)) || void 0 === ws ? void 0 : ws.lifeformType;
+       return jw.i.includes(Gs) ? Gs : null
```

#### 3071. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26205` → after: `L26093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26093) · [Before (L26205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26205)

```diff
-     var Rn = eN(2468);
+     var Cw = Gs(2335);
```

#### 3072. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26236` → after: `L26124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26124) · [Before (L26236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26236)

```diff
-         }, this.pickaxe = new fn.b, this.touchCandidates = new Tn
+         }, this.pickaxe = new Uw.d, this.touchCandidates = new Mw
```

#### 3073. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26240-L26241` → after: `L26128-L26129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26128-L26129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26128-L26129) · [Before (L26240-L26241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26240-L26241)

```diff
-         const tN = (0, bN.g)(),
-           ON = (0, bN.c)();
+         const us = (0, zs.i)(),
+           ns = (0, zs.e)();
```

#### 3074. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26250-L26255` → after: `L26138-L26143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26138-L26143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26138-L26143) · [Before (L26250-L26255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26250-L26255)

```diff
-             const ON = nN ? dn(tN) : null !== (uN = tN.fON) && void 0 !== uN ? uN : tN.camera.inN(),
-               rN = tN.pG.EY(tN.cW),
-               dN = nN && null !== (KN = null === (HN = tN.atN) || void 0 === HN ? void 0 : HN.EnN) && void 0 !== KN ? KN : 0,
-               LN = nN ? null === (FN = tN.pG.PON(tN.cW)) || void 0 === FN || null === (fN = FN.selectedItem) || void 0 === fN ? void 0 : fN.name : void 0,
-               BN = nN && tN.pG.aON(tN.cW).crouching,
-               jN = nN ? tN.camera.mNN : 0,
+             const ns = ws ? xw(us) : null !== (Es = us.yns) && void 0 !== Es ? Es : us.camera.Iws(),
+               Us = us.JF.zC(us.FY),
+               Ps = ws && null !== (Ks = null === (bs = us.Kns) || void 0 === bs ? void 0 : bs.nGs) && void 0 !== Ks ? Ks : 0,
+               xs = ws ? null === (os = us.JF.xcs(us.FY)) || void 0 === os || null === (Zs = os.selectedItem) || void 0 === Zs ? void 0 : Zs.name : void 0,
+               qs = ws && us.JF.Ucs(us.FY).crouching,
+               ks = ws ? us.camera.nws : 0,
```

#### 3075. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26262-L26263` → after: `L26150-L26151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26150-L26151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26150-L26151) · [Before (L26262-L26263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26262-L26263)

```diff
-                   const nN = (0, en.k)(null, NN);
-                   if (null !== nN) return (0, en.c)(nN)
+                   const ws = (0, nw.l)(null, ss);
+                   if (null !== ws) return (0, nw.b)(ws)
```

#### 3076. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26266` → after: `L26154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26154) · [Before (L26266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26266)

```diff
-               NN.shown === uN && NN.label === (null !== tN && void 0 !== tN ? tN : null) || (NN.shown = uN, NN.label = null !== tN && void 0 !== tN ? tN : null, VN = !0)
+               ss.shown === Es && ss.label === (null !== us && void 0 !== us ? us : null) || (ss.shown = Es, ss.label = null !== us && void 0 !== us ? us : null, cs = !0)
```

#### 3077. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26270` → after: `L26158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26158) · [Before (L26270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26270)

```diff
-         const rN = null === (nN = tN.atN) || void 0 === nN ? void 0 : nN.EnN;
+         const Us = null === (ws = us.Kns) || void 0 === ws ? void 0 : ws.nGs;
```

#### 3078. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26275-L26276` → after: `L26163-L26164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26163-L26164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26163-L26164) · [Before (L26275-L26276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26275-L26276)

```diff
-           this.block.prevBlockId !== nN && (this.block.prevClientOptStr = `${NN.rootName}CrosshairText`, this.block.prevBlockId = nN);
-           const eN = null !== (dN = ON.getClientPredictedOption(tN.cW, this.block.prevClientOptStr)) && void 0 !== dN ? dN : ON.getDefaultItemStat(nN, "CrosshairText");
+           this.block.prevBlockId !== ws && (this.block.prevClientOptStr = `${ss.rootName}CrosshairText`, this.block.prevBlockId = ws);
+           const Gs = null !== (Ps = ns.getClientPredictedOption(us.FY, this.block.prevClientOptStr)) && void 0 !== Ps ? Ps : ns.getDefaultItemStat(ws, "CrosshairText");
```

#### 3079. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26281-L26282` → after: `L26169-L26170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26169-L26170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26169-L26170) · [Before (L26281-L26282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26281-L26282)

```diff
-             const nN = (0, bN.g)(),
-               eN = nN.pG.jVN(nN.cW).fistItem;
+             const ws = (0, zs.i)(),
+               Gs = ws.JF.Vcs(ws.FY).fistItem;
```

#### 3080. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26284` → after: `L26172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26172) · [Before (L26284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26284)

```diff
-             const tN = null !== eN.targetedPosition ? nN.FY(eN.targetedPosition) : 0;
+             const us = null !== Gs.targetedPosition ? ws.uC(Gs.targetedPosition) : 0;
```

#### 3081. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26286-L26289` → after: `L26174-L26177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26174-L26177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26174-L26177) · [Before (L26286-L26289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26286-L26289)

```diff
-             const ON = (0, bN.c)();
-             if (ON.getBlockTypeIsHarvestable(nN.cW, tN)) return null;
-             const VN = null !== (NN = ON.getItemStat(nN.cW, tN, "harvestLevel")) && void 0 !== NN ? NN : 0;
-             return nn.w[VN] ? nn.w[VN] : null
+             const ns = (0, zs.e)();
+             if (ns.getBlockTypeIsHarvestable(ws.FY, us)) return null;
+             const cs = null !== (ss = ns.getItemStat(ws.FY, us, "harvestLevel")) && void 0 !== ss ? ss : 0;
+             return uw.q[cs] ? uw.q[cs] : null
```

#### 3082. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26292` → after: `L26180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26180) · [Before (L26292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26292)

```diff
-         return this.target = (0, aN.k)(LN, {
+         return this.target = (0, fs.n)(xs, {
```

#### 3083. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26296` → after: `L26184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26184) · [Before (L26296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26296)

```diff
-           blockText: null !== (eN = this.block.text) && void 0 !== eN ? eN : null,
+           blockText: null !== (Gs = this.block.text) && void 0 !== Gs ? Gs : null,
```

#### 3084. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26305` → after: `L26193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26193) · [Before (L26305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26305)

```diff
-           return null !== (NN = null === (nN = Zn) || void 0 === nN ? void 0 : nN.target) && void 0 !== NN ? NN : Yn
+           return null !== (ss = null === (ws = Fw) || void 0 === ws ? void 0 : ws.target) && void 0 !== ss ? ss : gw
```

#### 3085. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26310` → after: `L26198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26198) · [Before (L26310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26310)

```diff
-           const eN = (0, FN.Q)((() => {
+           const Gs = (0, os._)((() => {
```

#### 3086. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26323` → after: `L26211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26211) · [Before (L26323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26323)

```diff
-     var sn = eN(41344);
+     var Iw = Gs(41171);
```

#### 3087. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26326` → after: `L26214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26214) · [Before (L26326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26326)

```diff
-       return (0, lN.l)(`otherEntitySettingsClientifiedEId|${(0,bN.g)().cW}|_isAlive`, NN)
+       return (0, Ys.n)(`otherEntitySettingsClientifiedEId|${(0,zs.i)().FY}|_isAlive`, ss)
```

#### 3088. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26333-L26335` → after: `L26221-L26223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26221-L26223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26221-L26223) · [Before (L26333-L26335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26333-L26335)

```diff
-             const eN = (0, bN.g)(),
-               tN = null === (NN = eN.WT[eN.cW]) || void 0 === NN ? void 0 : NN[eN.cW];
-             return void 0 !== tN && "_isAlive" in tN && (null !== (nN = tN._isAlive) && void 0 !== nN ? nN : sn.e._isAlive)
+             const Gs = (0, zs.i)(),
+               us = null === (ss = Gs.Kk[Gs.FY]) || void 0 === ss ? void 0 : ss[Gs.FY];
+             return void 0 !== us && "_isAlive" in us && (null !== (ws = us._isAlive) && void 0 !== ws ? ws : Iw.d._isAlive)
```

#### 3089. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26341` → after: `L26229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26229) · [Before (L26341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26341)

```diff
-         ironChestOpenRequested: (0, aN.b)("OpenIronChest", (function(NN) {
+         ironChestOpenRequested: (0, fs.c)("OpenIronChest", (function(ss) {
```

#### 3090. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26346` → after: `L26234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26234) · [Before (L26346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26346)

```diff
-           const ON = (0, bN.c)(),
+           const ns = (0, zs.e)(),
```

#### 3091. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26355` → after: `L26243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26243) · [Before (L26355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26355)

```diff
-           watch: NN => (0, lN.l)("EffectUpdate", (nN => {
+           watch: ss => (0, Ys.n)("EffectUpdate", (ws => {
```

#### 3092. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26357` → after: `L26245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26245) · [Before (L26357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26357)

```diff
-               Ge: eN,
+               zG: Gs,
```

#### 3093. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26360` → after: `L26248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26248) · [Before (L26360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26360)

```diff
-             (0, tN.j)(eN) && NN(ON)
+             (0, us.h)(Gs) && ss(ns)
```

#### 3094. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26371` → after: `L26259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26259) · [Before (L26371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26371)

```diff
-             pV: eN,
+             Sc: Gs,
```

#### 3095. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26373` → after: `L26261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26261) · [Before (L26373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26373)

```diff
-             vV: ON
+             tc: ns
```

#### 3096. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26375` → after: `L26263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26263) · [Before (L26375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26375)

```diff
-           (0, bN.c)().client.gameRecorder.recordFlyingMiddleText(nN, eN, tN, ON)
+           (0, zs.e)().client.gameRecorder.recordFlyingMiddleText(ws, Gs, us, ns)
```

#### 3097. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26380-L26381` → after: `L26268-L26269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26268-L26269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26268-L26269) · [Before (L26380-L26381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26380-L26381)

```diff
-         this.inventoryOpen = !1, lN.k.subscribe("DropItemKeyPressed", (NN => {
-           this.inventoryOpen ? lN.k.dr("DropInvenItem", NN) : lN.k.dr("DropHotbarItem", NN)
+         this.inventoryOpen = !1, Ys.j.subscribe("DropItemKeyPressed", (ss => {
+           this.inventoryOpen ? Ys.j.bo("DropInvenItem", ss) : Ys.j.bo("DropHotbarItem", ss)
```

#### 3098. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26388-L26392` → after: `L26276-L26280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26276-L26280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26276-L26280) · [Before (L26388-L26392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26388-L26392)

```diff
-     var pn = eN(42398),
-       vn = eN(42211),
-       In = eN(42409),
-       Sn = eN(43596),
-       kn = eN(423);
+     var Sw = Gs(42169),
+       tw = Gs(41981),
+       Rw = Gs(42179),
+       Ww = Gs(43287),
+       Vw = Gs(394);
```

#### 3099. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26396-L26397` → after: `L26284-L26285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26284-L26285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26284-L26285) · [Before (L26396-L26397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26396-L26397)

```diff
-       const eN = (0, bN.c)(),
-         tN = eN.Jr.metadatas[NN];
+       const Gs = (0, zs.e)(),
+         us = Gs.Co.metadatas[ss];
```

#### 3100. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26399` → after: `L26287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26287) · [Before (L26399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26399)

```diff
-       const ON = (0, bN.g)().cW,
+       const ns = (0, zs.i)().FY,
```

#### 3101. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26405` → after: `L26293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26293) · [Before (L26405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26405)

```diff
-       const KN = null === (nN = bN.h.itemsClient[NN]) || void 0 === nN ? void 0 : nN.armourReduction;
+       const Ks = null === (ws = zs.k.itemsClient[ss]) || void 0 === ws ? void 0 : ws.armourReduction;
```

#### 3102. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26416` → after: `L26304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26304) · [Before (L26416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26416)

```diff
-             for (const nN of Object.keys((0, bN.c)().Jr.metadatas)) {
+             for (const ws of Object.keys((0, zs.e)().Co.metadatas)) {
```

#### 3103. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26421` → after: `L26309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26309) · [Before (L26421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26421)

```diff
-           }(), (0, aN.n)((NN => {
+           }(), (0, fs.r)((ss => {
```

#### 3104. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26438` → after: `L26326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26326) · [Before (L26438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26438)

```diff
-               ON = null === NN ? null : (0, aN.k)(nN[tN], NN);
+               ns = null === ss ? null : (0, fs.n)(ws[us], ss);
```

#### 3105. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26455-L26456` → after: `L26343-L26344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26343-L26344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26343-L26344) · [Before (L26455-L26456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26455-L26456)

```diff
-       const NN = (0, bN.g)();
-       return NN.pG.zON(NN.cW) ? NN.pG.mON(NN.cW) : null
+       const ss = (0, zs.i)();
+       return ss.JF.Qcs(ss.FY) ? ss.JF.kcs(ss.FY) : null
```

#### 3106. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26469-L26470` → after: `L26357-L26358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26357-L26358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26357-L26358) · [Before (L26469-L26470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26469-L26470)

```diff
-       if (!NN.yN || null === NN.MN) return null;
-       const nN = [...NN.MN];
+       if (!ss.Ss || null === ss.Ws) return null;
+       const ws = [...ss.Ws];
```

#### 3107. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26472` → after: `L26360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26360) · [Before (L26472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26472)

```diff
-       if ("Iron" === NN.CN) {
+       if ("Iron" === ss.Rs) {
```

#### 3108. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26474` → after: `L26362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26362) · [Before (L26474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26474)

```diff
-         const NN = (0, bN.c)(),
+         const ss = (0, zs.e)(),
```

#### 3109. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26477` → after: `L26365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26365) · [Before (L26477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26477)

```diff
-           gF: [...null !== (tN = NN.client.ironChestPasskeyCache.getCachedPasskeyForChest(nN)) && void 0 !== tN ? tN : [0, 0, 0, 0]]
+           mj: [...null !== (us = ss.client.ironChestPasskeyCache.getCachedPasskeyForChest(ws)) && void 0 !== us ? us : [0, 0, 0, 0]]
```

#### 3110. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26483` → after: `L26371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26371) · [Before (L26483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26483)

```diff
-         type: NN.CN,
+         type: ss.Rs,
```

#### 3111. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26485` → after: `L26373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26373) · [Before (L26485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26485)

```diff
-         numSlots: NN.yN.numSlots,
+         numSlots: ss.Ss.numSlots,
```

#### 3112. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26501` → after: `L26389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26389) · [Before (L26501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26501)

```diff
-       const KN = (0, bN.c)(),
+       const Ks = (0, zs.e)(),
```

#### 3113. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26509` → after: `L26397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26397) · [Before (L26509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26509)

```diff
-         displayName: null !== (nN = uN.attributes.customDisplayName) && void 0 !== nN ? nN : KN.getItemStat((0, bN.g)().cW, HN, "displayName"),
+         displayName: null !== (ws = Es.attributes.customDisplayName) && void 0 !== ws ? ws : Ks.getItemStat((0, zs.i)().FY, bs, "displayName"),
```

#### 3114. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26511` → after: `L26399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26399) · [Before (L26511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26511)

```diff
-         clipSize: null !== (eN = null !== (tN = null === (ON = uN.attributes.customAttributes.gunStats) || void 0 === ON ? void 0 : ON.clipSize) && void 0 !== tN ? tN : null === (VN = Rn.e.get(`${HN}GunStats`)) || void 0 === VN ? void 0 : VN.clipSize) && void 0 !== eN ? eN : NN.t … [truncated]
+         clipSize: null !== (Gs = null !== (us = null === (ns = Es.attributes.customAttributes.gunStats) || void 0 === ns ? void 0 : ns.clipSize) && void 0 !== us ? us : null === (cs = Cw.e.get(`${bs}GunStats`)) || void 0 === cs ? void 0 : cs.clipSize) && void 0 !== Gs ? Gs : ss.t … [truncated]
```

#### 3115. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26517` → after: `L26405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26405) · [Before (L26517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26517)

```diff
-         inventory: (0, aN.j)((function() {
+         inventory: (0, fs.l)((function() {
```

#### 3116. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26528` → after: `L26416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26416) · [Before (L26528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26528)

```diff
-           NN.yN ? nN = NN.yN.items.map(En) : NN.inCreative && (mn ??= In.e.map((NN => ({
+           ss.Ss ? ws = ss.Ss.items.map(fw) : ss.inCreative && (Nw ??= Rw.e.map((ss => ({
```

#### 3117. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26530-L26531` → after: `L26418-L26419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26418-L26419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26418-L26419) · [Before (L26530-L26531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26530-L26531)

```diff
-             amount: (0, bN.c)().getItemTypeObj(NN).stackable ? 1 : null,
-             attributes: (0, vn.g)(NN)
+             amount: (0, zs.e)().getItemTypeObj(ss).stackable ? 1 : null,
+             attributes: (0, tw.i)(ss)
```

#### 3118. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26542-L26543` → after: `L26430-L26431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26430-L26431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26430-L26431) · [Before (L26542-L26543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26542-L26543)

```diff
-         }), [...aN.e, "chestToggleFromServer", "syncedInvenFromServer", ee], (0, aN.g)("creative")),
-         hotbar: (0, aN.j)((function() {
+         }), [...fs.e, "chestToggleFromServer", "syncedInvenFromServer", GG], (0, fs.i)("creative")),
+         hotbar: (0, fs.l)((function() {
```

#### 3119. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26556` → after: `L26444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26444) · [Before (L26556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26556)

```diff
-         }), [...aN.e, "localPlayerNewShotsLeft"], (0, aN.f)("DisplayName", "GunStats")),
+         }), [...fs.e, "localPlayerNewShotsLeft"], (0, fs.h)("DisplayName", "GunStats")),
```

#### 3120. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26562-L26563` → after: `L26450-L26451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26450-L26451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26450-L26451) · [Before (L26562-L26563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26562-L26563)

```diff
-               } = (0, bN.c)(), nN = (0, bN.g)().cW, eN = {};
-               for (const ON of Object.keys(nn.s)) NN.getPossibleEnchantments(nN, ON).length > 0 && (eN[ON] = !0);
+               } = (0, zs.e)(), ws = (0, zs.i)().FY, Gs = {};
+               for (const ns of Object.keys(uw.m)) ss.getPossibleEnchantments(ws, ns).length > 0 && (Gs[ns] = !0);
```

#### 3121. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26565` → after: `L26453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26453) · [Before (L26565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26565)

```diff
-               for (const ON of Object.keys(Sn.f)) tN[ON] = !0;
+               for (const ns of Object.keys(Ww.g)) us[ns] = !0;
```

#### 3122. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26576-L26578` → after: `L26464-L26466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26464-L26466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26464-L26466) · [Before (L26576-L26578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26576-L26578)

```diff
-         creativeVisibility: (0, aN.j)((function() {
-           const NN = (0, bN.c)(),
-             nN = (0, bN.g)().cW,
+         creativeVisibility: (0, fs.l)((function() {
+           const ss = (0, zs.e)(),
+             ws = (0, zs.i)().FY,
```

#### 3123. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26585` → after: `L26473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26473) · [Before (L26585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26585)

```diff
-             publicLobby: (0, kn.E)((0, ZN.b)().lobbyName),
+             publicLobby: (0, Vw.C)((0, Fs.b)().lobbyName),
```

#### 3124. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26588` → after: `L26476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26476) · [Before (L26588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26588)

```diff
-         }), ["connectedGameChanged"], (0, aN.f)("ShowInCreativeInven"))
+         }), ["connectedGameChanged"], (0, fs.h)("ShowInCreativeInven"))
```

#### 3125. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26595-L26603` → after: `L26483-L26491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26483-L26491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26483-L26491) · [Before (L26595-L26603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26595-L26603)

```diff
-       hotbarSlotRequested: (0, aN.b)("setSelectedInventorySlotI"),
-       hotbarScrolled: (0, aN.b)("ScrollInventorySlot"),
-       hotbarDropRequested: (0, aN.b)("DropHotbarItem"),
-       inventoryDropRequested: (0, aN.b)("DropInvenItem"),
-       numberKeyPressed: (0, aN.b)("numkeyPressed"),
-       chestToggled: (0, aN.b)("chestToggleFromServer"),
-       chestRefreshed: (0, aN.b)("chestRefreshedFromServer", Oe),
-       inventorySynced: (0, aN.b)("syncedInvenFromServer", Oe),
-       enchantingTableOpened: (0, aN.b)("enchantingTable", (NN => {
+       hotbarSlotRequested: (0, fs.c)("setSelectedInventorySlotI"),
+       hotbarScrolled: (0, fs.c)("ScrollInventorySlot"),
+       hotbarDropRequested: (0, fs.c)("DropHotbarItem"),
+       inventoryDropRequested: (0, fs.c)("DropInvenItem"),
+       numberKeyPressed: (0, fs.c)("numkeyPressed"),
+       chestToggled: (0, fs.c)("chestToggleFromServer"),
+       chestRefreshed: (0, fs.c)("chestRefreshedFromServer", nG),
+       inventorySynced: (0, fs.c)("syncedInvenFromServer", nG),
+       enchantingTableOpened: (0, fs.c)("enchantingTable", (ss => {
```

#### 3126. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26606` → after: `L26494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26494) · [Before (L26606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26606)

```diff
-           zf: eN
+           fb: Gs
```

#### 3127. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26610` → after: `L26498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26498) · [Before (L26610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26610)

```diff
-           blockName: (0, bN.c)().getMetaInfo(eN).rootName
+           blockName: (0, zs.e)().getMetaInfo(Gs).rootName
```

#### 3128. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26616-L26617` → after: `L26504-L26505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26504-L26505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26504-L26505) · [Before (L26616-L26617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26616-L26617)

```diff
-       const NN = (0, bN.g)();
-       return NN.pG.mON(NN.cW)
+       const ss = (0, zs.i)();
+       return ss.JF.kcs(ss.FY)
```

#### 3129. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26621` → after: `L26509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26509) · [Before (L26621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26621)

```diff
-         const nN = (0, bN.g)();
+         const ws = (0, zs.i)();
```

#### 3130. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26623` → after: `L26511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26511) · [Before (L26623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26623)

```diff
-         nN.pG.EON(nN.cW).setSelectedSlotIndex(NN), eN = NN, (0, oN.sendColyMessage)(uN.Sh, eN)
+         ws.JF.qcs(ws.FY).setSelectedSlotIndex(ss), Gs = ss, (0, Bs.sendColyMessage)(Es.qi, Gs)
```

#### 3131. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26631` → after: `L26519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26519) · [Before (L26631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26631)

```diff
-         return pn.d.removeItemClient(ue(), nN, eN, tN)
+         return Sw.e.removeItemClient(EG(), ws, Gs, us)
```

#### 3132. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26638` → after: `L26526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26526) · [Before (L26638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26638)

```diff
-         return pn.d.swapPosClient(ue(), nN, eN)
+         return Sw.e.swapPosClient(EG(), ws, Gs)
```

#### 3133. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26646` → after: `L26534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26534) · [Before (L26646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26646)

```diff
-         return pn.d.movePosWithAmtClient(ue(), nN, eN, tN)
+         return Sw.e.movePosWithAmtClient(EG(), ws, Gs, us)
```

#### 3134. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26655` → after: `L26543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26543) · [Before (L26655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26655)

```diff
-         return pn.d.moveItemIntoIdxsClient(ue(), eN, tN, nN, ON).primarySlotIdx
+         return Sw.e.moveItemIntoIdxsClient(EG(), Gs, us, ws, ns).primarySlotIdx
```

#### 3135. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26659-L26661` → after: `L26547-L26549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26547-L26549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26547-L26549) · [Before (L26659-L26661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26659-L26661)

```diff
-         NN = (0, bN.c)().client.inventoryPrediction.predict(QN.b.closeChest()), (0, oN.sendColyMessage)(uN.zg, {
-           Ju: NN
-         }), lN.k.dr(ee)
+         ss = (0, zs.e)().client.inventoryPrediction.predict(vs.e.closeChest()), (0, Bs.sendColyMessage)(Es.ah, {
+           rE: ss
+         }), Ys.j.bo(GG)
```

#### 3136. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26669` → after: `L26557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26557) · [Before (L26669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26669)

```diff
-           gF: eN
+           mj: Gs
```

#### 3137. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26672-L26674` → after: `L26560-L26562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26560-L26562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26560-L26562) · [Before (L26672-L26674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26672-L26674)

```diff
-           (0, oN.sendColyMessage)(uN.ig, {
-             rO: NN,
-             gF: nN
+           (0, Bs.sendColyMessage)(Es.Eg, {
+             un: ss,
+             mj: ws
```

#### 3138. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26681` → after: `L26569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26569) · [Before (L26681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26681)

```diff
-           gF: eN
+           mj: Gs
```

#### 3139. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26684-L26686` → after: `L26572-L26574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26572-L26574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26572-L26574) · [Before (L26684-L26686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26684-L26686)

```diff
-           (0, oN.sendColyMessage)(uN.Wh, {
-             rO: NN,
-             gF: nN
+           (0, Bs.sendColyMessage)(Es.si, {
+             un: ss,
+             mj: ws
```

#### 3140. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26694` → after: `L26582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26582) · [Before (L26694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26694)

```diff
-           (0, oN.sendColyMessage)(uN.Dh, NN)
+           (0, Bs.sendColyMessage)(Es.di, ss)
```

#### 3141. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26698-L26700` → after: `L26586-L26588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26586-L26588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26586-L26588) · [Before (L26698-L26700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26698-L26700)

```diff
-     var Fe = eN(8925),
-       fe = eN(43432),
-       re = eN(44172);
+     var jG = Gs(8693),
+       bG = Gs(43135),
+       oG = Gs(43886);
```

#### 3142. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26707` → after: `L26595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26595) · [Before (L26707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26707)

```diff
-           const tN = (0, bN.g)();
+           const us = (0, zs.i)();
```

#### 3143. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26722` → after: `L26610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26610) · [Before (L26722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26722)

```diff
-           const HN = nN.events.map((NN => (0, lN.l)(NN, KN)));
+           const bs = ws.events.map((ss => (0, Ys.n)(ss, Ks)));
```

#### 3144. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26731-L26733` → after: `L26619-L26621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26619-L26621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26619-L26621) · [Before (L26731-L26733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26731-L26733)

```diff
-         health: fn.n,
-         aura: fn.f,
-         heldItemAim: (0, aN.j)((function() {
+         health: Uw.s,
+         aura: Uw.k,
+         heldItemAim: (0, fs.l)((function() {
```

#### 3145. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26735-L26736` → after: `L26623-L26624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26623-L26624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26623-L26624) · [Before (L26735-L26736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26735-L26736)

```diff
-           const eN = (0, bN.g)(),
-             tN = null === (NN = eN.pG.jVN(eN.cW)) || void 0 === NN ? void 0 : NN.YG,
+           const Gs = (0, zs.i)(),
+             us = null === (ss = Gs.JF.Vcs(Gs.FY)) || void 0 === ss ? void 0 : ss.Sy,
```

#### 3146. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26747-L26748` → after: `L26635-L26636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26635-L26636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26635-L26636) · [Before (L26747-L26748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26747-L26748)

```diff
-           const nN = (0, bN.g)();
-           return !0 === (null === nN || void 0 === nN || null === (NN = nN.pG.aON(nN.cW)) || void 0 === NN ? void 0 : NN.crouching)
+           const ws = (0, zs.i)();
+           return !0 === (null === ws || void 0 === ws || null === (ss = ws.JF.Ucs(ws.FY)) || void 0 === ss ? void 0 : ss.crouching)
```

#### 3147. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26751` → after: `L26639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26639) · [Before (L26751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26751)

```diff
-           const NN = (0, bN.g)();
+           const ss = (0, zs.i)();
```

#### 3148. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26756-L26757` → after: `L26644-L26645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26644-L26645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26644-L26645) · [Before (L26756-L26757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26756-L26757)

```diff
-             const eN = (0, bN.g)();
-             return (0, Fn.l)(null === (NN = eN.pG.PON(eN.cW)) || void 0 === NN || null === (nN = NN.selectedItem) || void 0 === nN ? void 0 : nN.name)
+             const Gs = (0, zs.i)();
+             return (0, Zw.q)(null === (ss = Gs.JF.xcs(Gs.FY)) || void 0 === ss || null === (ws = ss.selectedItem) || void 0 === ws ? void 0 : ws.name)
```

#### 3149. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26762-L26766` → after: `L26650-L26654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26650-L26654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26650-L26654) · [Before (L26762-L26766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26762-L26766)

```diff
-           const NN = (0, bN.g)(),
-             nN = null === NN || void 0 === NN ? void 0 : NN.pG.wON(NN.cW);
-           if (!nN) return (0, fn.m)(!1, !1);
-           const eN = (0, Fe.c)(!0 === Rn.e.get("creative"), nN.physicsState.type) && NN.pG.BVN(NN.cW).isAlive;
-           return (0, fn.m)(eN, nN._flying)
+           const ss = (0, zs.i)(),
+             ws = null === ss || void 0 === ss ? void 0 : ss.JF.Vns(ss.FY);
+           if (!ws) return (0, Uw.r)(!1, !1);
+           const Gs = (0, jG.g)(!0 === Cw.e.get("creative"), ws.physicsState.type) && ss.JF.Wcs(ss.FY).isAlive;
+           return (0, Uw.r)(Gs, ws._flying)
```

#### 3150. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26770-L26771` → after: `L26658-L26659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26658-L26659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26658-L26659) · [Before (L26770-L26771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26770-L26771)

```diff
-         cosmeticsUpdated: (0, aN.b)("playerCosmeticsUpdated", (NN => {
-           const nN = (0, bN.g)().wW;
+         cosmeticsUpdated: (0, fs.c)("playerCosmeticsUpdated", (ss => {
+           const ws = (0, zs.i)().mY;
```

#### 3151. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26774-L26776` → after: `L26662-L26664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26662-L26664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26662-L26664) · [Before (L26774-L26776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26774-L26776)

```diff
-               nO: eN,
-               eO: tN,
-               tO: ON
+               Yu: Gs,
+               au: us,
+               fu: ns
```

#### 3152. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26780-L26781` → after: `L26668-L26669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26668-L26669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26668-L26669) · [Before (L26780-L26781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26780-L26781)

```diff
-               eO: tN,
-               tO: ON
+               au: us,
+               fu: ns
```

#### 3153. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26785` → after: `L26673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26673) · [Before (L26785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26785)

```diff
-         shotDamageToShow: (0, fn.o)((NN => {
+         shotDamageToShow: (0, Uw.w)((ss => {
```

#### 3154. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26787-L26788` → after: `L26675-L26676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26675-L26676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26675-L26676) · [Before (L26787-L26788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26787-L26788)

```diff
-           const eN = (0, bN.g)();
-           return !0 === (null === (nN = eN.WT[eN.cW][NN]) || void 0 === nN ? void 0 : nN.showDamageAmounts)
+           const Gs = (0, zs.i)();
+           return !0 === (null === (ws = Gs.Kk[Gs.FY][ss]) || void 0 === ws ? void 0 : ws.showDamageAmounts)
```

#### 3155. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26790` → after: `L26678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26678) · [Before (L26790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26790)

```diff
-         boardEditRequested: (0, aN.b)("EditBoard", (NN => {
+         boardEditRequested: (0, fs.c)("EditBoard", (ss => {
```

#### 3156. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26798-L26799` → after: `L26686-L26687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26686-L26687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26686-L26687) · [Before (L26798-L26799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26798-L26799)

```diff
-             } = (0, bN.c)();
-             return (0, re.c)(nN, eN, NN)
+             } = (0, zs.e)();
+             return (0, oG.d)(ws, Gs, ss)
```

#### 3157. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26808` → after: `L26696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26696) · [Before (L26808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26808)

```diff
-           (0, bN.c)().client.cameraController.applyTemporaryThirdPerson(nN)
+           (0, zs.e)().client.cameraController.applyTemporaryThirdPerson(ws)
```

#### 3158. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26811` → after: `L26699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26699) · [Before (L26811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26811)

```diff
-           (0, fe.d)(NN)
+           (0, bG.f)(ss)
```

#### 3159. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26822` → after: `L26710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26710) · [Before (L26822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26822)

```diff
-           (0, oN.sendColyMessage)(uN.Ch, {
+           (0, Bs.sendColyMessage)(Es.ci, {
```

#### 3160. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26831` → after: `L26719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26719) · [Before (L26831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26831)

```diff
-           (0, oN.sendColyMessage)(uN.Eg, NN, !0)
+           (0, Bs.sendColyMessage)(Es.fh, ss, !0)
```

#### 3161. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26840-L26842` → after: `L26728-L26730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26728-L26730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26728-L26730) · [Before (L26840-L26842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26840-L26842)

```diff
-         tN = nN, ON = eN, (0, oN.sendColyMessage)(uN.dh, {
-           Rf: tN,
-           Xf: ON
+         us = ws, ns = Gs, (0, Bs.sendColyMessage)(Es.Ah, {
+           Mb: us,
+           lb: ns
```

#### 3162. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26847` → after: `L26735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26735) · [Before (L26847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26847)

```diff
-           (0, oN.sendColyMessage)(uN.Af, JSON.stringify(NN))
+           (0, Bs.sendColyMessage)(Es.Xf, JSON.stringify(ss))
```

#### 3163. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26853` → after: `L26741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26741) · [Before (L26853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26853)

```diff
-           dF: eN
+           Uj: Gs
```

#### 3164. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26856-L26859` → after: `L26744-L26747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26744-L26747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26744-L26747) · [Before (L26856-L26859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26856-L26859)

```diff
-         tN = nN, ON = eN, (0, oN.sendColyMessage)(uN.Hj, {
-           bf: tN,
-           Gf: ON,
-           sf: 5
+         us = ws, ns = Gs, (0, Bs.sendColyMessage)(Es.ek, {
+           yb: us,
+           Fb: ns,
+           zb: 5
```

#### 3165. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26865` → after: `L26753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26753) · [Before (L26865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26865)

```diff
-           dF: eN
+           Uj: Gs
```

#### 3166. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26868` → after: `L26756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26756) · [Before (L26868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26868)

```diff
-           (0, oN.sendColyMessage)(uN.Dj, {
+           (0, Bs.sendColyMessage)(Es.bk, {
```

#### 3167. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26870` → after: `L26758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26758) · [Before (L26870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26870)

```diff
-             dF: nN
+             Uj: ws
```

#### 3168. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26875-L26877` → after: `L26763-L26765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26763-L26765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26763-L26765) · [Before (L26875-L26877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26875-L26877)

```diff
-     var he = eN(42312),
-       Re = eN(43344),
-       Xe = eN(125);
+     var kG = Gs(42089),
+       QG = Gs(43065),
+       MG = Gs(100);
```

#### 3169. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26893` → after: `L26781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26781) · [Before (L26893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26893)

```diff
-           lifeformType: null === NN && null !== KN && void 0 !== KN ? KN : null,
+           lifeformType: null === ss && null !== Ks && void 0 !== Ks ? Ks : null,
```

#### 3170. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26899-L26900` → after: `L26787-L26788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26787-L26788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26787-L26788) · [Before (L26899-L26900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26899-L26900)

```diff
-       const HN = (0, bN.c)(),
-         FN = (0, tN.j)(ON),
+       const bs = (0, zs.e)(),
+         os = (0, us.h)(ns),
```

#### 3171. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26906-L26907` → after: `L26794-L26795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26794-L26795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26794-L26795) · [Before (L26906-L26907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26906-L26907)

```diff
-         lifeformType: null === fN && null !== (nN = null !== rN && void 0 !== rN ? rN : KN) && void 0 !== nN ? nN : null,
-         colour: uN || (0, Re.k)(ON, "killfeedColour") || (FN ? "#2727f1" : "#912c2c"),
+         lifeformType: null === Zs && null !== (ws = null !== Us && void 0 !== Us ? Us : Ks) && void 0 !== ws ? ws : null,
+         colour: Es || (0, QG.g)(ns, "killfeedColour") || (os ? "#2727f1" : "#912c2c"),
```

#### 3172. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26909` → after: `L26797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26797) · [Before (L26909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26909)

```diff
-         realName: "Player" === rN && null !== (eN = HN.getRawEntityName(ON)) && void 0 !== eN ? eN : null
+         realName: "Player" === Us && null !== (Gs = bs.getRawEntityName(ns)) && void 0 !== Gs ? Gs : null
```

#### 3173. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26913` → after: `L26801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26801) · [Before (L26913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26913)

```diff
-         players: (0, aN.j)((function() {
+         players: (0, fs.l)((function() {
```

#### 3174. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26915` → after: `L26803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26803) · [Before (L26915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26915)

```diff
-           const nN = (0, bN.c)();
+           const ws = (0, zs.e)();
```

#### 3175. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26926` → after: `L26814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26814) · [Before (L26926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26926)

```diff
-               name: null !== (ON = nN.getRawEntityName(uN)) && void 0 !== ON ? ON : null,
+               name: null !== (ns = ws.getRawEntityName(Es)) && void 0 !== ns ? ns : null,
```

#### 3176. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26928` → after: `L26816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26816) · [Before (L26928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26928)

```diff
-               cosmetics: null !== (VN = he.b[uN]) && void 0 !== VN ? VN : null
+               cosmetics: null !== (cs = kG.d[Es]) && void 0 !== cs ? cs : null
```

#### 3177. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26934` → after: `L26822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26822) · [Before (L26934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26934)

```diff
-             localId: null !== (NN = (0, bN.g)().wW) && void 0 !== NN ? NN : null
+             localId: null !== (ss = (0, zs.i)().mY) && void 0 !== ss ? ss : null
```

#### 3178. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26937` → after: `L26825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26825) · [Before (L26937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26937)

```diff
-         lobbyLeaderboardRows: (0, aN.j)((function() {
+         lobbyLeaderboardRows: (0, fs.l)((function() {
```

#### 3179. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26939` → after: `L26827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26827) · [Before (L26939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26939)

```diff
-           for (const uN of null !== (nN = null === (eN = (0, bN.c)()) || void 0 === eN ? void 0 : eN.getPlayerIds()) && void 0 !== nN ? nN : []) {
+           for (const Es of null !== (ws = null === (Gs = (0, zs.e)()) || void 0 === Gs ? void 0 : Gs.getPlayerIds()) && void 0 !== ws ? ws : []) {
```

#### 3180. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26942-L26944` → after: `L26830-L26832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26830-L26832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26830-L26832) · [Before (L26942-L26944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26942-L26944)

```diff
-               colour: null !== (tN = (0, Re.k)(uN, "colorInLobbyLeaderboard")) && void 0 !== tN ? tN : null,
-               values: null !== (ON = (0, Re.k)(uN, "lobbyLeaderboardValues")) && void 0 !== ON ? ON : null,
-               tags: null !== (VN = (0, Re.k)(uN, "lobbyLeaderboardTags")) && void 0 !== VN ? VN : null
+               colour: null !== (us = (0, QG.g)(Es, "colorInLobbyLeaderboard")) && void 0 !== us ? us : null,
+               values: null !== (ns = (0, QG.g)(Es, "lobbyLeaderboardValues")) && void 0 !== ns ? ns : null,
+               tags: null !== (cs = (0, QG.g)(Es, "lobbyLeaderboardTags")) && void 0 !== cs ? cs : null
```

#### 3181. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26953` → after: `L26841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26841) · [Before (L26953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26953)

```diff
-             const nN = (0, lN.l)("playerKilled", (nN => {
+             const ws = (0, Ys.n)("playerKilled", (ws => {
```

#### 3182. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26973` → after: `L26861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26861) · [Before (L26973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26973)

```diff
-               eN = (0, lN.l)("customKillfeed", (nN => {
+               Gs = (0, Ys.n)("customKillfeed", (ws => {
```

#### 3183. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26991` → after: `L26879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26879) · [Before (L26991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26991)

```diff
-         chatReceived: (0, fn.j)((function(NN) {
+         chatReceived: (0, Uw.l)((function(ss) {
```

#### 3184. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26993` → after: `L26881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26881) · [Before (L26993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26993)

```diff
-           const tN = (0, bN.c)(),
+           const us = (0, zs.e)(),
```

#### 3185. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26997-L26999` → after: `L26885-L26887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26885-L26887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26885-L26887) · [Before (L26997-L26999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L26997-L26999)

```diff
-             name: null !== ON && void 0 !== ON ? ON : null,
-             local: ON === tN.getRawEntityName((0, bN.g)().cW),
-             profileEffect: null !== (nN = null === (eN = he.b[NN]) || void 0 === eN ? void 0 : eN.profileEffect) && void 0 !== nN ? nN : null
+             name: null !== ns && void 0 !== ns ? ns : null,
+             local: ns === us.getRawEntityName((0, zs.i)().FY),
+             profileEffect: null !== (ws = null === (Gs = kG.d[ss]) || void 0 === Gs ? void 0 : Gs.profileEffect) && void 0 !== ws ? ws : null
```

#### 3186. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27002` → after: `L26890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26890) · [Before (L27002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27002)

```diff
-         chatRemoved: fn.l
+         chatRemoved: Uw.n
```

#### 3187. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27004-L27005` → after: `L26892-L26893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26892-L26893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26892-L26893) · [Before (L27004-L27005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27004-L27005)

```diff
-     var we = eN(42712),
-       Ze = eN(37451);
+     var rG = Gs(42455),
+       DG = Gs(37361);
```

#### 3188. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27009` → after: `L26897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26897) · [Before (L27009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27009)

```diff
-           (0, oN.sendColyMessage)(uN.ij, NN)
+           (0, Bs.sendColyMessage)(Es.Gj, ss)
```

#### 3189. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27019` → after: `L26907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26907) · [Before (L27019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27019)

```diff
-           (0, oN.sendColyMessage)(uN.sh, {
+           (0, Bs.sendColyMessage)(Es.Uh, {
```

#### 3190. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27032` → after: `L26920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26920) · [Before (L27032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27032)

```diff
-           const nN = (0, we.l)(Ze.c, {
+           const ws = (0, rG.h)(DG.b, {
```

#### 3191. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27035` → after: `L26923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26923) · [Before (L27035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27035)

```diff
-           nN && (0, oN.sendColyMessage)(uN.ch, nN)
+           ws && (0, Bs.sendColyMessage)(Es.xh, ws)
```

#### 3192. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27041-L27044` → after: `L26929-L26932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26929-L26932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26929-L26932) · [Before (L27041-L27044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27041-L27044)

```diff
-       (0, oN.sendColyMessage)(uN.Tj, {
-         Qf: NN,
-         lf: nN,
-         af: eN,
+       (0, Bs.sendColyMessage)(Es.yk, {
+         Rb: ss,
+         Wb: ws,
+         Vb: Gs,
```

#### 3193. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27046` → after: `L26934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26934) · [Before (L27046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27046)

```diff
-         nf: ON
+         Gb: ns
```

#### 3194. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27052` → after: `L26940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26940) · [Before (L27052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27052)

```diff
-           tr: nN,
+           Go: ws,
```

#### 3195. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27061` → after: `L26949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26949) · [Before (L27061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27061)

```diff
-           return lN.k.dr("chat", NN), !1
+           return Ys.j.bo("chat", ss), !1
```

#### 3196. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27064-L27066` → after: `L26952-L26954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26952-L26954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26952-L26954) · [Before (L27064-L27066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27064-L27066)

```diff
-           (0, oN.sendColyMessage)(uN.lg, {
-             tr: NN,
-             Vr: nN
+           (0, Bs.sendColyMessage)(Es.Ig, {
+             Go: ss,
+             uo: ws
```

#### 3197. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27072-L27073` → after: `L26960-L26961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26960-L26961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26960-L26961) · [Before (L27072-L27073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27072-L27073)

```diff
-         nN = NN, (0, oN.sendColyMessage)(uN.oh, {
-           Ff: nN
+         ws = ss, (0, Bs.sendColyMessage)(Es.Oh, {
+           bb: ws
```

#### 3198. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27096` → after: `L26984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26984) · [Before (L27096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27096)

```diff
-           (0, oN.sendColyMessage)(uN.Xi, NN)
+           (0, Bs.sendColyMessage)(Es.xj, ss)
```

#### 3199. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27106` → after: `L26994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26994) · [Before (L27106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27106)

```diff
-           (0, oN.sendColyMessage)("customGame" === NN ? uN.Pg : uN.Fh, {
+           (0, Bs.sendColyMessage)("customGame" === ss ? Es.mh : Es.hi, {
```

#### 3200. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27108` → after: `L26996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R26996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L26996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L26996) · [Before (L27108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27108)

```diff
-             nf: eN
+             Gb: Gs
```

#### 3201. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27114-L27115` → after: `L27002-L27003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27002-L27003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27002-L27003) · [Before (L27114-L27115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27114-L27115)

```diff
-           (0, oN.sendColyMessage)(uN.gi, {
-             Nr: NN
+           (0, Bs.sendColyMessage)(Es.Ei, {
+             Ab: ss
```

#### 3202. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27121` → after: `L27009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27009) · [Before (L27121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27121)

```diff
-           (0, oN.sendColyMessage)(uN.Nj, NN)
+           (0, Bs.sendColyMessage)(Es.ok, ss)
```

#### 3203. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27125-L27126` → after: `L27013-L27014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27013-L27014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27013-L27014) · [Before (L27125-L27126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27125-L27126)

```diff
-     var ce = eN(44180),
-       oe = eN(3990);
+     var OG = Gs(43889),
+       IG = Gs(3872);
```

#### 3204. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27132` → after: `L27020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27020) · [Before (L27132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27132)

```diff
-           wF: tN,
+           Dj: us,
```

#### 3205. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27136-L27140` → after: `L27024-L27028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27024-L27028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27024-L27028) · [Before (L27136-L27140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27136-L27140)

```diff
-           (0, oN.sendColyMessage)(uN.Jj, {
-             JF: NN,
-             iF: nN,
-             wF: eN,
-             ZF: tN
+           (0, Bs.sendColyMessage)(Es.ik, {
+             gj: ss,
+             rj: ws,
+             Dj: Gs,
+             yj: us
```

#### 3206. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27151-L27154` → after: `L27039-L27042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27039-L27042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27039-L27042) · [Before (L27151-L27154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27151-L27154)

```diff
-         ON = nN, VN = eN, KN = tN, (0, oN.sendColyMessage)(uN.Kj, {
-           su: ON,
-           cu: VN,
-           ou: KN
+         ns = ws, cs = Gs, Ks = us, (0, Bs.sendColyMessage)(Es.kk, {
+           IE: ns,
+           eE: cs,
+           TE: Ks
```

#### 3207. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27159` → after: `L27047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27047) · [Before (L27159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27159)

```diff
-           (0, oN.sendColyMessage)(uN.Oj, NN)
+           (0, Bs.sendColyMessage)(Es.qk, ss)
```

#### 3208. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27168-L27170` → after: `L27056-L27058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27056-L27058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27056-L27058) · [Before (L27168-L27170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27168-L27170)

```diff
-         tN = nN, ON = (0, ce.c)(eN), (0, oN.sendColyMessage)(uN.fj, {
-           zf: ON,
-           Wf: tN
+         us = ws, ns = (0, OG.e)(Gs), (0, Bs.sendColyMessage)(Es.Dj, {
+           fb: ns,
+           ab: us
```

#### 3209. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27175` → after: `L27063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27063) · [Before (L27175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27175)

```diff
-           (0, oN.sendColyMessage)(uN.Dg, NN, (0, oe.g)(NN))
+           (0, Bs.sendColyMessage)(Es.bh, ss, (0, IG.g)(ss))
```

#### 3210. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27179-L27182` → after: `L27067-L27070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27067-L27070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27067-L27070) · [Before (L27179-L27182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27179-L27182)

```diff
-     var Ce = eN(41859),
-       Me = eN(41981),
-       De = eN(43445),
-       pe = eN(42238);
+     var BG = Gs(41639),
+       HG = Gs(41763),
+       TG = Gs(43150),
+       hG = Gs(42011);
```

#### 3211. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27187` → after: `L27075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27075) · [Before (L27187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27187)

```diff
-         VT: VN,
+         Zq: cs,
```

#### 3212. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27189-L27190` → after: `L27077-L27078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27077-L27078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27077-L27078) · [Before (L27189-L27190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27189-L27190)

```diff
-       } = NN.Ir, KN = NN.Ir.VuN(), HN = nN * (null !== (tN = null === KN || void 0 === KN ? void 0 : KN.renderWidth) && void 0 !== tN ? tN : uN.getRenderWidth()), FN = eN * (null !== (ON = null === KN || void 0 === KN ? void 0 : KN.renderHeight) && void 0 !== ON ? ON : uN.getRend … [truncated]
-       return KN ? (0, pe.g)(KN, HN, FN) : VN.createPickingRay(HN, FN, null, null)
+       } = ss.Vo, Ks = ss.Vo.IEs(), bs = ws * (null !== (us = null === Ks || void 0 === Ks ? void 0 : Ks.renderWidth) && void 0 !== us ? us : Es.getRenderWidth()), os = Gs * (null !== (ns = null === Ks || void 0 === Ks ? void 0 : Ks.renderHeight) && void 0 !== ns ? ns : Es.getRend … [truncated]
+       return Ks ? (0, hG.h)(Ks, bs, os) : cs.createPickingRay(bs, os, null, null)
```

#### 3213. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27192-L27193` → after: `L27080-L27081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27080-L27081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27080-L27081) · [Before (L27192-L27193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27192-L27193)

```diff
-     var Ie = eN(42286),
-       Se = eN(44186);
+     var tG = Gs(42062),
+       RG = Gs(43896);
```

#### 3214. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27195-L27196` → after: `L27083-L27084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27083-L27084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27083-L27084) · [Before (L27195-L27196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27195-L27196)

```diff
-         fullInventory: (0, aN.j)((function() {
-           const NN = (0, bN.g)();
+         fullInventory: (0, fs.l)((function() {
+           const ss = (0, zs.i)();
```

#### 3215. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27198-L27200` → after: `L27086-L27088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27086-L27088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27086-L27088) · [Before (L27198-L27200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27198-L27200)

```diff
-         }), ["playerInventoryComponentChanged"], (0, aN.g)("useInventory", "useFullInventory")),
-         freeCamera: (0, aN.j)((function() {
-           const NN = (0, bN.c)().client.freeCameraController;
+         }), ["playerInventoryComponentChanged"], (0, fs.i)("useInventory", "useFullInventory")),
+         freeCamera: (0, fs.l)((function() {
+           const ss = (0, zs.e)().client.freeCameraController;
```

#### 3216. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27209-L27210` → after: `L27097-L27098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27097-L27098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27097-L27098) · [Before (L27209-L27210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27209-L27210)

```diff
-           const NN = (0, bN.g)();
-           return NN.pG.EY(NN.cW)
+           const ss = (0, zs.i)();
+           return ss.JF.zC(ss.FY)
```

#### 3217. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27214` → after: `L27102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27102) · [Before (L27214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27214)

```diff
-           return null !== (NN = null === (nN = (0, bN.g)().atN) || void 0 === nN ? void 0 : nN.position) && void 0 !== NN ? NN : null
+           return null !== (ss = null === (ws = (0, zs.i)().Kns) || void 0 === ws ? void 0 : ws.position) && void 0 !== ss ? ss : null
```

#### 3218. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27221` → after: `L27109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27109) · [Before (L27221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27221)

```diff
-           const tN = (0, bN.g)(),
+           const us = (0, zs.i)(),
```

#### 3219. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27227` → after: `L27115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27115) · [Before (L27227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27227)

```diff
-           (0, bN.c)().RnN(uN, uN);
+           (0, zs.e)().yws(Es, Es);
```

#### 3220. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27231` → after: `L27119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27119) · [Before (L27231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27231)

```diff
-           return (0, Se.h)(((NN, nN, eN) => (KN = tN.ar.GNN(NN, nN, eN), 0 !== KN)), uN, [VN.x, VN.y, VN.z], Se.d, HN, FN) ? {
+           return (0, RG.g)(((ss, ws, Gs) => (Ks = us.Xo.Hss(ss, ws, Gs), 0 !== Ks)), Es, [cs.x, cs.y, cs.z], RG.e, bs, os) ? {
```

#### 3221. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27234` → after: `L27122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27122) · [Before (L27234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27234)

```diff
-             name: (0, On.h)(KN)
+             name: (0, Jw.e)(Ks)
```

#### 3222. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27240-L27243` → after: `L27128-L27131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27128-L27131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27128-L27131) · [Before (L27240-L27243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27240-L27243)

```diff
-             pG: ON,
-             cW: VN
-           } = (0, bN.g)(), uN = null === (NN = ON.PON(VN)) || void 0 === NN ? void 0 : NN.selectedItem;
-           return null !== uN && void 0 !== uN && null !== (nN = uN.attributes) && void 0 !== nN && null !== (eN = nN.customAttributes) && void 0 !== eN && null !== (tN = eN.enchantments) && void 0 !== tN && tN.Momentum ? ON.jVN(VN).fistItem.readMomentumBar() : 0
+             JF: ns,
+             FY: cs
+           } = (0, zs.i)(), Es = null === (ss = ns.xcs(cs)) || void 0 === ss ? void 0 : ss.selectedItem;
+           return null !== Es && void 0 !== Es && null !== (ws = Es.attributes) && void 0 !== ws && null !== (Gs = ws.customAttributes) && void 0 !== Gs && null !== (us = Gs.enchantments) && void 0 !== us && us.Momentum ? ns.Vcs(cs).fistItem.readMomentumBar() : 0
```

#### 3223. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27245-L27246` → after: `L27133-L27134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27133-L27134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27133-L27134) · [Before (L27245-L27246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27245-L27246)

```diff
-         screenPos: NN => (0, Ie.j)((0, bN.g)(), NN),
-         cameraZoom: () => (0, bN.c)().client.cameraController.getZoomDistance(),
+         screenPos: ss => (0, tG.i)((0, zs.i)(), ss),
+         cameraZoom: () => (0, zs.e)().client.cameraController.getZoomDistance(),
```

#### 3224. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27248-L27249` → after: `L27136-L27137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27136-L27137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27136-L27137) · [Before (L27248-L27249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27248-L27249)

```diff
-           const NN = (0, bN.g)();
-           return (0, bN.c)().client.freeCameraController.isEnabled() ? NN.pG.EY(NN.camera.xNN) : null
+           const ss = (0, zs.i)();
+           return (0, zs.e)().client.freeCameraController.isEnabled() ? ss.JF.zC(ss.camera.sws) : null
```

#### 3225. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27252-L27254` → after: `L27140-L27142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27140-L27142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27140-L27142) · [Before (L27252-L27254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27252-L27254)

```diff
-           const NN = (0, bN.g)(),
-             nN = NN.pG.VNN(NN.cW);
-           if (!nN || NN.pG.wON(NN.cW)._flying) return !1;
+           const ss = (0, zs.i)(),
+             ws = ss.JF.Kss(ss.FY);
+           if (!ws || ss.JF.Vns(ss.FY)._flying) return !1;
```

#### 3226. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27258` → after: `L27146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27146) · [Before (L27258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27258)

```diff
-           } = NN.pG.PNN(NN.cW), ON = {
+           } = ss.JF.Gws(ss.FY), ns = {
```

#### 3227. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27260` → after: `L27148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27148) · [Before (L27260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27260)

```diff
-             oT: nN.oT,
+             Vq: ws.Vq,
```

#### 3228. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27263` → after: `L27151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27151) · [Before (L27263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27263)

```diff
-           return (0, Me.h)(ON, (0, Me.d)(NN))
+           return (0, HG.g)(ns, (0, HG.c)(ss))
```

#### 3229. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27266-L27267` → after: `L27154-L27155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27154-L27155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27154-L27155) · [Before (L27266-L27267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27266-L27267)

```diff
-           const NN = (0, bN.g)();
-           return (0, Ce.f)(NN, NN.cW, !1).map((NN => (0, On.h)(NN)))
+           const ss = (0, zs.i)();
+           return (0, BG.f)(ss, ss.FY, !1).map((ss => (0, Jw.e)(ss)))
```

#### 3230. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27272` → after: `L27160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27160) · [Before (L27272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27272)

```diff
-           (0, bN.c)().client.cameraController.setCameraZoom(NN)
+           (0, zs.e)().client.cameraController.setCameraZoom(ss)
```

#### 3231. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27275` → after: `L27163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27163) · [Before (L27275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27275)

```diff
-           (0, bN.c)().client.freeCameraController.setMovesFly(NN)
+           (0, zs.e)().client.freeCameraController.setMovesFly(ss)
```

#### 3232. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27278` → after: `L27166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27166) · [Before (L27278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27278)

```diff
-           (0, bN.g)().qtN(NN && {
+           (0, zs.i)().xns(ss && {
```

#### 3233. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27284` → after: `L27172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27172) · [Before (L27284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27284)

```diff
-     var le = eN(44191);
+     var pG = Gs(43898);
```

#### 3234. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27287-L27288` → after: `L27175-L27176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27175-L27176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27175-L27176) · [Before (L27287-L27288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27287-L27288)

```diff
-       const NN = (0, bN.g)(),
-         nN = (0, bN.c)();
+       const ss = (0, zs.i)(),
+         ws = (0, zs.e)();
```

#### 3235. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27292` → after: `L27180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27180) · [Before (L27292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27292)

```diff
-           const eN = null === (nN = NN.pG.PNN(NN.cW)) || void 0 === nN ? void 0 : nN.position;
+           const Gs = null === (ws = ss.JF.Gws(ss.FY)) || void 0 === ws ? void 0 : ws.position;
```

#### 3236. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27296` → after: `L27184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27184) · [Before (L27296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27296)

```diff
-           const eN = NN.ar.uuN(nN[0], nN[1], nN[2]);
+           const Gs = ss.Xo.eEs(ws[0], ws[1], ws[2]);
```

#### 3237. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27299` → after: `L27187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27187) · [Before (L27299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27299)

```diff
-         blockName: NN => (0, On.h)(NN),
+         blockName: ss => (0, Jw.e)(ss),
```

#### 3238. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27302` → after: `L27190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27190) · [Before (L27302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27302)

```diff
-           const tN = NN.pG.EON(NN.cW);
+           const us = ss.JF.qcs(ss.FY);
```

#### 3239. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27304` → after: `L27192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27192) · [Before (L27304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27304)

```diff
-             slots: (null !== (nN = null === tN || void 0 === tN ? void 0 : tN.items) && void 0 !== nN ? nN : []).map((NN => NN ? {
+             slots: (null !== (ws = null === us || void 0 === us ? void 0 : us.items) && void 0 !== ws ? ws : []).map((ss => ss ? {
```

#### 3240. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27308` → after: `L27196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27196) · [Before (L27308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27308)

```diff
-             heldSlot: null !== (eN = null === tN || void 0 === tN ? void 0 : tN.getSelectedSlotIndex()) && void 0 !== eN ? eN : 0
+             heldSlot: null !== (Gs = null === us || void 0 === us ? void 0 : us.getSelectedSlotIndex()) && void 0 !== Gs ? Gs : 0
```

#### 3241. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27316` → after: `L27204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27204) · [Before (L27316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27316)

```diff
-             if (String(uN) === String(NN.cW) || uN === NN.wW) continue;
+             if (String(Es) === String(ss.FY) || Es === ss.mY) continue;
```

#### 3242. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27318` → after: `L27206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27206) · [Before (L27318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27318)

```diff
-               HN = null === (ON = NN.pG.PNN(uN)) || void 0 === ON ? void 0 : ON.position;
+               bs = null === (ns = ss.JF.Gws(Es)) || void 0 === ns ? void 0 : ns.position;
```

#### 3243. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27322-L27323` → after: `L27210-L27211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27210-L27211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27210-L27211) · [Before (L27322-L27323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27322-L27323)

```diff
-               kind: "Player" === FN ? "player" : "Player" === KN ? null !== FN && void 0 !== FN ? FN : "NPC" : KN,
-               name: null !== (VN = nN.getRawEntityName(uN)) && void 0 !== VN ? VN : null,
+               kind: "Player" === os ? "player" : "Player" === Ks ? null !== os && void 0 !== os ? os : "NPC" : Ks,
+               name: null !== (cs = ws.getRawEntityName(Es)) && void 0 !== cs ? cs : null,
```

#### 3244. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27331` → after: `L27219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27219) · [Before (L27331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27331)

```diff
-           for (const tN of nN.client.iterateItemIds()) NN.pG.uON(tN, "itemState") && eN++;
+           for (const us of ws.client.iterateItemIds()) ss.JF.gns(us, "itemState") && Gs++;
```

#### 3245. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27337-L27338` → after: `L27225-L27226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27225-L27226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27225-L27226) · [Before (L27337-L27338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27337-L27338)

```diff
-       worldCodeAiChunk: NN => Promise.resolve((0, le.d)(xe(), NN)),
-       worldCodeAiGameState: () => Promise.resolve((0, le.g)(xe()))
+       worldCodeAiChunk: ss => Promise.resolve((0, pG.c)(vG(), ss)),
+       worldCodeAiGameState: () => Promise.resolve((0, pG.e)(vG()))
```

#### 3246. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27340-L27343` → after: `L27228-L27231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27228-L27231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27228-L27231) · [Before (L27340-L27343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27340-L27343)

```diff
-     var Pe = eN(37575),
-       Ee = eN(11812),
-       me = eN(41116),
-       We = eN(41133);
+     var aG = Gs(37492),
+       fG = Gs(11531),
+       NG = Gs(40950),
+       XG = Gs(40963);
```

#### 3247. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27350` → after: `L27238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27238) · [Before (L27350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27350)

```diff
-           tN = (0, me.c)(NN)
+           us = (0, NG.b)(ss)
```

#### 3248. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27352` → after: `L27240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27240) · [Before (L27352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27352)

```diff
-           throw ON instanceof We.l && ON.older ? new Error(Ee.e.replayTooOld.text, {
+           throw ns instanceof XG.i && ns.older ? new Error(fG.e.replayTooOld.text, {
```

#### 3249. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27363` → after: `L27251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27251) · [Before (L27363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27363)

```diff
-         return null === NN ? null : (0, me.f)(NN)
+         return null === ss ? null : (0, NG.e)(ss)
```

#### 3250. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27367` → after: `L27255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27255) · [Before (L27367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27367)

```diff
-         return null !== (NN = null === (nN = this.replayer()) || void 0 === nN ? void 0 : nN.getFileHandle()) && void 0 !== NN ? NN : null
+         return null !== (ss = null === (ws = this.replayer()) || void 0 === ws ? void 0 : ws.getFileHandle()) && void 0 !== ss ? ss : null
```

#### 3251. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27376` → after: `L27264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27264) · [Before (L27376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27376)

```diff
-         return null !== (NN = null === (nN = this.replayer()) || void 0 === nN ? void 0 : nN.getRecording()) && void 0 !== NN ? NN : null
+         return null !== (ss = null === (ws = this.replayer()) || void 0 === ws ? void 0 : ws.getRecording()) && void 0 !== ss ? ss : null
```

#### 3252. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27380` → after: `L27268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27268) · [Before (L27380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27380)

```diff
-         return null === (NN = (0, bN.c)().client) || void 0 === NN ? void 0 : NN.gameReplayer
+         return null === (ss = (0, zs.e)().client) || void 0 === ss ? void 0 : ss.gameReplayer
```

#### 3253. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27383-L27386` → after: `L27271-L27274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27271-L27274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27271-L27274) · [Before (L27383-L27386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27383-L27386)

```diff
-     var qe = eN(2450),
-       Ae = eN(11511);
-     var Nt = eN(43423),
-       nt = eN(40561);
+     var dG = Gs(2323),
+       iG = Gs(11249);
+     var su = Gs(43128),
+       wu = Gs(40385);
```

#### 3254. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27391` → after: `L27279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27279) · [Before (L27391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27391)

```diff
-       return null === (NN = (0, bN.c)()) || void 0 === NN || null === (nN = NN.client) || void 0 === nN ? void 0 : nN.gameReplayer
+       return null === (ss = (0, zs.e)()) || void 0 === ss || null === (ws = ss.client) || void 0 === ws ? void 0 : ws.gameReplayer
```

#### 3255. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27396` → after: `L27284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27284) · [Before (L27396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27396)

```diff
-       return null === (NN = (0, bN.c)()) || void 0 === NN || null === (nN = NN.client) || void 0 === nN ? void 0 : nN.gameRecorder
+       return null === (ss = (0, zs.e)()) || void 0 === ss || null === (ws = ss.client) || void 0 === ws ? void 0 : ws.gameRecorder
```

#### 3256. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27408` → after: `L27296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27296) · [Before (L27408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27408)

```diff
-         const eN = et.map((eN => (0, lN.l)(eN, (() => {
+         const Gs = Gu.map((Gs => (0, Ys.n)(Gs, (() => {
```

#### 3257. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27430-L27431` → after: `L27318-L27319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27318-L27319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27318-L27319) · [Before (L27430-L27431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27430-L27431)

```diff
-                 tN = null !== (nN = null === eN || void 0 === eN ? void 0 : eN.getRecording()) && void 0 !== nN ? nN : null;
-               return eN && null !== tN ? (NN = (0, aN.k)(NN, {
+                 us = null !== (ws = null === Gs || void 0 === Gs ? void 0 : Gs.getRecording()) && void 0 !== ws ? ws : null;
+               return Gs && null !== us ? (ss = (0, fs.n)(ss, {
```

#### 3258. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27433` → after: `L27321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27321) · [Before (L27433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27433)

```diff
-                 kr: eN.getLastAppliedTickIndex(),
+                 vo: Gs.getLastAppliedTickIndex(),
```

#### 3259. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27435` → after: `L27323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27323) · [Before (L27435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27435)

```diff
-                 qT: tN.meta.qT,
+                 bk: us.meta.bk,
```

#### 3260. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27439` → after: `L27327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27327) · [Before (L27439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27439)

```diff
-                 freecam: (0, bN.c)().client.freeCameraController.isEnabled()
+                 freecam: (0, zs.e)().client.freeCameraController.isEnabled()
```

#### 3261. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27456` → after: `L27344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27344) · [Before (L27456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27456)

```diff
-                 HN = null !== (VN = null === KN || void 0 === KN || null === (uN = KN.getRecording()) || void 0 === uN ? void 0 : uN.editState) && void 0 !== VN ? VN : null;
+                 bs = null !== (cs = null === Ks || void 0 === Ks || null === (Es = Ks.getRecording()) || void 0 === Es ? void 0 : Es.editState) && void 0 !== cs ? cs : null;
```

#### 3262. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27461` → after: `L27349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27349) · [Before (L27461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27461)

```diff
-               return null !== NN && HN === nN && FN === eN && fN === tN && rN === ON || (nN = HN, eN = FN, tN = fN, ON = rN, NN = (0, aN.k)(NN, {
+               return null !== ss && bs === ws && os === Gs && Zs === us && Us === ns || (ws = bs, Gs = os, us = Zs, ns = Us, ss = (0, fs.n)(ss, {
```

#### 3263. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27475` → after: `L27363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27363) · [Before (L27475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27475)

```diff
-             let NN = xN.d;
+             let ss = as.b;
```

#### 3264. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27483` → after: `L27371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27371) · [Before (L27483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27483)

```diff
-               return NN = (0, aN.k)(NN, {
+               return ss = (0, fs.n)(ss, {
```

#### 3265. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27497` → after: `L27385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27385) · [Before (L27497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27497)

```diff
-                     VN && null === eN ? eN = (0, FN.Q)(tN) : VN || null === eN || (eN(), eN = null), NN(ON)
+                     cs && null === Gs ? Gs = (0, os._)(us) : cs || null === Gs || (Gs(), Gs = null), ss(ns)
```

#### 3266. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27499` → after: `L27387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27387) · [Before (L27499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27499)

```diff
-                   ON = ["gameRecorder|setRecording", "gameRecorder|setClipping", "gameRecorder|clipSettingsChanged"].map((NN => (0, lN.l)(NN, tN)));
+                   ns = ["gameRecorder|setRecording", "gameRecorder|setClipping", "gameRecorder|clipSettingsChanged"].map((ss => (0, Ys.n)(ss, us)));
```

#### 3267. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27508` → after: `L27396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27396) · [Before (L27508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27508)

```diff
-           replayVideoExporting: (0, aN.j)(Nt.b, ["replayViewer|videoExportChanged"])
+           replayVideoExporting: (0, fs.l)(su.e, ["replayViewer|videoExportChanged"])
```

#### 3268. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27517-L27518` → after: `L27405-L27406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27405-L27406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27405-L27406) · [Before (L27517-L27518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27517-L27518)

```diff
-           replayUiActionRequested: (0, aN.b)("replayViewer|uiActionRequested"),
-           replayViewerRequested: (0, aN.b)("replayViewer|requested")
+           replayUiActionRequested: (0, fs.c)("replayViewer|uiActionRequested"),
+           replayViewerRequested: (0, fs.c)("replayViewer|requested")
```

#### 3269. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27539` → after: `L27427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27427) · [Before (L27539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27539)

```diff
-             if ((0, Nt.b)()) return;
+             if ((0, su.e)()) return;
```

#### 3270. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27546` → after: `L27434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27434) · [Before (L27546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27546)

```diff
-               kr: eN,
+               vo: Gs,
```

#### 3271. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27618` → after: `L27506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27506) · [Before (L27618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27618)

```diff
-             if ((0, nt.g)(NN)) {
+             if ((0, wu.d)(ss)) {
```

#### 3272. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27623` → after: `L27511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27511) · [Before (L27623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27623)

```diff
-                 throw (0, nt.g)(!NN), eN
+                 throw (0, wu.d)(!ss), Gs
```

#### 3273. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27625` → after: `L27513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27513) · [Before (L27625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27625)

```diff
-               lN.k.dr("replayViewer|openChanged", NN)
+               Ys.j.bo("replayViewer|openChanged", ss)
```

#### 3274. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27633` → after: `L27521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27521) · [Before (L27633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27633)

```diff
-             const tN = (0, bN.g)();
+             const us = (0, zs.i)();
```

#### 3275. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27635` → after: `L27523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27523) · [Before (L27635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27635)

```diff
-               0 === nN && 0 === eN || (NN.camera.bNN.dx = nN, NN.camera.bNN.dy = eN, NN.camera.SNN = 1, NN.camera.FnN(!0), NN.camera.SNN = 0)
+               0 === ws && 0 === Gs || (ss.camera.Bss.dx = ws, ss.camera.Bss.dy = Gs, ss.camera.Yss = 1, ss.camera.Qws(!0), ss.camera.Yss = 0)
```

#### 3276. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27639` → after: `L27527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27527) · [Before (L27639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27639)

```diff
-             (0, bN.c)().client.freeCameraController.setAnalogueMove(NN)
+             (0, zs.e)().client.freeCameraController.setAnalogueMove(ss)
```

#### 3277. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27646` → after: `L27534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27534) · [Before (L27646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27646)

```diff
-             (0, bN.c)().client.freeCameraController.handlefreeCamKeyPress(nN, null, eN)
+             (0, zs.e)().client.freeCameraController.handlefreeCamKeyPress(ws, null, Gs)
```

#### 3278. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27664` → after: `L27552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27552) · [Before (L27664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27664)

```diff
-             } = (0, bN.g)(), eN = nN.EY(), tN = nN.wnN();
+             } = (0, zs.i)(), Gs = ws.zC(), us = ws.Bws();
```

#### 3279. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27670` → after: `L27558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27558) · [Before (L27670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27670)

```diff
-           leaveGameReloadsPage: () => (0, bN.c)().client.leaveGameReloadsPage()
+           leaveGameReloadsPage: () => (0, zs.e)().client.leaveGameReloadsPage()
```

#### 3280. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27675-L27685` → after: `L27563-L27573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27563-L27573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27563-L27573) · [Before (L27675-L27685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27675-L27685)

```diff
-     var ft = eN(40529),
-       rt = eN(448),
-       dt = eN(3970),
-       Lt = eN(3976),
-       Bt = eN(41935),
-       jt = eN(2378);
-     var Tt = eN(7200),
-       ht = eN(40781),
-       Rt = eN(43412),
-       Xt = eN(42584),
-       Yt = eN(43436);
+     var bu = Gs(40360),
+       ou = Gs(418),
+       Zu = Gs(3853),
+       Uu = Gs(3858),
+       Pu = Gs(41724),
+       xu = Gs(2269);
+     var qu = Gs(7055),
+       ku = Gs(40616),
+       Qu = Gs(43119),
+       Mu = Gs(42346),
+       lu = Gs(43142);
```

#### 3281. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27689-L27690` → after: `L27577-L27578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27577-L27578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27577-L27578) · [Before (L27689-L27690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27689-L27690)

```diff
-       const nN = (0, bN.g)();
-       return null === (NN = nN.pG.jVN(nN.cW)) || void 0 === NN ? void 0 : NN.YG
+       const ws = (0, zs.i)();
+       return null === (ss = ws.JF.Vcs(ws.FY)) || void 0 === ss ? void 0 : ss.Sy
```

#### 3282. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27696` → after: `L27584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27584) · [Before (L27696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27696)

```diff
-       } = (0, bN.g)();
+       } = (0, zs.i)();
```

#### 3283. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27699` → after: `L27587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27587) · [Before (L27699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27699)

```diff
-       VN ? null === tN || void 0 === tN || tN.KuN() : null === tN || void 0 === tN || tN.HuN(), (0, Rt.j)(VN ? cN.b.UpFireSecondary : cN.b.UpFirePrimary), (0, Rt.g)(!1)
+       cs ? null === us || void 0 === us || us.BEs() : null === us || void 0 === us || us.HEs(), (0, Qu.m)(cs ? es.c.UpFireSecondary : es.c.UpFirePrimary), (0, Qu.f)(!1)
```

#### 3284. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27703-L27705` → after: `L27591-L27593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27591-L27593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27591-L27593) · [Before (L27703-L27705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27703-L27705)

```diff
-       NN === ht.b.Attack ? Jt("primary-fire", nN, tN, eN) : NN === ht.b.Use ? Jt("alt-fire", nN, tN, eN) : NN === ht.b.Action1 ? (! function(NN) {
-         (0, oN.sendColyMessage)(uN.Aj, NN)
-       }(nN), nN && null !== eN && void 0 !== eN && eN.isGun() && eN.reload(Date.now())) : NN === ht.b.Action2 ? nN ? null === eN || void 0 === eN || eN.touchDownSecondary() : null === eN || void 0 === eN || eN.touchUpSecondary() : nN ? null === eN || void 0 === eN || eN.touchDown … [truncated]
+       ss === ku.d.Attack ? mu("primary-fire", ws, us, Gs) : ss === ku.d.Use ? mu("alt-fire", ws, us, Gs) : ss === ku.d.Action1 ? (! function(ss) {
+         (0, Bs.sendColyMessage)(Es.Zj, ss)
+       }(ws), ws && null !== Gs && void 0 !== Gs && Gs.isGun() && Gs.reload(Date.now())) : ss === ku.d.Action2 ? ws ? null === Gs || void 0 === Gs || Gs.touchDownSecondary() : null === Gs || void 0 === Gs || Gs.touchUpSecondary() : ws ? null === Gs || void 0 === Gs || Gs.touchDown … [truncated]
```

#### 3285. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27709` → after: `L27597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27597) · [Before (L27709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27709)

```diff
-       (0, Rt.j)(cN.b.DownFireSecondary), (0, Rt.j)(cN.b.UpFireSecondary)
+       (0, Qu.m)(es.c.DownFireSecondary), (0, Qu.m)(es.c.UpFireSecondary)
```

#### 3286. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27722` → after: `L27610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27610) · [Before (L27722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27722)

```diff
-         if (nN === ht.b.Interact) return this.interactTouches.set(NN, {
+         if (ws === ku.d.Interact) return this.interactTouches.set(ss, {
```

#### 3287. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27726-L27728` → after: `L27614-L27616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27614-L27616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27614-L27616) · [Before (L27726-L27728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27726-L27728)

```diff
-           qte: Tt.b.getCurrentState().isActive
-         }), void(0, Rt.g)(!0);
-         if (nN === ht.b.Boost) return this.boostTouches.add(NN), void this.boost();
+           qte: qu.c.getCurrentState().isActive
+         }), void(0, Qu.f)(!0);
+         if (ws === ku.d.Boost) return this.boostTouches.add(ss), void this.boost();
```

#### 3288. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27731` → after: `L27619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27619) · [Before (L27731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27731)

```diff
-           this.pressedItems.set(nN, NN), it(nN, !0, NN, eN), nN === ht.b.Attack && this.attackRepeat.start()
+           this.pressedItems.set(ws, ss), gu(ws, !0, ss, Gs), ws === ku.d.Attack && this.attackRepeat.start()
```

#### 3289. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27740` → after: `L27628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27628) · [Before (L27740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27740)

```diff
-         return ON ? (this.move(NN, nN, eN), this.interactTouches.delete(NN), (0, Rt.g)(!1), ON.qte || ON.dragged || this.interact(), !0) : this.release(NN, tN)
+         return ns ? (this.move(ss, ws, Gs), this.interactTouches.delete(ss), (0, Qu.f)(!1), ns.qte || ns.dragged || this.interact(), !0) : this.release(ss, us)
```

#### 3290. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27743` → after: `L27631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27631) · [Before (L27743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27743)

```diff
-         if (this.interactTouches.delete(NN) || this.boostTouches.delete(NN)) return (0, Rt.g)(!1), !0;
+         if (this.interactTouches.delete(ss) || this.boostTouches.delete(ss)) return (0, Qu.f)(!1), !0;
```

#### 3291. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27749` → after: `L27637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27637) · [Before (L27749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27749)

```diff
-         return eN === ht.b.Attack && this.attackRepeat.stop(), it(eN, !1, this.pressedItems.get(eN), nN), this.pressedItems.delete(eN), !0
+         return Gs === ku.d.Attack && this.attackRepeat.stop(), gu(Gs, !1, this.pressedItems.get(Gs), ws), this.pressedItems.delete(Gs), !0
```

#### 3292. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27759-L27761` → after: `L27647-L27649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27647-L27649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27647-L27649) · [Before (L27759-L27761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27759-L27761)

```diff
-         const nN = Tt.b.getCurrentState().isActive;
-         (0, Rt.g)(!0);
-         const eN = (0, bN.g)();
+         const ws = qu.c.getCurrentState().isActive;
+         (0, Qu.f)(!0);
+         const Gs = (0, zs.i)();
```

#### 3293. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27763` → after: `L27651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27651) · [Before (L27763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27763)

```diff
-         const tN = eN.pG.wON(eN.cW),
+         const us = Gs.JF.Vns(Gs.FY),
```

#### 3294. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27765` → after: `L27653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27653) · [Before (L27765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27765)

```diff
-         (0, Fn.d)(eN, tN) > 0 && (ON === this.boostCooldownEnd || ON === (null === (NN = this.queuedBoost) || void 0 === NN ? void 0 : NN.cooldownEnd)) || (this.dropQueuedBoost(), this.boostOnceCooled(tN))
+         (0, Zw.e)(Gs, us) > 0 && (ns === this.boostCooldownEnd || ns === (null === (ss = this.queuedBoost) || void 0 === ss ? void 0 : ss.cooldownEnd)) || (this.dropQueuedBoost(), this.boostOnceCooled(us))
```

#### 3295. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27768` → after: `L27656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27656) · [Before (L27768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27768)

```diff
-         const nN = (0, Fn.d)((0, bN.g)(), NN);
+         const ws = (0, Zw.e)((0, zs.i)(), ss);
```

#### 3296. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27776-L27777` → after: `L27664-L27665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27664-L27665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27664-L27665) · [Before (L27776-L27777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27776-L27777)

```diff
-             const NN = (0, bN.g)(),
-               nN = NN.pG.wON(NN.cW);
+             const ss = (0, zs.i)(),
+               ws = ss.JF.Vns(ss.FY);
```

#### 3297. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27787` → after: `L27675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27675) · [Before (L27787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27787)

```diff
-         void 0 !== Ln(dn((0, bN.g)())) && (this.aimAtCentre(), null === (NN = gt()) || void 0 === NN || NN._performAltAction(), wt())
+         void 0 !== qw(xw((0, zs.i)())) && (this.aimAtCentre(), null === (ss = Cu()) || void 0 === ss || ss._performAltAction(), ru())
```

#### 3298. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27790` → after: `L27678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27678) · [Before (L27790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27790)

```diff
-     var bt = eN(40662);
+     var yu = Gs(40514);
```

#### 3299. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27793-L27794` → after: `L27681-L27682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27681-L27682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27681-L27682) · [Before (L27793-L27794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27793-L27794)

```diff
-       const nN = (0, bN.g)(),
-         eN = () => (0, bN.c)().client.scriptedCameraController,
+       const ws = (0, zs.i)(),
+         Gs = () => (0, zs.e)().client.scriptedCameraController,
```

#### 3300. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27797` → after: `L27685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27685) · [Before (L27797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27797)

```diff
-           nN.gh = (0, bN.c)().getBlockReach(nN.cW), nN.rON = null, Hn.e.aimsFromBody(nN) || (nN.FON = null, nN.fON = null)
+           ws.Hk = (0, zs.e)().getBlockReach(ws.FY), ws.zns = null, ow.e.aimsFromBody(ws) || (ws.Dns = null, ws.yns = null)
```

#### 3301. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27800` → after: `L27688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27688) · [Before (L27800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27800)

```diff
-           dN(), ON(), nN.mtN()
+           Ps(), ns(), ws.Zns()
```

#### 3302. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27803` → after: `L27691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27691) · [Before (L27803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27803)

```diff
-           nN.rON = null;
+           ws.zns = null;
```

#### 3303. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27805` → after: `L27693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27693) · [Before (L27805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27805)

```diff
-           if (ON.aimsAtCursor) return ON.aimAtClientPoint(NN, tN), void nN.mtN();
+           if (ns.aimsAtCursor) return ns.aimAtClientPoint(ss, us), void ws.Zns();
```

#### 3304. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27812` → after: `L27700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27700) · [Before (L27812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27812)

```diff
-           nN.FON = [uN.x, uN.y, uN.z], nN.fON = [isNaN(KN.x) ? 1 : KN.x, isNaN(KN.y) ? 0 : KN.y, isNaN(KN.z) ? 0 : KN.z];
+           ws.Dns = [Es.x, Es.y, Es.z], ws.yns = [isNaN(Ks.x) ? 1 : Ks.x, isNaN(Ks.y) ? 0 : Ks.y, isNaN(Ks.z) ? 0 : Ks.z];
```

#### 3305. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27815-L27817` → after: `L27703-L27705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27703-L27705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27703-L27705) · [Before (L27815-L27817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27815-L27817)

```diff
-           (0, bN.c)().RnN(HN, HN);
-           const fN = (0, bN.c)().getBlockReach(nN.cW),
-             rN = nN.pickBlock(HN, FN, nN.camera.ENN + fN, (NN => 0 !== NN));
+           (0, zs.e)().yws(bs, bs);
+           const Zs = (0, zs.e)().getBlockReach(ws.FY),
+             Us = ws.pickBlock(bs, os, ws.camera.uws + Zs, (ss => 0 !== ss));
```

#### 3306. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27819-L27824` → after: `L27707-L27712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27707-L27712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27707-L27712) · [Before (L27819-L27824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27819-L27824)

```diff
-             const NN = rN.EnN,
-               eN = (0, bN.c)().getLifeformEyePos(nN.cW, !0);
-             if (NN && (0, jt.j)(eN, rN.position) < fN) {
-               nN.gh = nN.camera.ENN + fN;
-               const NN = [eN[0], (0, bN.c)().getEntityPos(nN.cW)[1], eN[2]];
-               return nN.rON = function(NN, nN, eN, tN, ON) {
+             const ss = Us.nGs,
+               Gs = (0, zs.e)().getLifeformEyePos(ws.FY, !0);
+             if (ss && (0, xu.o)(Gs, Us.position) < Zs) {
+               ws.Hk = ws.camera.uws + Zs;
+               const ss = [Gs[0], (0, zs.e)().getEntityPos(ws.FY)[1], Gs[2]];
+               return ws.zns = function(ss, ws, Gs, us, ns) {
```

#### 3307. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27826` → after: `L27714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27714) · [Before (L27826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27826)

```diff
-                 const uN = [0, 1, 2].map((NN => tN.B5[NN] - .02 * tN.normal[NN])),
+                 const Es = [0, 1, 2].map((ss => us.o9[ss] - .02 * us.normal[ss])),
```

#### 3308. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27831-L27832` → after: `L27719-L27720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27719-L27720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27719-L27720) · [Before (L27831-L27832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27831-L27832)

```diff
-                   fN = NN.pickBlock(nN, HN, FN, null !== (VN = NN.ztN) && void 0 !== VN ? VN : NN.xtN);
-                 return null === fN || void 0 === fN || !fN.EnN || [0, 1, 2].some((NN => Math.abs(fN.position[NN] - tN.position[NN]) > 1)) || function(NN, nN, eN) {
+                   Zs = ss.pickBlock(ws, bs, os, null !== (cs = ss.Pns) && void 0 !== cs ? cs : ss.Jns);
+                 return null === Zs || void 0 === Zs || !Zs.nGs || [0, 1, 2].some((ss => Math.abs(Zs.position[ss] - us.position[ss]) > 1)) || function(ss, ws, Gs) {
```

#### 3309. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27834-L27835` → after: `L27722-L27723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27722-L27723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27722-L27723) · [Before (L27834-L27835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27834-L27835)

```diff
-                 }(eN, fN.position, fN.B5[1] - .01 * fN.normal[1]) && [0, 1, 2].some((NN => fN.position[NN] !== tN.position[NN])) ? null : {
-                   origin: (0, bN.c)().vON(nN),
+                 }(Gs, Zs.position, Zs.o9[1] - .01 * Zs.normal[1]) && [0, 1, 2].some((ss => Zs.position[ss] !== us.position[ss])) ? null : {
+                   origin: (0, zs.e)().ccs(ws),
```

#### 3310. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27837` → after: `L27725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/117.js#L27725) · [Before (L27837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/117.js#L27837)

```diff
-                   fL: (0, jt.j)(nN, fN.position) < ON ? FN : 0
+                   oU: (0, xu.o)(ws, Zs.position) < ns ? os : 0
```
