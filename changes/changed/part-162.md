# Changed — Bundle Modifications Report (Part 162 / 231)

- **Updated at**: `2026-12-07T06:03 JST`
- **Part**: `162 / 231` (**391** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 161](part-161.md) · [Part 163 →](part-163.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/98.js` (03psyh.04fd175c → g2svyd.62c6887b · continued)

- **File**: `bundles/bloxd.io/chunks/js/98.js` (5842 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1)

#### 2710. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18552-L18553` → after: `L18762-L18763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18762-L18763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18762-L18763) · [Before (L18552-L18553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18552-L18553)

```diff
-       GM.e.setPlayerRigCheck((ss => os.o.includes(ss) && AM(ss))), (0, vM.n)(), await Rs.b.requiredAssetsAreGenerated();
-       const Ms = Rs.b.getGenerationFailure();
+       AC.f.setPlayerRigCheck((ss => qs.i.includes(ss) && yC(ss))), (0, zC.j)(), await Ws.d.requiredAssetsAreGenerated();
+       const Cs = Ws.d.getGenerationFailure();
```

#### 2711. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18555` → after: `L18765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18765) · [Before (L18555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18555)

```diff
-       const qs = ss.OX.kN();
+       const ts = ss.CD.JY();
```

#### 2712. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18557-L18561` → after: `L18767-L18771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18767-L18771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18767-L18771) · [Before (L18557-L18561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18557-L18561)

```diff
-       const as = await Promise.all(os.o.map((ss => {
-           const Ms = Ps.then((() => (0, ZM.u)(`lifeform ${ss}`)));
-           return Ps = Ms, Ms.then((() => EM(ss, qs))).then((ss => (fs.l.ez("matchmakeAndPlayStepCompleted", {
-             step: Bs.h.SETUP_LIFEFORMS,
-             totalSubSteps: os.o.length
+       const os = await Promise.all(qs.i.map((ss => {
+           const Cs = ks.then((() => (0, SC.n)(`lifeform ${ss}`)));
+           return ks = Cs, Cs.then((() => lC(ss, ts))).then((ss => (ys.j.vx("matchmakeAndPlayStepCompleted", {
+             step: fs.j.SETUP_LIFEFORMS,
+             totalSubSteps: qs.i.length
```

#### 2713. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18565-L18566` → after: `L18775-L18776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18775-L18776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18775-L18776) · [Before (L18565-L18566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18565-L18566)

```diff
-       for (let Ys = 0; Ys < os.o.length; Ys++) {
-         bs[os.o[Ys]] = as[Ys]
+       for (let Es = 0; Es < qs.i.length; Es++) {
+         Ps[qs.i[Es]] = os[Es]
```

#### 2714. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18568` → after: `L18778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18778) · [Before (L18568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18568)

```diff
-       return UM = bs, await (0, ZM.u)("local player"),
+       return uC = Ps, await (0, SC.n)("local player"),
```

#### 2715. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18572-L18573` → after: `L18782-L18783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18782-L18783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18782-L18783) · [Before (L18572-L18573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18572-L18573)

```diff
-               pE: qs,
-               iN: Ps
+               jF: ts,
+               RY: ks
```

#### 2716. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18575-L18578` → after: `L18785-L18788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18785-L18788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18785-L18788) · [Before (L18575-L18578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18575-L18578)

```diff
-           HM(Ms, ss, Ps), (0, ms.u)(ss, Ps), qs.lV(Ps, qs.names.movementInputs), qs.lV(Ps, qs.names.movement), qs.lV(Ps, qs.names.updateServerOfMovement), qs.lV(Ps, qs.names.playerCameraAdjustment), qs.lV(Ps, qs.names.crouchingHandler), qs.lV(Ps, "stepSoundOnWalk"), qs.lV(Ps, "wa … [truncated]
-           const as = qs.j_(Ps);
-           as.alwaysApplyHorizFriction = !0, as.fd = 0;
-           const bs = qs.nYs(ss.camera.Kss),
+           FC(Cs, ss, ks), (0, ms.p)(ss, ks), ts.Tm(ks, ts.names.movementInputs), ts.Tm(ks, ts.names.movement), ts.Tm(ks, ts.names.updateServerOfMovement), ts.Tm(ks, ts.names.playerCameraAdjustment), ts.Tm(ks, ts.names.crouchingHandler), ts.Tm(ks, "stepSoundOnWalk"), ts.Tm(ks, "wa … [truncated]
+           const os = ts.i4(ks);
+           os.alwaysApplyHorizFriction = !0, os.Dq = 0;
+           const Ps = ts.eEs(ss.camera.Zss),
```

#### 2717. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18580` → after: `L18790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18790) · [Before (L18580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18580)

```diff
-           ss.camera.sMs = () => gs.sMs();
+           ss.camera.OCs = () => Os.OCs();
```

#### 2718. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18582-L18583` → after: `L18792-L18793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18792-L18793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18792-L18793) · [Before (L18582-L18583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18582-L18583)

```diff
-             Fs = (Ms, qs, Ps) => ss.ZX.dss(Ms, qs, Ps);
-           bs.lYs = (Ms, as, Ys) => {
+             hs = (Cs, ts, ks) => ss.OD.Ass(Cs, ts, ks);
+           Ps.tPs = (Cs, os, Es) => {
```

#### 2719. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18585-L18590` → after: `L18795-L18800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18795-L18800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18795-L18800) · [Before (L18585-L18590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18585-L18590)

```diff
-             const bs = qs.Vas(Ps).ridingVehicleEId;
-             if (bs && !qs.Pas(Ps, qs.names.OE)) {
-               const Ys = qs.Iss(Ps),
-                 gs = as ? Ys.aMs : Ys.position,
-                 zs = as ? ss.Cd : pM;
-               vs[0] = gs[0] + zs[0], vs[1] = gs[1] + zs[1] + ss.bloxd.getLifeformEyeHeight(Ps), vs[2] = gs[2] + zs[2], cs(Ms, qs.Vas(Ps).meshOffset, ss.bloxd.getEntityHeading(bs, as), vs, Fs)
+             const Ps = ts.qEs(ks).ridingVehicleEId;
+             if (Ps && !ts.Vos(ks, ts.names.lF)) {
+               const Es = ts.Jss(ks),
+                 Os = os ? Es.xCs : Es.position,
+                 ps = os ? ss.Hq : aC;
+               zs[0] = Os[0] + ps[0], zs[1] = Os[1] + ps[1] + ss.bloxd.getLifeformEyeHeight(ks), zs[2] = Os[2] + ps[2], ls(Cs, ts.qEs(ks).meshOffset, ss.bloxd.getEntityHeading(Ps, os), zs, hs)
```

#### 2720. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18593` → after: `L18803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18803) · [Before (L18593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18593)

```diff
-             (0, Xs.tickMovementInputsPrePhysics)(ss, Ms), qs.Pas(Ps, qs.names.OE) || (0, ds.tickMovementPrePhysics)(ss, Ms)
+             (0, xs.tickMovementInputsPrePhysics)(ss, Cs), ts.Vos(ks, ts.names.lF) || (0, Ds.tickMovementPrePhysics)(ss, Cs)
```

#### 2721. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18599` → after: `L18809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18809) · [Before (L18599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18599)

```diff
-             gs.reset(), ls().set(as.WJ, 0, 0, 0), ls().set(as.n_, 0, 0, 0), ls().set(as.k_, 0, 0, 0), ss.bloxd.takeHeldPlayerBodySize(Ps), qs.DXs(Ps, qs.names.movement), qs.DXs(Ps, qs.names.moveState);
+             Os.reset(), gs().set(os.WT, 0, 0, 0), gs().set(os.W9, 0, 0, 0), gs().set(os.J9, 0, 0, 0), ss.bloxd.takeHeldPlayerBodySize(ks), ts.Zxs(ks, ts.names.movement), ts.Zxs(ks, ts.names.moveState);
```

#### 2722. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18603-L18604` → after: `L18813-L18814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18813-L18814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18813-L18814) · [Before (L18603-L18604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18603-L18604)

```diff
-                   mN: Ms,
-                   Pbs: as,
+                   zN: Cs,
+                   XPs: os,
```

#### 2723. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18611-L18613` → after: `L18821-L18823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18821-L18823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18821-L18823) · [Before (L18611-L18613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18611-L18613)

```diff
-               if (qs.DXs(Ps, ss, {
-                   mN: Ms,
-                   Pbs: as,
+               if (ts.Zxs(ks, ss, {
+                   zN: Cs,
+                   XPs: os,
```

#### 2724. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18616-L18618` → after: `L18826-L18828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18826-L18828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18826-L18828) · [Before (L18616-L18618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18616-L18618)

```diff
-                 }), qs.DXs(Ps, "animator", {
-                   mN: Ms,
-                   Pbs: as,
+                 }), ts.Zxs(ks, "animator", {
+                   zN: Cs,
+                   XPs: os,
```

#### 2725. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18620` → after: `L18830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18830) · [Before (L18620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18620)

```diff
-                 }), qs.Pas(Ps, "rigAnimation")) {
+                 }), ts.Vos(ks, "rigAnimation")) {
```

#### 2726. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18624` → after: `L18834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18834) · [Before (L18624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18624)

```diff
-                 qs.DXs(Ps, "rigAnimation", {
+                 ts.Zxs(ks, "rigAnimation", {
```

#### 2727. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18626` → after: `L18836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18836) · [Before (L18626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18626)

```diff
-                   mN: Ms
+                   zN: Cs
```

#### 2728. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18630-L18631` → after: `L18840-L18841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18840-L18841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18840-L18841) · [Before (L18630-L18631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18630-L18631)

```diff
-             qs.DXs(Ps, qs.names.meshAttachments)
-           })), qs.lV(Ps, qs.names.cameraShake), qs.lV(Ps, "forcedCameraTransition"),
+             ts.Zxs(ks, ts.names.meshAttachments)
+           })), ts.Tm(ks, ts.names.cameraShake), ts.Tm(ks, "forcedCameraTransition"),
```

#### 2729. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18633-L18635` → after: `L18843-L18845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18843-L18845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18843-L18845) · [Before (L18633-L18635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18633-L18635)

```diff
-               const Ms = ss.iN;
-               As.d.subscribe("useInventory", (qs => {
-                 if (!0 === qs && !ss.pE.sYs(Ms)) {
+               const Cs = ss.RY;
+               Us.e.subscribe("useInventory", (ts => {
+                 if (!0 === ts && !ss.jF.MEs(Cs)) {
```

#### 2730. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18637-L18638` → after: `L18847-L18848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18847-L18848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18847-L18848) · [Before (L18637-L18638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18637-L18638)

```diff
-                     const Ps = ss.pE.jas(Ms);
-                     fs.l.ez("updatedInventory", Ps.getItems())
+                     const ks = ss.jF.HEs(Cs);
+                     ys.j.vx("updatedInventory", ks.getItems())
```

#### 2731. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18640` → after: `L18850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18850) · [Before (L18640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18640)

```diff
-                   ss.pE.lV(Ms, ss.pE.names.inventory, {
+                   ss.jF.Tm(Cs, ss.jF.names.inventory, {
```

#### 2732. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18643-L18648` → after: `L18853-L18858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18853-L18858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18853-L18858) · [Before (L18643-L18648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18643-L18648)

```diff
-                   }), ss.pE.mas(ss.iN).inCreative = ss.eZ.creative, fs.l.ez("playerInventoryComponentChanged")
-                 }!1 === qs && ss.pE.sYs(Ms) && (ss.pE.RV(Ms, ss.pE.names.inventory), fs.l.ez("playerInventoryComponentChanged"))
-               })), As.d.subscribe("creative", (qs => {
-                 ss.pE.Pas(Ms, "inventory") && (ss.pE.mas(ss.iN).inCreative = qs)
-               })), fs.l.subscribe("leaveGame", (() => {
-                 ss.pE.sYs(Ms) && ss.pE.RV(Ms, ss.pE.names.inventory)
+                   }), ss.jF.TEs(ss.RY).inCreative = ss.mV.creative, ys.j.vx("playerInventoryComponentChanged")
+                 }!1 === ts && ss.jF.MEs(Cs) && (ss.jF.Rm(Cs, ss.jF.names.inventory), ys.j.vx("playerInventoryComponentChanged"))
+               })), Us.e.subscribe("creative", (ts => {
+                 ss.jF.Vos(Cs, "inventory") && (ss.jF.TEs(ss.RY).inCreative = ts)
+               })), ys.j.subscribe("leaveGame", (() => {
+                 ss.jF.MEs(Cs) && ss.jF.Rm(Cs, ss.jF.names.inventory)
```

#### 2733. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18656` → after: `L18866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18866) · [Before (L18656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18656)

```diff
-               pE: Ps
+               jF: ks
```

#### 2734. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18658` → after: `L18868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18868) · [Before (L18658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18658)

```diff
-           As.d.subscribe("numClosestPlayersVisible", (qs => {
+           Us.e.subscribe("numClosestPlayersVisible", (ts => {
```

#### 2735. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18661-L18662` → after: `L18871-L18872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18871-L18872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18871-L18872) · [Before (L18661-L18662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18661-L18662)

```diff
-               const Ms = ss.pE.cV("genericLifeformState");
-               for (const ss of Ms) ss.meshEnabledCombinator.removeBoolean("closestVisibleX"), Ps.getState(ss.KV, Ps.names.tX).enabledCombinator.removeBoolean("closestVisibleX")
+               const Cs = ss.jF.iN("genericLifeformState");
+               for (const ss of Cs) ss.meshEnabledCombinator.removeBoolean("closestVisibleX"), ks.getState(ss.mN, ks.names.ED).enabledCombinator.removeBoolean("closestVisibleX")
```

#### 2736. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18665` → after: `L18875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18875) · [Before (L18665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18665)

```diff
-           const as = ls().create();
+           const os = gs().create();
```

#### 2737. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18673-L18675` → after: `L18883-L18885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18883-L18885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18883-L18885) · [Before (L18673-L18675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18673-L18675)

```diff
-             const gs = Ps.wG(ss.iN);
-             ls().copy(as, gs);
-             const vs = Ps.cV("genericLifeformState");
+             const Os = ks.cV(ss.RY);
+             gs().copy(os, Os);
+             const zs = ks.iN("genericLifeformState");
```

#### 2738. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18677` → after: `L18887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18887) · [Before (L18677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18677)

```diff
-             qs.length = vs.length, qs.sort(((ss, Ms) => ls().Qz(Ps.wG(ss.KV), gs) - ls().Qz(Ps.wG(Ms.KV), gs)));
+             ts.length = zs.length, ts.sort(((ss, Cs) => gs().kx(ks.cV(ss.mN), Os) - gs().kx(ks.cV(Cs.mN), Os)));
```

#### 2739. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18679` → after: `L18889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18889) · [Before (L18679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18679)

```diff
-             for (const as of qs) as.KV !== ss.iN && (Fs < Ms ? (as.meshEnabledCombinator.setBooleanType("closestVisibleX", !0), Ps.getState(as.KV, Ps.names.tX).enabledCombinator.setBooleanType("closestVisibleX", !0), Fs++) : (as.meshEnabledCombinator.setBooleanType("closestVisibl … [truncated]
+             for (const os of ts) os.mN !== ss.RY && (hs < Cs ? (os.meshEnabledCombinator.setBooleanType("closestVisibleX", !0), ks.getState(os.mN, ks.names.ED).enabledCombinator.setBooleanType("closestVisibleX", !0), hs++) : (os.meshEnabledCombinator.setBooleanType("closestVisibl … [truncated]
```

#### 2740. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18681-L18683` → after: `L18891-L18893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18891-L18893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18891-L18893) · [Before (L18681-L18683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18681-L18683)

```diff
-           ss.on("iX", (function(Ms) {
-             const qs = Ps.wG(ss.iN),
-               gs = ls().Qz(qs, as);
+           ss.on("kD", (function(Cs) {
+             const ts = ks.cV(ss.RY),
+               Os = gs().kx(ts, os);
```

#### 2741. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18696` → after: `L18906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18906) · [Before (L18696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18696)

```diff
-       for (let as = 0; as + 24 <= Ms.length / 3; as += 24) {
+       for (let os = 0; os + 24 <= Cs.length / 3; os += 24) {
```

#### 2742. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18699-L18700` → after: `L18909-L18910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18909-L18910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18909-L18910) · [Before (L18699-L18700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18699-L18700)

```diff
-         for (let qs = as; qs < as + 24; qs++)
-           for (let as = 0; as < 3; as++) ss[as] = Math.min(ss[as], Ms[3 * qs + as]), Ps[as] = Math.max(Ps[as], Ms[3 * qs + as]);
+         for (let ts = os; ts < os + 24; ts++)
+           for (let os = 0; os < 3; os++) ss[os] = Math.min(ss[os], Cs[3 * ts + os]), ks[os] = Math.max(ks[os], Cs[3 * ts + os]);
```

#### 2743. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18713` → after: `L18923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18923) · [Before (L18713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18713)

```diff
-         gs = null !== (qs = bs.meshMetadata.lifeformTypeForModelOverride) && void 0 !== qs ? qs : ss,
+         Os = null !== (ts = Ps.meshMetadata.lifeformTypeForModelOverride) && void 0 !== ts ? ts : ss,
```

#### 2744. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18717` → after: `L18927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18927) · [Before (L18717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18717)

```diff
-         for (const ss of Os.e) vs.push(is.f[ss][(0, Ds.e)(ss)].atlasIdx);
+         for (const ss of Hs.d) zs.push(Ts.e[ss][(0, Ms.e)(ss)].atlasIdx);
```

#### 2745. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18722` → after: `L18932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18932) · [Before (L18722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18722)

```diff
-         for (vs.push(qs.atlasIdx1), vs.push(qs.atlasIdx2), vs.push(qs.atlasIdx3); Fs * Fs < Zs.s[Ms].length;) Fs *= 2
+         for (zs.push(ts.atlasIdx1), zs.push(ts.atlasIdx2), zs.push(ts.atlasIdx3); hs * hs < As.t[Cs].length;) hs *= 2
```

#### 2746. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18732` → after: `L18942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18942) · [Before (L18732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18732)

```diff
-         } = (0, XM.e)(ss), Ps = (0, Ls.h)() || !1, as = null !== (Ms = qs.lifeformTypeForModelOverride) && void 0 !== Ms ? Ms : ss, Ys = Ps ? Rs.b.getModel(`${as}_Model`, Cs.g.LIFEFORM) : null, bs = Ys && !Ys.notFound;
+         } = (0, xC.e)(ss), ks = (0, Rs.g)() || !1, os = null !== (Cs = ts.lifeformTypeForModelOverride) && void 0 !== Cs ? Cs : ss, Es = ks ? Ws.d.getModel(`${os}_Model`, rs.f.LIFEFORM) : null, Ps = Es && !Es.notFound;
```

#### 2747. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18734-L18738` → after: `L18944-L18948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18944-L18948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18944-L18948) · [Before (L18734-L18738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18734-L18738)

```diff
-         if ("Player" === as) {
-           const ss = bs ? Cs.j.LIFEFORM_ATLAS : Cs.j.PLAYER_ASSET;
-           gs = Rs.b.getTexture("Player_Atlas", ss).url
-         } else gs = Rs.b.getTexture(`${ss}_Atlas`, Cs.j.LIFEFORM_ATLAS).url;
-         let vs = bs ? Ys.url : (0, ms.n)(as, `${as}_Model.glb`);
+         if ("Player" === os) {
+           const ss = Ps ? rs.i.LIFEFORM_ATLAS : rs.i.PLAYER_ASSET;
+           Os = Ws.d.getTexture("Player_Atlas", ss).url
+         } else Os = Ws.d.getTexture(`${ss}_Atlas`, rs.i.LIFEFORM_ATLAS).url;
+         let zs = Ps ? Es.url : (0, ms.h)(os, `${os}_Model.glb`);
```

#### 2748. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18740` → after: `L18950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18950) · [Before (L18740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18740)

```diff
-         const Fs = (0, Us.c)(as),
+         const hs = (0, Ss.b)(os),
```

#### 2749. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18744` → after: `L18954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18954) · [Before (L18744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18744)

```diff
-               Ps = (0, ms.n)(ss, `${ss}${Ns}`)
+               ks = (0, ms.h)(ss, `${ss}${Is}`)
```

#### 2750. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18748-L18750` → after: `L18958-L18960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18958-L18960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18958-L18960) · [Before (L18748-L18750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18748-L18750)

```diff
-             const as = (0, hs.i)(Ps);
-             if (!as) return console.error(`Pre-reconstructed GLB for ${ss} is no longer base64-inlined - cannot verify its build hash. Falling back to runtime reconstruction.`), null;
-             const Ys = (0, hs.i)(Ms);
+             const os = (0, Qs.l)(ks);
+             if (!os) return console.error(`Pre-reconstructed GLB for ${ss} is no longer base64-inlined - cannot verify its build hash. Falling back to runtime reconstruction.`), null;
+             const Es = (0, Qs.l)(Cs);
```

#### 2751. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18752-L18754` → after: `L18962-L18964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18962-L18964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18962-L18964) · [Before (L18752-L18754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18752-L18754)

```diff
-             const bs = (0, hs.c)(as.base64),
-               gs = (0, es.m)(qs, Ys.base64);
-             if ((0, es.E)(bs) !== gs) return console.error(`Stale pre-reconstructed model for ${ss} - re-run \`npm run buildMeshes\`. Falling back to runtime reconstruction.`), null;
+             const Ps = (0, Qs.b)(os.base64),
+               Os = (0, Zs.j)(ts, Es.base64);
+             if ((0, Zs.B)(Ps) !== Os) return console.error(`Stale pre-reconstructed model for ${ss} - re-run \`npm run buildMeshes\`. Falling back to runtime reconstruction.`), null;
```

#### 2752. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18756` → after: `L18966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18966) · [Before (L18756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18756)

```diff
-           }(as, vs, Fs.reconstructionSchema);
+           }(os, zs, hs.reconstructionSchema);
```

#### 2753. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18763` → after: `L18973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18973) · [Before (L18763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18763)

```diff
-       await (0, ZM.u)(`lifeform ${ss} materials`);
+       await (0, SC.n)(`lifeform ${ss} materials`);
```

#### 2754. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18774` → after: `L18984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18984) · [Before (L18774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18774)

```diff
-       if (!(0, ys.F)(bs.getArmourMetadata)) {
+       if (!(0, is.N)(Ps.getArmourMetadata)) {
```

#### 2755. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18779` → after: `L18989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18989) · [Before (L18779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18779)

```diff
-             numTexturesInAtlas: as
+             numTexturesInAtlas: os
```

#### 2756. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18781` → after: `L18991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18991) · [Before (L18781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18781)

```diff
-           return (0, gM.b)({
+           return (0, OC.c)({
```

#### 2757. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18783` → after: `L18993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L18993) · [Before (L18783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18783)

```diff
-             mO: qs,
+             fT: ts,
```

#### 2758. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18790` → after: `L19000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19000) · [Before (L18790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18790)

```diff
-                 samplingMode: BM.k.nearest,
+                 samplingMode: fC.h.nearest,
```

#### 2759. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18800-L18802` → after: `L19010-L19012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19010-L19012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19010-L19012) · [Before (L18800-L18802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18800-L18802)

```diff
-               (0, OM.t)(ss, aM.b, {
-                 numTexturesInAtlas: as
-               }), (0, PM.e)(ss, (0, us.h)().OX), (0, bM.e)(ss), (0, OM.t)(ss, YM.c), (0, OM.K)(ss)
+               (0, HC.w)(ss, oC.b, {
+                 numTexturesInAtlas: os
+               }), (0, kC.c)(ss, (0, Ys.e)().CD), (0, PC.c)(ss), (0, HC.w)(ss, EC.e), (0, HC.P)(ss)
```

#### 2760. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18808` → after: `L19018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19018) · [Before (L18808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18808)

```diff
-       const Hs = (0, Us.c)(gs);
+       const as = (0, Ss.b)(Os);
```

#### 2761. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18810-L18814` → after: `L19020-L19024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19020-L19024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19020-L19024) · [Before (L18810-L18814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18810-L18814)

```diff
-         const as = await (0, vM.h)(qs, Ps, {}).catch((ss => (console.error(`Failed to parse pre-reconstructed model for ${Ms} - falling back to runtime reconstruction.`, ss, ...null !== ss && void 0 !== ss && ss.innerError ? [ss.innerError] : []), null)));
-         if (!as) return null;
-         await (0, ZM.u)(`lifeform ${ss} model`), as.addAllToScene();
-         const Ys = (0, zM.i)(as, Ps);
-         if (!Ys) return as.dispose(), console.error(`Corrupt pre-reconstructed model for ${Ms} (no __root__) - falling back to runtime reconstruction.`), null;
+         const os = await (0, zC.d)(ts, ks, {}).catch((ss => (console.error(`Failed to parse pre-reconstructed model for ${Cs} - falling back to runtime reconstruction.`, ss, ...null !== ss && void 0 !== ss && ss.innerError ? [ss.innerError] : []), null)));
+         if (!os) return null;
+         await (0, SC.n)(`lifeform ${ss} model`), os.addAllToScene();
+         const Es = (0, pC.f)(os, ks);
+         if (!Es) return os.dispose(), console.error(`Corrupt pre-reconstructed model for ${Cs} (no __root__) - falling back to runtime reconstruction.`), null;
```

#### 2762. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18818` → after: `L19028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19028) · [Before (L18818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18818)

```diff
-         const qs = await (0, vM.h)("", Ms, {
+         const ts = await (0, zC.d)("", Cs, {
```

#### 2763. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18821` → after: `L19031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19031) · [Before (L18821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18821)

```diff
-         await (0, ZM.u)(`lifeform ${ss} model`), Ks = Hs ? zM.e.reconstructModel(qs, Hs.reconstructionSchema, Ms, Xs) : {
+         await (0, SC.n)(`lifeform ${ss} model`), Fs = as ? pC.c.reconstructModel(ts, as.reconstructionSchema, Cs, xs) : {
```

#### 2764. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18826-L18827` → after: `L19036-L19037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19036-L19037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19036-L19037) · [Before (L18826-L18827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18826-L18827)

```diff
-       await (0, ZM.u)(`lifeform ${ss} meshes`);
-       const ns = (0, us.h)(),
+       await (0, SC.n)(`lifeform ${ss} meshes`);
+       const Bs = (0, Ys.e)(),
```

#### 2765. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18829` → after: `L19039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19039) · [Before (L18829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18829)

```diff
-           OX: Is
+           CD: bs
```

#### 2766. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18831-L18833` → after: `L19041-L19043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19041-L19043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19041-L19043) · [Before (L18831-L18833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18831-L18833)

```diff
-         ks = Is.hN,
-         xs = Ys || !Is.dO;
-       for (const as of Ks.meshes) {
+         cs = bs.oN,
+         Ks = Es || !bs.aH;
+       for (const os of Fs.meshes) {
```

#### 2767. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18835-L18836` → after: `L19045-L19046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19045-L19046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19045-L19046) · [Before (L18835-L18836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18835-L18836)

```diff
-         const ss = (0, ms.h)(as) ? cs : null !== (Ts = null !== os && void 0 !== os && os.includes(as.name) ? Es : null) && void 0 !== Ts ? Ts : Ws;
-         ss && xs && (Ys ? Ms.Vbs(as, !1) : Is.GV(as)), (0, es.u)(as) || (0, es.C)(as, 1 / 512), as.oV(), as.material = ss, as.sideOrientation = dM.c.CounterClockWiseSideOrientation, (0, oM.e)(as) ? null !== Bs && void 0 !== Bs && Bs.includes(as.name) && (as.noSunShadowVertices =  … [truncated]
+         const ss = (0, ms.f)(os) ? ls : null !== (Ls = null !== qs && void 0 !== qs && qs.includes(os.name) ? vs : null) && void 0 !== Ls ? Ls : ns;
+         ss && Ks && (Es ? Cs.zOs(os, !1) : bs.yN(os)), (0, Zs.r)(os) || (0, Zs.z)(os, 1 / 512), os.hN(), os.material = ss, os.sideOrientation = DC.c.CounterClockWiseSideOrientation, (0, qC.e)(os) ? null !== fs && void 0 !== fs && fs.includes(os.name) && (os.noSunShadowVertices =  … [truncated]
```

#### 2768. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18838-L18839` → after: `L19048-L19049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19048-L19049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19048-L19049) · [Before (L18838-L18839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18838-L18839)

```diff
-       for (const as of Ks.meshes) {
-         ((0, oM.e)(as) ? !as.material : !as.kN().meshes.includes(as)) && 0 === as.getChildMeshes().length && as.WU(!1)
+       for (const os of Fs.meshes) {
+         ((0, qC.e)(os) ? !os.material : !os.JY().meshes.includes(os)) && 0 === os.getChildMeshes().length && os.wG(!1)
```

#### 2769. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18845` → after: `L19055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19055) · [Before (L18845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18845)

```diff
-           "ArmLeftMesh" === Os.name && Os.translate(as.uB.LeftReadOnly, ss), "ArmRightMesh" === Os.name && Os.translate(as.uB.RightReadOnly, ss), "HeadMesh" === Os.name && Os.translate(as.uB.DownReadOnly, ss), "LegLeftMesh" === Os.name && Os.translate(as.uB.UpReadOnly, ss), "LegR … [truncated]
+           "ArmLeftMesh" === Hs.name && Hs.translate(os.pH.LeftReadOnly, ss), "ArmRightMesh" === Hs.name && Hs.translate(os.pH.RightReadOnly, ss), "HeadMesh" === Hs.name && Hs.translate(os.pH.DownReadOnly, ss), "LegLeftMesh" === Hs.name && Hs.translate(os.pH.UpReadOnly, ss), "LegR … [truncated]
```

#### 2770. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18852` → after: `L19062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19062) · [Before (L18852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18852)

```diff
-         for (const as of fs) as.material && Is.GV(as);
+         for (const os of ys) os.material && bs.yN(os);
```

#### 2771. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18854-L18855` → after: `L19064-L19065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19064-L19065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19064-L19065) · [Before (L18854-L18855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18854-L18855)

```diff
-         const ss = (0, ms.n)("Player", "cape_cuboid_18_12.glb").replace("model/gltf-binary;", ""),
-           qs = await (0, vM.e)("", Ms, {
+         const ss = (0, ms.h)("Player", "cape_cuboid_18_12.glb").replace("model/gltf-binary;", ""),
+           ts = await (0, zC.b)("", Cs, {
```

#### 2772. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18861-L18863` → after: `L19071-L19073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19071-L19073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19071-L19073) · [Before (L18861-L18863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18861-L18863)

```diff
-           } = Ms.mw();
-           if (as.uB.DistanceSquared(ss.minimum, ss.maximum)) {
-             (0, es.u)(Ms) || (0, es.C)(Ms, 1 / 128), Ms.name = "Cape", Ms.oX = Ms.oX.scale(.12), Ms.MJ = !1, ls = Ms;
+           } = Cs.P_();
+           if (os.pH.DistanceSquared(ss.minimum, ss.maximum)) {
+             (0, Zs.r)(Cs) || (0, Zs.z)(Cs, 1 / 128), Cs.name = "Cape", Cs.jx = Cs.jx.scale(.12), Cs.TT = !1, gs = Cs;
```

#### 2773. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18870` → after: `L19080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19080) · [Before (L18870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18870)

```diff
-           mO: Ms,
+           fT: Cs,
```

#### 2774. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18876` → after: `L19086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19086) · [Before (L18876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18876)

```diff
-           meshGroupsWithDifferentAtlases: Object.fromEntries(Object.entries(null !== (Ps = bs.meshMetadata.meshGroupsWithDifferentAtlases) && void 0 !== Ps ? Ps : {}).map((Ms => {
+           meshGroupsWithDifferentAtlases: Object.fromEntries(Object.entries(null !== (ks = Ps.meshMetadata.meshGroupsWithDifferentAtlases) && void 0 !== ks ? ks : {}).map((Cs => {
```

#### 2775. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18879` → after: `L19089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19089) · [Before (L18879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18879)

```diff
-               numTexturesInAtlas: "default" === Ps.numTexturesInAtlas ? "Player" === gs ? Fs : Zs.s[ss].length : Ps.numTexturesInAtlas
+               numTexturesInAtlas: "default" === ks.numTexturesInAtlas ? "Player" === Os ? hs : As.t[ss].length : ks.numTexturesInAtlas
```

#### 2776. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18909` → after: `L19119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19119) · [Before (L18909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18909)

```diff
-       }), ks.setPickableForType(ws, !Ys), ks.setCullableForType(ws, !Ys), (0, FM.n)(As), {
+       }), cs.setPickableForType(es, !Es), cs.setCullableForType(es, !Es), (0, hC.i)(Us), {
```

#### 2777. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18916-L18919` → after: `L19126-L19129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19126-L19129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19126-L19129) · [Before (L18916-L18919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18916-L18919)

```diff
-     function cM(ss, Ms, qs, Ps, as, Ys, bs) {
-       return (0, gM.b)({
-         name: `${ss}SpriteSheet${Ys?"":"WithVisibleBackFaces"}`,
-         mO: Ms,
+     function VC(ss, Cs, ts, ks, os, Es, Ps) {
+       return (0, OC.c)({
+         name: `${ss}SpriteSheet${Es?"":"WithVisibleBackFaces"}`,
+         fT: Cs,
```

#### 2778. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18927` → after: `L19137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19137) · [Before (L18927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18927)

```diff
-             samplingMode: BM.k.nearest
+             samplingMode: fC.h.nearest
```

#### 2779. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18938` → after: `L19148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19148) · [Before (L18938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18938)

```diff
-           (0, MM.b)(ss, Ps, Ps, as), (0, OM.t)(ss, qM.e), (0, PM.e)(ss, (0, us.h)().OX), (0, bM.e)(ss), (0, OM.K)(ss)
+           (0, CC.d)(ss, ks, ks, os), (0, HC.w)(ss, tC.b), (0, kC.c)(ss, (0, Ys.e)().CD), (0, PC.c)(ss), (0, HC.P)(ss)
```

#### 2780. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18947-L18949` → after: `L19157-L19159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19157-L19159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19157-L19159) · [Before (L18947-L18949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18947-L18949)

```diff
-         as = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const Ys = (0, us.h)().OX.hN,
-         bs = as ? `${ss}Preview` : ss;
+         os = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const Es = (0, Ys.e)().CD.oN,
+         Ps = os ? `${ss}Preview` : ss;
```

#### 2781. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18952` → after: `L19162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19162) · [Before (L18952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18952)

```diff
-       qs && Ys.WU(gs, !0);
+       ts && Es.wG(Os, !0);
```

#### 2782. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18956` → after: `L19166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19166) · [Before (L18956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18956)

```diff
-       return Ys.setGroupEnabled(gs, "armour", vs), vs && Ys.setGroup(gs, "armour", "aArmourTint", 1, 1, 1, 0), UM[ss].meshApi.updateMeshOverlayColour(gs, new Ps.c(0, 0, 0, 0)), UM[ss].meshApi.updateMeshLightLevels(gs, JM.e), Ys.getScale(gs).scaleInPlace(Ms), Ys.setDirty(gs, 0), g … [truncated]
+       return Es.setGroupEnabled(Os, "armour", zs), zs && Es.setGroup(Os, "armour", "aArmourTint", 1, 1, 1, 0), uC[ss].meshApi.updateMeshOverlayColour(Os, new ks.d(0, 0, 0, 0)), uC[ss].meshApi.updateMeshLightLevels(Os, TC.b), Es.getScale(Os).scaleInPlace(Cs), Es.setDirty(Os, 0), O … [truncated]
```

#### 2783. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18961` → after: `L19171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19171) · [Before (L18961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18961)

```diff
-       var as, Ys, Xs, ds, Bs, Os, is, Ds, ts, Gs, Zs;
+       var os, Es, xs, Ds, fs, Hs, Ts, Ms, ws, Xs, As;
```

#### 2784. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18963` → after: `L19173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19173) · [Before (L18963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18963)

```diff
-         pE: Us
+         jF: Ss
```

#### 2785. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18966` → after: `L19176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19176) · [Before (L18966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18966)

```diff
-       } = (0, XM.e)(ss), Ws = Ms.OX.hN, Es = SM(ss), cs = Ws.Gbs(Es, 0);
+       } = (0, xC.e)(ss), ns = Cs.CD.oN, vs = GC(ss), ls = ns.RPs(vs, 0);
```

#### 2786. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18968` → after: `L19178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19178) · [Before (L18968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18968)

```diff
-       "humanoidMesh" === Qs.type ? (Ss = ps.r, ks = ps.p) : (Ss = ps.h, ks = ps.f), Us.lV(qs, Us.names.moveState), Us.lV(qs, "genericLifeformState"), Us.lV(qs, "genericLifeform", {
+       "humanoidMesh" === us.type ? (Vs = Gs.t, cs = Gs.p) : (Vs = Gs.l, cs = Gs.h), Ss.Tm(ts, Ss.names.moveState), Ss.Tm(ts, "genericLifeformState"), Ss.Tm(ts, "genericLifeform", {
```

#### 2787. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18970-L18972` → after: `L19180-L19182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19180-L19182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19180-L19182) · [Before (L18970-L18972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18970-L18972)

```diff
-           mN: Es,
-           Pbs: cs
-         }), Us.lV(qs, "XE"), Us.lV(qs, "meshRotation", {
+           zN: vs,
+           XPs: ls
+         }), Ss.Tm(ts, "uF"), Ss.Tm(ts, "meshRotation", {
```

#### 2788. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18978` → after: `L19188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19188) · [Before (L18978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18978)

```diff
-           modelYRotationOffset: null !== (as = Qs.modelYRotationOffset) && void 0 !== as ? as : 0
+           modelYRotationOffset: null !== (os = us.modelYRotationOffset) && void 0 !== os ? os : 0
```

#### 2789. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18981` → after: `L19191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19191) · [Before (L18981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18981)

```diff
-           const qs = ss.pE.JYs(Ms),
+           const ts = ss.jF.KEs(Cs),
```

#### 2790. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18983-L18984` → after: `L19193-L19194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19193-L19194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19193-L19194) · [Before (L18983-L18984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18983-L18984)

```diff
-             as = ss.eZ.showPlayersInUnloadedChunks || !1;
-           Ps.setBooleanType("inLoadedChunk", as);
+             os = ss.mV.showPlayersInUnloadedChunks || !1;
+           ks.setBooleanType("inLoadedChunk", os);
```

#### 2791. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18986-L18989` → after: `L19196-L19199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19196-L19199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19196-L19199) · [Before (L18986-L18989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18986-L18989)

```diff
-             bs = as;
-           ss.pE.lV(Ms, "inLoadedChunk", {
-             inChunkChange: as => {
-               Ys = as, bs || (Ps.setBooleanType("inLoadedChunk", as), Ms !== ss.iN && (qs.isLifeformMeshEnabled = as))
+             Ps = os;
+           ss.jF.Tm(Cs, "inLoadedChunk", {
+             inChunkChange: os => {
+               Es = os, Ps || (ks.setBooleanType("inLoadedChunk", os), Cs !== ss.RY && (ts.isLifeformMeshEnabled = os))
```

#### 2792. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18992-L18993` → after: `L19202-L19203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19202-L19203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19202-L19203) · [Before (L18992-L18993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18992-L18993)

```diff
-           const gs = As.d.subscribe("showPlayersInUnloadedChunks", (as => {
-               bs = as, bs ? (Ps.setBooleanType("inLoadedChunk", !0), qs.isLifeformMeshEnabled = !0) : (Ps.setBooleanType("inLoadedChunk", Ys), Ms !== ss.iN && (qs.isLifeformMeshEnabled = Ys))
+           const Os = Us.e.subscribe("showPlayersInUnloadedChunks", (os => {
+               Ps = os, Ps ? (ks.setBooleanType("inLoadedChunk", !0), ts.isLifeformMeshEnabled = !0) : (ks.setBooleanType("inLoadedChunk", Es), Cs !== ss.RY && (ts.isLifeformMeshEnabled = Es))
```

#### 2793. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18995-L18996` → after: `L19205-L19206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19205-L19206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19205-L19206) · [Before (L18995-L18996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18995-L18996)

```diff
-             vs = fs.l.subscribe(`lifeformDisposed|${Ms}`, (() => {
-               gs(), fs.l.unsubscribe(vs)
+             zs = ys.j.subscribe(`lifeformDisposed|${Cs}`, (() => {
+               Os(), ys.j.unsubscribe(zs)
```

#### 2794. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18998-L19000` → after: `L19208-L19210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19208-L19210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19208-L19210) · [Before (L18998-L19000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L18998-L19000)

```diff
-         }(Ms, qs), Us.lV(qs, "updateWalkingState", {
-           mN: Es,
-           Pbs: cs,
+         }(Cs, ts), Ss.Tm(ts, "updateWalkingState", {
+           zN: vs,
+           XPs: ls,
```

#### 2795. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19002-L19011` → after: `L19212-L19221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19212-L19221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19212-L19221) · [Before (L19002-L19011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19002-L19011)

```diff
-         }), Us.lV(qs, Us.names[Qs.type], {
-           mN: Es,
-           Pbs: cs,
-           heldItemPositionParams: null !== (Ys = Qs.heldItemPositionParams) && void 0 !== Ys ? Ys : {},
-           maxWalkingAngleOverride: null !== (Xs = Qs.walkingLegSwingAngle) && void 0 !== Xs ? Xs : null
-         }), Us.lV(qs, "animator", {
-           mN: Es,
-           Pbs: cs,
-           modelLifeformType: null !== (ds = Qs.lifeformTypeForModelOverride) && void 0 !== ds ? ds : ss
-         }), GM.e.hasAnimation(ss) && Us.lV(qs, "rigAnimation", {
+         }), Ss.Tm(ts, Ss.names[us.type], {
+           zN: vs,
+           XPs: ls,
+           heldItemPositionParams: null !== (Es = us.heldItemPositionParams) && void 0 !== Es ? Es : {},
+           maxWalkingAngleOverride: null !== (xs = us.walkingLegSwingAngle) && void 0 !== xs ? xs : null
+         }), Ss.Tm(ts, "animator", {
+           zN: vs,
+           XPs: ls,
+           modelLifeformType: null !== (Ds = us.lifeformTypeForModelOverride) && void 0 !== Ds ? Ds : ss
+         }), AC.f.hasAnimation(ss) && Ss.Tm(ts, "rigAnimation", {
```

#### 2796. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19013` → after: `L19223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19223) · [Before (L19013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19013)

```diff
-           mN: Es
+           zN: vs
```

#### 2797. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19017-L19018` → after: `L19227-L19228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19227-L19228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19227-L19228) · [Before (L19017-L19018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19017-L19018)

```diff
-             pE: Ps
-           } = Ms, as = (0, XM.e)(ss), Ys = Ps.JYs(qs), vs = Ps.getState(qs, Ps.names.tX);
+             jF: ks
+           } = Cs, os = (0, xC.e)(ss), Es = ks.KEs(ts), zs = ks.getState(ts, ks.names.ED);
```

#### 2798. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19021` → after: `L19231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19231) · [Before (L19021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19021)

```diff
-               Ys.meshEnabledCombinator.setBooleanType(ss, Ms), Ps.getState(qs, Ps.names.tX).enabledCombinator.setBooleanType(ss, Ms)
+               Es.meshEnabledCombinator.setBooleanType(ss, Cs), ks.getState(ts, ks.names.ED).enabledCombinator.setBooleanType(ss, Cs)
```

#### 2799. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19024` → after: `L19234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19234) · [Before (L19024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19024)

```diff
-               const Ys = Ps.getState((0, bs.e)(qs), as.meshMetadata.type);
+               const Es = ks.getState((0, Ps.b)(ts), os.meshMetadata.type);
```

#### 2800. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19026` → after: `L19236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19236) · [Before (L19026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19026)

```diff
-                 Ms.OX.hN.setVisibility(Ys.mN, ss)
+                 Cs.CD.oN.setVisibility(Es.zN, ss)
```

#### 2801. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19028` → after: `L19238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19238) · [Before (L19028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19028)

```diff
-               const gs = (0, us.e)().getFollowingEntities(qs);
+               const Os = (0, Ys.c)().getFollowingEntities(ts);
```

#### 2802. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19030-L19031` → after: `L19240-L19241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19240-L19241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19240-L19241) · [Before (L19030-L19031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19030-L19031)

```diff
-                 const as = Ps.Ras(qs);
-                 if (as) {
+                 const os = ks.OEs(ts);
+                 if (os) {
```

#### 2803. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19033-L19034` → after: `L19243-L19244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19243-L19244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19243-L19244) · [Before (L19033-L19034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19033-L19034)

```diff
-                     mN: qs
-                   } = as;
+                     zN: ts
+                   } = os;
```

#### 2804. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19036-L19037` → after: `L19246-L19247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19246-L19247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19246-L19247) · [Before (L19036-L19037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19036-L19037)

```diff
-                     Ms.OX.hN.WU(qs, ss)
-                   } else as.mesh.name !== Is.b.SKYBOX && (as.mesh.isVisible = ss)
+                     Cs.CD.oN.wG(ts, ss)
+                   } else os.mesh.name !== bs.e.SKYBOX && (os.mesh.isVisible = ss)
```

#### 2805. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19040` → after: `L19250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19250) · [Before (L19040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19040)

```diff
-               Ps.getState(qs, Ps.names.tX).enabledCombinator.setBooleanType("visible", ss)
+               ks.getState(ts, ks.names.ED).enabledCombinator.setBooleanType("visible", ss)
```

#### 2806. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19044` → after: `L19254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19254) · [Before (L19044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19044)

```diff
-                 vs = Ms.pE.getState((0, bs.e)(qs), as.meshMetadata.type);
+                 zs = Cs.jF.getState((0, Ps.b)(ts), os.meshMetadata.type);
```

#### 2807. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19046` → after: `L19256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19256) · [Before (L19046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19046)

```diff
-               const Fs = (0, us.h)().OX.hN,
+               const hs = (0, Ys.e)().CD.oN,
```

#### 2808. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19048` → after: `L19258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19258) · [Before (L19048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19048)

```diff
-                   mN: zs
+                   zN: ps
```

#### 2809. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19051` → after: `L19261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19261) · [Before (L19051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19051)

```diff
-               const Xs = Ms.pE.getState((0, bs.e)(qs), "animator"),
+               const xs = Cs.jF.getState((0, Ps.b)(ts), "animator"),
```

#### 2810. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19053` → after: `L19263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19263) · [Before (L19053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19053)

```diff
-                 Bs = ds ? os.q : Fs.getNodeNames(zs);
+                 fs = Ds ? qs.j : hs.getNodeNames(ps);
```

#### 2811. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19058` → after: `L19268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19268) · [Before (L19058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19058)

```diff
-                   qs = null !== (Os = Ys[ss]) && void 0 !== Os ? Os : [1, 1, 1];
+                   ts = null !== (Hs = Es[ss]) && void 0 !== Hs ? Hs : [1, 1, 1];
```

#### 2812. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19062` → after: `L19272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19272) · [Before (L19062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19062)

```diff
-             ds = Ms.hJ[Ms.iN][qs];
+             Ds = Cs.PM[Cs.RY][ts];
```

#### 2813. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19064` → after: `L19274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19274) · [Before (L19064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19064)

```diff
-           const Bs = fs.l.subscribe(`otherEntitySettingsClientifiedEId|${qs}|_isAlive`, (ss => {
+           const fs = ys.j.subscribe(`otherEntitySettingsClientifiedEId|${ts}|_isAlive`, (ss => {
```

#### 2814. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19067` → after: `L19277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19277) · [Before (L19067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19067)

```diff
-             Os = fs.l.subscribe(`otherEntitySettingsClientifiedEId|${qs}|canSee`, (ss => {
+             Hs = ys.j.subscribe(`otherEntitySettingsClientifiedEId|${ts}|canSee`, (ss => {
```

#### 2815. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19070` → after: `L19280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19280) · [Before (L19070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19070)

```diff
-             is = fs.l.subscribe(`otherEntitySettingsClientifiedEId|${qs}|_invisibleEffect`, (ss => {
+             Ts = ys.j.subscribe(`otherEntitySettingsClientifiedEId|${ts}|_invisibleEffect`, (ss => {
```

#### 2816. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19073` → after: `L19283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19283) · [Before (L19073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19073)

```diff
-             Ds = fs.l.subscribe(`otherEntitySettingsClientifiedEId|${qs}|meshScaling`, (ss => {
+             Ms = ys.j.subscribe(`otherEntitySettingsClientifiedEId|${ts}|meshScaling`, (ss => {
```

#### 2817. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19077` → after: `L19287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19287) · [Before (L19077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19077)

```diff
-           if (qs === Ms.iN) {
+           if (ts === Cs.RY) {
```

#### 2818. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19081-L19082` → after: `L19291-L19292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19291-L19292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19291-L19292) · [Before (L19081-L19082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19081-L19082)

```diff
-             ts = fs.l.subscribe(`otherEntitySettingsClientifiedEId|${Ms.iN}|_isAlive`, (qs => {
-               const Ps = Ms.pE.j_(Ms.iN);
+             ws = ys.j.subscribe(`otherEntitySettingsClientifiedEId|${Cs.RY}|_isAlive`, (ts => {
+               const ks = Cs.jF.i4(Cs.RY);
```

#### 2819. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19086` → after: `L19296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19296) · [Before (L19086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19086)

```diff
-               } else ss.gravityMultiplier = Ps.gravityMultiplier, Ps.gravityMultiplier = 0, Ps.WJ[0] = 0, Ps.WJ[1] = 0, Ps.WJ[2] = 0, Ps.n_[0] = 0, Ps.n_[1] = 0, Ps.n_[2] = 0, Ps.k_[0] = 0, Ps.k_[1] = 0, Ps.k_[2] = 0
+               } else ss.gravityMultiplier = ks.gravityMultiplier, ks.gravityMultiplier = 0, ks.WT[0] = 0, ks.WT[1] = 0, ks.WT[2] = 0, ks.W9[0] = 0, ks.W9[1] = 0, ks.W9[2] = 0, ks.J9[0] = 0, ks.J9[1] = 0, ks.J9[2] = 0
```

#### 2820. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19089-L19090` → after: `L19299-L19300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19299-L19300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19299-L19300) · [Before (L19089-L19090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19089-L19090)

```diff
-           const Gs = fs.l.subscribe(`lifeformDisposed|${qs}`, (() => {
-             fs.l.unsubscribe(Bs), fs.l.unsubscribe(Os), fs.l.unsubscribe(is), fs.l.unsubscribe(Ds), fs.l.unsubscribe(ts), fs.l.unsubscribe(Gs)
+           const Xs = ys.j.subscribe(`lifeformDisposed|${ts}`, (() => {
+             ys.j.unsubscribe(fs), ys.j.unsubscribe(Hs), ys.j.unsubscribe(Ts), ys.j.unsubscribe(Ms), ys.j.unsubscribe(ws), ys.j.unsubscribe(Xs)
```

#### 2821. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19092-L19093` → after: `L19302-L19303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19302-L19303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19302-L19303) · [Before (L19092-L19093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19092-L19093)

```diff
-         }(ss, Ms, qs), Us.lV(qs, Us.names.mesh, {
-           Vzs: "humanoidMesh" === Qs.type ? ss => {
+         }(ss, Cs, ts), Ss.Tm(ts, Ss.names.mesh, {
+           Xxs: "humanoidMesh" === us.type ? ss => {
```

#### 2822. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19095` → after: `L19305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19305) · [Before (L19095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19095)

```diff
-             const as = Us.Vas(qs),
+             const os = Ss.qEs(ts),
```

#### 2823. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19098-L19099` → after: `L19308-L19309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19308-L19309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19308-L19309) · [Before (L19098-L19099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19098-L19099)

```diff
-               } = as,
-               bs = null !== (Ps = as.ridingVehicleEId) && void 0 !== Ps ? Ps : null;
+               } = os,
+               Ps = null !== (ks = os.ridingVehicleEId) && void 0 !== ks ? ks : null;
```

#### 2824. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19102-L19103` → after: `L19312-L19313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19312-L19313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19312-L19313) · [Before (L19102-L19103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19102-L19103)

```diff
-               const Ps = Ms.bloxd.getEntityHeading(null !== bs && void 0 !== bs ? bs : qs, !0);
-               ls().dJ(ss, Ys, ls().ZERO, Ps)
+               const ks = Cs.bloxd.getEntityHeading(null !== Ps && void 0 !== Ps ? Ps : ts, !0);
+               gs().GT(ss, Es, gs().ZERO, ks)
```

#### 2825. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19105` → after: `L19315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19315) · [Before (L19105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19105)

```diff
-             null !== bs && (0, rs.e)(Ms, bs, ss)
+             null !== Ps && (0, Ns.c)(Cs, Ps, ss)
```

#### 2826. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19107-L19108` → after: `L19317-L19318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19317-L19318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19317-L19318) · [Before (L19107-L19108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19107-L19108)

```diff
-           mN: Es,
-           Pbs: cs,
+           zN: vs,
+           XPs: ls,
```

#### 2827. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19110-L19114` → after: `L19320-L19324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19320-L19324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19320-L19324) · [Before (L19110-L19114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19110-L19114)

```diff
-           MJ: !1,
-           rzs: !1
-         }), Us.lV(qs, Us.names.cape);
-       const xs = (0, zs.e)(Ms).getFloating((0, bs.e)(qs));
-       Us.lV(qs, "floating", xs ? {
+           TT: !1,
+           Sxs: !1
+         }), Ss.Tm(ts, Ss.names.cape);
+       const Ks = (0, ps.d)(Cs).getFloating((0, Ps.b)(ts));
+       Ss.Tm(ts, "floating", Ks ? {
```

#### 2828. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19116` → after: `L19326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19326) · [Before (L19116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19116)

```diff
-         wq: xs.wq
+         Ok: Ks.Ok
```

#### 2829. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19118-L19120` → after: `L19328-L19330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19328-L19330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19328-L19330) · [Before (L19118-L19120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19118-L19120)

```diff
-       const Ls = Us.JYs(qs).meshEnabledCombinator.getTotalBooleanVal();
-       if (Ws.WU(Es, Ls), Ws.setEntityId(Es, qs), Ws.setPickable(Es, (0, tM.e)(qs)), AM(ss)) {
-         Us.lV(qs, Us.names.meshAttachments);
+       const Rs = Ss.KEs(ts).meshEnabledCombinator.getTotalBooleanVal();
+       if (ns.wG(vs, Rs), ns.setEntityId(vs, ts), ns.setPickable(vs, (0, XC.e)(ts)), yC(ss)) {
+         Ss.Tm(ts, Ss.names.meshAttachments);
```

#### 2830. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19123` → after: `L19333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19333) · [Before (L19123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19123)

```diff
-           for (const Ms of os.e) {
+           for (const Cs of qs.b) {
```

#### 2831. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19128` → after: `L19338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19338) · [Before (L19128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19128)

```diff
-       if ((0, Fs.g)(Ms, (0, bs.e)(qs)), "Player" === ss) {
+       if ((0, hs.e)(Cs, (0, Ps.b)(ts)), "Player" === ss) {
```

#### 2832. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19130-L19131` → after: `L19340-L19341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19340-L19341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19340-L19341) · [Before (L19130-L19131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19130-L19131)

```diff
-         if (vs.e[qs]) {
-           const Ms = (0, bs.e)(qs),
+         if (zs.b[ts]) {
+           const Cs = (0, Ps.b)(ts),
```

#### 2833. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19133` → after: `L19343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19343) · [Before (L19133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19133)

```diff
-           for (const ss of Hs.t) vs.e[qs][ss] && Ps.updatePlayerCosmetic(Ms, Es, ss, vs.e[qs][ss])
+           for (const ss of as.z) zs.b[ts][ss] && ks.updatePlayerCosmetic(Cs, vs, ss, zs.b[ts][ss])
```

#### 2834. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19135-L19136` → after: `L19345-L19346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19345-L19346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19345-L19346) · [Before (L19135-L19136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19135-L19136)

```diff
-         qs === Ms.iN || null !== (Ts = (0, us.e)().client) && void 0 !== Ts && Ts.isReplayMode() || (Us.lV(qs, "proximityHide"), fs.l.ez(`otherPlayerTeleported|${qs}`, {
-           pos: Ms.pE.wG(qs)
+         ts === Cs.RY || null !== (Ls = (0, Ys.c)().client) && void 0 !== Ls && Ls.isReplayMode() || (Ss.Tm(ts, "proximityHide"), ys.j.vx(`otherPlayerTeleported|${ts}`, {
+           pos: Cs.jF.cV(ts)
```

#### 2835. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19139-L19140` → after: `L19349-L19350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19349-L19350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19349-L19350) · [Before (L19139-L19140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19139-L19140)

```diff
-       Us.getState(qs, Us.names.tX).size = Ks.c, Us.lV(qs, "proximityFade", {
-         serverOpacity: null !== (Bs = null === (Os = Ms.hJ[Ms.iN][qs]) || void 0 === Os ? void 0 : Os.opacity) && void 0 !== Bs ? Bs : 1
+       Ss.getState(ts, Ss.names.ED).size = Fs.e, Ss.Tm(ts, "proximityFade", {
+         serverOpacity: null !== (fs = null === (Hs = Cs.PM[Cs.RY][ts]) || void 0 === Hs ? void 0 : Hs.opacity) && void 0 !== fs ? fs : 1
```

#### 2836. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19143-L19144` → after: `L19353-L19354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19353-L19354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19353-L19354) · [Before (L19143-L19144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19143-L19144)

```diff
-       qs === Ms.iN && (Rs = Ms.oN, fs.l.subscribe("initInfoReceived", (() => {
-         Rs = Ms.oN
+       ts === Cs.RY && (Ws = Cs.bY, ys.j.subscribe("initInfoReceived", (() => {
+         Ws = Cs.bY
```

#### 2837. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19146-L19148` → after: `L19356-L19358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19356-L19358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19356-L19358) · [Before (L19146-L19148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19146-L19148)

```diff
-       const ys = (0, us.e)().bMs(qs);
-       IM[(0, bs.e)(qs)] = ys, sM(Ms, qs, ss, ys);
-       const Cs = fs.l.subscribe("otherEntitySettings|opacity", (ss => {
+       const is = (0, Ys.c)().qCs(ts);
+       cC[(0, Ps.b)(ts)] = is, sC(Cs, ts, ss, is);
+       const rs = ys.j.subscribe("otherEntitySettings|opacity", (ss => {
```

#### 2838. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19151` → after: `L19361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19361) · [Before (L19151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19151)

```diff
-             value: as
+             value: os
```

#### 2839. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19154-L19155` → after: `L19364-L19365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19364-L19365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19364-L19365) · [Before (L19154-L19155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19154-L19155)

```diff
-           const Ys = Ms.pE.UYs(qs);
-           Ys && (Ys.serverOpacity = (0, gs.d)("opacity", as))
+           const Es = Cs.jF.WEs(ts);
+           Es && (Es.serverOpacity = (0, Os.d)("opacity", os))
```

#### 2840. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19157` → after: `L19367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19367) · [Before (L19157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19157)

```diff
-         es = fs.l.subscribe(`otherEntitySettingsClientifiedEId|${qs}|_invincible`, (ss => {
+         Zs = ys.j.subscribe(`otherEntitySettingsClientifiedEId|${ts}|_invincible`, (ss => {
```

#### 2841. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19162` → after: `L19372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19372) · [Before (L19162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19162)

```diff
-         !ss && Us.Pas(qs, "flashingMeshOverlay") && Us.RV(qs, "flashingMeshOverlay"), ss && !Us.Pas(qs, "flashingMeshOverlay") && Us.lV(qs, "flashingMeshOverlay")
+         !ss && Ss.Vos(ts, "flashingMeshOverlay") && Ss.Rm(ts, "flashingMeshOverlay"), ss && !Ss.Vos(ts, "flashingMeshOverlay") && Ss.Tm(ts, "flashingMeshOverlay")
```

#### 2842. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19164-L19165` → after: `L19374-L19375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19374-L19375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19374-L19375) · [Before (L19164-L19165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19164-L19165)

```diff
-       hs(null === (is = Ms.hJ[Ms.iN][qs]) || void 0 === is ? void 0 : is._invincible);
-       const Ns = fs.l.subscribe(`otherEntitySettingsClientifiedEId|${qs}|zIndex`, (ss => {
+       Qs(null === (Ts = Cs.PM[Cs.RY][ts]) || void 0 === Ts ? void 0 : Ts._invincible);
+       const Is = ys.j.subscribe(`otherEntitySettingsClientifiedEId|${ts}|zIndex`, (ss => {
```

#### 2843. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19168-L19169` → after: `L19378-L19379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19378-L19379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19378-L19379) · [Before (L19168-L19169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19168-L19169)

```diff
-       Ws.setRenderingGroupId(Es, null !== (Ds = null === (ts = Ms.hJ[Ms.iN][qs]) || void 0 === ts ? void 0 : ts.zIndex) && void 0 !== Ds ? Ds : 0);
-       const Vs = fs.l.subscribe(`otherEntitySettingsClientifiedEId|${qs}|overlayColour`, (ss => {
+       ns.setRenderingGroupId(vs, null !== (Ms = null === (ws = Cs.PM[Cs.RY][ts]) || void 0 === ws ? void 0 : ws.zIndex) && void 0 !== Ms ? Ms : 0);
+       const ds = ys.j.subscribe(`otherEntitySettingsClientifiedEId|${ts}|overlayColour`, (ss => {
```

#### 2844. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19174` → after: `L19384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19384) · [Before (L19174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19174)

```diff
-         let as = null;
+         let os = null;
```

#### 2845. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19176-L19177` → after: `L19386-L19387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19386-L19387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19386-L19387) · [Before (L19176-L19177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19176-L19177)

```diff
-           const Ms = (0, ns.X)(ss);
-           as = new Ps.c(Ms[0] / 255, Ms[1] / 255, Ms[2] / 255, .5)
+           const Cs = (0, Bs._)(ss);
+           os = new ks.d(Cs[0] / 255, Cs[1] / 255, Cs[2] / 255, .5)
```

#### 2846. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19179` → after: `L19389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19389) · [Before (L19179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19179)

```diff
-         Ms.pE.XYs(qs).overlayColourOverride = as
+         Cs.jF.aEs(ts).overlayColourOverride = os
```

#### 2847. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19181-L19183` → after: `L19391-L19393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19391-L19393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19391-L19393) · [Before (L19181-L19183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19181-L19183)

```diff
-       ws(null !== (Gs = null === (Zs = Ms.hJ[Ms.iN][qs]) || void 0 === Zs ? void 0 : Zs.overlayColour) && void 0 !== Gs ? Gs : null);
-       const ms = fs.l.subscribe(`entityScale|${qs}`, (Ps => {
-         IM[(0, bs.e)(qs)] = Ps, sM(Ms, qs, ss, Ps)
+       es(null !== (Xs = null === (As = Cs.PM[Cs.RY][ts]) || void 0 === As ? void 0 : As.overlayColour) && void 0 !== Xs ? Xs : null);
+       const ms = ys.j.subscribe(`entityScale|${ts}`, (ks => {
+         cC[(0, Ps.b)(ts)] = ks, sC(Cs, ts, ss, ks)
```

#### 2848. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19187` → after: `L19397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19397) · [Before (L19187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19187)

```diff
-         var as;
+         var os;
```

#### 2849. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19189` → after: `L19399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19399) · [Before (L19189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19189)

```diff
-           gs = ss.pE.getState((0, bs.e)(Ms), Ys.meshMetadata.type);
+           Os = ss.jF.getState((0, Ps.b)(Cs), Es.meshMetadata.type);
```

#### 2850. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19192` → after: `L19402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19402) · [Before (L19192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19192)

```diff
-           mN: vs
+           zN: zs
```

#### 2851. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19197` → after: `L19407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19407) · [Before (L19197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19197)

```diff
-         } = (0, Ks.f)(Ps, qs), zs = ss.OX.hN, Xs = (0, bs.e)(Ms);
+         } = (0, Fs.i)(ks, ts), ps = ss.CD.oN, xs = (0, Ps.b)(Cs);
```

#### 2852. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19200` → after: `L19410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19410) · [Before (L19200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19200)

```diff
-           const ss = zs.Gbs(vs, 0).scale;
+           const ss = ps.RPs(zs, 0).scale;
```

#### 2853. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19203-L19205` → after: `L19413-L19415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19413-L19415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19413-L19415) · [Before (L19203-L19205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19203-L19205)

```diff
-         const os = Ps * (null !== (as = Ys.modelScale) && void 0 !== as ? as : 1);
-         ss.pE.getState(Xs, "animator").setNodeOwnScale(0, ds[0] * os, ds[1] * os, ds[2] * os);
-         const Bs = ss.pE.getState(Xs, ss.pE.names.tX);
+         const qs = ks * (null !== (os = Es.modelScale) && void 0 !== os ? os : 1);
+         ss.jF.getState(xs, "animator").setNodeOwnScale(0, Ds[0] * qs, Ds[1] * qs, Ds[2] * qs);
+         const fs = ss.jF.getState(xs, ss.jF.names.ED);
```

#### 2854. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19208-L19209` → after: `L19418-L19419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19418-L19419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19418-L19419) · [Before (L19208-L19209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19208-L19209)

```diff
-       const MM = fs.l.subscribe(`lifeformDisposed|${qs}`, (() => {
-         fs.l.unsubscribe(Cs), fs.l.unsubscribe(es), fs.l.unsubscribe(Ns), fs.l.unsubscribe(Vs), fs.l.unsubscribe(ms), fs.l.unsubscribe(MM), qs !== Ms.iN && delete nM[qs]
+       const CC = ys.j.subscribe(`lifeformDisposed|${ts}`, (() => {
+         ys.j.unsubscribe(rs), ys.j.unsubscribe(Zs), ys.j.unsubscribe(Is), ys.j.unsubscribe(ds), ys.j.unsubscribe(ms), ys.j.unsubscribe(CC), ts !== Cs.RY && delete bC[ts]
```

#### 2855. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19211` → after: `L19421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19421) · [Before (L19211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19211)

```diff
-       fs.l.ez(`lifeformSetupFinished|${qs}`)
+       ys.j.vx(`lifeformSetupFinished|${ts}`)
```

#### 2856. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19217-L19219` → after: `L19427-L19429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19427-L19429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19427-L19429) · [Before (L19217-L19219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19217-L19219)

```diff
-         yq: qs,
-         Cq: Ps,
-         eq: as
+         jt: ts,
+         sk: ks,
+         Ck: os
```

#### 2857. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19221-L19227` → after: `L19431-L19437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19431-L19437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19431-L19437) · [Before (L19221-L19227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19221-L19227)

```diff
-       const Ys = (0, bs.e)(qs);
-       vs.e[qs] = {
-         ...vs.e[qs],
-         [Ps]: as
-       }, vs.e[Ys] = {
-         ...vs.e[Ys],
-         [Ps]: as
+       const Es = (0, Ps.b)(ts);
+       zs.b[ts] = {
+         ...zs.b[ts],
+         [ks]: os
+       }, zs.b[Es] = {
+         ...zs.b[Es],
+         [ks]: os
```

#### 2858. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19229` → after: `L19439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19439) · [Before (L19229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19229)

```diff
-       const gs = (0, us.h)().pE.GYs(Ys);
+       const Os = (0, Ys.e)().jF.UEs(Es);
```

#### 2859. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19231-L19233` → after: `L19441-L19443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19441-L19443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19441-L19443) · [Before (L19231-L19233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19231-L19233)

```diff
-       const Fs = null !== (Ms = gs.mN) && void 0 !== Ms ? Ms : null;
-       null !== Fs && UM ? UM.Player.meshApi.updatePlayerCosmetic(Ys, gs.mN, Ps, as) : console.error(`Error: ${Ys} not ready for updateIngamePlayerCustomisation, ${null!==Fs} ${!!UM}`)
-     }(0, Ys.onGameReset)(vs.f);
+       const hs = null !== (Cs = Os.zN) && void 0 !== Cs ? Cs : null;
+       null !== hs && uC ? uC.Player.meshApi.updatePlayerCosmetic(Es, Os.zN, ks, os) : console.error(`Error: ${Es} not ready for updateIngamePlayerCustomisation, ${null!==hs} ${!!uC}`)
+     }(0, Es.onGameReset)(zs.e);
```

#### 2860. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19239` → after: `L19449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19449) · [Before (L19239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19239)

```diff
-       return null !== (Ms = nM[(0, bs.e)(ss)]) && void 0 !== Ms ? Ms : {}
+       return null !== (Cs = bC[(0, Ps.b)(ss)]) && void 0 !== Cs ? Cs : {}
```

#### 2861. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19244` → after: `L19454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19454) · [Before (L19244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19244)

```diff
-       return null !== (Ms = IM[(0, bs.e)(ss)]) && void 0 !== Ms ? Ms : 1
+       return null !== (Cs = cC[(0, Ps.b)(ss)]) && void 0 !== Cs ? Cs : 1
```

#### 2862. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19249` → after: `L19459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19459) · [Before (L19249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19249)

```diff
-       return null !== (Ms = null === (qs = nM[(0, bs.e)(ss)]) || void 0 === qs || null === (Ps = qs.Helmet) || void 0 === Ps ? void 0 : Ps.itemName) && void 0 !== Ms ? Ms : null
+       return null !== (Cs = null === (ts = bC[(0, Ps.b)(ss)]) || void 0 === ts || null === (ks = ts.Helmet) || void 0 === ks ? void 0 : ks.itemName) && void 0 !== Cs ? Cs : null
```

#### 2863. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19254-L19256` → after: `L19464-L19466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19464-L19466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19464-L19466) · [Before (L19254-L19256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19254-L19256)

```diff
-       var as;
-       const Ys = (0, us.h)(),
-         gs = (0, bs.e)(ss);
+       var os;
+       const Es = (0, Ys.e)(),
+         Os = (0, Ps.b)(ss);
```

#### 2864. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19264-L19266` → after: `L19474-L19476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19474-L19476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19474-L19476) · [Before (L19264-L19266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19264-L19266)

```diff
-       const vs = Ys.pE.GYs(gs);
-       if (null === (null !== (as = null === vs || void 0 === vs ? void 0 : vs.mN) && void 0 !== as ? as : null) || !UM) return;
-       const Fs = (0, us.e)().getLifeformType(gs),
+       const zs = Es.jF.UEs(Os);
+       if (null === (null !== (os = null === zs || void 0 === zs ? void 0 : zs.zN) && void 0 !== os ? os : null) || !uC) return;
+       const hs = (0, Ys.c)().getLifeformType(Os),
```

#### 2865. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19269` → after: `L19479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19479) · [Before (L19269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19269)

```diff
-       const Xs = qs ? ks.k[qs] : void 0;
+       const xs = ts ? cs.n[ts] : void 0;
```

#### 2866. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19273-L19275` → after: `L19483-L19485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19483-L19485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19483-L19485) · [Before (L19273-L19275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19273-L19275)

```diff
-         const ss = qs ? (0, ks.i)(qs) : null,
-           as = qs ? (0, xs.f)(qs) : null;
-         zs.updatePlayerArmour(gs, Ms, ss, as, Ps)
+         const ss = ts ? (0, cs.j)(ts) : null,
+           os = ts ? (0, Ks.e)(ts) : null;
+         ps.updatePlayerArmour(Os, Cs, ss, os, ks)
```

#### 2867. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19283-L19285` → after: `L19493-L19495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19493-L19495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19493-L19495) · [Before (L19283-L19285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19283-L19285)

```diff
-         iN: ss
-       } = (0, us.h)();
-       for (const Ms of os.e) lM(ss, Ms, null, null);
+         RY: ss
+       } = (0, Ys.e)();
+       for (const Cs of qs.b) UC(ss, Cs, null, null);
```

#### 2868. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19289` → after: `L19499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19499) · [Before (L19289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19289)

```diff
-   41167: (ss, Ms, qs) => {
+   41223: (ss, Cs, ts) => {
```

#### 2869. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19293-L19297` → after: `L19503-L19507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19503-L19507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19503-L19507) · [Before (L19293-L19297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19293-L19297)

```diff
-     var Ps = qs(40192),
-       as = qs(2779),
-       Ys = qs(40505),
-       bs = qs(40063),
-       gs = qs(41174);
+     var ks = ts(40275),
+       os = ts(2808),
+       Es = ts(40551),
+       Ps = ts(40163),
+       Os = ts(41232);
```

#### 2870. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19305` → after: `L19515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19515) · [Before (L19305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19305)

```diff
-           atlasIndices: as
+           atlasIndices: os
```

#### 2871. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19308-L19309` → after: `L19518-L19519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19518-L19519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19518-L19519) · [Before (L19308-L19309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19308-L19309)

```diff
-         for (let Ps = 0; Ps < as.length; Ps += 4)
-           for (this.atlasVec4s.push(as.slice(Ps, Ps + 4)); this.atlasVec4s.at(-1).length < 4;) this.atlasVec4s.at(-1).push(0);
+         for (let ks = 0; ks < os.length; ks += 4)
+           for (this.atlasVec4s.push(os.slice(ks, ks + 4)); this.atlasVec4s.at(-1).length < 4;) this.atlasVec4s.at(-1).push(0);
```

#### 2872. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19311` → after: `L19521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19521) · [Before (L19311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19311)

```diff
-           if (void 0 !== qs[vs.name]) vs.Jw("aAtlasIdx1", 1), vs.Jw("aArmourTint", 4), vs.Jw("aEnchantmentColour", 3), vs.Jw("aEnchantmentSpeed", 1), vs.Gw.aAtlasIdx1 = 0, vs.Gw.aArmourTint = new Ps.c(1, 1, 1, 0), vs.Gw.aEnchantmentColour = new Ps.Color3(0, 0, 0), vs.Gw.aEnchantm … [truncated]
+           if (void 0 !== ts[zs.name]) zs.o_("aAtlasIdx1", 1), zs.o_("aArmourTint", 4), zs.o_("aEnchantmentColour", 3), zs.o_("aEnchantmentSpeed", 1), zs.E_.aAtlasIdx1 = 0, zs.E_.aArmourTint = new ks.d(1, 1, 1, 0), zs.E_.aEnchantmentColour = new ks.Color3(0, 0, 0), zs.E_.aEnchantm … [truncated]
```

#### 2873. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19313-L19315` → after: `L19523-L19525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19523-L19525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19523-L19525) · [Before (L19313-L19315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19313-L19315)

```diff
-             const ss = (0, gs.i)(as.length);
-             for (let Ms = 1; Ms <= ss; Ms++) vs.Jw((0, gs.d)(Ms), 4);
-             for (let Ms = 1; Ms <= ss; Ms++) vs.Gw[(0, gs.d)(Ms)] = bs.Vector4.FromArray(as, 4 * (Ms - 1))
+             const ss = (0, Os.m)(os.length);
+             for (let Cs = 1; Cs <= ss; Cs++) zs.o_((0, Os.g)(Cs), 4);
+             for (let Cs = 1; Cs <= ss; Cs++) zs.E_[(0, Os.g)(Cs)] = Ps.Vector4.FromArray(os, 4 * (Cs - 1))
```

#### 2874. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19317` → after: `L19527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19527) · [Before (L19317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19317)

```diff
-           vs.Jw("aOpacity", 1), vs.Gw.aOpacity = 1, vs.Jw("aLightLevels", 4), vs.Gw.aLightLevels = (0, Ys.l)()
+           zs.o_("aOpacity", 1), zs.E_.aOpacity = 1, zs.o_("aLightLevels", 4), zs.E_.aLightLevels = (0, Es.l)()
```

#### 2875. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19321` → after: `L19531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19531) · [Before (L19321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19321)

```diff
-         const qs = (0, as.h)().OX.hN;
+         const ts = (0, os.e)().CD.oN;
```

#### 2876. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19326` → after: `L19536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19536) · [Before (L19326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19326)

```diff
-         (0, as.h)().OX.hN.setGroupEnabled(ss, Ms, qs)
+         (0, os.e)().CD.oN.setGroupEnabled(ss, Cs, ts)
```

#### 2877. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19329-L19330` → after: `L19539-L19540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19539-L19540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19539-L19540) · [Before (L19329-L19330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19329-L19330)

```diff
-         const qs = (0, as.h)().OX.hN;
-         qs.set(ss, "aOpacity", Ms), qs.Jm(ss, "aOpacity", Ms)
+         const ts = (0, os.e)().CD.oN;
+         ts.set(ss, "aOpacity", Cs), ts.h_(ss, "aOpacity", Cs)
```

#### 2878. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19333-L19334` → after: `L19543-L19544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19543-L19544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19543-L19544) · [Before (L19333-L19334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19333-L19334)

```diff
-         const qs = (0, as.h)().OX.hN;
-         qs.set(ss, "aLightLevels", Ms), qs.Jm(ss, "aLightLevels", Ms)
+         const ts = (0, os.e)().CD.oN;
+         ts.set(ss, "aLightLevels", Cs), ts.h_(ss, "aLightLevels", Cs)
```

#### 2879. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19337` → after: `L19547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19547) · [Before (L19337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19337)

```diff
-         const qs = (0, as.h)().OX.hN;
+         const ts = (0, os.e)().CD.oN;
```

#### 2880. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19341` → after: `L19551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19551) · [Before (L19341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19341)

```diff
-             vec4Index: as,
+             vec4Index: os,
```

#### 2881. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19343-L19344` → after: `L19553-L19554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19553-L19554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19553-L19554) · [Before (L19343-L19344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19343-L19344)

```diff
-           } = (0, gs.e)(Number(Ps));
-           this.playerAtlasVec4s[ss][as - 1][Ys] = Ms[Ps], qs.setGroup(ss, "notArmour", `aAtlasIdx${as}`, this.playerAtlasVec4s[ss][as - 1])
+           } = (0, Os.j)(Number(ks));
+           this.playerAtlasVec4s[ss][os - 1][Es] = Cs[ks], ts.setGroup(ss, "notArmour", `aAtlasIdx${os}`, this.playerAtlasVec4s[ss][os - 1])
```

#### 2882. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19349` → after: `L19559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19559) · [Before (L19349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19349)

```diff
-   41163: (ss, Ms, qs) => {
+   41218: (ss, Cs, ts) => {
```

#### 2883. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19353-L19365` → after: `L19563-L19575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19563-L19575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19563-L19575) · [Before (L19353-L19365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19353-L19365)

```diff
-     var Ps = qs(462),
-       as = qs.n(Ps),
-       Ys = qs(5035),
-       bs = qs(40904),
-       gs = qs(3482),
-       vs = qs(41167),
-       Fs = qs(2779),
-       zs = qs(450),
-       Xs = qs(41181),
-       ds = qs(4016),
-       os = qs(40052),
-       Bs = qs(40629),
-       Os = qs(40895);
+     var ks = ts(416),
+       os = ts.n(ks),
+       Es = ts(5136),
+       Ps = ts(40930),
+       Os = ts(3507),
+       zs = ts(41223),
+       hs = ts(2808),
+       ps = ts(404),
+       xs = ts(41234),
+       Ds = ts(4059),
+       qs = ts(40154),
+       fs = ts(40668),
+       Hs = ts(40927);
```

#### 2884. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19372` → after: `L19582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19582) · [Before (L19372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19372)

```diff
-         let as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         let os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
```

#### 2885. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19375-L19377` → after: `L19585-L19587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19585-L19587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19585-L19587) · [Before (L19375-L19377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19375-L19377)

```diff
-         const Ys = (0, gs.k)(qs, Ps);
-         if (!Ys) return void console.error(`Error: ${Ps} not a valid cosmetic of type ${qs}`);
-         const bs = (0, Fs.h)();
+         const Es = (0, Os.j)(ts, ks);
+         if (!Es) return void console.error(`Error: ${ks} not a valid cosmetic of type ${ts}`);
+         const Ps = (0, hs.e)();
```

#### 2886. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19379` → after: `L19589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19589) · [Before (L19379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19379)

```diff
-         const zs = Xs.e.indexOf(qs);
+         const ps = xs.d.indexOf(ts);
```

#### 2887. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19382` → after: `L19592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19592) · [Before (L19382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19382)

```diff
-           const ss = null !== (Os = Ys.atlasIdx) && void 0 !== Os ? Os : (0, gs.k)(qs, `${qs}_none`).atlasIdx;
+           const ss = null !== (Hs = Es.atlasIdx) && void 0 !== Hs ? Hs : (0, Os.j)(ts, `${ts}_none`).atlasIdx;
```

#### 2888. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19386` → after: `L19596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19596) · [Before (L19386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19386)

```diff
-         } else if ("cape" === qs && !as) {
+         } else if ("cape" === ts && !os) {
```

#### 2889. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19389` → after: `L19599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19599) · [Before (L19389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19389)

```diff
-             pE: Ms
+             jF: Cs
```

#### 2890. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19393` → after: `L19603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19603) · [Before (L19393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19393)

```diff
-         if (ss && !as) {
+         if (ss && !os) {
```

#### 2891. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19397` → after: `L19607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19607) · [Before (L19397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19397)

```diff
-         vs && !as && (0, Bs.invalidateAttachmentProximityFade)(bs, ss)
+         zs && !os && (0, fs.invalidateAttachmentProximityFade)(Ps, ss)
```

#### 2892. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19399` → after: `L19609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19609) · [Before (L19399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19399)

```diff
-       updatePlayerArmour(ss, Ms, qs, Ps, as) {
+       updatePlayerArmour(ss, Cs, ts, ks, os) {
```

#### 2893. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19402-L19404` → after: `L19612-L19614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19612-L19614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19612-L19614) · [Before (L19402-L19404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19402-L19404)

```diff
-         const vs = (0, Fs.h)(),
-           Xs = vs.pE.GYs(ss);
-         if (!Xs) return void console.error(`Error: ${ss} not ready for updatePlayerArmour, ${Xs}`);
+         const zs = (0, hs.e)(),
+           xs = zs.jF.UEs(ss);
+         if (!xs) return void console.error(`Error: ${ss} not ready for updatePlayerArmour, ${xs}`);
```

#### 2894. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19406` → after: `L19616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19616) · [Before (L19406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19406)

```diff
-           os = vs.OX.hN,
+           qs = zs.CD.oN,
```

#### 2895. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19408` → after: `L19618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19618) · [Before (L19408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19408)

```diff
-             mN: Bs
+             zN: fs
```

#### 2896. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19415` → after: `L19625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19625) · [Before (L19415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19415)

```diff
-             const Ms = (0, Os.c)(as);
+             const Cs = (0, Hs.c)(os);
```

#### 2897. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19417` → after: `L19627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19627) · [Before (L19417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19417)

```diff
-             const gs = null !== (is = bs.i[as]) && void 0 !== is ? is : bs.i.None;
+             const Os = null !== (Ts = Ps.q[os]) && void 0 !== Ts ? Ts : Ps.q.None;
```

#### 2898. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19419` → after: `L19629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19629) · [Before (L19419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19419)

```diff
-             const vs = null !== (Ds = zs.ub[as]) && void 0 !== Ds ? Ds : zs.ub.None;
+             const zs = null !== (Ms = ps.Bb[os]) && void 0 !== Ms ? Ms : ps.Bb.None;
```

#### 2899. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19426` → after: `L19636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19636) · [Before (L19426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19426)

```diff
-         const qs = (0, Fs.h)(),
+         const ts = (0, hs.e)(),
```

#### 2900. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19428` → after: `L19638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19638) · [Before (L19428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19428)

```diff
-             pE: Ps
+             jF: ks
```

#### 2901. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19430-L19432` → after: `L19640-L19642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19640-L19642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19640-L19642) · [Before (L19430-L19432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19430-L19432)

```diff
-           Ys = ss === qs.iN ? Ps.Iss(ss).aMs : Ps.wG(ss),
-           bs = ss === qs.iN ? as().ZERO : qs.Cd,
-           gs = qs.OX.hN;
+           Es = ss === ts.RY ? ks.Jss(ss).xCs : ks.cV(ss),
+           Ps = ss === ts.RY ? os().ZERO : ts.Hq,
+           Os = ts.CD.oN;
```

#### 2902. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19436-L19437` → after: `L19646-L19647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19646-L19647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19646-L19647) · [Before (L19436-L19437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19436-L19437)

```diff
-         const as = this.armourMeshNames,
-           Ys = ss.Gbs(Ms, 0);
+         const os = this.armourMeshNames,
+           Es = ss.RPs(Cs, 0);
```

#### 2903. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19442-L19443` → after: `L19652-L19653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19652-L19653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19652-L19653) · [Before (L19442-L19443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19442-L19443)

```diff
-           written: new Uint8Array(as.length),
-           rotations: new Float64Array(3 * as.length)
+           written: new Uint8Array(os.length),
+           rotations: new Float64Array(3 * os.length)
```

#### 2904. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19449-L19450` → after: `L19659-L19660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19659-L19660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19659-L19660) · [Before (L19449-L19450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19449-L19450)

```diff
-         for (let os = 0; os < as.length; os++) {
-           const Ys = ss.getNamedNode(Ms, as[os]);
+         for (let qs = 0; qs < os.length; qs++) {
+           const Es = ss.getNamedNode(Cs, os[qs]);
```

#### 2905. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19465` → after: `L19675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19675) · [Before (L19465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19465)

```diff
-   41194: (ss, Ms, qs) => {
+   41238: (ss, Cs, ts) => {
```

#### 2906. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19469-L19476` → after: `L19679-L19686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19679-L19686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19679-L19686) · [Before (L19469-L19476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19469-L19476)

```diff
-     var Ps = qs(41514),
-       as = qs(41520),
-       Ys = qs(39268),
-       bs = qs(41149),
-       gs = qs(41201),
-       vs = qs(28),
-       Fs = qs(40161),
-       zs = qs(40626);
+     var ks = ts(41567),
+       os = ts(41576),
+       Es = ts(39407),
+       Ps = ts(41189),
+       Os = ts(41246),
+       zs = ts(14),
+       hs = ts(40245),
+       ps = ts(40665);
```

#### 2907. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19479` → after: `L19689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19689) · [Before (L19479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19479)

```diff
-         this.bloxd = ss, this.eId = Ms, this.lifeformType = void 0, this.Wd = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.multilineTextBoxSub = void 0, this.lifeformType = qs, this.Wd = ss.Wd
+         this.bloxd = ss, this.eId = Cs, this.lifeformType = void 0, this.mD = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.multilineTextBoxSub = void 0, this.lifeformType = ts, this.mD = ss.mD
```

#### 2908. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19483` → after: `L19693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19693) · [Before (L19483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19483)

```diff
-         !this.bloxd.getEntityName(this.eId) && Ms.defaultName && this.bloxd.setEntityName(this.eId, Ms.defaultName), this.Wd.pE.add([ss.x, ss.y, ss.z], Ms.physicsBodyDimensions.width, Ms.physicsBodyDimensions.height, null, null, !1, !0, this.eId), this.Wd.pE.lV(this.eId, this.Wd. … [truncated]
+         !this.bloxd.getEntityName(this.eId) && Cs.defaultName && this.bloxd.setEntityName(this.eId, Cs.defaultName), this.mD.jF.add([ss.x, ss.y, ss.z], Cs.physicsBodyDimensions.width, Cs.physicsBodyDimensions.height, null, null, !1, !0, this.eId), this.mD.jF.Tm(this.eId, this.mD. … [truncated]
```

#### 2909. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19486-L19489` → after: `L19696-L19699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19696-L19699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19696-L19699) · [Before (L19486-L19489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19486-L19489)

```diff
-           const qs = this.Wd.OX.hN,
-             Ps = null !== (ss = null === (Ms = this.Wd.pE.Ras(this.eId)) || void 0 === Ms ? void 0 : Ms.mN) && void 0 !== ss ? ss : null,
-             as = (0, zs.e)(this.eId);
-           null === Ps && console.error(`Error: ${this.eId} not ready for pickability change to ${as}`), qs.setPickable(Ps, as)
+           const ts = this.mD.CD.oN,
+             ks = null !== (ss = null === (Cs = this.mD.jF.OEs(this.eId)) || void 0 === Cs ? void 0 : Cs.zN) && void 0 !== ss ? ss : null,
+             os = (0, ps.e)(this.eId);
+           null === ks && console.error(`Error: ${this.eId} not ready for pickability change to ${os}`), ts.setPickable(ks, os)
```

#### 2910. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19491` → after: `L19701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19701) · [Before (L19491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19491)

```diff
-         this.canAttackSub = vs.l.subscribe(`otherEntitySettings|${this.eId}|canAttack`, qs), this.interactableSub = vs.l.subscribe(`otherEntitySettings|${this.eId}|interactable`, qs), this.multilineTextBoxSub = (0, Fs.u)(this.Wd, this.eId), (0, bs.s)(this.lifeformType, this.Wd, t … [truncated]
+         this.canAttackSub = zs.j.subscribe(`otherEntitySettings|${this.eId}|canAttack`, ts), this.interactableSub = zs.j.subscribe(`otherEntitySettings|${this.eId}|interactable`, ts), this.multilineTextBoxSub = (0, hs.p)(this.mD, this.eId), (0, Ps.l)(this.lifeformType, this.mD, t … [truncated]
```

#### 2911. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19494` → after: `L19704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19704) · [Before (L19494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19494)

```diff
-         const qs = this.Wd.pE.Vas(this.eId);
+         const ts = this.mD.jF.qEs(this.eId);
```

#### 2912. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19498-L19499` → after: `L19708-L19709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19708-L19709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19708-L19709) · [Before (L19498-L19499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19498-L19499)

```diff
-             if ("yRotation" === ss ? qs.heading = Ms : void 0 !== qs[ss] && (qs[ss] = Ms), "armSwinging" === ss && Ms) {
-               const ss = this.Wd.pE.GYs(this.eId);
+             if ("yRotation" === ss ? ts.heading = Cs : void 0 !== ts[ss] && (ts[ss] = Cs), "armSwinging" === ss && Cs) {
+               const ss = this.mD.jF.UEs(this.eId);
```

#### 2913. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19501` → after: `L19711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19711) · [Before (L19501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19501)

```diff
-             } else if ("xRotation" === ss || "yRotation" === ss || "zRotation" === ss)(0, Fs.y)(this.Wd, this.eId, ss, Ms);
+             } else if ("xRotation" === ss || "yRotation" === ss || "zRotation" === ss)(0, hs.q)(this.mD, this.eId, ss, Cs);
```

#### 2914. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19504-L19505` → after: `L19714-L19715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19714-L19715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19714-L19715) · [Before (L19504-L19505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19504-L19505)

```diff
-               const ss = this.Wd.pE.iYs(this.eId);
-               ss.networkedHeldItemName = Ms, (0, gs.updateHeldItemState)(this.Wd, ss)
+               const ss = this.mD.jF.REs(this.eId);
+               ss.networkedHeldItemName = Cs, (0, Os.updateHeldItemState)(this.mD, ss)
```

#### 2915. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19507-L19508` → after: `L19717-L19718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19717-L19718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19717-L19718) · [Before (L19507-L19508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19507-L19508)

```diff
-               const ss = this.Wd.pE.iYs(this.eId);
-               ss.networkedHeldItemEnchantmentTier = Ms, (0, gs.updateHeldItemState)(this.Wd, ss)
+               const ss = this.mD.jF.REs(this.eId);
+               ss.networkedHeldItemEnchantmentTier = Cs, (0, Os.updateHeldItemState)(this.mD, ss)
```

#### 2916. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19514` → after: `L19724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19724) · [Before (L19514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19514)

```diff
-         this.Wd.pE.deleteEntity(this.eId), vs.l.ez(`lifeformDisposed|${(0,Ys.e)(this.eId)}`), "Player" === this.lifeformType && vs.l.ez("playerNamesUpdated"), vs.l.unsubscribe(this.canAttackSub), vs.l.unsubscribe(this.interactableSub), vs.l.unsubscribe(this.multilineTextBoxSub)
+         this.mD.jF.deleteEntity(this.eId), zs.j.vx(`lifeformDisposed|${(0,Es.b)(this.eId)}`), "Player" === this.lifeformType && zs.j.vx("playerNamesUpdated"), zs.j.unsubscribe(this.canAttackSub), zs.j.unsubscribe(this.interactableSub), zs.j.unsubscribe(this.multilineTextBoxSub)
```

#### 2917. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19517-L19519` → after: `L19727-L19729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19727-L19729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19727-L19729) · [Before (L19517-L19519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19517-L19519)

```diff
-         this.bloxd.setEntityName(this.eId, ss), this.bloxd.setEntityName((0, Ys.e)(this.eId), ss);
-         const Ms = this.Wd.pE;
-         if (Ms.tYs(this.eId)) vs.l.ez(`entityNameChanged|${this.eId}`);
+         this.bloxd.setEntityName(this.eId, ss), this.bloxd.setEntityName((0, Es.b)(this.eId), ss);
+         const Cs = this.mD.jF;
+         if (Cs.gEs(this.eId)) zs.j.vx(`entityNameChanged|${this.eId}`);
```

#### 2918. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19522` → after: `L19732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19732) · [Before (L19522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19522)

```diff
-           Ms.lV(this.eId, Ms.names.entityName, {
+           Cs.Tm(this.eId, Cs.names.entityName, {
```

#### 2919. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19526` → after: `L19736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19736) · [Before (L19526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19526)

```diff
-         "Player" === this.lifeformType && vs.l.ez("playerNamesUpdated")
+         "Player" === this.lifeformType && zs.j.vx("playerNamesUpdated")
```

#### 2920. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19529-L19535` → after: `L19739-L19745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19739-L19745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19739-L19745) · [Before (L19529-L19535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19529-L19535)

```diff
-     var ds, os, Bs = qs(41163),
-       Os = qs(763),
-       is = qs(40560),
-       Ds = qs(2779),
-       ts = qs(2762),
-       Gs = qs(2875),
-       Zs = qs(41119);
+     var Ds, qs, fs = ts(41218),
+       Hs = ts(702),
+       Ts = ts(40609),
+       Ms = ts(2808),
+       ws = ts(2785),
+       Xs = ts(2908),
+       As = ts(41160);
```

#### 2921. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19544-L19545` → after: `L19754-L19755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19754-L19755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19754-L19755) · [Before (L19544-L19545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19544-L19545)

```diff
-           (0, Zs.setRigAiState)(this.Wd, this.eId, null !== (qs = Os.n[Ms]) && void 0 !== qs ? qs : null)
-         } else "armSwinging" === ss && Ms && !this.Wd.pE.GYs(this.eId) && (0, Zs.playRigAction)(this.Wd, this.eId, is.o)
+           (0, As.setRigAiState)(this.mD, this.eId, null !== (ts = Hs.q[Cs]) && void 0 !== ts ? ts : null)
+         } else "armSwinging" === ss && Cs && !this.mD.jF.UEs(this.eId) && (0, As.playRigAction)(this.mD, this.eId, Ts.q)
```

#### 2922. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19549` → after: `L19759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19759) · [Before (L19549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19549)

```diff
-         return this.Wd.pE.getState(this.eId, ss.meshMetadata.type).mN
+         return this.mD.jF.getState(this.eId, ss.meshMetadata.type).zN
```

#### 2923. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19552` → after: `L19762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19762) · [Before (L19552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19552)

```diff
-         bs.c[this.mobType].meshApi.updateVariation(this.getThinObjectId(), this.mobType, ss)
+         Ps.b[this.mobType].meshApi.updateVariation(this.getThinObjectId(), this.mobType, ss)
```

#### 2924. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19555` → after: `L19765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19765) · [Before (L19555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19555)

```diff
-     const Qs = ["b", 0, 1, 90, "c", "a", "i", "g", "e", "f", 154, 8, 255, "length", 2, 3, 137, 222, "undefined", void 0, 199, 63, 6, "fromCodePoint", 7, 12, "push", 59, 68, 166, 29, 120, 91, 233, 8191, 88, 13, 14, "d", 104, 134, 54, !1, 241, 145, !0, 51, 237, 238, 18, "h", 245, 9 … [truncated]
+     const us = [61, 0, 1, "h", 3, "a", 167, 95, "e", 6, 4, 8, 255, "length", "b", 2, 124, "undefined", 63, "fromCodePoint", 7, 12, "push", 27, "c", 122, "i", 19, 91, 5, "f", 8191, 88, 13, 14, 202, 94, 154, "d", 223, 238, 133, 100, 151, !1, 82, 76, 83, 80, 174, 111, 227, 38, 145,  … [truncated]
```

#### 2925. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19558` → after: `L19768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19768) · [Before (L19558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19558)

```diff
-       return ss[Qs[13]] = Qs[2], typeof Ks !== Qs[18] && Ks ? (new Ks).decode(new ns(ss[Qs[1]])) : typeof Is !== Qs[18] && Is ? Is.from(ss[Qs[1]]).toString("utf-8") : Ls(ss[Qs[1]])
+       return ss[us[13]] = us[2], typeof Fs !== us[17] && Fs ? (new Fs).decode(new Bs(ss[us[1]])) : typeof bs !== us[17] && bs ? bs.from(ss[us[1]]).toString("utf-8") : Rs(ss[us[1]])
```

#### 2926. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19566-L19567` → after: `L19776-L19777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19776-L19777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19776-L19777) · [Before (L19566-L19567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19566-L19567)

```diff
-     cs(ds = {}, os = ["1CQ9(9s!(a=kxr|`qW{D<^]M;mW52/wIZlU_YuEm{pnc&KKG38KGn", "WCUz:kls2OprjMIMJw@[/rgpc)GIV/Lpda?Er[Cc>Omr?oX:Z.uzo)@}hZ", 'bCT06`}~A.k8+8l4"jB[oul=et;&3A}ELqR.^WOMnm}5"h', "1a~.4RSLj:Mw8N+OI~(Qb3bs|imNV", "u.(+g9Hs5i))R=D", "l)+_t~3%3Z~i(H2sbA]f0u,", "`sDc7uED& … [truncated]
-       cs(ss[Qs[13]] = Qs[1], ss[-Qs[16]] = [function() {
+     ls(Ds = {}, qs = [";$K]f^=E&Kgw(i|3,ur", '^Sw"z[Y{OaWvnbAYAvf"|uycYwy`C71C"D', "Gq1OT#Q,}`5H)5Lz)Gh80):OQf/{*ivI?@{xDp9E$$#B:ujg<}+gC", 'SN"#2K@/W@Z:B}Lz2z#_ShE`Kf8b3&D{xK}^A!td>RaBeV6(6)ZerSA0+B', "QK3]Azz!QTDZ~p.4`3.gGea27fs+q;C]/x8B*lzdzpU~TkPX", "uZvHM+H{Uv)_t|R(]PDXgZsyP … [truncated]
+       ls(ss[us[13]] = us[1], ss[us[5]] = [function() {
```

#### 2927. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19575` → after: `L19785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19785) · [Before (L19575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19575)

```diff
-       }], ss[Qs[2]] = Qs[19], ss[Qs[14]] = []);
+       }], ss[us[14]] = us[62], ss[us[15]] = []);
```

#### 2928. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19577` → after: `L19787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19787) · [Before (L19577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19577)

```diff
-         cs(ss[Qs[2]] = Object, ss[Qs[14]][Qs[26]]("".__proto__.constructor.name))
+         ls(ss[us[14]] = Object, ss[us[15]][us[22]]("".__proto__.constructor.name))
```

#### 2929. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19579-L19582` → after: `L19789-L19792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19789-L19792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19789-L19792) · [Before (L19579-L19582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19579-L19582)

```diff
-       ss: for (ss[Qs[15]] = Qs[1]; ss[Qs[15]] < ss[-Qs[16]][Qs[13]]; ss[Qs[15]]++) try {
-         for (ss[Qs[2]] = ss[-Qs[16]][ss[Qs[15]]](), ss[-Qs[17]] = Qs[1]; ss[-Qs[17]] < ss[Qs[14]][Qs[13]]; ss[-Qs[17]]++)
-           if (typeof ss[Qs[2]][ss[Qs[14]][ss[-Qs[17]]]] === Qs[18]) continue ss;
-         return ss[Qs[2]]
+       ss: for (ss[us[4]] = us[1]; ss[us[4]] < ss[us[5]][us[13]]; ss[us[4]]++) try {
+         for (ss[us[14]] = ss[us[5]][ss[us[4]]](), ss[us[16]] = us[1]; ss[us[16]] < ss[us[15]][us[13]]; ss[us[16]]++)
+           if (typeof ss[us[14]][ss[us[15]][ss[us[16]]]] === us[17]) continue ss;
+         return ss[us[14]]
```

#### 2930. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19584-L19589` → after: `L19794-L19800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19794-L19800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19794-L19800) · [Before (L19584-L19589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19584-L19589)

```diff
-       return ss[Qs[2]] || this
-     }() || {}, Ks = Hs.TextDecoder, ns = Hs.Uint8Array, Is = Hs.hz, ks = Hs.String || String, xs = Hs.Array || Array, Ls = function(...ss) {
-       return cs(ss[Qs[13]] = Qs[1], ss[Qs[4]] = new xs(Qs[62]), ss[Qs[27]] = ks[Qs[23]] || ks.fromCharCode, ss[Qs[14]] = []),
-         function(...Ms) {
-           for (cs(Ms[Qs[13]] = Qs[2], Ms[Qs[2]] = Qs[19], Ms[Qs[14]] = Qs[19], Ms[Qs[4]] = Ms[Qs[1]][Qs[13]], ss[Qs[14]][Qs[13]] = Qs[1]), Ms[Qs[20]] = Qs[1]; Ms[Qs[20]] < Ms[Qs[4]];) cs(Ms[Qs[14]] = Ms[Qs[1]][Ms[Qs[20]]++], Ms[Qs[14]] <= Qs[61] ? Ms[Qs[2]] = Ms[Qs[14]] : Ms[Qs[1 … [truncated]
-           return ss[Qs[14]].join("")
+       return ss[us[14]] || this
+     }() || {}, Fs = as.TextDecoder, Bs = as.Uint8Array, bs = as.lx, cs = as.String || String, Ks = as.Array || Array, Rs = function(...ss) {
+       return ls(ss[us[13]] = us[1], ss[us[23]] = new Ks(us[65]), ss[us[14]] = cs[us[19]] || cs.fromCharCode, ss[us[15]] = []),
+         function(Cs) {
+           var ts, ks, os, Es;
+           for (ls(ks = void 0, os = Cs[us[13]], ss[us[15]][us[13]] = us[1]), Es = us[1]; Es < os;) ls(ks = Cs[Es++], ks <= us[64] ? ts = ks : ks <= us[39] ? ts = (31 & ks) << us[9] | Cs[Es++] & us[18] : ks <= 239 ? ts = (15 & ks) << us[21] | (Cs[Es++] & us[18]) << us[9] | Cs[Es++ … [truncated]
+           return ss[us[15]].join("")
```

#### 2931. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19593-L19596` → after: `L19804-L19807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19804-L19807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19804-L19807) · [Before (L19593-L19596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19593-L19596)

```diff
-         return ss[Qs[13]] = Qs[2], typeof ds[ss[Qs[1]]] === Qs[18] ? ds[ss[Qs[1]]] = function(...ss) {
-           for (cs(ss[Qs[13]] = Qs[2], ss[Qs[5]] = 'GAsD,:m?vEB}4X1SC]u/2Ubg+M0l#5;&oH_yx7~ezZ*RTJtV(F%OWjp|Pc)fd$.[>3i`Qw!K6@8h"^<I=9n{YNLarkq', ss[Qs[28]] = "" + (ss[Qs[1]] || ""), ss[Qs[29]] = ss[Qs[28]].length, ss[Qs[38]] = [], ss[-Qs[33]] = Qs[1], ss[Qs[22]] = Qs[1], ss[Qs[31 … [truncated]
-             if (ss[Qs[30]] = ss[Qs[5]].indexOf(ss[Qs[28]][ss[Qs[11]]]), ss[Qs[30]] !== -Qs[2])
-               if (ss[Qs[31]] < Qs[1]) ss[Qs[31]] = ss[Qs[30]];
+         return ss[us[13]] = us[2], typeof Ds[ss[us[1]]] === us[17] ? Ds[ss[us[1]]] = function(...ss) {
+           for (ls(ss[us[13]] = us[2], ss[us[2]] = 'ApoEejt#Y[cBn<)1U}|JiuCP4y0`R9,]vZw6ldK=(D$g~QFIr.8mxb&TX%h5a{Gqk?!W_@:H7fOML2>Ns3Sz^*"+/;V', ss[us[15]] = "" + (ss[us[1]] || ""), ss[us[24]] = ss[us[15]].length, ss[us[38]] = [], ss[us[53]] = us[1], ss[us[9]] = us[1], ss[-us[50] … [truncated]
+             if (ss[us[52]] = ss[us[2]].indexOf(ss[us[15]][ss[us[51]]]), ss[us[52]] !== -us[2])
+               if (ss[-us[50]] < us[1]) ss[-us[50]] = ss[us[52]];
```

#### 2932. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19598` → after: `L19809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19809) · [Before (L19598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19598)

```diff
-                 cs(ss[Qs[31]] += ss[Qs[30]] * Qs[32], ss[-Qs[33]] |= ss[Qs[31]] << ss[Qs[22]], ss[Qs[22]] += (ss[Qs[31]] & Qs[34]) > Qs[35] ? Qs[36] : Qs[37]);
+                 ls(ss[-us[50]] += ss[us[52]] * us[28], ss[us[53]] |= ss[-us[50]] << ss[us[9]], ss[us[9]] += (ss[-us[50]] & us[31]) > us[32] ? us[33] : us[34]);
```

#### 2933. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19600-L19603` → after: `L19811-L19814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19811-L19814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19811-L19814) · [Before (L19600-L19603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19600-L19603)

```diff
-                   cs(ss[Qs[38]].push(ss[-Qs[33]] & Qs[12]), ss[-Qs[33]] >>= Qs[11], ss[Qs[22]] -= Qs[11])
-                 } while (ss[Qs[22]] > Qs[24]);
-                 ss[Qs[31]] = -Qs[2]
-               } return ss[Qs[31]] > -Qs[2] && ss[Qs[38]].push((ss[-Qs[33]] | ss[Qs[31]] << ss[Qs[22]]) & Qs[12]), Ws(ss[Qs[38]])
+                   ls(ss[us[38]].push(ss[us[53]] & us[12]), ss[us[53]] >>= us[11], ss[us[9]] -= us[11])
+                 } while (ss[us[9]] > us[20]);
+                 ss[-us[50]] = -us[2]
+               } return ss[-us[50]] > -us[2] && ss[us[38]].push((ss[us[53]] | ss[-us[50]] << ss[us[9]]) & us[12]), ns(ss[us[38]])
```

#### 2934. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19606-L19642` → after: `L19817-L19831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19817-L19831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19817-L19831) · [Before (L19606-L19642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19606-L19642)

```diff
-       if ([][Qs[13]] = Qs[1], ss(113) + "D" in Es && (module.exports = async (Ms = (...ss) => {
-           function Ms(...ss) {
-             for (cs(ss[Qs[13]] = Qs[2], ss[-Qs[39]] = 'oH]BaXN_pbDLPcz,(;3.UfI}><6j[n)Jg5rSTmx#7w@8MQZ$&:|"Ay{dvu*kVe/?2FKt4Y0s%Eq9`GhiRW1l=^CO!~+', ss[Qs[14]] = "" + (ss[Qs[1]] || ""), ss[Qs[4]] = ss[Qs[14]].length, ss[-Qs[41]] = [], ss[Qs[8]] = Qs[1], ss[Qs[22]] = Qs[1], ss[Qs[ … [truncated]
-               if (ss[Qs[40]] = ss[-Qs[39]].indexOf(ss[Qs[14]][ss[Qs[11]]]), ss[Qs[40]] !== -Qs[2])
-                 if (ss[Qs[7]] < Qs[1]) ss[Qs[7]] = ss[Qs[40]];
-                 else {
-                   cs(ss[Qs[7]] += ss[Qs[40]] * Qs[32], ss[Qs[8]] |= ss[Qs[7]] << ss[Qs[22]], ss[Qs[22]] += (ss[Qs[7]] & Qs[34]) > Qs[35] ? Qs[36] : Qs[37]);
-                   do {
-                     cs(ss[-Qs[41]].push(ss[Qs[8]] & Qs[12]), ss[Qs[8]] >>= Qs[11], ss[Qs[22]] -= Qs[11])
-                   } while (ss[Qs[22]] > Qs[24]);
-                   ss[Qs[7]] = -Qs[2]
-                 } return ss[Qs[7]] > -Qs[2] && ss[-Qs[41]].push((ss[Qs[8]] | ss[Qs[7]] << ss[Qs[22]]) & Qs[12]), Ws(ss[-Qs[41]])
-           }
- 
-           function qs(...ss) {
-             return ss[Qs[13]] = Qs[2], typeof ds[ss[Qs[1]]] === Qs[18] ? ds[ss[Qs[1]]] = Ms(os[ss[Qs[1]]]) : ds[ss[Qs[1]]]
- ... (21 more removed lines; see GitHub link above)
+       if (ss(116) + us[8] in vs && function(...ss) {
+           ss[us[13]] = us[1]
+         }(), us[58]) {
+         function Cs(...ss) {
+           for (ls(ss[us[13]] = us[2], ss[us[2]] = 'D*?];~uv0[^`2z!+|4AsOme)Tr:JSY#1x8cBgw9hjUI3}Pt/@_aQLbFEX=&>57{CkyRiqd%N,o$pfZW6Mn<("lKGVH.', ss[us[15]] = "" + (ss[us[1]] || ""), ss[us[24]] = ss[us[15]].length, ss[us[38]] = [], ss[-us[61]] = us[1], ss[us[30]] = us[1], ss[us[56 … [truncated]
+             if (ss[us[60]] = ss[us[2]].indexOf(ss[us[15]][ss[us[59]]]), ss[us[60]] !== -us[2])
+               if (ss[us[56]] < us[1]) ss[us[56]] = ss[us[60]];
+               else {
+                 ls(ss[us[56]] += ss[us[60]] * us[28], ss[-us[61]] |= ss[us[56]] << ss[us[30]], ss[us[30]] += (ss[us[56]] & us[31]) > us[32] ? us[33] : us[34]);
+                 do {
+                   ls(ss[us[38]].push(ss[-us[61]] & us[12]), ss[-us[61]] >>= us[11], ss[us[30]] -= us[11])
+                 } while (ss[us[30]] > us[20]);
+                 ss[us[56]] = -us[2]
+               } return ss[us[56]] > -us[2] && ss[us[38]].push((ss[-us[61]] | ss[us[56]] << ss[us[30]]) & us[12]), ns(ss[us[38]])
+         }
```

#### 2935. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19644-L19650` → after: `L19833-L19836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19833-L19836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19833-L19836) · [Before (L19644-L19650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19644-L19650)

```diff
-             function as(...ss) {
-               return ss[Qs[13]] = Qs[2], typeof ds[ss[Qs[1]]] === Qs[18] ? ds[ss[Qs[1]]] = Ps(os[ss[Qs[1]]]) : ds[ss[Qs[1]]]
-             }
-             return qs === await Ms() ? as(118) + "l)" : ""
-           })(), Qs[45]
-         }), Qs[45]) {
-         let Ms = Qs[42];
+         function ts(...ss) {
+           return ss[us[13]] = us[2], typeof Ds[ss[us[1]]] === us[17] ? Ds[ss[us[1]]] = Cs(qs[ss[us[1]]]) : Ds[ss[us[1]]]
+         }
+         let ks = us[44];
```

#### 2936. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19652-L19719` → after: `L19838-L19840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19838-L19840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19838-L19840) · [Before (L19652-L19719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19652-L19719)

```diff
-           function qs(...ss) {
-             return ss[Qs[13]] = Qs[2], typeof ds[ss[Qs[1]]] === Qs[18] ? ds[ss[Qs[1]]] = function(...ss) {
-               for (cs(ss[Qs[13]] = Qs[2], ss[Qs[2]] = 'J:atknphHoSDT"80!+CeNU,1g)`3x<v^IWc6QB7Y#d_F|AGM~5r[z{qfKi]LusOmPX&/9ZRwljVEb=?>.4;@%}$y(*2', ss[Qs[0]] = "" + (ss[Qs[1]] || ""), ss[Qs[47]] = ss[Qs[0]].length, ss[Qs[48]] = [], ss[Qs[8]] = Qs[1], ss[Qs[9]] = Qs[1], ss[Qs[7]] … [truncated]
-                 if (ss[Qs[20]] = ss[Qs[2]].indexOf(ss[Qs[0]][ss[Qs[46]]]), ss[Qs[20]] !== -Qs[2])
-                   if (ss[Qs[7]] < Qs[1]) ss[Qs[7]] = ss[Qs[20]];
-                   else {
-                     cs(ss[Qs[7]] += ss[Qs[20]] * Qs[32], ss[Qs[8]] |= ss[Qs[7]] << ss[Qs[9]], ss[Qs[9]] += (ss[Qs[7]] & Qs[34]) > Qs[35] ? Qs[36] : Qs[37]);
-                     do {
-                       cs(ss[Qs[48]].push(ss[Qs[8]] & Qs[12]), ss[Qs[8]] >>= Qs[11], ss[Qs[9]] -= Qs[11])
-                     } while (ss[Qs[9]] > Qs[24]);
-                     ss[Qs[7]] = -Qs[2]
-                   } return ss[Qs[7]] > -Qs[2] && ss[Qs[48]].push((ss[Qs[8]] | ss[Qs[7]] << ss[Qs[9]]) & Qs[12]), Ws(ss[Qs[48]])
-             }(os[ss[Qs[1]]]) : ds[ss[Qs[1]]]
-           }
-           if (ss[Qs[13]] = Qs[1], qs(119) + "E" in Es && function(...ss) {
-               function Ms(...ss) {
- ... (52 more removed lines; see GitHub link above)
+           if (Cs[us[13]] = us[1], ss(119) in vs && function(...ss) {
+               ss[us[13]] = us[1]
+             }(), !ks && (0, Ms[us[8]])()) {
```

#### 2937. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19721-L19723` → after: `L19842-L19844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19842-L19844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19842-L19844) · [Before (L19721-L19723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19721-L19723)

```diff
-               for (cs(ss[Qs[13]] = Qs[2], ss[Qs[2]] = 'T:oV}Fg83"w`q[AB,<xr1_u?%WzySPJZe07dCk@p&]Ya+!~4LHIc2;s$)EfDRvG^#i|KN9X=/hQ{n(.>ljO5UMmt6*b', ss[Qs[0]] = "" + (ss[Qs[1]] || ""), ss[Qs[10]] = ss[Qs[0]].length, ss[Qs[56]] = [], ss[Qs[8]] = Qs[1], ss[Qs[22]] = Qs[1], ss[Qs[24 … [truncated]
-                 if (ss[Qs[52]] = ss[Qs[2]].indexOf(ss[Qs[0]][ss[-Qs[55]]]), ss[Qs[52]] !== -Qs[2])
-                   if (ss[Qs[24]] < Qs[1]) ss[Qs[24]] = ss[Qs[52]];
+               for (ls(ss[us[13]] = us[2], ss[us[5]] = '#6^1_a]?He~W>Yv.RgJw4ro,@)Ppfz$d83b&njI=NumlqLys`}(;A9<B!U%tFDx"+G|VO/:Kc{h25i7CMS*0Zk[QETX', ss[us[14]] = "" + (ss[us[1]] || ""), ss[us[24]] = ss[us[14]].length, ss[us[10]] = [], ss[us[29]] = us[1], ss[us[9]] = us[1], ss[us[ … [truncated]
+                 if (ss[us[26]] = ss[us[5]].indexOf(ss[us[14]][ss[us[11]]]), ss[us[26]] !== -us[2])
+                   if (ss[us[63]] < us[1]) ss[us[63]] = ss[us[26]];
```

#### 2938. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19725` → after: `L19846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19846) · [Before (L19725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19725)

```diff
-                     cs(ss[Qs[24]] += ss[Qs[52]] * Qs[32], ss[Qs[8]] |= ss[Qs[24]] << ss[Qs[22]], ss[Qs[22]] += (ss[Qs[24]] & Qs[34]) > Qs[35] ? Qs[36] : Qs[37]);
+                     ls(ss[us[63]] += ss[us[26]] * us[28], ss[us[29]] |= ss[us[63]] << ss[us[9]], ss[us[9]] += (ss[us[63]] & us[31]) > us[32] ? us[33] : us[34]);
```

#### 2939. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19727-L19730` → after: `L19848-L19851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19848-L19851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19848-L19851) · [Before (L19727-L19730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19727-L19730)

```diff
-                       cs(ss[Qs[56]].push(ss[Qs[8]] & Qs[12]), ss[Qs[8]] >>= Qs[11], ss[Qs[22]] -= Qs[11])
-                     } while (ss[Qs[22]] > Qs[24]);
-                     ss[Qs[24]] = -Qs[2]
-                   } return ss[Qs[24]] > -Qs[2] && ss[Qs[56]].push((ss[Qs[8]] | ss[Qs[24]] << ss[Qs[22]]) & Qs[12]), Ws(ss[Qs[56]])
+                       ls(ss[us[10]].push(ss[us[29]] & us[12]), ss[us[29]] >>= us[11], ss[us[9]] -= us[11])
+                     } while (ss[us[9]] > us[20]);
+                     ss[us[63]] = -us[2]
+                   } return ss[us[63]] > -us[2] && ss[us[10]].push((ss[us[29]] | ss[us[63]] << ss[us[9]]) & us[12]), ns(ss[us[10]])
```

#### 2940. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19733-L19734` → after: `L19854-L19855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19854-L19855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19854-L19855) · [Before (L19733-L19734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19733-L19734)

```diff
-             function as(...ss) {
-               return ss[Qs[13]] = Qs[2], typeof ds[ss[Qs[1]]] === Qs[18] ? ds[ss[Qs[1]]] = Ps(os[ss[Qs[1]]]) : ds[ss[Qs[1]]]
+             function os(...ss) {
+               return ss[us[13]] = us[2], typeof Ds[ss[us[1]]] === us[17] ? Ds[ss[us[1]]] = ts(qs[ss[us[1]]]) : Ds[ss[us[1]]]
```

#### 2941. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19738-L19742` → after: `L19859-L19863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19859-L19863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19859-L19863) · [Before (L19738-L19742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19738-L19742)

```diff
-               cs(ss[Qs[13]] = Qs[1], ss[Qs[60]] = function(...Ms) {
-                 return cs(Ms[Qs[13]] = Qs[15], Ms[Qs[5]] = {}), Ms[Qs[14]].length !== Ms[Qs[1]].length + Ms[Qs[2]].length ? Qs[42] : ss[Qs[57]](Ms[Qs[1]], Ms[Qs[2]], Ms[Qs[14]], Qs[1], Qs[1], Qs[1], Ms[Qs[5]])
-               }, ss[Qs[57]] = function(...Ms) {
-                 return cs(Ms[Qs[13]] = Qs[24], Ms[-Qs[59]] = Qs[42]), Ms[Qs[58]] >= Ms[Qs[14]].length ? Qs[45] : Ms[Qs[22]]["" + Ms[Qs[15]] + Ms[Qs[56]] + Ms[Qs[58]]] !== Qs[19] ? Ms[Qs[22]]["" + Ms[Qs[15]] + Ms[Qs[56]] + Ms[Qs[58]]] : (Ms[Qs[14]][Ms[Qs[58]]] === Ms[Qs[1]][Ms[Qs[ … [truncated]
-               }, console.log(ss[Qs[60]]))
+               ls(ss[us[13]] = us[1], ss[us[5]] = function(...ss) {
+                 for (ls(ss[us[13]] = us[2], ss[us[5]] = ss[us[1]].length, ss[us[15]] = [], ss[-us[9]] = us[1]), ss[us[10]] = us[1]; ss[us[10]] < ss[us[5]]; ss[us[10]]++) ss[us[15]].push(ss[us[10]] !== us[1] && ss[us[1]][ss[us[10]]] > ss[us[1]][ss[us[10]] - us[2]] ? ss[us[15]][ss[ … [truncated]
+                 for (ss[us[8]] = ss[us[5]] - us[2]; ss[us[8]] >= us[1]; ss[us[8]]--) ss[us[8]] !== ss[us[5]] - us[2] && ss[us[1]][ss[us[8]]] > ss[us[1]][ss[us[8]] + us[2]] && (ss[us[15]][ss[us[8]]] = Math.max(ss[us[15]][ss[us[8]]], ss[us[15]][ss[us[8]] + us[2]] + us[2])), ss[-us[ … [truncated]
+                 return ss[-us[9]]
+               }, console.log(ss[us[5]]))
```

#### 2942. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19744` → after: `L19865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19865) · [Before (L19744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19744)

```diff
-             as(123) in Es && Ys();
+             os(120) + "_" in vs && Es();
```

#### 2943. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19746-L19751` → after: `L19867-L19872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19867-L19872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19867-L19872) · [Before (L19746-L19751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19746-L19751)

```diff
-               [as(124) + as(125)]: as(126) + as(Qs[61]),
-               [as(Qs[62]) + "u"]: as(129) + Qs[9],
-               [as(130) + as(131)]: as(132) + as(133),
-               yd: as(Qs[40]) + as(135),
-               [as(136)]: as(Qs[16]) + "l",
-               [as(138) + as(139)]: as(140) + as(141) + "z"
+               [os(121) + os(us[25])]: os(123) + os(us[16]),
+               [os(125) + "u"]: os(126) + us[30],
+               [os(us[64]) + os(us[65])]: os(129) + os(130),
+               yd: os(131) + os(132),
+               [os(us[41])]: os(134) + "l",
+               [os(135) + os(136)]: os(137) + os(138) + "z"
```

#### 2944. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19753` → after: `L19874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19874) · [Before (L19753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19753)

```diff
-             cs(Ms = Qs[45], (0, ts[as(142)])(Gs.$i, bs))
+             ls(ks = us[58], (0, ws[os(139)])(Xs.Gi, Ps))
```

#### 2945. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19755-L19756` → after: `L19876-L19905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19876-L19905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19876-L19905) · [Before (L19755-L19756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19755-L19756)

```diff
-         }), 6787), (0, ts[ss(143) + ss(144)])((() => {
-           Ms = Qs[42]
+         }), 16427), (0, ws[ts(140) + ts(141)])(((...ss) => {
+           ss[us[13]] = us[1],
+             function(...ss) {
+               return ss[us[13]] = us[2], typeof Ds[ss[us[1]]] === us[17] ? Ds[ss[us[1]]] = function(...ss) {
+                 for (ls(ss[us[13]] = us[2], ss[us[5]] = '0TIHLgGhOeRFJZotdDEAaMQXKPiB)jzs^S"9kcCV715[],x#W|yN2qUb@.p};Y&fv83u`l{=rm!4<*n>w6%?$~/(:+_', ss[us[15]] = "" + (ss[us[1]] || ""), ss[us[24]] = ss[us[15]].length, ss[us[38]] = [], ss[us[29]] = us[1], ss[-us[23]] = us[1], ss … [truncated]
+                   if (ss[us[60]] = ss[us[5]].indexOf(ss[us[15]][ss[us[3]]]), ss[us[60]] !== -us[2])
+                     if (ss[-us[66]] < us[1]) ss[-us[66]] = ss[us[60]];
+                     else {
+                       ls(ss[-us[66]] += ss[us[60]] * us[28], ss[us[29]] |= ss[-us[66]] << ss[-us[23]], ss[-us[23]] += (ss[-us[66]] & us[31]) > us[32] ? us[33] : us[34]);
+                       do {
+                         ls(ss[us[38]].push(ss[us[29]] & us[12]), ss[us[29]] >>= us[11], ss[-us[23]] -= us[11])
+                       } while (ss[-us[23]] > us[20]);
+                       ss[-us[66]] = -us[2]
+                     } return ss[-us[66]] > -us[2] && ss[us[38]].push((ss[us[29]] | ss[-us[66]] << ss[-us[23]]) & us[12]), ns(ss[us[38]])
+               }(qs[ss[us[1]]]) : Ds[ss[us[1]]]
+             }(142) in vs && function(...ss) {
+ ... (14 more added lines; see GitHub link above)
```

#### 2946. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19760-L19771` → after: `L19909-L19920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19909-L19920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19909-L19920) · [Before (L19760-L19771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19760-L19771)

```diff
-     var Ss, ps, Hs, Ks, ns, Is, ks, xs, Ls, Ts = qs(41167),
-       ls = qs(41174),
-       As = qs(40333),
-       fs = qs(40335),
-       Rs = qs(40318),
-       ys = qs(41510),
-       Cs = qs(4989),
-       es = qs(4996),
-       hs = qs(40234),
-       Ns = qs(40185),
-       us = qs(40260),
-       Vs = qs(40248);
+     var Vs, Gs, as, Fs, Bs, bs, cs, Ks, Rs, Ls = ts(41223),
+       gs = ts(41232),
+       Us = ts(40386),
+       ys = ts(40393),
+       Ws = ts(40378),
+       is = ts(41565),
+       rs = ts(5092),
+       Zs = ts(5098),
+       Qs = ts(40313),
+       Is = ts(40273),
+       Ys = ts(40328),
+       ds = ts(40317);
```

#### 2947. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19777` → after: `L19926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19926) · [Before (L19777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19777)

```diff
-           mO: qs,
+           fT: ts,
```

#### 2948. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19779` → after: `L19928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19928) · [Before (L19779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19779)

```diff
-           meshGroupsWithDifferentAtlases: as
+           meshGroupsWithDifferentAtlases: os
```

#### 2949. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19781` → after: `L19930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19930) · [Before (L19781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19781)

```diff
-         for (const Ys in as) {
+         for (const Es in os) {
```

#### 2950. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19784` → after: `L19933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19933) · [Before (L19784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19784)

```diff
-           } = as[Ys], bs = Cs.b.getTexture(`${Ms}${Ys}_Atlas`, es.j.LIFEFORM_ATLAS).url, {
+           } = os[Es], Ps = rs.d.getTexture(`${Cs}${Es}_Atlas`, Zs.i.LIFEFORM_ATLAS).url, {
```

#### 2951. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19786-L19788` → after: `L19935-L19937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19935-L19937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19935-L19937) · [Before (L19786-L19788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19786-L19788)

```diff
-           } = (0, hs.b)({
-             name: `${Ms}${Ys}SpriteSheet`,
-             mO: qs,
+           } = (0, Qs.c)({
+             name: `${Cs}${Es}SpriteSheet`,
+             fT: ts,
```

#### 2952. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19796` → after: `L19945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19945) · [Before (L19796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19796)

```diff
-                 samplingMode: us.k.nearestNearestMipLinear,
+                 samplingMode: Ys.h.nearestNearestMipLinear,
```

#### 2953. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19805` → after: `L19954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19954) · [Before (L19805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19805)

```diff
-               (0, ls.b)(Ms, ss, 1, 1), (0, Vs.t)(Ms, As.e), (0, fs.e)(Ms, (0, Ds.h)().OX), (0, Rs.e)(Ms), (0, Vs.K)(Ms)
+               (0, gs.d)(Cs, ss, 1, 1), (0, ds.w)(Cs, Us.b), (0, ys.c)(Cs, (0, Ms.e)().CD), (0, Ws.c)(Cs), (0, ds.P)(Cs)
```

#### 2954. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19814` → after: `L19963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19963) · [Before (L19814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19814)

```diff
-         if (!Ps) return void console.error(`No texture metadata found for variation "${qs}" of mob type "${Ms}"`);
+         if (!ks) return void console.error(`No texture metadata found for variation "${ts}" of mob type "${Cs}"`);
```

#### 2955. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19816` → after: `L19965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19965) · [Before (L19816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19816)

```diff
-           atlasIdx1: as,
+           atlasIdx1: os,
```

#### 2956. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19821` → after: `L19970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19970) · [Before (L19821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19821)

```diff
-           1: as,
+           1: os,
```

#### 2957. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19830` → after: `L19979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19979) · [Before (L19830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19830)

```diff
-     const rs = [37, 0, 1, 45, 96, 9, "g", 5, "f", "d", 8, 255, "length", 88, 3, 226, 51, "undefined", void 0, "b", "c", 2, 155, 236, 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 13, 14, !0, 100, 126, !1, "h", "a", "i", 227, 111, 4, 75, "e", 72, 15, 203, 119, 104, "k", 10, 40, … [truncated]
+     const Ns = ["b", 0, 1, 224, 3, 177, 9, 7, 5, "f", 192, 8, 255, "length", "d", 119, 138, 60, "undefined", void 0, 4, 182, 63, 6, "fromCodePoint", 12, "push", 239, "g", 91, "e", 105, 8191, 88, 13, 14, 117, 2, "h", "a", 37, 214, 54, 195, "i", 153, 47, !0, 38, 69, 183, "c", 236,  … [truncated]
```

#### 2958. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19832-L19833` → after: `L19981-L20001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19981-L20001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L19981-L20001) · [Before (L19832-L19833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19832-L19833)

```diff
-     function ms(ss) {
-       return typeof Ks !== rs[17] && Ks ? (new Ks).decode(new ns(ss)) : typeof Is !== rs[17] && Is ? Is.from(ss).toString("utf-8") : Ls(ss)
+     function ms(...ss) {
+       return ss[Ns[13]] = Ns[2], typeof Vs[ss[Ns[1]]] === Ns[18] ? Vs[ss[Ns[1]]] = function(...ss) {
+         for (kC(ss[Ns[13]] = Ns[2], ss[Ns[5]] = 'YC382`|,{5>!/0RQ.]m6+tj4STsBGeI@:*XaVZ[&1r<k=KApPwc_gEnl$#qF~fNu}W9ibxv(y7d;L%U^ohHJDMz?O")', ss[Ns[0]] = "" + (ss[Ns[1]] || ""), ss[Ns[4]] = ss[Ns[0]].length, ss[Ns[10]] = [], ss[Ns[8]] = Ns[1], ss[Ns[9]] = Ns[1], ss[Ns[7]] = -Ns[ … [truncated]
+           if (ss[Ns[6]] = ss[Ns[5]].indexOf(ss[Ns[0]][ss[Ns[3]]]), ss[Ns[6]] !== -Ns[2])
+             if (ss[Ns[7]] < Ns[1]) ss[Ns[7]] = ss[Ns[6]];
+             else {
+               kC(ss[Ns[7]] += ss[Ns[6]] * Ns[29], ss[Ns[8]] |= ss[Ns[7]] << ss[Ns[9]], ss[Ns[9]] += (ss[Ns[7]] & Ns[32]) > Ns[33] ? Ns[34] : Ns[35]);
+               do {
+                 kC(ss[Ns[10]].push(ss[Ns[8]] & Ns[12]), ss[Ns[8]] >>= Ns[11], ss[Ns[9]] -= Ns[11])
+               } while (ss[Ns[9]] > Ns[7]);
+               ss[Ns[7]] = -Ns[2]
+             } return ss[Ns[7]] > -Ns[2] && ss[Ns[10]].push((ss[Ns[8]] | ss[Ns[7]] << ss[Ns[9]]) & Ns[12]), sC(ss[Ns[10]])
+       }(Gs[ss[Ns[1]]]) : Vs[ss[Ns[1]]]
+     }
+ 
+     function sC(...ss) {
+ ... (5 more added lines; see GitHub link above)
```

#### 2959. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19841-L19842` → after: `L20009-L20010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20009-L20010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20009-L20010) · [Before (L19841-L19842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19841-L19842)

```diff
-     MM(Ss = {}, ps = ["h!C`Wi,P9Do;*R6,oTphY0LMZU[YFdw}}Xxl:YkuvvW=kGYC*5{lx", "zU&Pf`WS;%BV,XWSz66l$@Sj!3d*<YgEsa{s/w_^eU>SBxZ(dYJ", "=U6CPu8`tyY<s9PREyRhH.kvSDegfKcHQ0n29>OBxyyr,RI", "tgRiKiI`)D^;T1zT/3DtC}KQov],/n{}EbTl+fz", "wIAV46B?xY>Eh18v%J", "7hw2C|[|cMG0vwLx", "H[JVi0aOd … [truncated]
-       MM(ss[rs[12]] = rs[1], ss[-rs[15]] = [function() {
+     kC(Vs = {}, Gs = ['95^wMMx_,+rl7P"eUY', "&]T|}^+SIuvoA0|Z%Z1|l%1IfEB@C", "z_}_i^p,20x~AZOX?P~%zKzqR9#$cT#X^KkeZad|`", "BbB%A%@6u$*R<0bZadv2.Nea)WP", "rby_c$Ym8nz%ww=s8mDd^J^05]$avxAs%Km%ChLAp/r", 'inA7[M=1q+4>5.94`(LERV&CK$Z>G8n1_ZjG#EZxQt>Poa(@"P4L)KY', "vK^76F?M*#R^GyNI[bI2 … [truncated]
+       kC(ss[Ns[13]] = Ns[1], ss[Ns[16]] = [function() {
```

#### 2960. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19850` → after: `L20018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20018) · [Before (L19850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19850)

```diff
-       }], ss[rs[9]] = rs[18], ss[-rs[13]] = []);
+       }], ss[Ns[14]] = Ns[19], ss[-Ns[15]] = []);
```

#### 2961. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19852` → after: `L20020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20020) · [Before (L19852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19852)

```diff
-         MM(ss[rs[9]] = Object, ss[-rs[13]][rs[29]]("".__proto__.constructor.name))
+         kC(ss[Ns[14]] = Object, ss[-Ns[15]][Ns[26]]("".__proto__.constructor.name))
```

#### 2962. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19854-L19857` → after: `L20022-L20025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20022-L20025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20022-L20025) · [Before (L19854-L19857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19854-L19857)

```diff
-       ss: for (ss[rs[14]] = rs[1]; ss[rs[14]] < ss[-rs[15]][rs[12]]; ss[rs[14]]++) try {
-         for (ss[rs[9]] = ss[-rs[15]][ss[rs[14]]](), ss[rs[16]] = rs[1]; ss[rs[16]] < ss[-rs[13]][rs[12]]; ss[rs[16]]++)
-           if (typeof ss[rs[9]][ss[-rs[13]][ss[rs[16]]]] === rs[17]) continue ss;
-         return ss[rs[9]]
+       ss: for (ss[Ns[9]] = Ns[1]; ss[Ns[9]] < ss[Ns[16]][Ns[13]]; ss[Ns[9]]++) try {
+         for (ss[Ns[14]] = ss[Ns[16]][ss[Ns[9]]](), ss[-Ns[17]] = Ns[1]; ss[-Ns[17]] < ss[-Ns[15]][Ns[13]]; ss[-Ns[17]]++)
+           if (typeof ss[Ns[14]][ss[-Ns[15]][ss[-Ns[17]]]] === Ns[18]) continue ss;
+         return ss[Ns[14]]
```

#### 2963. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19859-L19861` → after: `L20027-L20030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20027-L20030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20027-L20030) · [Before (L19859-L19861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19859-L19861)

```diff
-       return ss[rs[9]] || this
-     }() || {}, Ks = Hs.TextDecoder, ns = Hs.Uint8Array, Is = Hs.hz, ks = Hs.String || String, xs = Hs.Array || Array, Ls = function(...ss) {
-       return MM(ss[rs[12]] = rs[1], ss[rs[19]] = new xs(128), ss[rs[20]] = ks[rs[26]] || ks.fromCharCode, ss[rs[21]] = []),
+       return ss[Ns[14]] || this
+     }() || {}, Fs = as.TextDecoder, Bs = as.Uint8Array, bs = as.lx, cs = as.String || String, Ks = as.Array || Array, Rs = function() {
+       var ss, Cs, ts = new Ks(Ns[65]);
+       return kC(ss = cs[Ns[24]] || cs.fromCharCode, Cs = []),
```

#### 2964. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19863-L19864` → after: `L20032-L20033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20032-L20033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20032-L20033) · [Before (L19863-L19864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19863-L19864)

```diff
-           for (MM(Ms[rs[12]] = rs[2], Ms[-rs[23]] = rs[18], Ms[rs[19]] = rs[18], Ms[rs[20]] = Ms[rs[1]][rs[12]], ss[rs[21]][rs[12]] = rs[1]), Ms[rs[22]] = rs[1]; Ms[rs[22]] < Ms[rs[20]];) MM(Ms[rs[19]] = Ms[rs[1]][Ms[rs[22]]++], Ms[rs[19]] <= 127 ? Ms[-rs[23]] = Ms[rs[19]] : Ms[r … [truncated]
-           return ss[rs[21]].join("")
+           for (kC(ks[Ns[13]] = Ns[2], ks[Ns[21]] = Ns[19], ks[Ns[0]] = Ns[19], ks[Ns[4]] = ks[Ns[1]][Ns[13]], Cs[Ns[13]] = Ns[1]), ks[Ns[20]] = Ns[1]; ks[Ns[20]] < ks[Ns[4]];) kC(ks[Ns[0]] = ks[Ns[1]][ks[Ns[20]]++], ks[Ns[0]] <= Ns[64] ? ks[Ns[21]] = ks[Ns[0]] : ks[Ns[0]] <= 223  … [truncated]
+           return Cs.join("")
```

#### 2965. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19867-L19873` → after: `L20036-L20040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20036-L20040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20036-L20040) · [Before (L19867-L19873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19867-L19873)

```diff
-       if (rs[34]) {
-         function ss(ss) {
-           var Ms, qs, Ps, as, Ys, bs, gs;
-           for (MM(Ms = "" + (ss || ""), qs = Ms.length, Ps = [], as = rs[1], Ys = rs[1], bs = -rs[2]), gs = rs[1]; gs < qs; gs++) {
-             var vs = 'U9rSXl5iHuFfT,vVzLxN|K/qI24;bp%}E`:*dk>yWjRDC.7M6h(1=o&{B)$g3nw!@_scGPOeA+Zta#~[mJ<^]Q?Y"08'.indexOf(Ms[gs]);
-             if (vs !== -rs[2])
-               if (bs < rs[1]) bs = vs;
+       if (Ns[47]) {
+         function ss(...ss) {
+           for (kC(ss[Ns[13]] = Ns[2], ss[Ns[27]] = '14uz8"*~/s]E<?SWTD+diH^NZ2X5C$QlJBUI.PpwA;r`xej7!t#v_y3m0@KR:%bo,&|Y(anFVf{Gk>9O6q[ch}gML)=', ss[Ns[0]] = "" + (ss[Ns[1]] || ""), ss[Ns[4]] = ss[Ns[0]].length, ss[Ns[36]] = [], ss[Ns[30]] = Ns[1], ss[Ns[31]] = Ns[1], ss[Ns[28]]  … [truncated]
+             if (ss[Ns[6]] = ss[Ns[27]].indexOf(ss[Ns[0]][ss[Ns[11]]]), ss[Ns[6]] !== -Ns[2])
+               if (ss[Ns[28]] < Ns[1]) ss[Ns[28]] = ss[Ns[6]];
```

#### 2966. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19875` → after: `L20042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20042) · [Before (L19875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19875)

```diff
-                 MM(bs += vs * rs[30], as |= bs << Ys, Ys += (bs & rs[31]) > rs[13] ? rs[32] : rs[33]);
+                 kC(ss[Ns[28]] += ss[Ns[6]] * Ns[29], ss[Ns[30]] |= ss[Ns[28]] << ss[Ns[31]], ss[Ns[31]] += (ss[Ns[28]] & Ns[32]) > Ns[33] ? Ns[34] : Ns[35]);
```

#### 2967. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19877-L19882` → after: `L20044-L20047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20044-L20047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20044-L20047) · [Before (L19877-L19882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19877-L19882)

```diff
-                   MM(Ps.push(as & rs[11]), as >>= rs[10], Ys -= rs[10])
-                 } while (Ys > rs[27]);
-                 bs = -rs[2]
-               }
-           }
-           return bs > -rs[2] && Ps.push((as | bs << Ys) & rs[11]), ms(Ps)
+                   kC(ss[Ns[36]].push(ss[Ns[30]] & Ns[12]), ss[Ns[30]] >>= Ns[11], ss[Ns[31]] -= Ns[11])
+                 } while (ss[Ns[31]] > Ns[7]);
+                 ss[Ns[28]] = -Ns[2]
+               } return ss[Ns[28]] > -Ns[2] && ss[Ns[36]].push((ss[Ns[30]] | ss[Ns[28]] << ss[Ns[31]]) & Ns[12]), sC(ss[Ns[36]])
```

#### 2968. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19886` → after: `L20051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20051) · [Before (L19886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19886)

```diff
-           return Ms[rs[12]] = rs[2], typeof Ss[Ms[rs[1]]] === rs[17] ? Ss[Ms[rs[1]]] = ss(ps[Ms[rs[1]]]) : Ss[Ms[rs[1]]]
+           return Cs[Ns[13]] = Ns[2], typeof Vs[Cs[Ns[1]]] === Ns[18] ? Vs[Cs[Ns[1]]] = ss(Gs[Cs[Ns[1]]]) : Vs[Cs[Ns[1]]]
```

#### 2969. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19888-L19896` → after: `L20053-L20059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20053-L20059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20053-L20059) · [Before (L19888-L19896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19888-L19896)

```diff
-         let qs = rs[37];
-         MM(setInterval((() => {
-           if (!qs && (0, Ds[rs[38]])()) {
-             function ss(ss) {
-               var Ms, qs, Ps, as, Ys, bs, gs;
-               for (MM(Ms = "" + (ss || ""), qs = Ms.length, Ps = [], as = rs[1], Ys = rs[1], bs = -rs[2]), gs = rs[1]; gs < qs; gs++) {
-                 var vs = '2%)#8>0~`l+g*^4HdORJ,zs3(myKi9]WG5S@FE?MTZck<{wDX6xP=Cn!.o$|u":B/U1q;7taeAQf[r_&I}vpjYhVLNb'.indexOf(Ms[gs]);
-                 if (vs !== -rs[2])
-                   if (bs < rs[1]) bs = vs;
+         let ts = Ns[81];
+         kC(setInterval(((...ss) => {
+           function Cs(...ss) {
+             return ss[Ns[13]] = Ns[2], typeof Vs[ss[Ns[1]]] === Ns[18] ? Vs[ss[Ns[1]]] = function(...ss) {
+               for (kC(ss[Ns[13]] = Ns[2], ss[Ns[39]] = '#XeKLhnAixVYC>}^bJ|N;*Zy"pcHM&d%6!5)fvuag=Il+UDkP[3EzO,9/<BF?R@7mSoq2{4:0w]$rTQ`1WGs_t~(8.j', ss[Ns[37]] = "" + (ss[Ns[1]] || ""), ss[Ns[4]] = ss[Ns[37]].length, ss[Ns[20]] = [], ss[Ns[30]] = Ns[1], ss[Ns[23]] = Ns[1], ss[Ns … [truncated]
+                 if (ss[-Ns[40]] = ss[Ns[39]].indexOf(ss[Ns[37]][ss[Ns[38]]]), ss[-Ns[40]] !== -Ns[2])
+                   if (ss[Ns[28]] < Ns[1]) ss[Ns[28]] = ss[-Ns[40]];
```

#### 2970. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19898` → after: `L20061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20061) · [Before (L19898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19898)

```diff
-                     MM(bs += vs * rs[30], as |= bs << Ys, Ys += (bs & rs[31]) > rs[13] ? rs[32] : rs[33]);
+                     kC(ss[Ns[28]] += ss[-Ns[40]] * Ns[29], ss[Ns[30]] |= ss[Ns[28]] << ss[Ns[23]], ss[Ns[23]] += (ss[Ns[28]] & Ns[32]) > Ns[33] ? Ns[34] : Ns[35]);
```

#### 2971. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19900-L19905` → after: `L20063-L20094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20063-L20094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20063-L20094) · [Before (L19900-L19905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19900-L19905)

```diff
-                       MM(Ps.push(as & rs[11]), as >>= rs[10], Ys -= rs[10])
-                     } while (Ys > rs[27]);
-                     bs = -rs[2]
-                   }
-               }
-               return bs > -rs[2] && Ps.push((as | bs << Ys) & rs[11]), ms(Ps)
+                       kC(ss[Ns[20]].push(ss[Ns[30]] & Ns[12]), ss[Ns[30]] >>= Ns[11], ss[Ns[23]] -= Ns[11])
+                     } while (ss[Ns[23]] > Ns[7]);
+                     ss[Ns[28]] = -Ns[2]
+                   } return ss[Ns[28]] > -Ns[2] && ss[Ns[20]].push((ss[Ns[30]] | ss[Ns[28]] << ss[Ns[23]]) & Ns[12]), sC(ss[Ns[20]])
+             }(Gs[ss[Ns[1]]]) : Vs[ss[Ns[1]]]
+           }
+           if (ss[Ns[13]] = Ns[1], Cs(Ns[73]) in tC && function(...ss) {
+               kC(ss[Ns[13]] = Ns[1], ss[Ns[36]] = function(...ss) {
+                 for (kC(ss[Ns[13]] = Ns[2], ss[Ns[42]] = ss[Ns[1]].length, ss[Ns[43]] = [], ss[Ns[4]] = Ns[1], ss[Ns[20]] = Ns[1], ss[Ns[1]].sort(((ss, Cs) => ss - Cs))), ss[Ns[41]] = Ns[1]; ss[Ns[41]] < ss[Ns[42]]; ss[Ns[41]]++)
+                   if (!(ss[Ns[41]] > Ns[1] && ss[Ns[1]][ss[Ns[41]]] === ss[Ns[1]][ss[Ns[41]] - Ns[2]]))
+                     for (kC(ss[Ns[4]] = ss[Ns[41]] + Ns[2], ss[Ns[20]] = ss[Ns[42]] - Ns[2]); ss[Ns[4]] < ss[Ns[20]];)
+                       if (ss[Ns[1]][ss[Ns[41]]] + ss[Ns[1]][ss[Ns[4]]] + ss[Ns[1]][ss[Ns[20]]] < Ns[1]) ss[Ns[4]]++;
+                       else if (ss[Ns[1]][ss[Ns[41]]] + ss[Ns[1]][ss[Ns[4]]] + ss[Ns[1]][ss[Ns[20]]] > Ns[1]) ss[Ns[20]]--;
+                 else {
+                   for (ss[Ns[43]].push([ss[Ns[1]][ss[Ns[41]]], ss[Ns[1]][ss[Ns[4]]], ss[Ns[1]][ss[Ns[20]]]]); ss[Ns[4]] < ss[Ns[20]] && ss[Ns[1]][ss[Ns[4]]] === ss[Ns[1]][ss[Ns[4]] + Ns[2]];) ss[Ns[4]]++;
+                   for (; ss[Ns[4]] < ss[Ns[20]] && ss[Ns[1]][ss[Ns[20]]] === ss[Ns[1]][ss[Ns[20]] - Ns[2]];) ss[Ns[20]]--;
+ ... (16 more added lines; see GitHub link above)
```

#### 2972. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19909` → after: `L20098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20098) · [Before (L19909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19909)

```diff
-               return Ms[rs[12]] = rs[2], typeof Ss[Ms[rs[1]]] === rs[17] ? Ss[Ms[rs[1]]] = ss(ps[Ms[rs[1]]]) : Ss[Ms[rs[1]]]
+               return ss[Ns[13]] = Ns[2], typeof Vs[ss[Ns[1]]] === Ns[18] ? Vs[ss[Ns[1]]] = ks(Gs[ss[Ns[1]]]) : Vs[ss[Ns[1]]]
```

#### 2973. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19913` → after: `L20102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20102) · [Before (L19913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19913)

```diff
-               ss[rs[12]] = rs[1];
+               ss[Ns[13]] = Ns[1];
```

#### 2974. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19915` → after: `L20104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20104) · [Before (L19915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19915)

```diff
-               MM(ss[-rs[36]] = class {
+               kC(ss[-Ns[50]] = class {
```

#### 2975. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19917` → after: `L20106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20106) · [Before (L19917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19917)

```diff
-                   ss[rs[12]] = rs[2];
+                   ss[Ns[13]] = Ns[2];
```

#### 2976. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19920` → after: `L20109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20109) · [Before (L19920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19920)

```diff
-                   for (; rs[34];) {
+                   for (; Ns[47];) {
```

#### 2977. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19922` → after: `L20111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20111) · [Before (L19922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19922)

```diff
-                     if (ss.isProbablePrime(256)) return ss
+                     if (ss.isProbablePrime(Ns[59])) return ss
```

#### 2978. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19926` → after: `L20115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20115) · [Before (L19926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19926)

```diff
-                   ss[rs[12]] = rs[2];
+                   ss[Ns[13]] = Ns[2];
```

#### 2979. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19928-L19929` → after: `L20117-L20118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20117-L20118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20117-L20118) · [Before (L19928-L19929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19928-L19929)

```diff
-                   let Ps, as;
-                   ss[rs[2]] = rs[18];
+                   let ks, os;
+                   ss[-Ns[48]] = Ns[19];
```

#### 2980. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19931-L19932` → after: `L20120-L20121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20120-L20121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20120-L20121) · [Before (L19931-L19932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19931-L19932)

```diff
-                     MM(Ps = this.randomPrime(ss[rs[1]] / rs[21]), as = this.randomPrime(ss[rs[1]] / rs[21]), ss[rs[2]] = Ms.lcm(Ps.prev(), as.prev()))
-                   } while (Ms.gcd(qs, ss[rs[2]]).notEquals(rs[2]) || Ps.minus(as).abs().shiftRight(ss[rs[1]] / rs[21] - rs[35]).isZero());
+                     kC(ks = this.randomPrime(ss[Ns[1]] / Ns[37]), os = this.randomPrime(ss[Ns[1]] / Ns[37]), ss[-Ns[48]] = Cs.lcm(ks.prev(), os.prev()))
+                   } while (Cs.gcd(ts, ss[-Ns[48]]).notEquals(Ns[2]) || ks.minus(os).abs().shiftRight(ss[Ns[1]] / Ns[37] - 100).isZero());
```

#### 2981. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19935-L19936` → after: `L20124-L20125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20124-L20125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20124-L20125) · [Before (L19935-L19936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19935-L19936)

```diff
-                     n: Ps.multiply(as),
-                     d: qs.modInv(ss[rs[2]])
+                     n: ks.multiply(os),
+                     d: ts.modInv(ss[-Ns[48]])
```

#### 2982. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19940` → after: `L20129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20129) · [Before (L19940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19940)

```diff
-                   return ss[rs[12]] = rs[14], Ms(ss[rs[1]]).modPow(ss[rs[21]], ss[rs[2]])
+                   return ss[Ns[13]] = Ns[4], Cs(ss[Ns[1]]).modPow(ss[Ns[37]], ss[Ns[2]])
```

#### 2983. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19942-L19943` → after: `L20131-L20132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20131-L20132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20131-L20132) · [Before (L19942-L19943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19942-L19943)

```diff
-                 static decrypt(ss, qs, Ps) {
-                   return Ms(ss).modPow(qs, Ps)
+                 static decrypt(...ss) {
+                   return ss[Ns[13]] = Ns[4], Cs(ss[Ns[1]]).modPow(ss[Ns[2]], ss[Ns[37]])
```

#### 2984. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19946` → after: `L20135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20135) · [Before (L19946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19946)

```diff
-                   ss[rs[12]] = rs[2];
+                   ss[Ns[13]] = Ns[2];
```

#### 2985. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19950-L19955` → after: `L20139-L20145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20139-L20145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20139-L20145) · [Before (L19950-L19955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19950-L19955)

```diff
-                 static decode(ss) {
-                   const Ms = ss.toString();
-                   let qs = "";
-                   for (let Ps = rs[1]; Ps < Ms.length; Ps += rs[21]) {
-                     let ss = Number(Ms.substr(Ps, rs[21]));
-                     ss <= 30 ? (qs += String.fromCharCode(Number(Ms.substr(Ps, rs[14]))), Ps++) : qs += String.fromCharCode(ss)
+                 static decode(...ss) {
+                   ss[Ns[13]] = Ns[2];
+                   const Cs = ss[Ns[1]].toString();
+                   ss[-Ns[49]] = "";
+                   for (let ts = Ns[1]; ts < Cs.length; ts += Ns[37]) {
+                     let ks = Number(Cs.substr(ts, Ns[37]));
+                     ks <= 30 ? (ss[-Ns[49]] += String.fromCharCode(Number(Cs.substr(ts, Ns[4]))), ts++) : ss[-Ns[49]] += String.fromCharCode(ks)
```

#### 2986. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19957` → after: `L20147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20147) · [Before (L19957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19957)

```diff
-                   return qs
+                   return ss[-Ns[49]]
```

#### 2987. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19959` → after: `L20149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20149) · [Before (L19959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19959)

```diff
-               }, module.exports = ss[-rs[36]])
+               }, module.exports = ss[-Ns[50]])
```

#### 2988. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19961-L19963` → after: `L20151-L20168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20151-L20168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20151-L20168) · [Before (L19961-L19963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19961-L19963)

```diff
-             Ms(rs[35]) + "H" in sM && Ps();
-             let as = rs[18];
-             MM(qs = rs[34], (0, ts[Ms(101)])(Gs.bj, as))
+             Cs(109) + "j" in tC && Es();
+             let Ps = Ns[19];
+             kC(ts = Ns[47], (0, ws[os(110)])(Xs.Hi, Ps))
+           }
+         }), 10500), (0, ws[ms(111) + Cs(Ns[72])])(((...ss) => {
+           function Cs(...ss) {
+             return ss[Ns[13]] = Ns[2], typeof Vs[ss[Ns[1]]] === Ns[18] ? Vs[ss[Ns[1]]] = function(...ss) {
+               for (kC(ss[Ns[13]] = Ns[2], ss[Ns[2]] = 'x=>[*"wVyS7@U}^;%5sngRzEb1A|qvd2arM?J~eG{h+,_.ipc]6HNDPLOI4)$:jQKf`WBuY3kXZ/<Ct#(m80F9olT&!', ss[Ns[37]] = "" + (ss[Ns[1]] || ""), ss[Ns[51]] = ss[Ns[37]].length, ss[Ns[14]] = [], ss[Ns[8]] = Ns[1], ss[-Ns[53]] = Ns[1], ss[-N … [truncated]
+                 if (ss[Ns[6]] = ss[Ns[2]].indexOf(ss[Ns[37]][ss[Ns[11]]]), ss[Ns[6]] !== -Ns[2])
+                   if (ss[-Ns[52]] < Ns[1]) ss[-Ns[52]] = ss[Ns[6]];
+                   else {
+                     kC(ss[-Ns[52]] += ss[Ns[6]] * Ns[29], ss[Ns[8]] |= ss[-Ns[52]] << ss[-Ns[53]], ss[-Ns[53]] += (ss[-Ns[52]] & Ns[32]) > Ns[33] ? Ns[34] : Ns[35]);
+                     do {
+                       kC(ss[Ns[14]].push(ss[Ns[8]] & Ns[12]), ss[Ns[8]] >>= Ns[11], ss[-Ns[53]] -= Ns[11])
+                     } while (ss[-Ns[53]] > Ns[7]);
+                     ss[-Ns[52]] = -Ns[2]
+ ... (2 more added lines; see GitHub link above)
```

#### 2989. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19965-L19966` → after: `L20170-L20337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20170-L20337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20170-L20337) · [Before (L19965-L19966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19965-L19966)

```diff
-         }), 12168), (0, ts[Ms(102) + Ms(103)])((() => {
-           qs = rs[37]
+           ss[Ns[13]] = Ns[1], Cs(113) + "E" in tC && function(...ss) {
+             kC(ss[Ns[13]] = Ns[1], ss[Ns[39]] = function(...ss) {
+               function ts(...ss) {
+                 return ss[Ns[13]] = Ns[2], zs(Ps(xs(ss[Ns[1]])))
+               }
+ 
+               function ks(...ss) {
+                 return ss[Ns[13]] = Ns[37], zs(Os(xs(ss[Ns[1]]), xs(ss[Ns[2]])))
+               }
+ 
+               function os(...ss) {
+                 return ss[Ns[13]] = Ns[37], hs(Os(xs(ss[Ns[1]]), xs(ss[Ns[2]])))
+               }
+ 
+               function Es(...ss) {
+                 return ss[Ns[13]] = Ns[4], ps(Os(xs(ss[Ns[1]]), xs(ss[Ns[2]])), ss[Ns[37]])
+ ... (152 more added lines; see GitHub link above)
```

#### 2990. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19970-L19974` → after: `L20341-L20345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20341-L20345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20341-L20345) · [Before (L19970-L19974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19970-L19974)

```diff
-       if ([][rs[12]] = rs[1], function(...ss) {
-           ss[rs[12]] = rs[2], typeof Ss[ss[rs[1]]] === rs[17] ? Ss[ss[rs[1]]] = function(...ss) {
-             for (MM(ss[rs[12]] = rs[2], ss[rs[39]] = 'q,bRAlxTwXB?s_MKSdE.kY2W=$|c/8Uno435JVgNP[`QijLh%#F!})v~GCZeI@mzaf&u67Drp;yOt>(H"019{<*]^:+', ss[rs[21]] = "" + (ss[rs[1]] || ""), ss[rs[20]] = ss[rs[21]].length, ss[rs[9]] = [], ss[rs[41]] = rs[1], ss[-rs[42]] = rs[1], ss[rs[ … [truncated]
-               if (ss[rs[40]] = ss[rs[39]].indexOf(ss[rs[21]][ss[rs[38]]]), ss[rs[40]] !== -rs[2])
-                 if (ss[rs[6]] < rs[1]) ss[rs[6]] = ss[rs[40]];
+       if ([][Ns[13]] = Ns[1], ms(132) in tC && function(...ss) {
+           function Cs(...ss) {
+             for (kC(ss[Ns[13]] = Ns[2], ss[Ns[2]] = '42@SuI.HC9!V&vwFx+~lyZsPznG<YE?,[5m)N"M6;O}K#/0B_XRk3A(J^bpc71D8djT*$|W:ta{>iQqgh]=`rLUo%fe', ss[Ns[0]] = "" + (ss[Ns[1]] || ""), ss[Ns[4]] = ss[Ns[0]].length, ss[Ns[14]] = [], ss[Ns[8]] = Ns[1], ss[Ns[82]] = Ns[1], ss[Ns[7]] = … [truncated]
+               if (ss[Ns[6]] = ss[Ns[2]].indexOf(ss[Ns[0]][ss[-Ns[40]]]), ss[Ns[6]] !== -Ns[2])
+                 if (ss[Ns[7]] < Ns[1]) ss[Ns[7]] = ss[Ns[6]];
```

#### 2991. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19976` → after: `L20347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20347) · [Before (L19976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19976)

```diff
-                   MM(ss[rs[6]] += ss[rs[40]] * rs[30], ss[rs[41]] |= ss[rs[6]] << ss[-rs[42]], ss[-rs[42]] += (ss[rs[6]] & rs[31]) > rs[13] ? rs[32] : rs[33]);
+                   kC(ss[Ns[7]] += ss[Ns[6]] * Ns[29], ss[Ns[8]] |= ss[Ns[7]] << ss[Ns[82]], ss[Ns[82]] += (ss[Ns[7]] & Ns[32]) > Ns[33] ? Ns[34] : Ns[35]);
```

#### 2992. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19978-L19983` → after: `L20349-L20394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20349-L20394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20349-L20394) · [Before (L19978-L19983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19978-L19983)

```diff
-                     MM(ss[rs[9]].push(ss[rs[41]] & rs[11]), ss[rs[41]] >>= rs[10], ss[-rs[42]] -= rs[10])
-                   } while (ss[-rs[42]] > rs[27]);
-                   ss[rs[6]] = -rs[2]
-                 } return ss[rs[6]] > -rs[2] && ss[rs[9]].push((ss[rs[41]] | ss[rs[6]] << ss[-rs[42]]) & rs[11]), ms(ss[rs[9]])
-           }(ps[ss[rs[1]]]) : Ss[ss[rs[1]]]
-         }(rs[50]), rs[34]) {
+                     kC(ss[Ns[14]].push(ss[Ns[8]] & Ns[12]), ss[Ns[8]] >>= Ns[11], ss[Ns[82]] -= Ns[11])
+                   } while (ss[Ns[82]] > Ns[7]);
+                   ss[Ns[7]] = -Ns[2]
+                 } return ss[Ns[7]] > -Ns[2] && ss[Ns[14]].push((ss[Ns[8]] | ss[Ns[7]] << ss[Ns[82]]) & Ns[12]), sC(ss[Ns[14]])
+           }
+ 
+           function ts(...ss) {
+             return ss[Ns[13]] = Ns[2], typeof Vs[ss[Ns[1]]] === Ns[18] ? Vs[ss[Ns[1]]] = Cs(Gs[ss[Ns[1]]]) : Vs[ss[Ns[1]]]
+           }
+ 
+           function ks(...ss) {
+             ss[Ns[13]] = Ns[2];
+             const Cs = {};
+             for (let ts of ss[Ns[1]].replace(/[^w]/g, "").toLowerCase()) Cs[ts] = Cs[ts] + Ns[2] || Ns[2];
+             return Cs
+           }
+ ... (30 more added lines; see GitHub link above)
```

#### 2993. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19985-L19987` → after: `L20396-L20398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20396-L20398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20396-L20398) · [Before (L19985-L19987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19985-L19987)

```diff
-           for (MM(ss[rs[12]] = rs[2], ss[rs[39]] = 'ePArGBnStX=/kL]CHU&hm8>)V[_wM,^i$cY1N.Db"0}~g:7(K!l%3+ERIfosvdyJzq<T?u26#FZ9aQWpO4`|{;@5*jx', ss[rs[46]] = "" + (ss[rs[1]] || ""), ss[rs[20]] = ss[rs[46]].length, ss[rs[43]] = [], ss[rs[45]] = rs[1], ss[rs[8]] = rs[1], ss[rs[6]] … [truncated]
-             if (ss[rs[5]] = ss[rs[39]].indexOf(ss[rs[46]][ss[rs[10]]]), ss[rs[5]] !== -rs[2])
-               if (ss[rs[6]] < rs[1]) ss[rs[6]] = ss[rs[5]];
+           for (kC(ss[Ns[13]] = Ns[2], ss[Ns[39]] = 'H1"F@%04q[Xg?LI2zbeS3).C$AMEcK=B6_:yNt(f;U&o#OR9hZx,/}Q>5jYP]WD{T~wv!a*`i|u7^m<JpGr+8nVdkls', ss[Ns[83]] = "" + (ss[Ns[1]] || ""), ss[Ns[4]] = ss[Ns[83]].length, ss[Ns[14]] = [], ss[-Ns[84]] = Ns[1], ss[Ns[9]] = Ns[1], ss[Ns[28] … [truncated]
+             if (ss[Ns[6]] = ss[Ns[39]].indexOf(ss[Ns[83]][ss[Ns[11]]]), ss[Ns[6]] !== -Ns[2])
+               if (ss[Ns[28]] < Ns[1]) ss[Ns[28]] = ss[Ns[6]];
```

#### 2994. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19989` → after: `L20400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20400) · [Before (L19989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19989)

```diff
-                 MM(ss[rs[6]] += ss[rs[5]] * rs[30], ss[rs[45]] |= ss[rs[6]] << ss[rs[8]], ss[rs[8]] += (ss[rs[6]] & rs[31]) > rs[13] ? rs[32] : rs[33]);
+                 kC(ss[Ns[28]] += ss[Ns[6]] * Ns[29], ss[-Ns[84]] |= ss[Ns[28]] << ss[Ns[9]], ss[Ns[9]] += (ss[Ns[28]] & Ns[32]) > Ns[33] ? Ns[34] : Ns[35]);
```

#### 2995. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19991-L19994` → after: `L20402-L20405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20402-L20405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20402-L20405) · [Before (L19991-L19994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19991-L19994)

```diff
-                   MM(ss[rs[43]].push(ss[rs[45]] & rs[11]), ss[rs[45]] >>= rs[10], ss[rs[8]] -= rs[10])
-                 } while (ss[rs[8]] > rs[27]);
-                 ss[rs[6]] = -rs[2]
-               } return ss[rs[6]] > -rs[2] && ss[rs[43]].push((ss[rs[45]] | ss[rs[6]] << ss[rs[8]]) & rs[11]), ms(ss[rs[43]])
+                   kC(ss[Ns[14]].push(ss[-Ns[84]] & Ns[12]), ss[-Ns[84]] >>= Ns[11], ss[Ns[9]] -= Ns[11])
+                 } while (ss[Ns[9]] > Ns[7]);
+                 ss[Ns[28]] = -Ns[2]
+               } return ss[Ns[28]] > -Ns[2] && ss[Ns[14]].push((ss[-Ns[84]] | ss[Ns[28]] << ss[Ns[9]]) & Ns[12]), sC(ss[Ns[14]])
```

#### 2996. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19998` → after: `L20409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20409) · [Before (L19998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L19998)

```diff
-           return Ms[rs[12]] = rs[2], typeof Ss[Ms[rs[1]]] === rs[17] ? Ss[Ms[rs[1]]] = ss(ps[Ms[rs[1]]]) : Ss[Ms[rs[1]]]
+           return Cs[Ns[13]] = Ns[2], typeof Vs[Cs[Ns[1]]] === Ns[18] ? Vs[Cs[Ns[1]]] = ss(Gs[Cs[Ns[1]]]) : Vs[Cs[Ns[1]]]
```

#### 2997. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20000-L20033` → after: `L20411-L20413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20411-L20413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20411-L20413) · [Before (L20000-L20033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20000-L20033)

```diff
- 
-         function qs(...ss) {
-           MM(ss[rs[12]] = rs[1], ss[-rs[5]] = function(...ss) {
-             if (MM(ss[rs[12]] = rs[2], ss[rs[2]] = ss[rs[1]].length), ss[rs[2]] < rs[21]) return rs[1];
-             if (MM(ss[rs[21]] = Math.max(...ss[rs[1]]), ss[rs[14]] = Math.min(...ss[rs[1]])), ss[rs[21]] === ss[rs[14]]) return rs[1];
-             for (MM(ss[-rs[49]] = Array(ss[rs[2]] - rs[2]).fill(Number.MAX_SAFE_INTEGER), ss[-rs[47]] = Array(ss[rs[2]] - rs[2]).fill(Number.MIN_SAFE_INTEGER), ss[rs[8]] = Math.ceil((ss[rs[21]] - ss[rs[14]]) / (ss[rs[2]] - rs[2])), ss[rs[27]] = rs[1]), ss[-rs[48]] = rs[1]; ss[-rs … [truncated]
-             for (MM(ss[-rs[50]] = Number.MIN_SAFE_INTEGER, ss[rs[52]] = ss[rs[14]]), ss[rs[51]] = rs[1]; ss[rs[51]] < ss[rs[2]] - rs[2]; ss[rs[51]]++) ss[-rs[49]][ss[rs[51]]] === Number.MAX_SAFE_INTEGER && ss[-rs[47]][ss[rs[51]]] === Number.MIN_SAFE_INTEGER || MM(ss[-rs[50]] = Ma … [truncated]
-             return ss[-rs[50]] = Math.max(ss[-rs[50]], ss[rs[21]] - ss[rs[52]]), ss[-rs[50]]
-           }, console.log(ss[-rs[5]]))
-         }
-         Ms(105) in sM && qs();
-         let Ps = rs[37];
-         MM(setInterval(((...ss) => {
-           if (ss[rs[12]] = rs[1], function(...ss) {
-               return ss[rs[12]] = rs[2], typeof Ss[ss[rs[1]]] === rs[17] ? Ss[ss[rs[1]]] = function(...ss) {
-                 for (MM(ss[rs[12]] = rs[2], ss[rs[54]] = 'hu!ps.@b%wWA`;J5C&DI~e]8KfFztOva3y{oSriVdGm"2=+[9)*Q>q_EXx:Rl?T7g/4$<BH^6#cn1MU(kL}j,0|PNYZ', ss[-rs[53]] = "" + (ss[rs[1]] || ""), ss[rs[20]] = ss[-rs[53]].length, ss[rs[43]] = [], ss[rs[45]] = rs[1], ss[-rs[55]] = rs[1], … [truncated]
- ... (18 more removed lines; see GitHub link above)
+         let ts = Ns[81];
+         kC(setInterval((() => {
+           if (!ts && (0, Ms[Ns[30]])()) {
```

#### 2998. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20035-L20037` → after: `L20415-L20417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20415-L20417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20415-L20417) · [Before (L20035-L20037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20035-L20037)

```diff
-               var Ms, qs, Ps, as, Ys, bs, gs;
-               for (MM(Ms = "" + (ss || ""), qs = Ms.length, Ps = [], as = rs[1], Ys = rs[1], bs = -rs[2]), gs = rs[1]; gs < qs; gs++) {
-                 var vs = '%u84v1_9VWz^hb*HE2=D!.F<eG;nSf}Jo+aQT@{]C?ct)6UN`5gK0"wY&sx(OMPR:3LiBI$lkd,7jAr/>Zm|X~y#q[p'.indexOf(Ms[gs]);
+               var Cs, ts, ks, os, Es, Ps, Os;
+               for (kC(Cs = "" + (ss || ""), ts = Cs.length, ks = [], os = Ns[1], Es = Ns[1], Ps = -Ns[2]), Os = Ns[1]; Os < ts; Os++) {
+                 var zs = 'nCbkoDsx6u>TwEq0(`Fr1^~53#S:j_=24Wyh|N/GgZ!<*.)YPK?XBV}O+;vzAJ[{&9Q$,R7%"8@Hla]UcfILMdmptei'.indexOf(Cs[Os]);
```

#### 2999. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20041` → after: `L20421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20421) · [Before (L20041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20041)

```diff
-                     MM(bs += vs * rs[30], as |= bs << Ys, Ys += (bs & rs[31]) > rs[13] ? rs[32] : rs[33]);
+                     kC(Ps += zs * Ns[29], os |= Ps << Es, Es += (Ps & Ns[32]) > Ns[33] ? Ns[34] : Ns[35]);
```

#### 3000. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20043-L20044` → after: `L20423-L20424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20423-L20424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20423-L20424) · [Before (L20043-L20044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20043-L20044)

```diff
-                       MM(Ps.push(as & rs[11]), as >>= rs[10], Ys -= rs[10])
-                     } while (Ys > rs[27]);
+                       kC(ks.push(os & Ns[12]), os >>= Ns[11], Es -= Ns[11])
+                     } while (Es > Ns[7]);
```

#### 3001. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20048` → after: `L20428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20428) · [Before (L20048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20048)

```diff
-               return bs > -rs[2] && Ps.push((as | bs << Ys) & rs[11]), ms(Ps)
+               return Ps > -Ns[2] && ks.push((os | Ps << Es) & Ns[12]), sC(ks)
```

#### 3002. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20052` → after: `L20432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20432) · [Before (L20052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20052)

```diff
-               return ss[rs[12]] = rs[2], typeof Ss[ss[rs[1]]] === rs[17] ? Ss[ss[rs[1]]] = Ms(ps[ss[rs[1]]]) : Ss[ss[rs[1]]]
+               return Cs[Ns[13]] = Ns[2], typeof Vs[Cs[Ns[1]]] === Ns[18] ? Vs[Cs[Ns[1]]] = ss(Gs[Cs[Ns[1]]]) : Vs[Cs[Ns[1]]]
```

#### 3003. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20054-L20059` → after: `L20434-L20439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20434-L20439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20434-L20439) · [Before (L20054-L20059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20054-L20059)

```diff
-             let as = {
-               [qs(107)]: qs(108),
-               [qs(109) + qs(110)]: qs(rs[42]),
-               [qs(112)]: qs(113),
-               [qs(114) + qs(115)]: qs(116) + qs(117),
-               [qs(118) + rs[6]]: qs(rs[49])
+             let ks = {
+               [Cs(Ns[63])]: Cs(137),
+               [Cs(Ns[16]) + Cs(139)]: Cs(140),
+               [Cs(141)]: Cs(142),
+               [Cs(143) + Cs(144)]: Cs(145) + Cs(146),
+               [Cs(147) + Ns[28]]: Cs(148)
```

#### 3004. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20061` → after: `L20441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20441) · [Before (L20061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20061)

```diff
-             MM(Ps = rs[34], (0, ts[qs(120)])(Gs.ej, as))
+             kC(ts = Ns[47], (0, ws[Cs(149)])(Xs.Ki, ks))
```

#### 3005. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20063-L20086` → after: `L20443-L20444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20443-L20444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20443-L20444) · [Before (L20063-L20086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20063-L20086)

```diff
-         }), 6569), (0, ts[Ms(121) + Ms(122)])(((...ss) => {
-           ss[rs[12]] = rs[1],
-             function(...ss) {
-               return ss[rs[12]] = rs[2], typeof Ss[ss[rs[1]]] === rs[17] ? Ss[ss[rs[1]]] = function(...ss) {
-                 for (MM(ss[rs[12]] = rs[2], ss[rs[58]] = ':z*u<{98|3/;o)AEg2^7K}psyRLNJrH@>xjvIb6i!Uf#.lGSk&eZ"+Qd]P_hO1nBCFDTt?~[%Vc(`Y$a5Mmq=X04wW,', ss[rs[57]] = "" + (ss[rs[1]] || ""), ss[rs[14]] = ss[rs[57]].length, ss[-rs[62]] = [], ss[rs[7]] = rs[1], ss[-rs[61]] = rs[1], s … [truncated]
-                   if (ss[-rs[59]] = ss[rs[58]].indexOf(ss[rs[57]][ss[rs[10]]]), ss[-rs[59]] !== -rs[2])
-                     if (ss[rs[60]] < rs[1]) ss[rs[60]] = ss[-rs[59]];
-                     else {
-                       MM(ss[rs[60]] += ss[-rs[59]] * rs[30], ss[rs[7]] |= ss[rs[60]] << ss[-rs[61]], ss[-rs[61]] += (ss[rs[60]] & rs[31]) > rs[13] ? rs[32] : rs[33]);
-                       do {
-                         MM(ss[-rs[62]].push(ss[rs[7]] & rs[11]), ss[rs[7]] >>= rs[10], ss[-rs[61]] -= rs[10])
-                       } while (ss[-rs[61]] > rs[27]);
-                       ss[rs[60]] = -rs[2]
-                     } return ss[rs[60]] > -rs[2] && ss[-rs[62]].push((ss[rs[7]] | ss[rs[60]] << ss[-rs[61]]) & rs[11]), ms(ss[-rs[62]])
-               }(ps[ss[rs[1]]]) : Ss[ss[rs[1]]]
-             }(123) in sM && function(...ss) {
- ... (8 more removed lines; see GitHub link above)
+         }), 12764), (0, ws[Cs(150) + Cs(151)])((() => {
+           ts = Ns[81]
```

#### 3006. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20090` → after: `L20448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20448) · [Before (L20090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20090)

```diff
-     var qM = qs(766);
+     var oC = ts(707);
```

#### 3007. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20218-L20220` → after: `L20576-L20578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20576-L20578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20576-L20578) · [Before (L20218-L20220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20218-L20220)

```diff
-         const Ps = (0, Ds.h)().OX.hN.getEntityId(ss),
-           as = PM[qs];
-         for (const Ys in as) {
+         const ks = (0, Ms.e)().CD.oN.getEntityId(ss),
+           os = EC[ts];
+         for (const Es in os) {
```

#### 3008. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20222` → after: `L20580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20580) · [Before (L20222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20222)

```diff
-             qs = as[Ms];
+             ts = os[Cs];
```

#### 3009. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20239` → after: `L20597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20597) · [Before (L20239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20239)

```diff
-               bs.c[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "wool", ss)
+               Ps.b[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "wool", ss)
```

#### 3010. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20247` → after: `L20605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20605) · [Before (L20247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20247)

```diff
-               bs.c[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "saddle", ss)
+               Ps.b[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "saddle", ss)
```

#### 3011. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20255` → after: `L20613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20613) · [Before (L20255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20255)

```diff
-               bs.c[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "antlers", ss)
+               Ps.b[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "antlers", ss)
```

#### 3012. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20264` → after: `L20622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20622) · [Before (L20264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20264)

```diff
-             super.onChangeClient(ss, Ms), "ownerDbId" === ss && this.setCollarVisible(!(0, qM.F)(Ms))
+             super.onChangeClient(ss, Cs), "ownerDbId" === ss && this.setCollarVisible(!(0, oC.N)(Cs))
```

#### 3013. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20267` → after: `L20625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20625) · [Before (L20267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20267)

```diff
-             bs.c[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "collar", ss)
+             Ps.b[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "collar", ss)
```

#### 3014. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20275` → after: `L20633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20633) · [Before (L20275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20275)

```diff
-       FM = Object.fromEntries(Object.entries(Ps.c).map((ss => {
+       xC = Object.fromEntries(Object.entries(ks.d).map((ss => {
```

#### 3015. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20278-L20279` → after: `L20636-L20637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20636-L20637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20636-L20637) · [Before (L20278-L20279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20278-L20279)

```diff
-         const Ys = (0, as.g)(qs),
-           bs = null !== (Ms = vM[qs]) && void 0 !== Ms ? Ms : ws,
+         const Es = (0, os.f)(ts),
+           Ps = null !== (Cs = pC[ts]) && void 0 !== Cs ? Cs : es,
```

#### 3016. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20293` → after: `L20651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20651) · [Before (L20293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20293)

```diff
-                 atlas: null === ss.atlasTexture ? Cs.b.getArmourAtlas() : Cs.b.getTexture(ss.atlasTexture, es.j.LIFEFORM_ATLAS).url,
+                 atlas: null === ss.atlasTexture ? rs.d.getArmourAtlas() : rs.d.getTexture(ss.atlasTexture, Zs.i.LIFEFORM_ATLAS).url,
```

#### 3017. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20302` → after: `L20660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20660) · [Before (L20302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20302)

```diff
-           Fv: gM[Ps.handler],
+           cz: hC[ks.handler],
```

#### 3018. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20308` → after: `L20666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20666) · [Before (L20308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20308)

```diff
-   41154: (ss, Ms, qs) => {
+   41197: (ss, Cs, ts) => {
```

#### 3019. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20310` → after: `L20668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20668) · [Before (L20310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20310)

```diff
-       d: () => as
+       d: () => os
```

#### 3020. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20312` → after: `L20670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20670) · [Before (L20312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20312)

```diff
-     var Ps = qs(40175);
+     var ks = ts(40259);
```

#### 3021. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20314-L20315` → after: `L20672-L20673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20672-L20673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20672-L20673) · [Before (L20314-L20315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20314-L20315)

```diff
-     function as(ss, Ms) {
-       return null !== Ms && void 0 !== Ms ? Ms : Ps.b[ss]
+     function os(ss, Cs) {
+       return null !== Cs && void 0 !== Cs ? Cs : ks.d[ss]
```

#### 3022. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20318` → after: `L20676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20676) · [Before (L20318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20318)

```diff
-   41158: (ss, Ms, qs) => {
+   41206: (ss, Cs, ts) => {
```

#### 3023. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20320-L20321` → after: `L20678-L20679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20678-L20679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20678-L20679) · [Before (L20320-L20321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20320-L20321)

```diff
-       e: () => Ps,
-       f: () => as
+       b: () => ks,
+       e: () => os
```

#### 3024. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20325` → after: `L20683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20683) · [Before (L20325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20325)

```diff
-     function as() {
+     function os() {
```

#### 3025. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20329` → after: `L20687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20687) · [Before (L20329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20329)

```diff
-   40312: (ss, Ms, qs) => {
+   40374: (ss, Cs, ts) => {
```

#### 3026. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20334-L20339` → after: `L20692-L20697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20692-L20697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20692-L20697) · [Before (L20334-L20339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20334-L20339)

```diff
-     var Ps = qs(40248),
-       as = qs(40356),
-       Ys = qs(40335),
-       bs = qs(40318),
-       gs = qs(40333),
-       vs = qs(40156);
+     var ks = ts(40317),
+       os = ts(40413),
+       Es = ts(40393),
+       Ps = ts(40378),
+       Os = ts(40386),
+       zs = ts(40240);
```

#### 3027. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20344` → after: `L20702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20702) · [Before (L20344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20344)

```diff
-       return Fs.get((0, vs.f)(ss, Ms))
+       return hs.get((0, zs.d)(ss, Cs))
```

#### 3028. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20348` → after: `L20706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20706) · [Before (L20348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20348)

```diff
-       const ds = (0, vs.f)(Ms, qs);
+       const Ds = (0, zs.d)(Cs, ts);
```

#### 3029. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20351-L20353` → after: `L20709-L20711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20709-L20711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20709-L20711) · [Before (L20351-L20353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20351-L20353)

```diff
-         const zs = await (0, vs.i)(Ms, ss.OX.mO),
-           os = (0, vs.e)(null !== qs && void 0 !== qs ? qs : Ms, ss.OX.mO, (Ms => {
-             (0, Ps.t)(Ms, gs.e), (0, Ys.e)(Ms, ss.OX), (0, bs.e)(Ms), (0, Ps.K)(Ms)
+         const ps = await (0, zs.e)(Cs, ss.CD.fT),
+           qs = (0, zs.c)(null !== ts && void 0 !== ts ? ts : Cs, ss.CD.fT, (Cs => {
+             (0, ks.w)(Cs, Os.b), (0, Es.c)(Cs, ss.CD), (0, Ps.c)(Cs), (0, ks.P)(Cs)
```

#### 3030. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20355` → after: `L20713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20713) · [Before (L20355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20355)

```diff
-         (0, vs.m)(zs, os, {
+         (0, zs.f)(ps, qs, {
```

#### 3031. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20359` → after: `L20717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20717) · [Before (L20359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20359)

```diff
-             (0, as.e)(ss) || ss.kN().tV(ss)
+             (0, os.e)(ss) || ss.JY().lN(ss)
```

#### 3032. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20367` → after: `L20725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20725) · [Before (L20367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20367)

```diff
-   40156: (ss, Ms, qs) => {
+   40240: (ss, Cs, ts) => {
```

#### 3033. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20373-L20375` → after: `L20733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20733) · [Before (L20373-L20375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20373-L20375)

```diff
-       m: () => Us,
-       n: () => Gs,
-       q: () => Es
+       k: () => vs
```

#### 3034. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20377-L20383` → after: `L20735-L20741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20735-L20741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20735-L20741) · [Before (L20377-L20383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20377-L20383)

```diff
-     var Ps = qs(40161),
-       as = qs(40180),
-       Ys = qs(40192),
-       bs = qs(40185),
-       gs = qs(40260),
-       vs = qs(40248),
-       Fs = qs(40296),
+     var ks = ts(40245),
+       os = ts(40264),
+       Es = ts(40275),
+       Ps = ts(40273),
+       Os = ts(40328),
+       zs = ts(40317),
+       hs = ts(40360),
```

#### 3035. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20386-L20389` → after: `L20744-L20747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20744-L20747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20744-L20747) · [Before (L20386-L20389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20386-L20389)

```diff
-     var ds = qs(40063),
-       os = qs(40202),
-       Bs = qs(40234);
-     qs(40284);
+     var Ds = ts(40163),
+       qs = ts(40285),
+       fs = ts(40313);
+     ts(40348);
```

#### 3036. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20391` → after: `L20749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20749) · [Before (L20391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20391)

```diff
-     var Os = qs(40288);
+     var Hs = ts(40351);
```

#### 3037. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20394` → after: `L20752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20752) · [Before (L20394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20394)

```diff
-       return Ms ? `${ss}|${Ms}` : ss
+       return Cs ? `${ss}|${Cs}` : ss
```

#### 3038. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20398-L20399` → after: `L20756-L20757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20756-L20757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20756-L20757) · [Before (L20398-L20399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20398-L20399)

```diff
-       const qs = (0, Ps.n)("Player", `${ss}.glb`).replace("model/gltf-binary;", "");
-       return (0, Os.h)("", Ms, {
+       const ts = (0, ks.h)("Player", `${ss}.glb`).replace("model/gltf-binary;", "");
+       return (0, Hs.d)("", Cs, {
```

#### 3039. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20405` → after: `L20763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20763) · [Before (L20405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20405)

```diff
-       ss.position.lqs(0), ss.rotation = ds.uB.Zero(), ss.oX.lqs(1), ss.oV();
+       ss.position.tks(0), ss.rotation = Ds.pH.Zero(), ss.jx.tks(1), ss.hN();
```

#### 3040. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20412` → after: `L20770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20770) · [Before (L20412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20412)

```diff
-         ss.position.lqs(0), ss.rotationQuaternion ? ss.rotationQuaternion.set(0, 0, 0, 1) : ss.rotation.lqs(0), ss.oX.lqs(1), ss.oV();
+         ss.position.tks(0), ss.rotationQuaternion ? ss.rotationQuaternion.set(0, 0, 0, 1) : ss.rotation.tks(0), ss.jx.tks(1), ss.hN();
```

#### 3041. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20419-L20420` → after: `L20777-L20778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20777-L20778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20777-L20778) · [Before (L20419-L20420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20419-L20420)

```diff
-       let as = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       return (0, Bs.b)({
+       let os = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       return (0, fs.c)({
```

#### 3042. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20422` → after: `L20780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20780) · [Before (L20422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20422)

```diff
-         mO: Ms,
+         fT: Cs,
```

#### 3043. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20424` → after: `L20782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20782) · [Before (L20424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20424)

```diff
-           backFaceCulling: as,
+           backFaceCulling: os,
```

#### 3044. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20428` → after: `L20786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20786) · [Before (L20428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20428)

```diff
-             url: (0, Ps.n)("Player", `${ss}.png`),
+             url: (0, ks.h)("Player", `${ss}.png`),
```

#### 3045. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20431` → after: `L20789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20789) · [Before (L20431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20431)

```diff
-             samplingMode: gs.k.nearestNearestMipLinear,
+             samplingMode: Os.h.nearestNearestMipLinear,
```

#### 3046. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20440-L20442` → after: `L20798-L20800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20798-L20800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20798-L20800) · [Before (L20440-L20442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20440-L20442)

```diff
-           (0, vs.t)(Ms, os.e);
-           const Ps = (as = ss, (0, zs.b)(Xs, as));
-           var as;
+           (0, zs.w)(Cs, qs.d);
+           const ks = (os = ss, (0, ps.b)(xs, os));
+           var os;
```

#### 3047. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20444-L20445` → after: `L20802-L20803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20802-L20803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20802-L20803) · [Before (L20444-L20445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20444-L20445)

```diff
-             const ss = (0, Fs.h)(Ps);
-             0, (0, vs.t)(Ms, Fs.d, ss)
+             const ss = (0, hs.f)(ks);
+             0, (0, zs.w)(Cs, hs.b, ss)
```

#### 3048. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20455` → after: `L20813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20813) · [Before (L20455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20455)

```diff
-         for (const as of ss.rootNodes) ts(as);
+         for (const os of ss.rootNodes) ws(os);
```

#### 3049. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20459` → after: `L20817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20817) · [Before (L20459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20459)

```diff
-         if (gs.getVerticesData("uv")) gs.material = Ms, (0, as.u)(gs) || (0, as.C)(gs, 1 / 512), Qs(gs), gs.sideOrientation = null !== qs && void 0 !== qs && qs.backFaceCulling ? bs.c.ClockWiseSideOrientation : bs.c.CounterClockWiseSideOrientation, null === qs || void 0 === qs || … [truncated]
+         if (Os.getVerticesData("uv")) Os.material = Cs, (0, os.r)(Os) || (0, os.z)(Os, 1 / 512), us(Os), Os.sideOrientation = null !== ts && void 0 !== ts && ts.backFaceCulling ? Ps.c.ClockWiseSideOrientation : Ps.c.CounterClockWiseSideOrientation, null === ts || void 0 === ts || … [truncated]
```

#### 3050. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20465` → after: `L20823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20823) · [Before (L20465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20465)

```diff
-       ss.Jw("aHueColour", 4), ss.Gw.aHueColour = new Ys.c(0, 0, 0, 0)
+       ss.o_("aHueColour", 4), ss.E_.aHueColour = new Es.d(0, 0, 0, 0)
```

#### 3051. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20471` → after: `L20829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20829) · [Before (L20471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20471)

```diff
-       for (const as of Ps) as.getVerticesData("uv") && Qs(as);
+       for (const os of ks) os.getVerticesData("uv") && us(os);
```

#### 3052. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20476-L20477` → after: `L20834-L20835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20834-L20835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20834-L20835) · [Before (L20476-L20477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20476-L20477)

```diff
-       const qs = Ms ? new Ys.c(Ms[0] / 255, Ms[1] / 255, Ms[2] / 255, 1) : new Ys.c(0, 0, 0, 0);
-       for (const Ps of [ss, ...ss.getChildMeshes()]) Ps.Gw && (Ps.Gw.aHueColour = qs)
+       const ts = Cs ? new Es.d(Cs[0] / 255, Cs[1] / 255, Cs[2] / 255, 1) : new Es.d(0, 0, 0, 0);
+       for (const ks of [ss, ...ss.getChildMeshes()]) ks.E_ && (ks.E_.aHueColour = ts)
```

#### 3053. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20480` → after: `L20838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20838) · [Before (L20480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20480)

```diff
-   40161: (ss, Ms, qs) => {
+   40245: (ss, Cs, ts) => {
```

#### 3054. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20486-L20489` → after: `L20846-L20847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20846-L20847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20846-L20847) · [Before (L20486-L20489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20486-L20489)

```diff
-       n: () => gs,
-       r: () => Os,
-       u: () => Fs,
-       y: () => Xs
+       p: () => hs,
+       q: () => xs
```

#### 3055. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20491-L20494` → after: `L20849-L20852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20849-L20852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20849-L20852) · [Before (L20491-L20494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20491-L20494)

```diff
-     var Ps = qs(28),
-       as = qs(40175),
-       Ys = qs(39268),
-       bs = qs(2779);
+     var ks = ts(14),
+       os = ts(40259),
+       Es = ts(39407),
+       Ps = ts(2808);
```

#### 3056. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20497` → after: `L20855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20855) · [Before (L20497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20497)

```diff
-       return qs(40166)(`./${ss}/${Ms}`)
+       return ts(40251)(`./${ss}/${Cs}`)
```

#### 3057. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20505-L20506` → after: `L20863-L20864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20863-L20864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20863-L20864) · [Before (L20505-L20506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20505-L20506)

```diff
-       var qs, as;
-       const Ys = Ps.l.subscribe(`otherEntitySettingsClientifiedEId|${Ms}|multilineTextBox`, (qs => {
+       var ts, os;
+       const Es = ks.j.subscribe(`otherEntitySettingsClientifiedEId|${Cs}|multilineTextBox`, (ts => {
```

#### 3058. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20509` → after: `L20867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20867) · [Before (L20509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20509)

```diff
-       return zs(ss, Ms, null === (qs = ss.hJ[ss.iN]) || void 0 === qs || null === (as = qs[Ms]) || void 0 === as ? void 0 : as.multilineTextBox), Ys
+       return ps(ss, Cs, null === (ts = ss.PM[ss.RY]) || void 0 === ts || null === (os = ts[Cs]) || void 0 === os ? void 0 : os.multilineTextBox), Es
```

#### 3059. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20513-L20514` → after: `L20871-L20872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20871-L20872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20871-L20872) · [Before (L20513-L20514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20513-L20514)

```diff
-       const Ps = ss.pE.Pas(Ms, "entityMultilineTextBox");
-       null === qs || void 0 === qs ? Ps && ss.pE.RV(Ms, "entityMultilineTextBox") : Ps || ss.pE.lV(Ms, "entityMultilineTextBox")
+       const ks = ss.jF.Vos(Cs, "entityMultilineTextBox");
+       null === ts || void 0 === ts ? ks && ss.jF.Rm(Cs, "entityMultilineTextBox") : ks || ss.jF.Tm(Cs, "entityMultilineTextBox")
```

#### 3060. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20518-L20520` → after: `L20876-L20878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20876-L20878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20876-L20878) · [Before (L20518-L20520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20518-L20520)

```diff
-       const as = "xRotation" === qs ? 0 : "yRotation" === qs ? 1 : 2,
-         Ys = ss.pE.getState(Ms, "meshRotation");
-       Ys && (Ys.serverSetRotation[as] = Ps)
+       const os = "xRotation" === ts ? 0 : "yRotation" === ts ? 1 : 2,
+         Es = ss.jF.getState(Cs, "meshRotation");
+       Es && (Es.serverSetRotation[os] = ks)
```

#### 3061. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20524-L20527` → after: `L20882-L20885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20882-L20885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20882-L20885) · [Before (L20524-L20527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20524-L20527)

```diff
-       const Ms = (0, bs.h)();
-       if (Ms.hJ[Ms.iN][ss]) return;
-       const qs = (0, Ys.e)(ss);
-       Ms.hJ[Ms.iN][ss] = {}, Ms.hJ[Ms.iN][qs] = {}, Ms.hJ[Ms.oN][ss] = {}, Ms.hJ[Ms.oN][qs] = {}
+       const Cs = (0, Ps.e)();
+       if (Cs.PM[Cs.RY][ss]) return;
+       const ts = (0, Es.b)(ss);
+       Cs.PM[Cs.RY][ss] = {}, Cs.PM[Cs.RY][ts] = {}, Cs.PM[Cs.bY][ss] = {}, Cs.PM[Cs.bY][ts] = {}
```

#### 3062. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20531-L20533` → after: `L20889-L20891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20889-L20891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20889-L20891) · [Before (L20531-L20533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20531-L20533)

```diff
-       const Ps = (0, bs.h)(),
-         as = (0, Ys.e)(ss);
-       Ps.hJ[Ps.iN][ss][Ms] = qs, Ps.hJ[Ps.iN][as][Ms] = qs, Ps.hJ[Ps.oN][ss][Ms] = qs, Ps.hJ[Ps.oN][as][Ms] = qs, Bs(ss, Ms, qs)
+       const ks = (0, Ps.e)(),
+         os = (0, Es.b)(ss);
+       ks.PM[ks.RY][ss][Cs] = ts, ks.PM[ks.RY][os][Cs] = ts, ks.PM[ks.bY][ss][Cs] = ts, ks.PM[ks.bY][os][Cs] = ts, fs(ss, Cs, ts)
```

#### 3063. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20537-L20539` → after: `L20895-L20897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20895-L20897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20895-L20897) · [Before (L20537-L20539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20537-L20539)

```diff
-       const bs = void 0 === qs ? as.b[Ms] : qs,
-         gs = (0, Ys.e)(ss);
-       Ps.l.ez(`otherEntitySettings|${Ms}`, {
+       const Ps = void 0 === ts ? os.d[Cs] : ts,
+         Os = (0, Es.b)(ss);
+       ks.j.vx(`otherEntitySettings|${Cs}`, {
```

#### 3064. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20542` → after: `L20900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20900) · [Before (L20542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20542)

```diff
-       }), Ps.l.ez(`otherEntitySettings|${ss}|${Ms}`, bs), Ps.l.ez(`otherEntitySettingsClientifiedEId|${gs}|${Ms}`, bs)
+       }), ks.j.vx(`otherEntitySettings|${ss}|${Cs}`, Ps), ks.j.vx(`otherEntitySettingsClientifiedEId|${Os}|${Cs}`, Ps)
```

#### 3065. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20546-L20547` → after: `L20904-L20905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20904-L20905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20904-L20905) · [Before (L20546-L20547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20546-L20547)

```diff
-       const Ps = ss.pE.Ras(Ms);
-       Ps && (null !== Ps.mN ? ss.OX.hN.WU(Ps.mN, qs) : ss.OX.uXs(Ps.mesh, qs))
+       const ks = ss.jF.OEs(Cs);
+       ks && (null !== ks.zN ? ss.CD.oN.wG(ks.zN, ts) : ss.CD.wDs(ks.mesh, ts))
```

#### 3066. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20550` → after: `L20908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20908) · [Before (L20550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20550)

```diff
-   41132: (ss, Ms, qs) => {
+   41171: (ss, Cs, ts) => {
```

#### 3067. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20553-L20554` → after: `L20911-L20912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20911-L20912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20911-L20912) · [Before (L20553-L20554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20553-L20554)

```diff
-       const as = null === (qs = ss.pE.iYs(Ms)) || void 0 === qs ? void 0 : qs.XE;
-       return !!(null !== as && void 0 !== as && as.isGun() || null !== as && void 0 !== as && null !== (Ps = as.typeObj) && void 0 !== Ps && Ps.holdAsAiming)
+       const os = null === (ts = ss.jF.REs(Cs)) || void 0 === ts ? void 0 : ts.uF;
+       return !!(null !== os && void 0 !== os && os.isGun() || null !== os && void 0 !== os && null !== (ks = os.typeObj) && void 0 !== ks && ks.holdAsAiming)
```

#### 3068. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20557` → after: `L20915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20915) · [Before (L20557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20557)

```diff
-       b: () => Ps
+       d: () => ks
```

#### 3069. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20560` → after: `L20918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20918) · [Before (L20560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20560)

```diff
-   40966: (ss, Ms, qs) => {
+   41008: (ss, Cs, ts) => {
```

#### 3070. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20563-L20564` → after: `L20921-L20922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20921-L20922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20921-L20922) · [Before (L20563-L20564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20563-L20564)

```diff
-       f: () => zs,
-       i: () => Fs
+       g: () => ps,
+       j: () => hs
```

#### 3071. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20566-L20570` → after: `L20924-L20928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20924-L20928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20924-L20928) · [Before (L20566-L20570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20566-L20570)

```diff
-     var Ps = qs(40248),
-       as = qs(40505),
-       Ys = qs(40974),
-       bs = qs(40335),
-       gs = qs(2779);
+     var ks = ts(40317),
+       os = ts(40551),
+       Es = ts(41016),
+       Ps = ts(40393),
+       Os = ts(2808);
```

#### 3072. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20573-L20575` → after: `L20931-L20933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20931-L20933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20931-L20933) · [Before (L20573-L20575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20573-L20575)

```diff
-       (0, Ys.d)(ss, (ss => {
-         const Ms = (0, Ps.eb)(ss);
-         Ms && !(0, Ps.x)(Ms, bs.i.name) && (0, bs.e)(Ms, (0, gs.h)().OX)
+       (0, Es.e)(ss, (ss => {
+         const Cs = (0, ks.kb)(ss);
+         Cs && !(0, ks.z)(Cs, Ps.g.name) && (0, Ps.c)(Cs, (0, Os.e)().CD)
```

#### 3073. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20584` → after: `L20942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20942) · [Before (L20584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20584)

```diff
-       ss.Jw("aLightLevels", 4), ss.Gw.aLightLevels = (0, as.l)()
+       ss.o_("aLightLevels", 4), ss.E_.aLightLevels = (0, os.l)()
```

#### 3074. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20587` → after: `L20945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20945) · [Before (L20587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20587)

```diff
-   40047: (ss, Ms, qs) => {
+   40151: (ss, Cs, ts) => {
```

#### 3075. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20589-L20591` → after: `L20947-L20949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20947-L20949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20947-L20949) · [Before (L20589-L20591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20589-L20591)

```diff
-       e: () => Gs,
-       f: () => Ds,
-       g: () => ts
+       b: () => Xs,
+       c: () => Ms,
+       e: () => ws
```

#### 3076. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20593-L20605` → after: `L20951-L20963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20951-L20963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20951-L20963) · [Before (L20593-L20605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20593-L20605)

```diff
-     var Ps = qs(40505),
-       as = qs(40364),
-       Ys = qs(40185),
-       bs = qs(2779),
-       gs = qs(2762),
-       vs = qs(39268),
-       Fs = qs(40052),
-       zs = qs(40629),
-       Xs = qs(40644),
-       ds = qs(40063),
-       os = qs(3373),
-       Bs = qs(40650),
-       Os = qs(40133);
+     var ks = ts(40551),
+       os = ts(40422),
+       Es = ts(40273),
+       Ps = ts(2808),
+       Os = ts(2785),
+       zs = ts(39407),
+       hs = ts(40154),
+       ps = ts(40668),
+       xs = ts(40685),
+       Ds = ts(40163),
+       qs = ts(3402),
+       fs = ts(40689),
+       Hs = ts(40227);
```

#### 3077. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20617-L20623` → after: `L20975-L20981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20975-L20981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20975-L20981) · [Before (L20617-L20623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20617-L20623)

```diff
-           la: qs,
-           Aa: Ps,
-           fa: as
-         } = Ms, Ys = (0, vs.e)(qs), bs = (0, Os.e)(ss);
-         if (!as) return void bs.removeAttachment(Ys, Ps);
-         const gs = ss.pE.Ras(Ys);
-         if (gs && null === gs.mN) return;
+           PE: ts,
+           OE: ks,
+           zE: os
+         } = Cs, Es = (0, zs.b)(ts), Ps = (0, Hs.d)(ss);
+         if (!os) return void Ps.removeAttachment(Es, ks);
+         const Os = ss.jF.OEs(Es);
+         if (Os && null === Os.zN) return;
```

#### 3078. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20629` → after: `L20987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20987) · [Before (L20629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20629)

```diff
-       for (const qs of (0, Os.e)(ss).getAttachments(Ms)) Zs(ss, qs)
+       for (const ts of (0, Hs.d)(ss).getAttachments(Cs)) As(ss, ts)
```

#### 3079. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20633` → after: `L20991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20991) · [Before (L20633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20633)

```diff
-       (0, Os.e)((0, bs.h)()).clearAttachments((0, vs.e)(ss))
+       (0, Hs.d)((0, Ps.e)()).clearAttachments((0, zs.b)(ss))
```

#### 3080. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20639-L20642` → after: `L20997-L21000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20997-L21000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L20997-L21000) · [Before (L20639-L20642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20639-L20642)

```diff
-           la: qs,
-           Aa: Ps,
-           fa: as
-         } = Ms, Ys = (0, vs.e)(qs), bs = ss.pE.Ras(Ys);
+           PE: ts,
+           OE: ks,
+           zE: os
+         } = Cs, Es = (0, zs.b)(ts), Ps = ss.jF.OEs(Es);
```

#### 3081. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20644-L20646` → after: `L21002-L21004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21002-L21004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L21002-L21004) · [Before (L20644-L20646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20644-L20646)

```diff
-         const gs = bs.mN;
-         if (null === gs) return console.error(`attachMeshToEntity: parent ${qs} has no thin instance - not supported`), null;
-         const Fs = ss.OX.hN,
+         const Os = Ps.zN;
+         if (null === Os) return console.error(`attachMeshToEntity: parent ${ts} has no thin instance - not supported`), null;
+         const hs = ss.CD.oN,
```

#### 3082. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20648` → after: `L21006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L21006) · [Before (L20648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20648)

```diff
-         return null === zs ? (console.error(`Couldn't find node ${Ps} on ${qs} to attach mesh ${as}`), null) : {
+         return null === ps ? (console.error(`Couldn't find node ${ks} on ${ts} to attach mesh ${os}`), null) : {
```

#### 3083. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20659` → after: `L21017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L21017) · [Before (L20659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20659)

```diff
-           nodeIndex: as,
+           nodeIndex: os,
```

#### 3084. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20662-L20664` → after: `L21020-L21022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21020-L21022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L21020-L21022) · [Before (L20662-L20664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20662-L20664)

```diff
-         for (const bs of qs.iterateAttachedThinObjects(Ps, as))(0, Fs.isMeshAttachment)(ss, Ys, bs) || qs.delete(bs);
-         qs.disposeAllTransformNodes(Ps, as)
-       }(ss, qs), Ms.fa && function(ss, Ms, qs) {
+         for (const Ps of ts.iterateAttachedThinObjects(ks, os))(0, hs.isMeshAttachment)(ss, Es, Ps) || ts.delete(Ps);
+         ts.disposeAllTransformNodes(ks, os)
+       }(ss, ts), Cs.zE && function(ss, Cs, ts) {
```

#### 3085. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20666-L20670` → after: `L21024-L21028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21024-L21028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L21024-L21028) · [Before (L20666-L20670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20666-L20670)

```diff
-           la: Ps,
-           fa: gs,
-           Aa: vs,
-           Ra: Fs,
-           ya: zs
+           PE: ks,
+           zE: Os,
+           OE: zs,
+           hE: hs,
+           pE: ps
```

#### 3086. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20676` → after: `L21034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L21034) · [Before (L20676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20676)

```diff
-         } = Ms, Zs = (0, os.o)(gs);
+         } = Cs, As = (0, qs.p)(Os);
```

#### 3087. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20681` → after: `L21039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L21039) · [Before (L20681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20681)

```diff
-         } = Zs, Is = (0, Os.e)(ss).bumpAttachmentGeneration(Gs, vs), ks = {
+         } = As, bs = (0, Hs.d)(ss).bumpAttachmentGeneration(Xs, zs), cs = {
```

#### 3088. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20684-L20685` → after: `L21042-L21043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21042-L21043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L21042-L21043) · [Before (L20684-L20685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20684-L20685)

```diff
-           Ra: Fs,
-           ya: zs,
+           hE: hs,
+           pE: ps,
```

#### 3089. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20687` → after: `L21045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L21045) · [Before (L20687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20687)

```diff
-           Aa: vs,
+           OE: zs,
```

#### 3090. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20693` → after: `L21051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L21051) · [Before (L20693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20693)

```diff
-             blockName: as,
+             blockName: os,
```

#### 3091. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20696` → after: `L21054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L21054) · [Before (L20696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20696)

```diff
-           } = qs, vs = bs.k.itemsClient[as];
+           } = ts, zs = Ps.g.itemsClient[os];
```

#### 3092. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20699` → after: `L21057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L21057) · [Before (L20699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20699)

```diff
-             [zs, Xs, ds] = Array.isArray(Ys) ? Ys : [Ys, Ys, Ys],
+             [ps, xs, Ds] = Array.isArray(Es) ? Es : [Es, Es, Es],
```

#### 3093. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20706` → after: `L21064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L21064) · [Before (L20706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20706)

```diff
-             is = Bs.d.includes(gs) ? gs : void 0;
+             Ts = fs.f.includes(Os) ? Os : void 0;
```

#### 3094. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20708` → after: `L21066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L21066) · [Before (L20708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20708)

```diff
-             fb: !1,
+             hO: !1,
```

#### 3095. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20715` → after: `L21073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L21073) · [Before (L20715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20715)

```diff
-         const Ls = (0, bs.e)().client.meshCreator.getEntityMesh(Ks, ns, (Ms => {
+         const Rs = (0, Ps.c)().client.meshCreator.getEntityMesh(Fs, Bs, (Cs => {
```

#### 3096. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20717-L20718` → after: `L21075-L21076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21075-L21076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L21075-L21076) · [Before (L20717-L20718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20717-L20718)

```diff
-             if (as = qs, !("yN" in as) || !0 !== as.yN) return void console.error(`Box attachment ${qs.name} is not an instance`);
-             var as;
+             if (os = ts, !("kN" in os) || !0 !== os.kN) return void console.error(`Box attachment ${ts.name} is not an instance`);
+             var os;
```

#### 3097. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20720` → after: `L21078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L21078) · [Before (L20720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20720)

```diff
-               gs = Ws(qs.oX, bs),
+               Os = ns(ts.jx, Ps),
```

#### 3098. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20722` → after: `L21080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L21080) · [Before (L20722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20722)

```diff
-                 const as = qs.Gw.aShaderPackItem,
+                 const os = ts.E_.aShaderPackItem,
```

#### 3099. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20724` → after: `L21082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L21082) · [Before (L20724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20724)

```diff
-                   gs = `nodeAttachment|${qs.name}|${qs.uniqueId}|${bs}`;
+                   Os = `nodeAttachment|${ts.name}|${ts.uniqueId}|${Ps}`;
```

#### 3100. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20726` → after: `L21084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/98.js#L21084) · [Before (L20726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/98.js#L20726)

```diff
-                   const vs = qs.clone(`thinNodeAttachment_${qs.name}|${bs}`, null);
+                   const zs = ts.clone(`thinNodeAttachment_${ts.name}|${Ps}`, null);
```
