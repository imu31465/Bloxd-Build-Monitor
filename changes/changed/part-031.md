# Changed — Bundle Modifications Report (Part 031 / 150)

- **Updated at**: `2026-12-05T01:40 JST`
- **Part**: `31 / 150` (**409** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 030](part-030.md) · [Part 032 →](part-032.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/119.js` (d74n7s.47e0d8cb → tjvbl.ddc90569 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/119.js` (3900 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d)

#### 2881. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24996` → after: `L24794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24794) · [Before (L24996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24996)

```diff
-             const Fs = (0, qs.getRigFootfallPhase)(ss, rs.e_);
+             const BF = (0, rF.getRigFootfallPhase)(FF, bF.TE);
```

#### 2882. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24998-L25001` → after: `L24796-L24799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24796-L24799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24796-L24799) · [Before (L24998-L25001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24998-L25001)

```diff
-             const is = Number.isNaN(Fs) ? rs.distSinceLastSound > Ns : rs.stepPending;
-             if (ds.isOnGround() && 0 !== Ls && (is && !Xs.f[Ls].UN)) {
-               const ss = (0, Gs.e)(`step_${(0,Es.c)(Ls,!1)}`);
-               void 0 !== ss && Ys.b.play(ss, .15), rs.distSinceLastSound = 0, rs.stepPending = !1
+             const JF = Number.isNaN(BF) ? bF.distSinceLastSound > GF : bF.stepPending;
+             if (cF.isOnGround() && 0 !== YF && (JF && !iF.g[YF].HQ)) {
+               const FF = (0, AF.h)(`step_${(0,oF.d)(YF,!1)}`);
+               void 0 !== FF && uF.c.play(FF, .15), bF.distSinceLastSound = 0, bF.stepPending = !1
```

#### 2883. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25014` → after: `L24812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24812) · [Before (L25014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25014)

```diff
-   42273: (ss, ds, xs) => {
+   41971: (FF, cF, IF) => {
```

#### 2884. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25020-L25021` → after: `L24818-L24819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24818-L24819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24818-L24819) · [Before (L25020-L25021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25020-L25021)

```diff
-         pH: function(ss, ds) {},
-         rD: function(ss, ds) {},
+         PD: function(FF, cF) {},
+         jU: function(FF, cF) {},
```

#### 2885. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25029` → after: `L24827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24827) · [Before (L25029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25029)

```diff
-   42162: (ss, ds, xs) => {
+   41890: (FF, cF, IF) => {
```

#### 2886. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25034-L25035` → after: `L24832-L24833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24832-L24833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24832-L24833) · [Before (L25034-L25035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25034-L25035)

```diff
-     var fs = xs(2793),
-       Bs = xs(467),
+     var KF = IF(2694),
+       sF = IF(462),
```

#### 2887. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25037-L25041` → after: `L24835-L24839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24835-L24839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24835-L24839) · [Before (L25037-L25041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25037-L25041)

```diff
-       Ys = xs(2912),
-       Xs = xs(42138),
-       rs = xs(1484),
-       Es = xs(40864),
-       qs = xs(40821);
+       uF = IF(2811),
+       iF = IF(41865),
+       bF = IF(1451),
+       oF = IF(40638),
+       rF = IF(40602);
```

#### 2888. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25050` → after: `L24848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24848) · [Before (L25050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25050)

```diff
-           if (console.assert(1 === xs.length, "There should only be one entity with updateServerOfMovement."), ss.uH.sBs(ss.I5).isAlive)
+           if (console.assert(1 === IF.length, "There should only be one entity with updateServerOfMovement."), FF.dD.hsF(FF.lN).isAlive)
```

#### 2889. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25053` → after: `L24851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24851) · [Before (L25053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25053)

```diff
-               const ds = ss.uH.gjs(ss.I5).rJs;
+               const cF = FF.dD.fFF(FF.lN).WKF;
```

#### 2890. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25055-L25056` → after: `L24853-L24854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24853-L24854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24853-L24854) · [Before (L25055-L25056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25055-L25056)

```diff
-               const xs = ss.uH.vJs(Xs.e_),
-                 Ks = ss.uH.qJs(Xs.e_),
+               const IF = FF.dD.tsF(iF.TE),
+                 kF = FF.dD.csF(iF.TE),
```

#### 2891. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25058-L25075` → after: `L24856-L24873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24856-L24873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24856-L24873) · [Before (L25058-L25075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25058-L25075)

```diff
-                   ar: ds[0],
-                   lr: ds[1],
-                   mr: ds[2],
-                   Qr: (0, Es.r)(ss.bloxd.getResolvedPhysicsSettings(Xs.e_, Ks.physicsState), Ks.steeringHeading, qs.b.getPlayerFacingHeading(ss)),
-                   Ir: xs.heading,
-                   kr: xs.speed,
-                   Pr: xs.jumping,
-                   nr: xs.crouching,
-                   Mr: xs.cameraPitch,
-                   tr: xs.armSwinging,
-                   hr: null !== (Bs = ss.sJs) && void 0 !== Bs ? Bs : Gs().copy(Ns, ss.camera.Gds()),
-                   Dr: xs.cameraDirection,
-                   sE: (0, fs.getLastReceivedPacketId)(),
-                   jE: ss.fN,
-                   dE: xs.bunnyHopDisabled,
-                   xE: xs.toggleFly,
- ... (2 more removed lines; see GitHub link above)
+                   ei: cF[0],
+                   Di: cF[1],
+                   Li: cF[2],
+                   xi: (0, oF.p)(FF.bloxd.getResolvedPhysicsSettings(iF.TE, kF.physicsState), kF.steeringHeading, rF.e.getPlayerFacingHeading(FF)),
+                   Ci: IF.heading,
+                   ai: IF.speed,
+                   qi: IF.jumping,
+                   Pi: IF.crouching,
+                   Ti: IF.cameraPitch,
+                   di: IF.armSwinging,
+                   Xi: null !== (sF = FF.UKF) && void 0 !== sF ? sF : AF().copy(GF, FF.camera.ccF()),
+                   yi: IF.cameraDirection,
+                   li: (0, KF.getLastReceivedPacketId)(),
+                   Hi: FF.rQ,
+                   Oi: IF.bunnyHopDisabled,
+                   Ui: IF.toggleFly,
+ ... (2 more added lines; see GitHub link above)
```

#### 2892. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25077` → after: `L24875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24875) · [Before (L25077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25077)

```diff
-               isNaN(ws.kr) && (console.error("speed was NaN! Setting to 0"), ws.kr = 0);
+               isNaN(QF.ai) && (console.error("speed was NaN! Setting to 0"), QF.ai = 0);
```

#### 2893. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25091` → after: `L24889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24889) · [Before (L25091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25091)

```diff
-               Ls.pitch = ss.camera.pitch, Vs.speed = xs.speed, 0 === Ls.pitch && (Vs.speed *= 1.3), (0, fs.sendColyMessage)(Ys.wi, ws)
+               YF.pitch = FF.camera.pitch, zF.speed = IF.speed, 0 === YF.pitch && (zF.speed *= 1.3), (0, KF.sendColyMessage)(uF.ti, QF)
```

#### 2894. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25101` → after: `L24899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24899) · [Before (L25101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25101)

```diff
-   42279: (ss, ds, xs) => {
+   41979: (FF, cF, IF) => {
```

#### 2895. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25105-L25113` → after: `L24903-L24911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24903-L24911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24903-L24911) · [Before (L25105-L25113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25105-L25113)

```diff
-     var fs = xs(41014),
-       Bs = xs(8215),
-       Gs = xs(4348),
-       Ys = xs(39488),
-       Xs = xs(19),
-       rs = xs(39486),
-       Es = xs(39531),
-       qs = xs(2807),
-       Ns = xs(42284);
+     var KF = IF(40773),
+       sF = IF(8275),
+       AF = IF(4290),
+       uF = IF(39344),
+       iF = IF(34),
+       bF = IF(39339),
+       oF = IF(39386),
+       rF = IF(2707),
+       GF = IF(41983);
```

#### 2896. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25117` → after: `L24915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24915) · [Before (L25117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25117)

```diff
-       return "water" === (0, fs.k)(ss)
+       return "water" === (0, KF.l)(FF)
```

#### 2897. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25153-L25154` → after: `L24951-L24952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24951-L24952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24951-L24952) · [Before (L25153-L25154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25153-L25154)

```diff
-         pH: (ss, ds) => {
-           ds.rules = new Ns.g({
+         PD: (FF, cF) => {
+           cF.rules = new GF.j({
```

#### 2898. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25156-L25157` → after: `L24954-L24955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24954-L24955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24954-L24955) · [Before (L25156-L25157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25156-L25157)

```diff
-               const fs = (0, Ys.e)(ss);
-               (0, Gs.p)("audio") && (0, Gs.k)("audio", `water: play ${null!==fs&&void 0!==fs?fs:ss} volume ${ds.toFixed(2)}`), fs && rs.b.play(fs, ds).rate(xs)
+               const KF = (0, uF.h)(FF);
+               (0, AF.o)("audio") && (0, AF.i)("audio", `water: play ${null!==KF&&void 0!==KF?KF:FF} volume ${cF.toFixed(2)}`), KF && bF.c.play(KF, cF).rate(IF)
```

#### 2899. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25162` → after: `L24960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24960) · [Before (L25162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25162)

```diff
-               null === (fs = Bs.sound) || void 0 === fs || fs.stop(), Bs.sound = rs.b.play(xs, 0, ss, void 0, void 0, !0), (0, Gs.p)("audio") && (0, Gs.k)("audio", `water: play ${xs} loop`), Fs(Bs, 0), Bs.target = 0
+               null === (KF = sF.sound) || void 0 === KF || KF.stop(), sF.sound = bF.c.play(IF, 0, FF, void 0, void 0, !0), (0, AF.o)("audio") && (0, AF.i)("audio", `water: play ${IF} loop`), BF(sF, 0), sF.target = 0
```

#### 2900. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25182` → after: `L24980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24980) · [Before (L25182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25182)

```diff
-             muffle: Es.e,
+             muffle: oF.d,
```

#### 2901. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25184-L25185` → after: `L24982-L24983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24982-L24983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24982-L24983) · [Before (L25184-L25185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25184-L25185)

```diff
-           }), rs.b.preloadAtIdle(Ns.e), ds.volumeWatch = Xs.k.subscribe("appManagerUpdated|soundVolume", (() => {
-             for (const ss of Ns.d) {
+           }), bF.c.preloadAtIdle(GF.g), cF.volumeWatch = iF.k.subscribe("appManagerUpdated|soundVolume", (() => {
+             for (const FF of GF.e) {
```

#### 2902. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25191` → after: `L24989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24989) · [Before (L25191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25191)

```diff
-         rD: (ss, ds) => {
+         jU: (FF, cF) => {
```

#### 2903. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25198` → after: `L24996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24996) · [Before (L25198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25198)

```diff
-             Gs = null !== (fs = ss.CE.lBs) && void 0 !== fs ? fs : 0;
+             AF = null !== (KF = FF.UG.dAF) && void 0 !== KF ? KF : 0;
```

#### 2904. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25201` → after: `L24999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24999) · [Before (L25201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25201)

```diff
-               xs = ss.uH.qJs(Ys.e_);
+               IF = FF.dD.csF(uF.TE);
```

#### 2905. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25203-L25204` → after: `L25001-L25002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25001-L25002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25001-L25002) · [Before (L25203-L25204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25203-L25204)

```diff
-             const fs = ss.uH.Uss(Ys.e_),
-               Xs = ss.uH.JR(Ys.e_);
+             const KF = FF.dD.P_(uF.TE),
+               iF = FF.dD.VV(uF.TE);
```

#### 2906. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25215` → after: `L25013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25013) · [Before (L25215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25215)

```diff
-             Ls ? Ys.fluidIsWater && !qs || (Ys.fluidIsWater = is(fs.Uq.base, ss.fN)) : Ys.fluidIsWater = !1;
+             YF ? uF.fluidIsWater && !rF || (uF.fluidIsWater = JF(KF.Hk.base, FF.rQ)) : uF.fluidIsWater = !1;
```

#### 2907. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25219` → after: `L25017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25017) · [Before (L25219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25219)

```diff
-               for (const ss of Ns.d) rs.b.preload(ss)
+               for (const FF of GF.e) bF.c.preload(FF)
```

#### 2908. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25221-L25222` → after: `L25019-L25020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25019-L25020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25019-L25020) · [Before (L25221-L25222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25221-L25222)

```diff
-             const Os = (Fs || Ys.eyeInWater) && Vs(ss, Ys.e_, xs),
-               ps = fs.RL,
+             const SF = (BF || uF.eyeInWater) && zF(FF, uF.TE, IF),
+               VF = KF.TB,
```

#### 2909. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25224` → after: `L25022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25022) · [Before (L25224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25224)

```diff
-             ds.zE({
+             cF.mG({
```

#### 2910. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25230` → after: `L25028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25028) · [Before (L25230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25230)

```diff
-               rM: us,
+               KU: tF,
```

#### 2911. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25234` → after: `L25032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25032) · [Before (L25234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25234)

```diff
-               FX: Es,
+               wr: oF,
```

#### 2912. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25243` → after: `L25041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25041) · [Before (L25243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25243)

```diff
-       return ss.uH.sBs(ds).isAlive && xs.physicsState.type === Bs.p.DEFAULT && !xs._flying && !ss.bloxd.getResolvedPhysicsSettings(ds, xs.physicsState).disableFootstepSounds
+       return FF.dD.hsF(cF).isAlive && IF.physicsState.type === sF.n.DEFAULT && !IF._flying && !FF.bloxd.getResolvedPhysicsSettings(cF, IF.physicsState).disableFootstepSounds
```

#### 2913. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25255` → after: `L25053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25053) · [Before (L25255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25255)

```diff
-       return ws(xs.kF(fs, Bs, Gs)) || ws(xs.kF(fs, Bs + 1, Gs))
+       return QF(IF.kS(KF, sF, AF)) || QF(IF.kS(KF, sF + 1, AF))
```

#### 2914. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25258` → after: `L25056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25056) · [Before (L25258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25258)

```diff
-   42431: (ss, ds, xs) => {
+   42133: (FF, cF, IF) => {
```

#### 2915. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25261` → after: `L25059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25059) · [Before (L25261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25261)

```diff
-       h: () => ps
+       f: () => VF
```

#### 2916. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25263-L25274` → after: `L25061-L25072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25061-L25072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25061-L25072) · [Before (L25263-L25274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25263-L25274)

```diff
-     var fs = xs(856),
-       Bs = xs(2822),
-       Gs = xs(1538),
-       Ys = xs(2162),
-       Xs = xs(36458),
-       rs = xs(5902),
-       Es = xs(2817),
-       qs = xs(5436),
-       Ns = xs(38869),
-       Ks = xs(39144),
-       ws = xs(39150),
-       Ls = xs(19);
+     var KF = IF(879),
+       sF = IF(2727),
+       AF = IF(1516),
+       uF = IF(2070),
+       iF = IF(36235),
+       bF = IF(5823),
+       oF = IF(2721),
+       rF = IF(5349),
+       GF = IF(38743),
+       kF = IF(39002),
+       QF = IF(39012),
+       YF = IF(34);
```

#### 2917. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25281` → after: `L25079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25079) · [Before (L25281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25281)

```diff
-       let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ws.y,
+       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QF.s,
```

#### 2918. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25296-L25297` → after: `L25094-L25095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25094-L25095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25094-L25095) · [Before (L25296-L25297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25296-L25297)

```diff
-         ps = new ws.c(Ys, (() => 0), (ss => {
-           (0, Es.f)("memory", ss)
+         VF = new QF.e(uF, (() => 0), (FF => {
+           (0, oF.c)("memory", FF)
```

#### 2919. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25301` → after: `L25099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25099) · [Before (L25301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25301)

```diff
-           const [ds, xs] = ss.mE.Wk, Bs = Math.max(fs.e.defaultChunkHorizAddDistance, ds - Vs);
+           const [cF, IF] = FF.NG.lH, sF = Math.max(KF.g.defaultChunkHorizAddDistance, cF - zF);
```

#### 2920. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25307` → after: `L25105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25105) · [Before (L25307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25307)

```diff
-           return (0, rs.l)(Bs), (0, rs.c)(ss.mE, Gs), (0, Ks.y)(...(0, rs.e)(Gs))
+           return (0, bF.l)(sF), (0, bF.c)(FF.NG, AF), (0, kF.u)(...(0, bF.g)(AF))
```

#### 2921. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25309` → after: `L25107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25107) · [Before (L25309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25309)

```diff
-         return null === xs ? (0, ws.n)(ds) && (Xs = ds) : Gs = -1 / 0, xs
+         return null === IF ? (0, QF.j)(cF) && (iF = cF) : AF = -1 / 0, IF
```

#### 2922. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25311-L25312` → after: `L25109-L25110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25109-L25110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25109-L25110) · [Before (L25311-L25312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25311-L25312)

```diff
-         1 === xs ? gs("shed", ss, fs, ds.memoryBytes()) : console.warn(`wasm memory: shed again (${ss}): shed ${xs}`, fs.wasmMemoryShed)
-       }), (() => ss.mE.Wk[0])), (0, Bs.Z)((() => {
+         1 === IF ? RF("shed", FF, KF, cF.memoryBytes()) : console.warn(`wasm memory: shed again (${FF}): shed ${IF}`, KF.wasmMemoryShed)
+       }), (() => FF.NG.lH[0])), (0, sF.U)((() => {
```

#### 2923. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25320-L25321` → after: `L25118-L25119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25118-L25119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25118-L25119) · [Before (L25320-L25321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25320-L25321)

```diff
-         "inGame" === ss && (Ls.k.unsubscribe(us), (0, qs.h)((() => {
-           ps.reserveAtJoin((0, ws.j)(ds.memoryBytes())), Ns()
+         "inGame" === FF && (YF.k.unsubscribe(tF), (0, rF.e)((() => {
+           VF.reserveAtJoin((0, QF.i)(cF.memoryBytes())), GF()
```

#### 2924. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25345-L25347` → after: `L25143-L25145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25143-L25145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25143-L25145) · [Before (L25345-L25347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25345-L25347)

```diff
-         rs = `${(0,ws.A)(ds)} (${ds}): ${Bs}`,
-         Es = `wasm_memory_${ss}_${ds}_m${(0,Ns.h)(fs)}`;
-       (0, Gs.Zw)(new Error(rs), {
+         bF = `${(0,QF.v)(cF)} (${cF}): ${sF}`,
+         oF = `wasm_memory_${FF}_${cF}_m${(0,GF.k)(KF)}`;
+       (0, AF.nz)(new Error(bF), {
```

#### 2925. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25355` → after: `L25153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25153) · [Before (L25355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25355)

```diff
-   42019: (ss, ds, xs) => {
+   41735: (FF, cF, IF) => {
```

#### 2926. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25357-L25358` → after: `L25155-L25156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25155-L25156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25155-L25156) · [Before (L25357-L25358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25357-L25358)

```diff
-       e: () => Gs,
-       f: () => Ys
+       d: () => AF,
+       e: () => uF
```

#### 2927. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25360-L25361` → after: `L25158-L25159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25158-L25159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25158-L25159) · [Before (L25360-L25361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25360-L25361)

```diff
-     var fs = xs(40457),
-       Bs = xs(4478);
+     var KF = IF(40267),
+       sF = IF(4412);
```

#### 2928. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25366-L25367` → after: `L25164-L25165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25164-L25165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25164-L25165) · [Before (L25366-L25367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25366-L25367)

```diff
-       } = ss.CE;
-       return "mK" in ds && ds._gl.isContextLost()
+       } = FF.UG;
+       return "EY" in cF && cF._gl.isContextLost()
```

#### 2929. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25374` → after: `L25172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25172) · [Before (L25374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25374)

```diff
-       if (!("f_" in ss)) {
+       if (!("Iw" in FF)) {
```

#### 2930. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25377` → after: `L25175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25175) · [Before (L25377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25377)

```diff
-         const ss = (0, Bs.j)();
+         const FF = (0, sF.i)();
```

#### 2931. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25380` → after: `L25178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25178) · [Before (L25380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25380)

```diff
-           Xs = (0, fs.d)(ds);
+           iF = (0, KF.b)(cF);
```

#### 2932. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25385-L25386` → after: `L25183-L25184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25183-L25184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25183-L25184) · [Before (L25385-L25386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25385-L25386)

```diff
-       const Ys = ss.IK(),
-         Xs = Ys.mK.add((() => {
+       const uF = FF.gY(),
+         iF = uF.EY.add((() => {
```

#### 2933. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25393-L25394` → after: `L25191-L25192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25191-L25192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25191-L25192) · [Before (L25393-L25394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25393-L25394)

```diff
-         rs = ss.f_.addOnce((() => {
-           Ys.mK.remove(Xs)
+         bF = FF.Iw.addOnce((() => {
+           uF.EY.remove(iF)
```

#### 2934. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25397` → after: `L25195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25195) · [Before (L25397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25397)

```diff
-         Ys.mK.remove(Xs), ss.f_.remove(rs)
+         uF.EY.remove(iF), FF.Iw.remove(bF)
```

#### 2935. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25401` → after: `L25199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25199) · [Before (L25401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25401)

```diff
-   42548: (ss, ds, xs) => {
+   42257: (FF, cF, IF) => {
```

#### 2936. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25407-L25414` → after: `L25205-L25212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25205-L25212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25205-L25212) · [Before (L25407-L25414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25407-L25414)

```diff
-     var fs = xs(724),
-       Bs = xs(849),
-       Gs = xs(1820),
-       Ys = xs(2156),
-       Xs = xs(1831),
-       rs = xs(39642),
-       Es = xs(1034),
-       qs = xs(4495);
+     var KF = IF(727),
+       sF = IF(867),
+       AF = IF(1749),
+       uF = IF(2065),
+       iF = IF(1756),
+       bF = IF(39494),
+       oF = IF(1048),
+       rF = IF(4430);
```

#### 2937. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25417` → after: `L25215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25215) · [Before (L25417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25417)

```diff
-       (0, Ys.reportClientError)("matchmake_failed", ss, fs.i[fs.i.SHADER_PACK])
+       (0, uF.reportClientError)("matchmake_failed", FF, KF.j[KF.j.SHADER_PACK])
```

#### 2938. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25425` → after: `L25223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25223) · [Before (L25425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25425)

```diff
-           } = await xs.e(157).then((() => xs(8421)));
+           } = await IF.e(157).then((() => IF(8456)));
```

#### 2939. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25436` → after: `L25234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25234) · [Before (L25436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25436)

```diff
-       fs && null !== Ys && await Xs.b.reportShaderPackSession(ss, {
+       KF && null !== uF && await iF.d.reportShaderPackSession(FF, {
```

#### 2940. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25439` → after: `L25237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25237) · [Before (L25439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25439)

```diff
-         game: (0, Gs.f)(ds, Bs.C, "other"),
+         game: (0, AF.d)(cF, sF.v, "other"),
```

#### 2941. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25445` → after: `L25243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25243) · [Before (L25445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25445)

```diff
-   36551: (ss, ds, xs) => {
+   36347: (FF, cF, IF) => {
```

#### 2942. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25450` → after: `L25248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25248) · [Before (L25450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25450)

```diff
-       d: () => fs
+       e: () => KF
```

#### 2943. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25453` → after: `L25251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25251) · [Before (L25453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25453)

```diff
-   42977: (ss, ds, xs) => {
+   42677: (FF, cF, IF) => {
```

#### 2944. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25456-L25457` → after: `L25254-L25255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25254-L25255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25254-L25255) · [Before (L25456-L25457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25456-L25457)

```diff
-       f: () => Xs,
-       j: () => rs
+       e: () => iF,
+       f: () => bF
```

#### 2945. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25468` → after: `L25266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25266) · [Before (L25468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25468)

```diff
-       return fs.set(ss, (null !== (ds = fs.get(ss)) && void 0 !== ds ? ds : 0) + 1), Gs(), () => {
+       return KF.set(FF, (null !== (cF = KF.get(FF)) && void 0 !== cF ? cF : 0) + 1), AF(), () => {
```

#### 2946. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25482` → after: `L25280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25280) · [Before (L25482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25482)

```diff
-   43146: (ss, ds, xs) => {
+   42853: (FF, cF, IF) => {
```

#### 2947. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25484-L25485` → after: `L25282-L25283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25282-L25283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25282-L25283) · [Before (L25484-L25485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25484-L25485)

```diff
-       d: () => fs,
-       h: () => Gs,
+       c: () => KF,
+       g: () => AF,
```

#### 2948. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25520` → after: `L25318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25318) · [Before (L25520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25520)

```diff
-   43129: (ss, ds, xs) => {
+   42826: (FF, cF, IF) => {
```

#### 2949. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25522` → after: `L25320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25320) · [Before (L25522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25522)

```diff
-       d: () => Bs
+       b: () => sF
```

#### 2950. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25524` → after: `L25322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25322) · [Before (L25524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25524)

```diff
-     var fs = xs(2304);
+     var KF = IF(2240);
```

#### 2951. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25527` → after: `L25325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25325) · [Before (L25527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25527)

```diff
-       return (0, fs.q)(ss, ds) < xs
+       return (0, KF.l)(FF, cF) < IF
```

#### 2952. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25530` → after: `L25328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25328) · [Before (L25530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25530)

```diff
-   40184: (ss, ds, xs) => {
+   40001: (FF, cF, IF) => {
```

#### 2953. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25532` → after: `L25330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25330) · [Before (L25532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25532)

```diff
-       e: () => fs.f
+       b: () => KF.g
```

#### 2954. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25534` → after: `L25332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25332) · [Before (L25534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25534)

```diff
-     var fs = xs(11351)
+     var KF = IF(11284)
```

#### 2955. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25536` → after: `L25334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25334) · [Before (L25536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25536)

```diff
-   40188: (ss, ds, xs) => {
+   40010: (FF, cF, IF) => {
```

#### 2956. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25538` → after: `L25336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25336) · [Before (L25538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25538)

```diff
-       d: () => fs.n
+       e: () => KF.m
```

#### 2957. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25540` → after: `L25338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25338) · [Before (L25540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25540)

```diff
-     var fs = xs(40190)
+     var KF = IF(40013)
```

#### 2958. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25542` → after: `L25340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25340) · [Before (L25542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25542)

```diff
-   40177: (ss, ds, xs) => {
+   39998: (FF, cF, IF) => {
```

#### 2959. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25546` → after: `L25344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25344) · [Before (L25546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25546)

```diff
-     const fs = [() => xs(40184).e, () => xs(40188).d, () => xs(39692).d, () => xs(40248).d, () => xs(40847).getCaughtUpMeshRotation, () => xs(40880).tickMovementPrePhysics, () => xs(40909).d, () => [xs(40971).tickMovementInputsPrePhysics, xs(41027).w, xs(41260).e, xs(41280).d], ( … [truncated]
+     const KF = [() => IF(40001).b, () => IF(40010).e, () => IF(39537).b, () => IF(40053).g, () => IF(40623).getCaughtUpMeshRotation, () => IF(40659).tickMovementPrePhysics, () => IF(40680).d, () => [IF(40739).tickMovementInputsPrePhysics, IF(40780).s, IF(40993).d, IF(41011).d], ( … [truncated]
```

#### 2960. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25549` → after: `L25347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25347) · [Before (L25549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25549)

```diff
-       return await ss(), xs(43121)
+       return await FF(), IF(42822)
```

#### 2961. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25552` → after: `L25350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25350) · [Before (L25552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25552)

```diff
-   43121: (ss, ds, xs) => {
+   42822: (FF, cF, IF) => {
```

#### 2962. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25554` → after: `L25352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25352) · [Before (L25554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25554)

```diff
-       InGameUi: () => Bs.b,
+       InGameUi: () => sF.e,
```

#### 2963. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25562-L25569` → after: `L25360-L25367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25360-L25367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25360-L25367) · [Before (L25562-L25569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25562-L25569)

```diff
-     var fs = xs(39501),
-       Bs = xs(39665),
-       Gs = xs(1339),
-       Ys = xs(2912),
-       Xs = xs(11193),
-       rs = xs(1446),
-       Es = xs(1536),
-       qs = xs(8247);
+     var KF = IF(39357),
+       sF = IF(39518),
+       AF = IF(1322),
+       uF = IF(2811),
+       iF = IF(11115),
+       bF = IF(1413),
+       oF = IF(1509),
+       rF = IF(8304);
```

#### 2964. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25585-L25586` → after: `L25383-L25384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25383-L25384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25383-L25384) · [Before (L25585-L25586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25585-L25586)

```diff
-         const ds = "string" === typeof ss ? ss : JSON.stringify(ss);
-         return Promise.reject(new Error(`Matchmake answer holds no seat (${typeof ss}): ${String(ds).slice(0,150)}`))
+         const cF = "string" === typeof FF ? FF : JSON.stringify(FF);
+         return Promise.reject(new Error(`Matchmake answer holds no seat (${typeof FF}): ${String(cF).slice(0,150)}`))
```

#### 2965. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25591` → after: `L25389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25389) · [Before (L25591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25591)

```diff
-           if (ss.aborted) return void fs((0, rs.e)(ss));
+           if (FF.aborted) return void KF((0, bF.g)(FF));
```

#### 2966. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25594` → after: `L25392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25392) · [Before (L25594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25594)

```diff
-               Bs.giveUp((0, rs.e)(ss))
+               sF.giveUp((0, bF.g)(FF))
```

#### 2967. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25605` → after: `L25403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25403) · [Before (L25605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25605)

```diff
-         return null !== (ss = null === (ds = this.seatRequest) || void 0 === ds ? void 0 : ds.leg) && void 0 !== ss ? ss : this.lastLeg
+         return null !== (FF = null === (cF = this.seatRequest) || void 0 === cF ? void 0 : cF.leg) && void 0 !== FF ? FF : this.lastLeg
```

#### 2968. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25609` → after: `L25407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25407) · [Before (L25609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25609)

```diff
-         if (null !== xs && void 0 !== xs && xs.givenUp) throw new qs.i(xs.leg);
+         if (null !== IF && void 0 !== IF && IF.givenUp) throw new rF.g(IF.leg);
```

#### 2969. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25616-L25617` → after: `L25414-L25415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25414-L25415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25414-L25415) · [Before (L25616-L25617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25616-L25617)

```diff
-         this.reject = ss, this.room = null, this.opened = !1, this.wasGivenUp = !1, this.countdown = void 0, this.countdown = new qs.e((() => {
-           this.giveUp(new qs.i(this.leg))
+         this.reject = FF, this.room = null, this.opened = !1, this.wasGivenUp = !1, this.countdown = void 0, this.countdown = new rF.d((() => {
+           this.giveUp(new rF.g(this.leg))
```

#### 2970. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25631` → after: `L25429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25429) · [Before (L25631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25631)

```diff
-             this.opened = !0, this.countdown.socketOpened(), (0, Es.K)("wasm_socket_open", performance.now())
+             this.opened = !0, this.countdown.socketOpened(), (0, oF.D)("wasm_socket_open", performance.now())
```

#### 2971. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25648-L25666` → after: `L25446-L25464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25446-L25464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25446-L25464) · [Before (L25648-L25666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25648-L25666)

```diff
-     var ws = xs(1429),
-       Ls = xs(41994),
-       Vs = xs(42052),
-       Fs = xs(38862),
-       is = xs(16),
-       Os = xs(39612),
-       ps = xs(39624),
-       us = xs(4495),
-       gs = xs(36551),
-       es = xs(1108),
-       Rs = xs(40469),
-       Ss = xs(6126),
-       bs = xs(1621),
-       Ws = xs(2807),
-       cs = xs(40173),
-       Hs = xs(2367),
- ... (3 more removed lines; see GitHub link above)
+     var QF = IF(1400),
+       YF = IF(41704),
+       zF = IF(41776),
+       BF = IF(38732),
+       JF = IF(26),
+       SF = IF(39468),
+       VF = IF(39476),
+       tF = IF(4430),
+       RF = IF(36347),
+       pF = IF(1122),
+       fF = IF(40286),
+       MF = IF(6036),
+       eF = IF(1582),
+       DF = IF(2707),
+       LF = IF(39987),
+       CF = IF(2300),
+ ... (3 more added lines; see GitHub link above)
```

#### 2972. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25670-L25671` → after: `L25468-L25469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25468-L25469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25468-L25469) · [Before (L25670-L25671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25670-L25671)

```diff
-           const xs = (0, Ws.e)();
-           if (!xs || null !== (ds = xs.uH.vJs(xs.I5)) && void 0 !== ds && ds.crouching) return !1;
+           const IF = (0, DF.h)();
+           if (!IF || null !== (cF = IF.dD.tsF(IF.lN)) && void 0 !== cF && cF.crouching) return !1;
```

#### 2973. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25673` → after: `L25471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25471) · [Before (L25673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25673)

```diff
-           return (0, Ts.d)(fs.getLifeformEyePos(xs.I5, !1), ss, fs.getBlockReach(xs.I5))
+           return (0, qF.b)(KF.getLifeformEyePos(IF.lN, !1), FF, KF.getBlockReach(IF.lN))
```

#### 2974. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25680-L25682` → after: `L25478-L25480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25478-L25480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25478-L25480) · [Before (L25680-L25682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25680-L25682)

```diff
-               oB: !1,
-               gB: ss,
-               eB: null
+               sG: !1,
+               Zu: FF,
+               ju: null
```

#### 2975. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25684` → after: `L25482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25482) · [Before (L25684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25684)

```diff
-             (0, Us.sendColyMessage)(Ys.Xh, {
+             (0, aF.sendColyMessage)(uF.Sh, {
```

#### 2976. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25686-L25687` → after: `L25484-L25485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25484-L25485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25484-L25485) · [Before (L25686-L25687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25686-L25687)

```diff
-               lB: vs.d.DownFirePrimary
-             }, !0), (0, Us.sendColyMessage)(Ys.Xh, {
+               KG: xF.b.DownFirePrimary
+             }, !0), (0, aF.sendColyMessage)(uF.Sh, {
```

#### 2977. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25689` → after: `L25487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25487) · [Before (L25689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25689)

```diff
-               lB: vs.d.UpFirePrimary
+               KG: xF.b.UpFirePrimary
```

#### 2978. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25694` → after: `L25492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25492) · [Before (L25694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25694)

```diff
-     var Cs = xs(467),
+     var dF = IF(462),
```

#### 2979. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25696-L25697` → after: `L25494-L25495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25494-L25495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25494-L25495) · [Before (L25696-L25697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25696-L25697)

```diff
-       zs = xs(41679);
-     const as = "custom-button-";
+       yF = IF(41432);
+     const lF = "custom-button-";
```

#### 2980. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25700` → after: `L25498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25498) · [Before (L25700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25700)

```diff
-       (0, Us.sendColyMessage)(Ys.hi, ss, !0)
+       (0, aF.sendColyMessage)(uF.bi, FF, !0)
```

#### 2981. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25704-L25706` → after: `L25502-L25504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25502-L25504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25502-L25504) · [Before (L25704-L25706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25704-L25706)

```diff
-       (0, Us.sendColyMessage)(Ys.ji, {
-         gr: ss,
-         er: "a"
+       (0, aF.sendColyMessage)(uF.fi, {
+         mu: FF,
+         nu: "a"
```

#### 2982. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25711-L25712` → after: `L25509-L25510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25509-L25510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25509-L25510) · [Before (L25711-L25712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25711-L25712)

```diff
-         const ds = (0, Ws.e)();
-         for (const xs of ds.inputs.down.eventNames()) xs.startsWith(as) && ds.inputs.unbind(xs);
+         const cF = (0, DF.h)();
+         for (const IF of cF.inputs.down.eventNames()) IF.startsWith(lF) && cF.inputs.unbind(IF);
```

#### 2983. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25718` → after: `L25516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25516) · [Before (L25718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25718)

```diff
-           const ss = as + xs;
+           const FF = lF + IF;
```

#### 2984. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25731` → after: `L25529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25529) · [Before (L25731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25731)

```diff
-         xs ? ls(as + ds) : os(as + ds)
+         IF ? HF(lF + cF) : OF(lF + cF)
```

#### 2985. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25734` → after: `L25532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25532) · [Before (L25734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25734)

```diff
-         zs.g.setMultiplierType(zs.d, ss)
+         yF.i.setMultiplierType(yF.e, FF)
```

#### 2986. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25737-L25740` → after: `L25535-L25538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25535-L25538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25535-L25538) · [Before (L25737-L25740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25737-L25740)

```diff
-         (0, Us.sendColyMessage)(Ys.Mj);
-         const ss = (0, Ws.e)(),
-           ds = ss.uH.Uss(ss.I5);
-         ds && (As().set(ds.RL, 0, 0, 0), As().set(ds.Fss, 0, 0, 0), As().set(ds.Oss, 0, 0, 0))
+         (0, aF.sendColyMessage)(uF.Cj);
+         const FF = (0, DF.h)(),
+           cF = FF.dD.P_(FF.lN);
+         cF && (XF().set(cF.TB, 0, 0, 0), XF().set(cF.Y_, 0, 0, 0), XF().set(cF.B_, 0, 0, 0))
```

#### 2987. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25744-L25745` → after: `L25542-L25543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25542-L25543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25542-L25543) · [Before (L25744-L25745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25744-L25745)

```diff
-         ds = ss, (0, Us.sendColyMessage)(Ys.ck, {
-           bX: ds
+         cF = FF, (0, aF.sendColyMessage)(uF.Yj, {
+           Kb: cF
```

#### 2988. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25749-L25752` → after: `L25547-L25550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25547-L25550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25547-L25550) · [Before (L25749-L25752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25749-L25752)

```diff
-     var Is = xs(41440),
-       Qs = xs(19),
-       ks = xs(39952),
-       Ps = xs(2407);
+     var hF = IF(41174),
+       mF = IF(34),
+       nF = IF(39793),
+       ZF = IF(2340);
```

#### 2989. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25778` → after: `L25576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25576) · [Before (L25778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25778)

```diff
-         Wr: Gs
+         yu: AF
```

#### 2990. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25805` → after: `L25603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25603) · [Before (L25805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25805)

```diff
-         Wr: Gs,
+         yu: AF,
```

#### 2991. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25814` → after: `L25612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25612) · [Before (L25814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25814)

```diff
-       crafting: (0, Ps.r)((function() {
+       crafting: (0, ZF.l)((function() {
```

#### 2992. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25819-L25821` → after: `L25617-L25619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25617-L25619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25617-L25619) · [Before (L25819-L25821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25819-L25821)

```diff
-         const ss = (0, Ws.e)(),
-           ds = ss.I5;
-         if (!ss.uH.ZJs(ds)) return Ms = {
+         const FF = (0, DF.h)(),
+           cF = FF.lN;
+         if (!FF.dD.MsF(cF)) return NF = {
```

#### 2993. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25826` → after: `L25624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25624) · [Before (L25826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25826)

```diff
-         const xs = ss.uH.TJs(ds),
+         const IF = FF.dD.psF(cF),
```

#### 2994. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25834` → after: `L25632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25632) · [Before (L25834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25834)

```diff
-             } = fs.getRecipesForItem(ds, ss.name)[ss.Wr];
+             } = KF.getRecipesForItem(cF, FF.name)[FF.yu];
```

#### 2995. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25837` → after: `L25635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25635) · [Before (L25837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25837)

```diff
-               Wr: ss.Wr,
+               yu: FF.yu,
```

#### 2996. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25849` → after: `L25647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25647) · [Before (L25849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25849)

```diff
-       }), [...Ps.f, "syncedInvenFromServer", "craftingRecipesEdited", ts])
+       }), [...ZF.d, "syncedInvenFromServer", "craftingRecipesEdited", wF])
```

#### 2997. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25860` → after: `L25658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25658) · [Before (L25860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25860)

```diff
-         } = (0, Ws.d)(), Gs = (0, Ws.e)().I5;
+         } = (0, DF.d)(), AF = (0, DF.h)().lN;
```

#### 2998. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25871` → after: `L25669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25669) · [Before (L25871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25871)

```diff
-         for (let rs = 0; rs < ks.g; rs++) {
+         for (let bF = 0; bF < nF.f; bF++) {
```

#### 2999. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25893` → after: `L25691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25691) · [Before (L25893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25893)

```diff
-         ns = ss, Qs.k.EE(ts)
+         jF = FF, mF.k.YG(wF)
```

#### 3000. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25898` → after: `L25696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25696) · [Before (L25898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25898)

```diff
-           Wr: xs,
+           yu: IF,
```

#### 3001. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25901` → after: `L25699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25699) · [Before (L25901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25901)

```diff
-         const Bs = (0, Ws.e)(),
+         const sF = (0, DF.h)(),
```

#### 3002. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25903-L25905` → after: `L25701-L25703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25701-L25703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25701-L25703) · [Before (L25903-L25905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25903-L25905)

```diff
-           Xs = Gs.craftingManager.craftItem(Bs.I5, Bs.uH.TJs(Bs.I5), ds, xs, null !== fs && void 0 !== fs ? fs : 1 / 0);
-         if (Xs.cr > 0) {
-           const ss = Gs.client.inventoryPrediction.record(Is.b.craft(Gs.craftingManager, Bs.I5, ds, xs, Xs.cr));
+           iF = AF.craftingManager.craftItem(sF.lN, sF.dD.psF(sF.lN), cF, IF, null !== KF && void 0 !== KF ? KF : 1 / 0);
+         if (iF.lu > 0) {
+           const FF = AF.client.inventoryPrediction.record(hF.b.craft(AF.craftingManager, sF.lN, cF, IF, iF.lu));
```

#### 3003. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25907-L25911` → after: `L25705-L25709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25705-L25709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25705-L25709) · [Before (L25907-L25911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25907-L25911)

```diff
-             (0, Us.sendColyMessage)(Ys.oh, {
-               br: ss,
-               Wr: ds,
-               cr: xs,
-               uB: fs
+             (0, aF.sendColyMessage)(uF.mh, {
+               Xu: FF,
+               yu: cF,
+               lu: IF,
+               Gu: KF
```

#### 3004. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25913` → after: `L25711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25711) · [Before (L25913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25913)

```diff
-           }(ds, xs, Xs.cr, ss)
+           }(cF, IF, iF.lu, FF)
```

#### 3005. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25924-L25925` → after: `L25722-L25723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25722-L25723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25722-L25723) · [Before (L25924-L25925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25924-L25925)

```diff
-           Gs = (0, Ws.e)(),
-           Xs = Bs.craftingManager.salvageItem(Gs.uH.TJs(Gs.I5), ds, xs, fs);
+           AF = (0, DF.h)(),
+           iF = sF.craftingManager.salvageItem(AF.dD.psF(AF.lN), cF, IF, KF);
```

#### 3006. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25927-L25930` → after: `L25725-L25728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25725-L25728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25725-L25728) · [Before (L25927-L25930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25927-L25930)

```diff
-         return Xs && (rs = ds, Es = fs, qs = Bs.client.inventoryPrediction.record(Is.b.salvage(Bs.craftingManager, ds, fs)), (0, Us.sendColyMessage)(Ys.Nj, {
-           zB: rs,
-           aB: Es,
-           uB: qs
+         return iF && (bF = cF, oF = KF, rF = sF.client.inventoryPrediction.record(hF.b.salvage(sF.craftingManager, cF, KF)), (0, aF.sendColyMessage)(uF.Fj, {
+           AG: bF,
+           uG: oF,
+           Gu: rF
```

#### 3007. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25940-L25943` → after: `L25738-L25741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25738-L25741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25738-L25741) · [Before (L25940-L25943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25940-L25943)

```diff
-         Bs = ds, Gs = xs, Xs = fs, (0, Us.sendColyMessage)(Ys.zh, {
-           Hr: Bs,
-           Ur: Gs,
-           vr: Xs
+         sF = cF, AF = IF, iF = KF, (0, aF.sendColyMessage)(uF.sh, {
+           Db: sF,
+           Cb: AF,
+           Lb: iF
```

#### 3008. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25947-L25957` → after: `L25745-L25755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25745-L25755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25745-L25755) · [Before (L25947-L25957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25947-L25957)

```diff
-     var xj = xs(40190),
-       fj = xs(40812),
-       Jj = xs(856),
-       Bj = xs(11351),
-       Gj = xs(8215),
-       Yj = xs(735),
-       Xj = xs(5881),
-       rj = xs(40821),
-       Ej = xs(41419),
-       qj = xs(43134);
-     const Nj = Jj.e.entityInteractReach + 1;
+     var cc = IF(40013),
+       Ic = IF(40592),
+       Kc = IF(879),
+       sc = IF(11284),
+       Ac = IF(8275),
+       uc = IF(736),
+       ic = IF(5801),
+       bc = IF(40602),
+       oc = IF(41153),
+       rc = IF(42834);
+     const Gc = Kc.g.entityInteractReach + 1;
```

#### 3009. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25961` → after: `L25759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25759) · [Before (L25961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25961)

```diff
-       return null !== (ds = rj.b.aimsFromBody(ss) ? ss.sJs : null) && void 0 !== ds ? ds : ss.camera.Gds()
+       return null !== (cF = bc.e.aimsFromBody(FF) ? FF.UKF : null) && void 0 !== cF ? cF : FF.camera.ccF()
```

#### 3010. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25966-L25967` → after: `L25764-L25765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25764-L25765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25764-L25765) · [Before (L25966-L25967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25966-L25967)

```diff
-       const Bs = (0, Ws.e)(),
-         Gs = null !== (ds = null === (xs = Bs.uH.UJs(Bs.I5)) || void 0 === xs ? void 0 : xs.selectedItem) && void 0 !== ds ? ds : null,
+       const sF = (0, DF.h)(),
+         AF = null !== (cF = null === (IF = sF.dD.RsF(sF.lN)) || void 0 === IF ? void 0 : IF.selectedItem) && void 0 !== cF ? cF : null,
```

#### 3011. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25969` → after: `L25767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25767) · [Before (L25969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25969)

```diff
-       if ((0, Xj.c)(null === Gs || void 0 === Gs ? void 0 : Gs.typeObj.type) && Bs.uH.vJs(Bs.I5).crouching) return;
+       if ((0, ic.d)(null === AF || void 0 === AF ? void 0 : AF.typeObj.type) && sF.dD.tsF(sF.lN).crouching) return;
```

#### 3012. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25971` → after: `L25769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25769) · [Before (L25971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25971)

```diff
-         const ds = (0, Ws.e)().uH.gjs((0, Ws.e)().I5).position;
+         const cF = (0, DF.h)().dD.fFF((0, DF.h)().lN).position;
```

#### 3013. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25975` → after: `L25773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25773) · [Before (L25975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25975)

```diff
-       }(Ys) ? Ws.g.localPlayerPickActionHelper.pickCameraRayEntity(ss, Jj.e.entityInteractReach) : null;
+       }(uF) ? DF.l.localPlayerPickActionHelper.pickCameraRayEntity(FF, Kc.g.entityInteractReach) : null;
```

#### 3014. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25977` → after: `L25775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25775) · [Before (L25977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25977)

```diff
-         const ds = (0, Ws.e)(),
+         const cF = (0, DF.h)(),
```

#### 3015. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25979` → after: `L25777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25777) · [Before (L25979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25979)

```diff
-           fs = null === ds.sJs || ss === ds.sJs ? ds.Zfs : ds.pickBlock(null, ss, xs.getBlockReach(ds.I5), ds.yfs);
+           KF = null === cF.UKF || FF === cF.UKF ? cF.fKF : cF.pickBlock(null, FF, IF.getBlockReach(cF.lN), cF.pKF);
```

#### 3016. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25982` → after: `L25780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25780) · [Before (L25982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25982)

```diff
-           vds: Bs,
+           McF: sF,
```

#### 3017. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25985` → after: `L25783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25783) · [Before (L25985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25985)

```diff
-         if ((0, Bj.n)((0, Bj.d)(Bs))) return Bj.f[Bs].meta.open ? qj.h.close : qj.h.open;
+         if ((0, sc.r)((0, sc.f)(sF))) return sc.g[sF].meta.open ? rc.f.close : rc.f.open;
```

#### 3018. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25989` → after: `L25787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25787) · [Before (L25989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25989)

```diff
-         if ((0, Ej.k)(Ys) || (0, Ej.z)(Ys, xs.playerCanChangePos(ds.I5, ...Gs))) return qj.h.open;
+         if ((0, oc.g)(uF) || (0, oc.w)(uF, IF.playerCanChangePos(cF.lN, ...AF))) return rc.f.open;
```

#### 3019. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25991` → after: `L25789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25789) · [Before (L25991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L25991)

```diff
-       }(ss)) && void 0 !== fs ? fs : Xs ? function(ss, ds, xs) {
+       }(FF)) && void 0 !== KF ? KF : iF ? function(FF, cF, IF) {
```

#### 3020. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26000-L26002` → after: `L25798-L25800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25798-L25800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25798-L25800) · [Before (L26000-L26002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26000-L26002)

```diff
-           Es = (0, Ej.w)(Ys, Gs, ds);
-         if (null !== Es) return "Milk" === Es ? qj.h.milk : "Sheared" === (null === rs || void 0 === rs ? void 0 : rs.metaInfo) ? void 0 : qj.h.shear;
-         const qs = null !== (fs = null === rs || void 0 === rs ? void 0 : rs.ownerDbId) && void 0 !== fs ? fs : null,
+           oF = (0, oc.r)(uF, AF, cF);
+         if (null !== oF) return "Milk" === oF ? rc.f.milk : "Sheared" === (null === bF || void 0 === bF ? void 0 : bF.metaInfo) ? void 0 : rc.f.shear;
+         const rF = null !== (KF = null === bF || void 0 === bF ? void 0 : bF.ownerDbId) && void 0 !== KF ? KF : null,
```

#### 3021. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26004-L26012` → after: `L25802-L25810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25802-L25810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25802-L25810) · [Before (L26004-L26012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26004-L26012)

```diff
-         if ((0, Ej.j)(Gs, Ys)) {
-           if (null === qs && (0, Ej.v)(Gs, Ys)) return qj.h.tame;
-           const ss = null === qs && (0, Ej.r)(Gs, Ys) ? (0, Ej.y)(Gs) : void 0;
-           return void 0 !== ss ? (0, qj.s)(ss) : Ns && (0, Ej.o)(Gs, Ys) ? qj.h.feed : void 0
-         }
-         const Ks = (0, Ws.e)(),
-           ws = Ks.uH.qJs(Ks.I5).physicsState.type === Gj.p.DEFAULT,
-           Ls = null === xs || (0, Xj.c)(xs.typeObj.type);
-         return "Saddled" === (null === rs || void 0 === rs ? void 0 : rs.metaInfo) && ws && Ls && (null === qs || Ns) ? qj.h.ride : void 0
+         if ((0, oc.f)(AF, uF)) {
+           if (null === rF && (0, oc.q)(AF, uF)) return rc.f.tame;
+           const FF = null === rF && (0, oc.m)(AF, uF) ? (0, oc.t)(AF) : void 0;
+           return void 0 !== FF ? (0, rc.G)(FF) : GF && (0, oc.l)(AF, uF) ? rc.f.feed : void 0
+         }
+         const kF = (0, DF.h)(),
+           QF = kF.dD.csF(kF.lN).physicsState.type === Ac.n.DEFAULT,
+           YF = null === IF || (0, ic.d)(IF.typeObj.type);
+         return "Saddled" === (null === bF || void 0 === bF ? void 0 : bF.metaInfo) && QF && YF && (null === rF || GF) ? rc.f.ride : void 0
```

#### 3022. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26017` → after: `L25815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25815) · [Before (L26017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26017)

```diff
-       const xs = (0, Ws.e)().uH.gjs(ss);
+       const IF = (0, DF.h)().dD.fFF(FF);
```

#### 3023. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26023-L26024` → after: `L25821-L25822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25821-L25822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25821-L25822) · [Before (L26023-L26024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26023-L26024)

```diff
-       const Bs = (0, Ws.e)();
-       if (null !== (xs = Bs.sV[Bs.I5][ss]) && void 0 !== xs && xs.interactable) return !0;
+       const sF = (0, DF.h)();
+       if (null !== (IF = sF.cJ[sF.lN][FF]) && void 0 !== IF && IF.interactable) return !0;
```

#### 3024. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26029` → after: `L25827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25827) · [Before (L26029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26029)

```diff
-       return null !== Gs && ((0, Ej.j)(Gs, ds) || null !== (0, Ej.w)(ds, Gs, 0) || "Saddled" === (null === (fs = Ys.getColyseusEntity(ss)) || void 0 === fs ? void 0 : fs.metaInfo))
+       return null !== AF && ((0, oc.f)(AF, cF) || null !== (0, oc.r)(cF, AF, 0) || "Saddled" === (null === (KF = uF.getColyseusEntity(FF)) || void 0 === KF ? void 0 : KF.metaInfo))
```

#### 3025. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26036` → after: `L25834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25834) · [Before (L26036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26036)

```diff
-         const ds = (0, Ws.e)(),
+         const cF = (0, DF.h)(),
```

#### 3026. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26040-L26041` → after: `L25838-L25839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25838-L25839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25838-L25839) · [Before (L26040-L26041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26040-L26041)

```diff
-           fs = ds.sV[ds.I5],
-           Bs = ds.uH.gjs(ds.I5).position,
+           KF = cF.cJ[cF.lN],
+           sF = cF.dD.fFF(cF.lN).position,
```

#### 3027. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26049` → after: `L25847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25847) · [Before (L26049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26049)

```diff
-           const [qs, Ns, ws] = ds.uH.gjs(Ks).position, Ls = xs.getColyseusEntity(Ks);
+           const [rF, GF, QF] = cF.dD.fFF(kF).position, YF = IF.getColyseusEntity(kF);
```

#### 3028. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26061-L26062` → after: `L25859-L25860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25859-L25860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25859-L25860) · [Before (L26061-L26062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26061-L26062)

```diff
-       const xs = null === (ds = (0, Ws.e)().uH.nJs(ss)) || void 0 === ds ? void 0 : ds.lifeformType;
-       return Yj.n.includes(xs) ? xs : null
+       const IF = null === (cF = (0, DF.h)().dD.ysF(FF)) || void 0 === cF ? void 0 : cF.lifeformType;
+       return uc.i.includes(IF) ? IF : null
```

#### 3029. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26064` → after: `L25862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25862) · [Before (L26064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26064)

```diff
-     var Oj = xs(2396);
+     var Sc = IF(2331);
```

#### 3030. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26095` → after: `L25893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25893) · [Before (L26095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26095)

```diff
-         }, this.pickaxe = new qj.e, this.touchCandidates = new Fj
+         }, this.pickaxe = new rc.c, this.touchCandidates = new Bc
```

#### 3031. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26099` → after: `L25897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25897) · [Before (L26099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26099)

```diff
-         const fs = (0, Ws.e)(),
+         const KF = (0, DF.h)(),
```

#### 3032. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26102` → after: `L25900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25900) · [Before (L26102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26102)

```diff
-         if ("off" !== gj && null !== (ss = Oj.c.get("canAltAction")) && void 0 !== ss && ss) {
+         if ("off" !== Rc && null !== (FF = Sc.b.get("canAltAction")) && void 0 !== FF && FF) {
```

#### 3033. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26109-L26114` → after: `L25907-L25912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25907-L25912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25907-L25912) · [Before (L26109-L26114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26109-L26114)

```diff
-             const Bs = ds ? Kj(fs) : null !== (Ys = fs.sJs) && void 0 !== Ys ? Ys : fs.camera.Gds(),
-               Ns = fs.uH.JR(fs.I5),
-               Ks = ds && null !== (Xs = null === (rs = fs.Zfs) || void 0 === rs ? void 0 : rs.vds) && void 0 !== Xs ? Xs : 0,
-               ws = ds ? null === (Es = fs.uH.UJs(fs.I5)) || void 0 === Es || null === (qs = Es.selectedItem) || void 0 === qs ? void 0 : qs.name : void 0,
-               Ls = ds && fs.uH.vJs(fs.I5).crouching,
-               Vs = ds ? fs.camera.Rjs : 0,
+             const sF = cF ? kc(KF) : null !== (uF = KF.UKF) && void 0 !== uF ? uF : KF.camera.ccF(),
+               GF = KF.dD.VV(KF.lN),
+               kF = cF && null !== (iF = null === (bF = KF.fKF) || void 0 === bF ? void 0 : bF.McF) && void 0 !== iF ? iF : 0,
+               QF = cF ? null === (oF = KF.dD.RsF(KF.lN)) || void 0 === oF || null === (rF = oF.selectedItem) || void 0 === rF ? void 0 : rF.name : void 0,
+               YF = cF && KF.dD.tsF(KF.lN).crouching,
+               zF = cF ? KF.camera.eFF : 0,
```

#### 3034. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26121` → after: `L25919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25919) · [Before (L26121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26121)

```diff
-                   const ds = (0, fj.l)(null, ss);
+                   const cF = (0, Ic.o)(null, FF);
```

#### 3035. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26125` → after: `L25923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25923) · [Before (L26125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26125)

```diff
-               ss.shown === Ys && ss.label === (null !== fs && void 0 !== fs ? fs : null) || (ss.shown = Ys, ss.label = null !== fs && void 0 !== fs ? fs : null, Gs = !0)
+               FF.shown === uF && FF.label === (null !== KF && void 0 !== KF ? KF : null) || (FF.shown = uF, FF.label = null !== KF && void 0 !== KF ? KF : null, AF = !0)
```

#### 3036. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26129` → after: `L25927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25927) · [Before (L26129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26129)

```diff
-         const Ns = null === (ds = fs.Zfs) || void 0 === ds ? void 0 : ds.vds;
+         const GF = null === (cF = KF.fKF) || void 0 === cF ? void 0 : cF.McF;
```

#### 3037. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26134-L26135` → after: `L25932-L25933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25932-L25933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25932-L25933) · [Before (L26134-L26135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26134-L26135)

```diff
-           this.block.prevBlockId !== ds && (this.block.prevClientOptStr = `${ss.rootName}CrosshairText`, this.block.prevBlockId = ds);
-           const xs = null !== (Ks = Bs.getClientPredictedOption(fs.I5, this.block.prevClientOptStr)) && void 0 !== Ks ? Ks : Bs.getDefaultItemStat(ds, "CrosshairText");
+           this.block.prevBlockId !== cF && (this.block.prevClientOptStr = `${FF.rootName}CrosshairText`, this.block.prevBlockId = cF);
+           const IF = null !== (kF = sF.getClientPredictedOption(KF.lN, this.block.prevClientOptStr)) && void 0 !== kF ? kF : sF.getDefaultItemStat(cF, "CrosshairText");
```

#### 3038. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26140-L26141` → after: `L25938-L25939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25938-L25939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25938-L25939) · [Before (L26140-L26141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26140-L26141)

```diff
-             const ds = (0, Ws.e)(),
-               xs = ds.uH.jBs(ds.I5).fistItem;
+             const cF = (0, DF.h)(),
+               IF = cF.dD.msF(cF.lN).fistItem;
```

#### 3039. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26143` → after: `L25941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25941) · [Before (L26143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26143)

```diff
-             const fs = null !== xs.targetedPosition ? ds.kF(xs.targetedPosition) : 0;
+             const KF = null !== IF.targetedPosition ? cF.kS(IF.targetedPosition) : 0;
```

#### 3040. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26146-L26147` → after: `L25944-L25945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25944-L25945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25944-L25945) · [Before (L26146-L26147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26146-L26147)

```diff
-             if (Bs.getBlockTypeIsHarvestable(ds.I5, fs)) return null;
-             const Gs = null !== (ss = Bs.getItemStat(ds.I5, fs, "harvestLevel")) && void 0 !== ss ? ss : 0;
+             if (sF.getBlockTypeIsHarvestable(cF.lN, KF)) return null;
+             const AF = null !== (FF = sF.getItemStat(cF.lN, KF, "harvestLevel")) && void 0 !== FF ? FF : 0;
```

#### 3041. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26151` → after: `L25949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25949) · [Before (L26151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26151)

```diff
-         return this.target = (0, Ps.v)(ws, {
+         return this.target = (0, ZF.p)(QF, {
```

#### 3042. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26155` → after: `L25953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25953) · [Before (L26155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26155)

```diff
-           blockText: null !== (xs = this.block.text) && void 0 !== xs ? xs : null,
+           blockText: null !== (IF = this.block.text) && void 0 !== IF ? IF : null,
```

#### 3043. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26164` → after: `L25962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25962) · [Before (L26164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26164)

```diff
-           return null !== (ss = null === (ds = Sj) || void 0 === ds ? void 0 : ds.target) && void 0 !== ss ? ss : uj
+           return null !== (FF = null === (cF = Mc) || void 0 === cF ? void 0 : cF.target) && void 0 !== FF ? FF : tc
```

#### 3044. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26169` → after: `L25967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25967) · [Before (L26169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26169)

```diff
-           const xs = (0, Es.X)((() => {
+           const IF = (0, oF.S)((() => {
```

#### 3045. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26182` → after: `L25980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25980) · [Before (L26182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26182)

```diff
-     var cj = xs(40366);
+     var Lc = IF(40162);
```

#### 3046. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26185` → after: `L25983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25983) · [Before (L26185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26185)

```diff
-       return (0, Qs.m)(`otherEntitySettingsClientifiedEId|${(0,Ws.e)().I5}|_isAlive`, ss)
+       return (0, mF.o)(`otherEntitySettingsClientifiedEId|${(0,DF.h)().lN}|_isAlive`, FF)
```

#### 3047. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26192-L26194` → after: `L25990-L25992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25990-L25992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25990-L25992) · [Before (L26192-L26194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26192-L26194)

```diff
-             const xs = (0, Ws.e)(),
-               fs = null === (ss = xs.sV[xs.I5]) || void 0 === ss ? void 0 : ss[xs.I5];
-             return void 0 !== fs && "_isAlive" in fs && (null !== (ds = fs._isAlive) && void 0 !== ds ? ds : cj.c._isAlive)
+             const IF = (0, DF.h)(),
+               KF = null === (FF = IF.cJ[IF.lN]) || void 0 === FF ? void 0 : FF[IF.lN];
+             return void 0 !== KF && "_isAlive" in KF && (null !== (cF = KF._isAlive) && void 0 !== cF ? cF : Lc.c._isAlive)
```

#### 3048. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26200` → after: `L25998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L25998) · [Before (L26200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26200)

```diff
-         ironChestOpenRequested: (0, Ps.d)("OpenIronChest", (function(ss) {
+         ironChestOpenRequested: (0, ZF.b)("OpenIronChest", (function(FF) {
```

#### 3049. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26214` → after: `L26012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26012) · [Before (L26214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26214)

```diff
-           watch: ss => (0, Qs.m)("EffectUpdate", (ds => {
+           watch: FF => (0, mF.o)("EffectUpdate", (cF => {
```

#### 3050. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26216` → after: `L26014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26014) · [Before (L26216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26216)

```diff
-               Kj: xs,
+               LF: IF,
```

#### 3051. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26219` → after: `L26017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26017) · [Before (L26219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26219)

```diff
-             (0, fs.k)(xs) && ss(Bs)
+             (0, KF.h)(IF) && FF(sF)
```

#### 3052. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26230` → after: `L26028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26028) · [Before (L26230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26230)

```diff
-             xB: xs,
+             eF: IF,
```

#### 3053. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26232` → after: `L26030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26030) · [Before (L26232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26232)

```diff
-             fB: Bs
+             DF: sF
```

#### 3054. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26240` → after: `L26038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26038) · [Before (L26240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26240)

```diff
-           this.inventoryOpen ? Qs.k.EE("DropInvenItem", ss) : Qs.k.EE("DropHotbarItem", ss)
+           this.inventoryOpen ? mF.k.YG("DropInvenItem", FF) : mF.k.YG("DropHotbarItem", FF)
```

#### 3055. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26247-L26251` → after: `L26045-L26049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26045-L26049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26045-L26049) · [Before (L26247-L26251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26247-L26251)

```diff
-     var Zj = xs(41445),
-       Cj = xs(41237),
-       Aj = xs(41453),
-       zj = xs(42562),
-       aj = xs(439);
+     var Tc = IF(41183),
+       dc = IF(40978),
+       Xc = IF(41195),
+       yc = IF(42272),
+       lc = IF(432);
```

#### 3056. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26256` → after: `L26054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26054) · [Before (L26256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26256)

```diff
-         fs = xs.pE.metadatas[ss];
+         KF = IF.DG.metadatas[FF];
```

#### 3057. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26258` → after: `L26056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26056) · [Before (L26258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26258)

```diff
-       const Bs = (0, Ws.e)().I5,
+       const sF = (0, DF.h)().lN,
```

#### 3058. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26264` → after: `L26062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26062) · [Before (L26264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26264)

```diff
-       const Xs = null === (ds = Ws.g.itemsClient[ss]) || void 0 === ds ? void 0 : ds.armourReduction;
+       const iF = null === (cF = DF.l.itemsClient[FF]) || void 0 === cF ? void 0 : cF.armourReduction;
```

#### 3059. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26275` → after: `L26073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26073) · [Before (L26275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26275)

```diff
-             for (const ds of Object.keys((0, Ws.d)().pE.metadatas)) {
+             for (const cF of Object.keys((0, DF.d)().DG.metadatas)) {
```

#### 3060. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26280` → after: `L26078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26078) · [Before (L26280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26280)

```diff
-           }(), (0, Ps.x)((ss => {
+           }(), (0, ZF.q)((FF => {
```

#### 3061. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26297` → after: `L26095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26095) · [Before (L26297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26297)

```diff
-               Bs = null === ss ? null : (0, Ps.v)(ds[fs], ss);
+               sF = null === FF ? null : (0, ZF.p)(cF[KF], FF);
```

#### 3062. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26314-L26315` → after: `L26112-L26113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26112-L26113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26112-L26113) · [Before (L26314-L26315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26314-L26315)

```diff
-       const ss = (0, Ws.e)();
-       return ss.uH.ZJs(ss.I5) ? ss.uH.yJs(ss.I5) : null
+       const FF = (0, DF.h)();
+       return FF.dD.MsF(FF.lN) ? FF.dD.fsF(FF.lN) : null
```

#### 3063. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26322` → after: `L26120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26120) · [Before (L26322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26322)

```diff
-         attributes: (0, Cj.f)(ss.attributes)
+         attributes: (0, dc.e)(FF.attributes)
```

#### 3064. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26328-L26329` → after: `L26126-L26127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26126-L26127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26126-L26127) · [Before (L26328-L26329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26328-L26329)

```diff
-       if (!ss.pd || null === ss.gd) return null;
-       const ds = [...ss.gd];
+       if (!FF.uc || null === FF.oc) return null;
+       const cF = [...FF.oc];
```

#### 3065. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26331` → after: `L26129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26129) · [Before (L26331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26331)

```diff
-       if ("Iron" === ss.ud) {
+       if ("Iron" === FF.bc) {
```

#### 3066. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26336` → after: `L26134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26134) · [Before (L26336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26336)

```diff
-           YX: [...null !== (fs = ss.client.ironChestPasskeyCache.getCachedPasskeyForChest(ds)) && void 0 !== fs ? fs : [0, 0, 0, 0]]
+           Su: [...null !== (KF = FF.client.ironChestPasskeyCache.getCachedPasskeyForChest(cF)) && void 0 !== KF ? KF : [0, 0, 0, 0]]
```

#### 3067. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26342` → after: `L26140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26140) · [Before (L26342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26342)

```diff
-         type: ss.ud,
+         type: FF.bc,
```

#### 3068. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26344` → after: `L26142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26142) · [Before (L26344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26344)

```diff
-         numSlots: ss.pd.numSlots,
+         numSlots: FF.uc.numSlots,
```

#### 3069. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26368` → after: `L26166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26166) · [Before (L26368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26368)

```diff
-         displayName: null !== (ds = Ys.attributes.customDisplayName) && void 0 !== ds ? ds : Xs.getItemStat((0, Ws.e)().I5, rs, "displayName"),
+         displayName: null !== (cF = uF.attributes.customDisplayName) && void 0 !== cF ? cF : iF.getItemStat((0, DF.h)().lN, bF, "displayName"),
```

#### 3070. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26370` → after: `L26168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26168) · [Before (L26370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26370)

```diff
-         clipSize: null !== (xs = null !== (fs = null === (Bs = Ys.attributes.customAttributes.gunStats) || void 0 === Bs ? void 0 : Bs.clipSize) && void 0 !== fs ? fs : null === (Gs = Oj.c.get(`${rs}GunStats`)) || void 0 === Gs ? void 0 : Gs.clipSize) && void 0 !== xs ? xs : ss.t … [truncated]
+         clipSize: null !== (IF = null !== (KF = null === (sF = uF.attributes.customAttributes.gunStats) || void 0 === sF ? void 0 : sF.clipSize) && void 0 !== KF ? KF : null === (AF = Sc.b.get(`${bF}GunStats`)) || void 0 === AF ? void 0 : AF.clipSize) && void 0 !== IF ? IF : FF.t … [truncated]
```

#### 3071. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26376` → after: `L26174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26174) · [Before (L26376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26376)

```diff
-         inventory: (0, Ps.r)((function() {
+         inventory: (0, ZF.l)((function() {
```

#### 3072. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26387` → after: `L26185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26185) · [Before (L26387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26387)

```diff
-           ss.pd ? ds = ss.pd.items.map(kj) : ss.inCreative && (Pj ??= Aj.d.map((ss => ({
+           FF.uc ? cF = FF.uc.items.map(nc) : FF.inCreative && (Zc ??= Xc.c.map((FF => ({
```

#### 3073. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26390` → after: `L26188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26188) · [Before (L26390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26390)

```diff
-             attributes: (0, Cj.j)(ss)
+             attributes: (0, dc.h)(FF)
```

#### 3074. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26401-L26402` → after: `L26199-L26200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26199-L26200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26199-L26200) · [Before (L26401-L26402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26401-L26402)

```diff
-         }), [...Ps.f, "chestToggleFromServer", "syncedInvenFromServer", jd], (0, Ps.n)("creative")),
-         hotbar: (0, Ps.r)((function() {
+         }), [...ZF.d, "chestToggleFromServer", "syncedInvenFromServer", vc], (0, ZF.j)("creative")),
+         hotbar: (0, ZF.l)((function() {
```

#### 3075. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26415` → after: `L26213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26213) · [Before (L26415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26415)

```diff
-         }), [...Ps.f, "localPlayerNewShotsLeft"], (0, Ps.j)("DisplayName", "GunStats")),
+         }), [...ZF.d, "localPlayerNewShotsLeft"], (0, ZF.f)("DisplayName", "GunStats")),
```

#### 3076. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26421-L26422` → after: `L26219-L26220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26219-L26220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26219-L26220) · [Before (L26421-L26422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26421-L26422)

```diff
-               } = (0, Ws.d)(), ds = (0, Ws.e)().I5, xs = {};
-               for (const Bs of Object.keys(xj.n)) ss.getPossibleEnchantments(ds, Bs).length > 0 && (xs[Bs] = !0);
+               } = (0, DF.d)(), cF = (0, DF.h)().lN, IF = {};
+               for (const sF of Object.keys(cc.m)) FF.getPossibleEnchantments(cF, sF).length > 0 && (IF[sF] = !0);
```

#### 3077. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26424` → after: `L26222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26222) · [Before (L26424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26424)

```diff
-               for (const Bs of Object.keys(zj.h)) fs[Bs] = !0;
+               for (const sF of Object.keys(yc.i)) KF[sF] = !0;
```

#### 3078. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26435` → after: `L26233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26233) · [Before (L26435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26435)

```diff
-         creativeVisibility: (0, Ps.r)((function() {
+         creativeVisibility: (0, ZF.l)((function() {
```

#### 3079. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26437` → after: `L26235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26235) · [Before (L26437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26437)

```diff
-             ds = (0, Ws.e)().I5,
+             cF = (0, DF.h)().lN,
```

#### 3080. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26439` → after: `L26237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26237) · [Before (L26439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26439)

```diff
-           for (const fs of Aj.d) {
+           for (const KF of Xc.c) {
```

#### 3081. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26444` → after: `L26242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26242) · [Before (L26444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26444)

```diff
-             publicLobby: (0, aj.G)((0, bs.d)().lobbyName),
+             publicLobby: (0, lc.J)((0, eF.e)().lobbyName),
```

#### 3082. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26447` → after: `L26245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26245) · [Before (L26447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26447)

```diff
-         }), ["connectedGameChanged"], (0, Ps.j)("ShowInCreativeInven"))
+         }), ["connectedGameChanged"], (0, ZF.f)("ShowInCreativeInven"))
```

#### 3083. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26454-L26462` → after: `L26252-L26260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26252-L26260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26252-L26260) · [Before (L26454-L26462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26454-L26462)

```diff
-       hotbarSlotRequested: (0, Ps.d)("setSelectedInventorySlotI"),
-       hotbarScrolled: (0, Ps.d)("ScrollInventorySlot"),
-       hotbarDropRequested: (0, Ps.d)("DropHotbarItem"),
-       inventoryDropRequested: (0, Ps.d)("DropInvenItem"),
-       numberKeyPressed: (0, Ps.d)("numkeyPressed"),
-       chestToggled: (0, Ps.d)("chestToggleFromServer"),
-       chestRefreshed: (0, Ps.d)("chestRefreshedFromServer", xd),
-       inventorySynced: (0, Ps.d)("syncedInvenFromServer", xd),
-       enchantingTableOpened: (0, Ps.d)("enchantingTable", (ss => {
+       hotbarSlotRequested: (0, ZF.b)("setSelectedInventorySlotI"),
+       hotbarScrolled: (0, ZF.b)("ScrollInventorySlot"),
+       hotbarDropRequested: (0, ZF.b)("DropHotbarItem"),
+       inventoryDropRequested: (0, ZF.b)("DropInvenItem"),
+       numberKeyPressed: (0, ZF.b)("numkeyPressed"),
+       chestToggled: (0, ZF.b)("chestToggleFromServer"),
+       chestRefreshed: (0, ZF.b)("chestRefreshedFromServer", cI),
+       inventorySynced: (0, ZF.b)("syncedInvenFromServer", cI),
+       enchantingTableOpened: (0, ZF.b)("enchantingTable", (FF => {
```

#### 3084. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26465` → after: `L26263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26263) · [Before (L26465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26465)

```diff
-           Yr: xs
+           Ur: IF
```

#### 3085. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26475-L26476` → after: `L26273-L26274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26273-L26274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26273-L26274) · [Before (L26475-L26476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26475-L26476)

```diff
-       const ss = (0, Ws.e)();
-       return ss.uH.yJs(ss.I5)
+       const FF = (0, DF.h)();
+       return FF.dD.fsF(FF.lN)
```

#### 3086. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26480` → after: `L26278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26278) · [Before (L26480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26480)

```diff
-         const ds = (0, Ws.e)();
+         const cF = (0, DF.h)();
```

#### 3087. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26482` → after: `L26280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26280) · [Before (L26482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26482)

```diff
-         ds.uH.TJs(ds.I5).setSelectedSlotIndex(ss), xs = ss, (0, Us.sendColyMessage)(Ys.Bi, xs)
+         cF.dD.psF(cF.lN).setSelectedSlotIndex(FF), IF = FF, (0, aF.sendColyMessage)(uF.zi, IF)
```

#### 3088. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26490` → after: `L26288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26288) · [Before (L26490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26490)

```diff
-         return Zj.c.removeItemClient(Jd(), ds, xs, fs)
+         return Tc.b.removeItemClient(KI(), cF, IF, KF)
```

#### 3089. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26497` → after: `L26295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26295) · [Before (L26497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26497)

```diff
-         return Zj.c.swapPosClient(Jd(), ds, xs)
+         return Tc.b.swapPosClient(KI(), cF, IF)
```

#### 3090. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26505` → after: `L26303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26303) · [Before (L26505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26505)

```diff
-         return Zj.c.movePosWithAmtClient(Jd(), ds, xs, fs)
+         return Tc.b.movePosWithAmtClient(KI(), cF, IF, KF)
```

#### 3091. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26514` → after: `L26312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26312) · [Before (L26514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26514)

```diff
-         return Zj.c.moveItemIntoIdxsClient(Jd(), xs, fs, ds, Bs).primarySlotIdx
+         return Tc.b.moveItemIntoIdxsClient(KI(), IF, KF, cF, sF).primarySlotIdx
```

#### 3092. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26518-L26520` → after: `L26316-L26318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26316-L26318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26316-L26318) · [Before (L26518-L26520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26518-L26520)

```diff
-         ss = (0, Ws.d)().client.inventoryPrediction.predict(Is.b.closeChest()), (0, Us.sendColyMessage)(Ys.eh, {
-           uB: ss
-         }), Qs.k.EE(jd)
+         FF = (0, DF.d)().client.inventoryPrediction.predict(hF.b.closeChest()), (0, aF.sendColyMessage)(uF.Xg, {
+           Gu: FF
+         }), mF.k.YG(vc)
```

#### 3093. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26528` → after: `L26326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26326) · [Before (L26528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26528)

```diff
-           YX: xs
+           Su: IF
```

#### 3094. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26531-L26533` → after: `L26329-L26331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26329-L26331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26329-L26331) · [Before (L26531-L26533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26531-L26533)

```diff
-           (0, Us.sendColyMessage)(Ys.Dg, {
-             gf: ss,
-             YX: ds
+           (0, aF.sendColyMessage)(uF.zg, {
+             Cc: FF,
+             Su: cF
```

#### 3095. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26540` → after: `L26338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26338) · [Before (L26540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26540)

```diff
-           YX: xs
+           Su: IF
```

#### 3096. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26543-L26545` → after: `L26341-L26343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26341-L26343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26341-L26343) · [Before (L26543-L26545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26543-L26545)

```diff
-           (0, Us.sendColyMessage)(Ys.Fi, {
-             gf: ss,
-             YX: ds
+           (0, aF.sendColyMessage)(uF.Bi, {
+             Cc: FF,
+             Su: cF
```

#### 3097. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26553` → after: `L26351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26351) · [Before (L26553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26553)

```diff
-           (0, Us.sendColyMessage)(Ys.oi, ss)
+           (0, aF.sendColyMessage)(uF.li, FF)
```

#### 3098. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26557-L26559` → after: `L26355-L26357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26355-L26357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26355-L26357) · [Before (L26557-L26559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26557-L26559)

```diff
-     var Yd = xs(8207),
-       Xd = xs(42407),
-       rd = xs(43138);
+     var uI = IF(8270),
+       iI = IF(42094),
+       bI = IF(42843);
```

#### 3099. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26566` → after: `L26364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26364) · [Before (L26566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26566)

```diff
-           const fs = (0, Ws.e)();
+           const KF = (0, DF.h)();
```

#### 3100. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26581` → after: `L26379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26379) · [Before (L26581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26581)

```diff
-           const rs = ds.events.map((ss => (0, Qs.m)(ss, Xs)));
+           const bF = cF.events.map((FF => (0, mF.o)(FF, iF)));
```

#### 3101. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26590` → after: `L26388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26388) · [Before (L26590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26590)

```diff
-         health: qj.n,
+         health: rc.y,
```

#### 3102. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26592` → after: `L26390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26390) · [Before (L26592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26592)

```diff
-         heldItemAim: (0, Ps.r)((function() {
+         heldItemAim: (0, ZF.l)((function() {
```

#### 3103. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26594-L26595` → after: `L26392-L26393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26392-L26393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26392-L26393) · [Before (L26594-L26595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26594-L26595)

```diff
-           const xs = (0, Ws.e)(),
-             fs = null === (ss = xs.uH.jBs(xs.I5)) || void 0 === ss ? void 0 : ss.YH,
+           const IF = (0, DF.h)(),
+             KF = null === (FF = IF.dD.msF(IF.lN)) || void 0 === FF ? void 0 : FF.pD,
```

#### 3104. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26606-L26607` → after: `L26404-L26405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26404-L26405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26404-L26405) · [Before (L26606-L26607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26606-L26607)

```diff
-           const ds = (0, Ws.e)();
-           return !0 === (null === ds || void 0 === ds || null === (ss = ds.uH.vJs(ds.I5)) || void 0 === ss ? void 0 : ss.crouching)
+           const cF = (0, DF.h)();
+           return !0 === (null === cF || void 0 === cF || null === (FF = cF.dD.tsF(cF.lN)) || void 0 === FF ? void 0 : FF.crouching)
```

#### 3105. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26610` → after: `L26408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26408) · [Before (L26610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26610)

```diff
-           const ss = (0, Ws.e)();
+           const FF = (0, DF.h)();
```

#### 3106. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26615-L26616` → after: `L26413-L26414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26413-L26414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26413-L26414) · [Before (L26615-L26616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26615-L26616)

```diff
-             const xs = (0, Ws.e)();
-             return (0, Ej.l)(null === (ss = xs.uH.UJs(xs.I5)) || void 0 === ss || null === (ds = ss.selectedItem) || void 0 === ds ? void 0 : ds.name)
+             const IF = (0, DF.h)();
+             return (0, oc.j)(null === (FF = IF.dD.RsF(IF.lN)) || void 0 === FF || null === (cF = FF.selectedItem) || void 0 === cF ? void 0 : cF.name)
```

#### 3107. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26621-L26625` → after: `L26419-L26423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26419-L26423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26419-L26423) · [Before (L26621-L26625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26621-L26625)

```diff
-           const ss = (0, Ws.e)(),
-             ds = null === ss || void 0 === ss ? void 0 : ss.uH.qJs(ss.I5);
-           if (!ds) return (0, qj.m)(!1, !1);
-           const xs = (0, Yd.g)(!0 === Oj.c.get("creative"), ds.physicsState.type) && ss.uH.sBs(ss.I5).isAlive;
-           return (0, qj.m)(xs, ds._flying)
+           const FF = (0, DF.h)(),
+             cF = null === FF || void 0 === FF ? void 0 : FF.dD.csF(FF.lN);
+           if (!cF) return (0, rc.u)(!1, !1);
+           const IF = (0, uI.d)(!0 === Sc.b.get("creative"), cF.physicsState.type) && FF.dD.hsF(FF.lN).isAlive;
+           return (0, rc.u)(IF, cF._flying)
```

#### 3108. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26629-L26630` → after: `L26427-L26428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26427-L26428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26427-L26428) · [Before (L26629-L26630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26629-L26630)

```diff
-         cosmeticsUpdated: (0, Ps.d)("playerCosmeticsUpdated", (ss => {
-           const ds = (0, Ws.e)().B5;
+         cosmeticsUpdated: (0, ZF.b)("playerCosmeticsUpdated", (FF => {
+           const cF = (0, DF.h)().yN;
```

#### 3109. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26633-L26635` → after: `L26431-L26433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26431-L26433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26431-L26433) · [Before (L26633-L26635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26633-L26635)

```diff
-               Oj: xs,
-               pj: fs,
-               uj: Bs
+               lI: IF,
+               HI: KF,
+               OI: sF
```

#### 3110. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26639-L26640` → after: `L26437-L26438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26437-L26438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26437-L26438) · [Before (L26639-L26640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26639-L26640)

```diff
-               pj: fs,
-               uj: Bs
+               HI: KF,
+               OI: sF
```

#### 3111. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26644` → after: `L26442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26442) · [Before (L26644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26644)

```diff
-         shotDamageToShow: (0, qj.r)((ss => {
+         shotDamageToShow: (0, rc.C)((FF => {
```

#### 3112. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26646-L26647` → after: `L26444-L26445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26444-L26445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26444-L26445) · [Before (L26646-L26647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26646-L26647)

```diff
-           const xs = (0, Ws.e)();
-           return !0 === (null === (ds = xs.sV[xs.I5][ss]) || void 0 === ds ? void 0 : ds.showDamageAmounts)
+           const IF = (0, DF.h)();
+           return !0 === (null === (cF = IF.cJ[IF.lN][FF]) || void 0 === cF ? void 0 : cF.showDamageAmounts)
```

#### 3113. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26649` → after: `L26447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26447) · [Before (L26649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26649)

```diff
-         boardEditRequested: (0, Ps.d)("EditBoard", (ss => {
+         boardEditRequested: (0, ZF.b)("EditBoard", (FF => {
```

#### 3114. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26658` → after: `L26456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26456) · [Before (L26658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26658)

```diff
-             return (0, rd.b)(ds, xs, ss)
+             return (0, bI.c)(cF, IF, FF)
```

#### 3115. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26681` → after: `L26479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26479) · [Before (L26681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26681)

```diff
-           (0, Us.sendColyMessage)(Ys.li, {
+           (0, aF.sendColyMessage)(uF.ii, {
```

#### 3116. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26690` → after: `L26488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26488) · [Before (L26690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26690)

```diff
-           (0, Us.sendColyMessage)(Ys.gh, ss, !0)
+           (0, aF.sendColyMessage)(uF.ch, FF, !0)
```

#### 3117. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26699-L26701` → after: `L26497-L26499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26497-L26499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26497-L26499) · [Before (L26699-L26701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26699-L26701)

```diff
-         fs = ds, Bs = xs, (0, Us.sendColyMessage)(Ys.Ih, {
-           wr: fs,
-           Lr: Bs
+         KF = cF, sF = IF, (0, aF.sendColyMessage)(uF.Bh, {
+           iG: KF,
+           bG: sF
```

#### 3118. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26712` → after: `L26510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26510) · [Before (L26712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26712)

```diff
-           GX: xs
+           Ib: IF
```

#### 3119. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26715-L26718` → after: `L26513-L26516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26513-L26516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26513-L26516) · [Before (L26715-L26718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26715-L26718)

```diff
-         fs = ds, Bs = xs, (0, Us.sendColyMessage)(Ys.rk, {
-           mX: fs,
-           IX: Bs,
-           QX: 5
+         KF = cF, sF = IF, (0, aF.sendColyMessage)(uF.jk, {
+           ub: KF,
+           ib: sF,
+           bb: 5
```

#### 3120. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26724` → after: `L26522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26522) · [Before (L26724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26724)

```diff
-           GX: xs
+           Ib: IF
```

#### 3121. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26727` → after: `L26525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26525) · [Before (L26727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26727)

```diff
-           (0, Us.sendColyMessage)(Ys.nk, {
+           (0, aF.sendColyMessage)(uF.fk, {
```

#### 3122. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26729` → after: `L26527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26527) · [Before (L26729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26729)

```diff
-             GX: ds
+             Ib: cF
```

#### 3123. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26734-L26736` → after: `L26532-L26534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26532-L26534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26532-L26534) · [Before (L26734-L26736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26734-L26736)

```diff
-     var Ld = xs(41347),
-       Vd = xs(42333),
-       Fd = xs(117);
+     var YI = IF(41090),
+       zI = IF(42016),
+       BI = IF(120);
```

#### 3124. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26752` → after: `L26550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26550) · [Before (L26752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26752)

```diff
-           lifeformType: null === ss && null !== Xs && void 0 !== Xs ? Xs : null,
+           lifeformType: null === FF && null !== iF && void 0 !== iF ? iF : null,
```

#### 3125. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26759` → after: `L26557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26557) · [Before (L26759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26759)

```diff
-         Es = (0, fs.k)(Bs),
+         oF = (0, KF.h)(sF),
```

#### 3126. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26765-L26766` → after: `L26563-L26564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26563-L26564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26563-L26564) · [Before (L26765-L26766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26765-L26766)

```diff
-         lifeformType: null === qs && null !== (ds = null !== Ns && void 0 !== Ns ? Ns : Xs) && void 0 !== ds ? ds : null,
-         colour: Ys || (0, Vd.g)(Bs, "killfeedColour") || (Es ? "#2727f1" : "#912c2c"),
+         lifeformType: null === rF && null !== (cF = null !== GF && void 0 !== GF ? GF : iF) && void 0 !== cF ? cF : null,
+         colour: uF || (0, zI.j)(sF, "killfeedColour") || (oF ? "#2727f1" : "#912c2c"),
```

#### 3127. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26768` → after: `L26566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26566) · [Before (L26768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26768)

```diff
-         realName: "Player" === Ns && null !== (xs = rs.getRawEntityName(Bs)) && void 0 !== xs ? xs : null
+         realName: "Player" === GF && null !== (IF = bF.getRawEntityName(sF)) && void 0 !== IF ? IF : null
```

#### 3128. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26772` → after: `L26570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26570) · [Before (L26772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26772)

```diff
-         players: (0, Ps.r)((function() {
+         players: (0, ZF.l)((function() {
```

#### 3129. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26785` → after: `L26583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26583) · [Before (L26785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26785)

```diff
-               name: null !== (Bs = ds.getRawEntityName(Ys)) && void 0 !== Bs ? Bs : null,
+               name: null !== (sF = cF.getRawEntityName(uF)) && void 0 !== sF ? sF : null,
```

#### 3130. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26787` → after: `L26585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26585) · [Before (L26787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26787)

```diff
-               cosmetics: null !== (Gs = Ld.e[Ys]) && void 0 !== Gs ? Gs : null
+               cosmetics: null !== (AF = YI.d[uF]) && void 0 !== AF ? AF : null
```

#### 3131. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26793` → after: `L26591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26591) · [Before (L26793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26793)

```diff
-             localId: null !== (ss = (0, Ws.e)().B5) && void 0 !== ss ? ss : null
+             localId: null !== (FF = (0, DF.h)().yN) && void 0 !== FF ? FF : null
```

#### 3132. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26796` → after: `L26594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26594) · [Before (L26796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26796)

```diff
-         lobbyLeaderboardRows: (0, Ps.r)((function() {
+         lobbyLeaderboardRows: (0, ZF.l)((function() {
```

#### 3133. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26798` → after: `L26596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26596) · [Before (L26798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26798)

```diff
-           for (const Ys of null !== (ds = null === (xs = (0, Ws.d)()) || void 0 === xs ? void 0 : xs.getPlayerIds()) && void 0 !== ds ? ds : []) {
+           for (const uF of null !== (cF = null === (IF = (0, DF.d)()) || void 0 === IF ? void 0 : IF.getPlayerIds()) && void 0 !== cF ? cF : []) {
```

#### 3134. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26801-L26803` → after: `L26599-L26601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26599-L26601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26599-L26601) · [Before (L26801-L26803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26801-L26803)

```diff
-               colour: null !== (fs = (0, Vd.g)(Ys, "colorInLobbyLeaderboard")) && void 0 !== fs ? fs : null,
-               values: null !== (Bs = (0, Vd.g)(Ys, "lobbyLeaderboardValues")) && void 0 !== Bs ? Bs : null,
-               tags: null !== (Gs = (0, Vd.g)(Ys, "lobbyLeaderboardTags")) && void 0 !== Gs ? Gs : null
+               colour: null !== (KF = (0, zI.j)(uF, "colorInLobbyLeaderboard")) && void 0 !== KF ? KF : null,
+               values: null !== (sF = (0, zI.j)(uF, "lobbyLeaderboardValues")) && void 0 !== sF ? sF : null,
+               tags: null !== (AF = (0, zI.j)(uF, "lobbyLeaderboardTags")) && void 0 !== AF ? AF : null
```

#### 3135. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26812` → after: `L26610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26610) · [Before (L26812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26812)

```diff
-             const ds = (0, Qs.m)("playerKilled", (ds => {
+             const cF = (0, mF.o)("playerKilled", (cF => {
```

#### 3136. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26832` → after: `L26630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26630) · [Before (L26832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26832)

```diff
-               xs = (0, Qs.m)("customKillfeed", (ds => {
+               IF = (0, mF.o)("customKillfeed", (cF => {
```

#### 3137. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26850` → after: `L26648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26648) · [Before (L26850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26850)

```diff
-         chatReceived: (0, qj.k)((function(ss) {
+         chatReceived: (0, rc.n)((function(FF) {
```

#### 3138. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26856-L26858` → after: `L26654-L26656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26654-L26656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26654-L26656) · [Before (L26856-L26858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26856-L26858)

```diff
-             name: null !== Bs && void 0 !== Bs ? Bs : null,
-             local: Bs === fs.getRawEntityName((0, Ws.e)().I5),
-             profileEffect: null !== (ds = null === (xs = Ld.e[ss]) || void 0 === xs ? void 0 : xs.profileEffect) && void 0 !== ds ? ds : null
+             name: null !== sF && void 0 !== sF ? sF : null,
+             local: sF === KF.getRawEntityName((0, DF.h)().lN),
+             profileEffect: null !== (cF = null === (IF = YI.d[FF]) || void 0 === IF ? void 0 : IF.profileEffect) && void 0 !== cF ? cF : null
```

#### 3139. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26861` → after: `L26659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26659) · [Before (L26861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26861)

```diff
-         chatRemoved: qj.l
+         chatRemoved: rc.q
```

#### 3140. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26863-L26864` → after: `L26661-L26662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26661-L26662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26661-L26662) · [Before (L26863-L26864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26863-L26864)

```diff
-     var ed = xs(41751),
-       Rd = xs(36710);
+     var RI = IF(41499),
+       pI = IF(36492);
```

#### 3141. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26868` → after: `L26666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26666) · [Before (L26868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26868)

```diff
-           (0, Us.sendColyMessage)(Ys.Rj, ss)
+           (0, aF.sendColyMessage)(uF.Kj, FF)
```

#### 3142. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26878` → after: `L26676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26676) · [Before (L26878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26878)

```diff
-           (0, Us.sendColyMessage)(Ys.Yh, {
+           (0, aF.sendColyMessage)(uF.Vh, {
```

#### 3143. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26881` → after: `L26679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26679) · [Before (L26881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26881)

```diff
-             shopVersion: Oj.c.get("_shopVersion"),
+             shopVersion: Sc.b.get("_shopVersion"),
```

#### 3144. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26891` → after: `L26689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26689) · [Before (L26891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26891)

```diff
-           const ds = (0, ed.h)(Rd.e, {
+           const cF = (0, RI.m)(pI.d, {
```

#### 3145. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26894` → after: `L26692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26692) · [Before (L26894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26894)

```diff
-           ds && (0, Us.sendColyMessage)(Ys.Gh, ds)
+           cF && (0, aF.sendColyMessage)(uF.yh, cF)
```

#### 3146. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26900-L26903` → after: `L26698-L26701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26698-L26701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26698-L26701) · [Before (L26900-L26903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26900-L26903)

```diff
-       (0, Us.sendColyMessage)(Ys.Kk, {
-         OX: ss,
-         pX: ds,
-         uX: xs,
+       (0, aF.sendColyMessage)(uF.tk, {
+         GG: FF,
+         kG: cF,
+         QG: IF,
```

#### 3147. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26905` → after: `L26703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26703) · [Before (L26905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26905)

```diff
-         EX: Bs
+         kb: sF
```

#### 3148. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26911` → after: `L26709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26709) · [Before (L26911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26911)

```diff
-           XX: ds,
+           FG: cF,
```

#### 3149. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26920` → after: `L26718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26718) · [Before (L26920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26920)

```diff
-           return Qs.k.EE("chat", ss), !1
+           return mF.k.YG("chat", FF), !1
```

#### 3150. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26923-L26925` → after: `L26721-L26723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26721-L26723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26721-L26723) · [Before (L26923-L26925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26923-L26925)

```diff
-           (0, Us.sendColyMessage)(Ys.Hg, {
-             XX: ss,
-             rX: ds
+           (0, aF.sendColyMessage)(uF.Cg, {
+             FG: FF,
+             cG: cF
```

#### 3151. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26931-L26932` → after: `L26729-L26730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26729-L26730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26729-L26730) · [Before (L26931-L26932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26931-L26932)

```diff
-         ds = ss, (0, Us.sendColyMessage)(Ys.Wh, {
-           yB: ds
+         cF = FF, (0, aF.sendColyMessage)(uF.Qh, {
+           cb: cF
```

#### 3152. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26955` → after: `L26753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26753) · [Before (L26955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26955)

```diff
-           (0, Us.sendColyMessage)(Ys.Ij, ss)
+           (0, aF.sendColyMessage)(uF.xj, FF)
```

#### 3153. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26965` → after: `L26763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26763) · [Before (L26965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26965)

```diff
-           (0, Us.sendColyMessage)("customGame" === ss ? Ys.rh : Ys.qi, {
+           (0, aF.sendColyMessage)("customGame" === FF ? uF.oh : uF.mi, {
```

#### 3154. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26967` → after: `L26765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26765) · [Before (L26967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26967)

```diff
-             EX: xs
+             kb: IF
```

#### 3155. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26973-L26974` → after: `L26771-L26772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26771-L26772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26771-L26772) · [Before (L26973-L26974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26973-L26974)

```diff
-           (0, Us.sendColyMessage)(Ys.Oi, {
-             CY: ss
+           (0, aF.sendColyMessage)(uF.Ki, {
+             Mi: FF
```

#### 3156. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26980` → after: `L26778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26778) · [Before (L26980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26980)

```diff
-           (0, Us.sendColyMessage)(Ys.Ck, ss)
+           (0, aF.sendColyMessage)(uF.nk, FF)
```

#### 3157. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26984-L26985` → after: `L26782-L26783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26782-L26783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26782-L26783) · [Before (L26984-L26985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26984-L26985)

```diff
-     var cd = xs(43143),
-       Hd = xs(3840);
+     var DI = IF(42851),
+       LI = IF(3751);
```

#### 3158. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26991` → after: `L26789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26789) · [Before (L26991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26991)

```diff
-           RX: fs,
+           Ni: KF,
```

#### 3159. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26995-L26999` → after: `L26793-L26797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26793-L26797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26793-L26797) · [Before (L26995-L26999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L26995-L26999)

```diff
-           (0, Us.sendColyMessage)(Ys.vk, {
-             gX: ss,
-             eX: ds,
-             RX: xs,
-             SX: fs
+           (0, aF.sendColyMessage)(uF.kk, {
+             Zi: FF,
+             ji: cF,
+             Ni: IF,
+             wi: KF
```

#### 3160. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27010-L27013` → after: `L26808-L26811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26808-L26811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26808-L26811) · [Before (L27010-L27013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27010-L27013)

```diff
-         Bs = ds, Gs = xs, Xs = fs, (0, Us.sendColyMessage)(Ys.yk, {
-           bB: Bs,
-           WB: Gs,
-           cB: Xs
+         sF = cF, AF = IF, iF = KF, (0, aF.sendColyMessage)(uF.mk, {
+           Ai: sF,
+           ui: AF,
+           ii: iF
```

#### 3161. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27018` → after: `L26816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26816) · [Before (L27018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27018)

```diff
-           (0, Us.sendColyMessage)(Ys.Ek, ss)
+           (0, aF.sendColyMessage)(uF.pk, FF)
```

#### 3162. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27027-L27029` → after: `L26825-L26827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26825-L26827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26825-L26827) · [Before (L27027-L27029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27027-L27029)

```diff
-         fs = ds, Bs = (0, cd.c)(xs), (0, Us.sendColyMessage)(Ys.Pj, {
-           Yr: Bs,
-           Gr: fs
+         KF = cF, sF = (0, DI.b)(IF), (0, aF.sendColyMessage)(uF.Gj, {
+           Ur: sF,
+           Hr: KF
```

#### 3163. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27034` → after: `L26832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26832) · [Before (L27034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27034)

```diff
-           (0, Us.sendColyMessage)(Ys.fh, ss, (0, Hd.c)(ss))
+           (0, aF.sendColyMessage)(uF.$g, FF, (0, LI.e)(FF))
```

#### 3164. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27038-L27041` → after: `L26836-L26839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26836-L26839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26836-L26839) · [Before (L27038-L27041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27038-L27041)

```diff
-     var Ud = xs(40886),
-       Td = xs(41010),
-       yd = xs(42419),
-       Zd = xs(41274);
+     var xI = IF(40662),
+       aI = IF(40771),
+       qI = IF(42110),
+       PI = IF(41009);
```

#### 3165. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27046` → after: `L26844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26844) · [Before (L27046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27046)

```diff
-         Dw: Gs,
+         bB: AF,
```

#### 3166. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27048-L27049` → after: `L26846-L26847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26846-L26847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26846-L26847) · [Before (L27048-L27049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27048-L27049)

```diff
-       } = ss.CE, Xs = ss.CE.mBs(), rs = ds * (null !== (fs = null === Xs || void 0 === Xs ? void 0 : Xs.renderWidth) && void 0 !== fs ? fs : Ys.getRenderWidth()), Es = xs * (null !== (Bs = null === Xs || void 0 === Xs ? void 0 : Xs.renderHeight) && void 0 !== Bs ? Bs : Ys.getRend … [truncated]
-       return Xs ? (0, Zd.h)(Xs, rs, Es) : Gs.createPickingRay(rs, Es, null, null)
+       } = FF.UG, iF = FF.UG.lAF(), bF = cF * (null !== (KF = null === iF || void 0 === iF ? void 0 : iF.renderWidth) && void 0 !== KF ? KF : uF.getRenderWidth()), oF = IF * (null !== (sF = null === iF || void 0 === iF ? void 0 : iF.renderHeight) && void 0 !== sF ? sF : uF.getRend … [truncated]
+       return iF ? (0, PI.d)(iF, bF, oF) : AF.createPickingRay(bF, oF, null, null)
```

#### 3167. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27051-L27052` → after: `L26849-L26850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26849-L26850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26849-L26850) · [Before (L27051-L27052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27051-L27052)

```diff
-     var Ad = xs(41334),
-       zd = xs(43146);
+     var dI = IF(41064),
+       XI = IF(42853);
```

#### 3168. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27054-L27057` → after: `L26852-L26855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26852-L26855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26852-L26855) · [Before (L27054-L27057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27054-L27057)

```diff
-         fullInventory: (0, Ps.r)((function() {
-           return (0, yd.b)((0, Ws.e)())
-         }), ["playerInventoryComponentChanged"], (0, Ps.n)("useInventory", "useFullInventory")),
-         freeCamera: (0, Ps.r)((function() {
+         fullInventory: (0, ZF.l)((function() {
+           return (0, qI.b)((0, DF.h)())
+         }), ["playerInventoryComponentChanged"], (0, ZF.j)("useInventory", "useFullInventory")),
+         freeCamera: (0, ZF.l)((function() {
```

#### 3169. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27067-L27068` → after: `L26865-L26866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26865-L26866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26865-L26866) · [Before (L27067-L27068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27067-L27068)

```diff
-           const ss = (0, Ws.e)();
-           return ss.uH.JR(ss.I5)
+           const FF = (0, DF.h)();
+           return FF.dD.VV(FF.lN)
```

#### 3170. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27072` → after: `L26870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26870) · [Before (L27072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27072)

```diff
-           return null !== (ss = null === (ds = (0, Ws.e)().Zfs) || void 0 === ds ? void 0 : ds.position) && void 0 !== ss ? ss : null
+           return null !== (FF = null === (cF = (0, DF.h)().fKF) || void 0 === cF ? void 0 : cF.position) && void 0 !== FF ? FF : null
```

#### 3171. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27079` → after: `L26877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26877) · [Before (L27079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27079)

```diff
-           const fs = (0, Ws.e)(),
+           const KF = (0, DF.h)(),
```

#### 3172. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27085` → after: `L26883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26883) · [Before (L27085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27085)

```diff
-           (0, Ws.d)().xds(Ys, Ys);
+           (0, DF.d)().gFF(uF, uF);
```

#### 3173. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27089` → after: `L26887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26887) · [Before (L27089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27089)

```diff
-           return (0, zd.h)(((ss, ds, xs) => (Xs = fs.mE.Jjs(ss, ds, xs), 0 !== Xs)), Ys, [Gs.x, Gs.y, Gs.z], zd.d, rs, Es) ? {
+           return (0, XI.g)(((FF, cF, IF) => (iF = KF.NG.AFF(FF, cF, IF), 0 !== iF)), uF, [AF.x, AF.y, AF.z], XI.c, bF, oF) ? {
```

#### 3174. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27092` → after: `L26890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26890) · [Before (L27092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27092)

```diff
-             name: (0, Bj.d)(Xs)
+             name: (0, sc.f)(iF)
```

#### 3175. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27098-L27101` → after: `L26896-L26899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26896-L26899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26896-L26899) · [Before (L27098-L27101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27098-L27101)

```diff
-             uH: Bs,
-             I5: Gs
-           } = (0, Ws.e)(), Ys = null === (ss = Bs.UJs(Gs)) || void 0 === ss ? void 0 : ss.selectedItem;
-           return null !== Ys && void 0 !== Ys && null !== (ds = Ys.attributes) && void 0 !== ds && null !== (xs = ds.customAttributes) && void 0 !== xs && null !== (fs = xs.enchantments) && void 0 !== fs && fs.Momentum ? Bs.jBs(Gs).fistItem.readMomentumBar() : 0
+             dD: sF,
+             lN: AF
+           } = (0, DF.h)(), uF = null === (FF = sF.RsF(AF)) || void 0 === FF ? void 0 : FF.selectedItem;
+           return null !== uF && void 0 !== uF && null !== (cF = uF.attributes) && void 0 !== cF && null !== (IF = cF.customAttributes) && void 0 !== IF && null !== (KF = IF.enchantments) && void 0 !== KF && KF.Momentum ? sF.msF(AF).fistItem.readMomentumBar() : 0
```

#### 3176. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27103` → after: `L26901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26901) · [Before (L27103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27103)

```diff
-         screenPos: ss => (0, Ad.k)((0, Ws.e)(), ss),
+         screenPos: FF => (0, dI.i)((0, DF.h)(), FF),
```

#### 3177. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27106-L27107` → after: `L26904-L26905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26904-L26905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26904-L26905) · [Before (L27106-L27107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27106-L27107)

```diff
-           const ss = (0, Ws.e)();
-           return (0, Ws.d)().client.freeCameraController.isEnabled() ? ss.uH.JR(ss.camera.pjs) : null
+           const FF = (0, DF.h)();
+           return (0, DF.d)().client.freeCameraController.isEnabled() ? FF.dD.VV(FF.camera.RFF) : null
```

#### 3178. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27110-L27112` → after: `L26908-L26910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26908-L26910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26908-L26910) · [Before (L27110-L27112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27110-L27112)

```diff
-           const ss = (0, Ws.e)(),
-             ds = ss.uH.Uss(ss.I5);
-           if (!ds || ss.uH.qJs(ss.I5)._flying) return !1;
+           const FF = (0, DF.h)(),
+             cF = FF.dD.P_(FF.lN);
+           if (!cF || FF.dD.csF(FF.lN)._flying) return !1;
```

#### 3179. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27116` → after: `L26914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26914) · [Before (L27116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27116)

```diff
-           } = ss.uH.gjs(ss.I5), Bs = {
+           } = FF.dD.fFF(FF.lN), sF = {
```

#### 3180. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27118` → after: `L26916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26916) · [Before (L27118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27118)

```diff
-             RL: ds.RL,
+             TB: cF.TB,
```

#### 3181. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27121` → after: `L26919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26919) · [Before (L27121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27121)

```diff
-           return (0, Td.g)(Bs, (0, Td.d)(ss))
+           return (0, aI.e)(sF, (0, aI.c)(FF))
```

#### 3182. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27124-L27125` → after: `L26922-L26923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26922-L26923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26922-L26923) · [Before (L27124-L27125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27124-L27125)

```diff
-           const ss = (0, Ws.e)();
-           return (0, Ud.h)(ss, ss.I5, !1).map((ss => (0, Bj.d)(ss)))
+           const FF = (0, DF.h)();
+           return (0, xI.i)(FF, FF.lN, !1).map((FF => (0, sc.f)(FF)))
```

#### 3183. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27136` → after: `L26934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26934) · [Before (L27136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27136)

```diff
-           (0, Ws.e)().mfs(ss && {
+           (0, DF.h)().xKF(FF && {
```

#### 3184. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27142` → after: `L26940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26940) · [Before (L27142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27142)

```diff
-     var Id = xs(43153);
+     var OI = IF(42859);
```

#### 3185. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27145` → after: `L26943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26943) · [Before (L27145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27145)

```diff
-       const ss = (0, Ws.e)(),
+       const FF = (0, DF.h)(),
```

#### 3186. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27150` → after: `L26948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26948) · [Before (L27150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27150)

```diff
-           const xs = null === (ds = ss.uH.gjs(ss.I5)) || void 0 === ds ? void 0 : ds.position;
+           const IF = null === (cF = FF.dD.fFF(FF.lN)) || void 0 === cF ? void 0 : cF.position;
```

#### 3187. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27154` → after: `L26952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26952) · [Before (L27154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27154)

```diff
-           const xs = ss.mE.IBs(ds[0], ds[1], ds[2]);
+           const IF = FF.NG.HAF(cF[0], cF[1], cF[2]);
```

#### 3188. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27157` → after: `L26955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26955) · [Before (L27157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27157)

```diff
-         blockName: ss => (0, Bj.d)(ss),
+         blockName: FF => (0, sc.f)(FF),
```

#### 3189. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27160` → after: `L26958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26958) · [Before (L27160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27160)

```diff
-           const fs = ss.uH.TJs(ss.I5);
+           const KF = FF.dD.psF(FF.lN);
```

#### 3190. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27162` → after: `L26960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26960) · [Before (L27162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27162)

```diff
-             slots: (null !== (ds = null === fs || void 0 === fs ? void 0 : fs.items) && void 0 !== ds ? ds : []).map((ss => ss ? {
+             slots: (null !== (cF = null === KF || void 0 === KF ? void 0 : KF.items) && void 0 !== cF ? cF : []).map((FF => FF ? {
```

#### 3191. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27166` → after: `L26964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26964) · [Before (L27166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27166)

```diff
-             heldSlot: null !== (xs = null === fs || void 0 === fs ? void 0 : fs.getSelectedSlotIndex()) && void 0 !== xs ? xs : 0
+             heldSlot: null !== (IF = null === KF || void 0 === KF ? void 0 : KF.getSelectedSlotIndex()) && void 0 !== IF ? IF : 0
```

#### 3192. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27174` → after: `L26972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26972) · [Before (L27174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27174)

```diff
-             if (String(Ys) === String(ss.I5) || Ys === ss.B5) continue;
+             if (String(uF) === String(FF.lN) || uF === FF.yN) continue;
```

#### 3193. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27176` → after: `L26974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26974) · [Before (L27176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27176)

```diff
-               rs = null === (Bs = ss.uH.gjs(Ys)) || void 0 === Bs ? void 0 : Bs.position;
+               bF = null === (sF = FF.dD.fFF(uF)) || void 0 === sF ? void 0 : sF.position;
```

#### 3194. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27180-L27181` → after: `L26978-L26979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26978-L26979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26978-L26979) · [Before (L27180-L27181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27180-L27181)

```diff
-               kind: "Player" === Es ? "player" : "Player" === Xs ? null !== Es && void 0 !== Es ? Es : "NPC" : Xs,
-               name: null !== (Gs = ds.getRawEntityName(Ys)) && void 0 !== Gs ? Gs : null,
+               kind: "Player" === oF ? "player" : "Player" === iF ? null !== oF && void 0 !== oF ? oF : "NPC" : iF,
+               name: null !== (AF = cF.getRawEntityName(uF)) && void 0 !== AF ? AF : null,
```

#### 3195. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27189` → after: `L26987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26987) · [Before (L27189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27189)

```diff
-           for (const fs of ds.client.iterateItemIds()) ss.uH.tfs(fs, "itemState") && xs++;
+           for (const KF of cF.client.iterateItemIds()) FF.dD.lKF(KF, "itemState") && IF++;
```

#### 3196. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27195-L27196` → after: `L26993-L26994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26993-L26994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26993-L26994) · [Before (L27195-L27196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27195-L27196)

```diff
-       worldCodeAiChunk: ss => Promise.resolve((0, Id.b)(Qd(), ss)),
-       worldCodeAiGameState: () => Promise.resolve((0, Id.d)(Qd()))
+       worldCodeAiChunk: FF => Promise.resolve((0, OI.c)(UI(), FF)),
+       worldCodeAiGameState: () => Promise.resolve((0, OI.g)(UI()))
```

#### 3197. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27198-L27201` → after: `L26996-L26999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26996-L26999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L26996-L26999) · [Before (L27198-L27201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27198-L27201)

```diff
-     var Pd = xs(36843),
-       nd = xs(10999),
-       Md = xs(40128),
-       td = xs(40142);
+     var mI = IF(36628),
+       nI = IF(10967),
+       ZI = IF(39950),
+       jI = IF(39967);
```

#### 3198. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27205` → after: `L27003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27003) · [Before (L27205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27205)

```diff
-         if (!xs) throw new Error(nd.c.viewerLoadFailed.text);
+         if (!IF) throw new Error(nI.b.viewerLoadFailed.text);
```

#### 3199. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27208` → after: `L27006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27006) · [Before (L27208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27208)

```diff
-           fs = (0, Md.e)(ss)
+           KF = (0, ZI.d)(FF)
```

#### 3200. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27210` → after: `L27008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27008) · [Before (L27210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27210)

```diff
-           throw Bs instanceof td.i && Bs.older ? new Error(nd.c.replayTooOld.text, {
+           throw sF instanceof jI.g && sF.older ? new Error(nI.b.replayTooOld.text, {
```

#### 3201. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27221` → after: `L27019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27019) · [Before (L27221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27221)

```diff
-         return null === ss ? null : (0, Md.f)(ss)
+         return null === FF ? null : (0, ZI.g)(FF)
```

#### 3202. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27225` → after: `L27023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27023) · [Before (L27225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27225)

```diff
-         return null !== (ss = null === (ds = this.replayer()) || void 0 === ds ? void 0 : ds.getFileHandle()) && void 0 !== ss ? ss : null
+         return null !== (FF = null === (cF = this.replayer()) || void 0 === cF ? void 0 : cF.getFileHandle()) && void 0 !== FF ? FF : null
```

#### 3203. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27234` → after: `L27032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27032) · [Before (L27234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27234)

```diff
-         return null !== (ss = null === (ds = this.replayer()) || void 0 === ds ? void 0 : ds.getRecording()) && void 0 !== ss ? ss : null
+         return null !== (FF = null === (cF = this.replayer()) || void 0 === cF ? void 0 : cF.getRecording()) && void 0 !== FF ? FF : null
```

#### 3204. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27241-L27243` → after: `L27039-L27041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27039-L27041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27039-L27041) · [Before (L27241-L27243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27241-L27243)

```diff
-     var Dd = xs(2381);
-     var sx = xs(42404),
-       jx = xs(39662);
+     var wI = IF(2320);
+     var EI = IF(42089),
+       gI = IF(39515);
```

#### 3205. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27265` → after: `L27063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27063) · [Before (L27265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27265)

```diff
-         const xs = dx.map((xs => (0, Qs.m)(xs, (() => {
+         const IF = WI.map((IF => (0, mF.o)(IF, (() => {
```

#### 3206. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27287-L27288` → after: `L27085-L27086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27085-L27086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27085-L27086) · [Before (L27287-L27288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27287-L27288)

```diff
-                 fs = null !== (ds = null === xs || void 0 === xs ? void 0 : xs.getRecording()) && void 0 !== ds ? ds : null;
-               return xs && null !== fs ? (ss = (0, Ps.v)(ss, {
+                 KF = null !== (cF = null === IF || void 0 === IF ? void 0 : IF.getRecording()) && void 0 !== cF ? cF : null;
+               return IF && null !== KF ? (FF = (0, ZF.p)(FF, {
```

#### 3207. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27290` → after: `L27088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27088) · [Before (L27290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27290)

```diff
-                 zE: xs.getLastAppliedTickIndex(),
+                 mG: IF.getLastAppliedTickIndex(),
```

#### 3208. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27292` → after: `L27090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27090) · [Before (L27292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27292)

```diff
-                 dV: fs.meta.dV,
+                 KJ: KF.meta.KJ,
```

#### 3209. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27313` → after: `L27111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27111) · [Before (L27313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27313)

```diff
-                 rs = null !== (Gs = null === Xs || void 0 === Xs || null === (Ys = Xs.getRecording()) || void 0 === Ys ? void 0 : Ys.editState) && void 0 !== Gs ? Gs : null;
+                 bF = null !== (AF = null === iF || void 0 === iF || null === (uF = iF.getRecording()) || void 0 === uF ? void 0 : uF.editState) && void 0 !== AF ? AF : null;
```

#### 3210. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27318` → after: `L27116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27116) · [Before (L27318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27318)

```diff
-               return null !== ss && rs === ds && Es === xs && qs === fs && Ns === Bs || (ds = rs, xs = Es, fs = qs, Bs = Ns, ss = (0, Ps.v)(ss, {
+               return null !== FF && bF === cF && oF === IF && rF === KF && GF === sF || (cF = bF, IF = oF, KF = rF, sF = GF, FF = (0, ZF.p)(FF, {
```

#### 3211. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27332` → after: `L27130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27130) · [Before (L27332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27332)

```diff
-             let ss = ks.d;
+             let FF = nF.e;
```

#### 3212. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27340` → after: `L27138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27138) · [Before (L27340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27340)

```diff
-               return ss = (0, Ps.v)(ss, {
+               return FF = (0, ZF.p)(FF, {
```

#### 3213. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27354` → after: `L27152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27152) · [Before (L27354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27354)

```diff
-                     Gs && null === xs ? xs = (0, Es.X)(fs) : Gs || null === xs || (xs(), xs = null), ss(Bs)
+                     AF && null === IF ? IF = (0, oF.S)(KF) : AF || null === IF || (IF(), IF = null), FF(sF)
```

#### 3214. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27356` → after: `L27154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27154) · [Before (L27356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27356)

```diff
-                   Bs = ["gameRecorder|setRecording", "gameRecorder|setClipping", "gameRecorder|clipSettingsChanged"].map((ss => (0, Qs.m)(ss, fs)));
+                   sF = ["gameRecorder|setRecording", "gameRecorder|setClipping", "gameRecorder|clipSettingsChanged"].map((FF => (0, mF.o)(FF, KF)));
```

#### 3215. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27365` → after: `L27163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27163) · [Before (L27365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27365)

```diff
-           replayVideoExporting: (0, Ps.r)(sx.c, ["replayViewer|videoExportChanged"])
+           replayVideoExporting: (0, ZF.l)(EI.c, ["replayViewer|videoExportChanged"])
```

#### 3216. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27374-L27375` → after: `L27172-L27173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27172-L27173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27172-L27173) · [Before (L27374-L27375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27374-L27375)

```diff
-           replayUiActionRequested: (0, Ps.d)("replayViewer|uiActionRequested"),
-           replayViewerRequested: (0, Ps.d)("replayViewer|requested")
+           replayUiActionRequested: (0, ZF.b)("replayViewer|uiActionRequested"),
+           replayViewerRequested: (0, ZF.b)("replayViewer|requested")
```

#### 3217. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27403` → after: `L27201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27201) · [Before (L27403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27403)

```diff
-               zE: xs,
+               mG: IF,
```

#### 3218. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27475` → after: `L27273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27273) · [Before (L27475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27475)

```diff
-             if ((0, jx.e)(ss)) {
+             if ((0, gI.f)(FF)) {
```

#### 3219. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27480` → after: `L27278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27278) · [Before (L27480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27480)

```diff
-                 throw (0, jx.e)(!ss), xs
+                 throw (0, gI.f)(!FF), IF
```

#### 3220. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27482` → after: `L27280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27280) · [Before (L27482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27482)

```diff
-               Qs.k.EE("replayViewer|openChanged", ss)
+               mF.k.YG("replayViewer|openChanged", FF)
```

#### 3221. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27490` → after: `L27288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27288) · [Before (L27490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27490)

```diff
-             const fs = (0, Ws.e)();
+             const KF = (0, DF.h)();
```

#### 3222. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27492` → after: `L27290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27290) · [Before (L27492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27492)

```diff
-               0 === ds && 0 === xs || (ss.camera.fjs.dx = ds, ss.camera.fjs.dy = xs, ss.camera.Ljs = 1, ss.camera.ojs(!0), ss.camera.Ljs = 0)
+               0 === cF && 0 === IF || (FF.camera.sFF.dx = cF, FF.camera.sFF.dy = IF, FF.camera.BFF = 1, FF.camera.hFF(!0), FF.camera.BFF = 0)
```

#### 3223. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27501` → after: `L27299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27299) · [Before (L27501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27501)

```diff
-               er: xs
+               nu: IF
```

#### 3224. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27521` → after: `L27319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27319) · [Before (L27521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27521)

```diff
-             } = (0, Ws.e)(), xs = ds.JR(), fs = ds.Yds();
+             } = (0, DF.h)(), IF = cF.VV(), KF = cF.IcF();
```

#### 3225. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27532-L27543` → after: `L27330-L27341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27330-L27341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27330-L27341) · [Before (L27532-L27543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27532-L27543)

```diff
-     var rx = xs(39633),
-       Ex = xs(456),
-       qx = xs(1183),
-       Nx = xs(3820),
-       Kx = xs(3825),
-       wx = xs(40971),
-       Lx = xs(2304),
-       Vx = xs(6583),
-       Fx = xs(39795),
-       ix = xs(42389),
-       Ox = xs(41634),
-       px = xs(42413);
+     var uK = IF(39484),
+       iK = IF(450),
+       bK = IF(1186),
+       oK = IF(3736),
+       rK = IF(3740),
+       GK = IF(40739),
+       kK = IF(2240),
+       QK = IF(6491),
+       YK = IF(39632),
+       zK = IF(42082),
+       BK = IF(41370),
+       JK = IF(42103);
```

#### 3226. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27547-L27548` → after: `L27345-L27346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27345-L27346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27345-L27346) · [Before (L27547-L27548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27547-L27548)

```diff
-       const ds = (0, Ws.e)();
-       return null === (ss = ds.uH.jBs(ds.I5)) || void 0 === ss ? void 0 : ss.YH
+       const cF = (0, DF.h)();
+       return null === (FF = cF.dD.msF(cF.lN)) || void 0 === FF ? void 0 : FF.pD
```

#### 3227. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27554` → after: `L27352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27352) · [Before (L27554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27554)

```diff
-       } = (0, Ws.e)();
+       } = (0, DF.h)();
```

#### 3228. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27557` → after: `L27355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27355) · [Before (L27557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27557)

```diff
-       Gs ? null === fs || void 0 === fs || fs.QBs() : null === fs || void 0 === fs || fs.kBs(), (0, ix.k)(Gs ? vs.d.UpFireSecondary : vs.d.UpFirePrimary), (0, ix.f)(!1)
+       AF ? null === KF || void 0 === KF || KF.OAF() : null === KF || void 0 === KF || KF.UAF(), (0, zK.n)(AF ? xF.b.UpFireSecondary : xF.b.UpFirePrimary), (0, zK.h)(!1)
```

#### 3229. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27561-L27563` → after: `L27359-L27361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27359-L27361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27359-L27361) · [Before (L27561-L27563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27561-L27563)

```diff
-       ss === Fx.c.Attack ? gx("primary-fire", ds, fs, xs) : ss === Fx.c.Use ? gx("alt-fire", ds, fs, xs) : ss === Fx.c.Action1 ? (! function(ss) {
-         (0, Us.sendColyMessage)(Ys.mk, ss)
-       }(ds), ds && null !== xs && void 0 !== xs && xs.isGun() && xs.reload(Date.now())) : ss === Fx.c.Action2 ? ds ? null === xs || void 0 === xs || xs.touchDownSecondary() : null === xs || void 0 === xs || xs.touchUpSecondary() : ds ? null === xs || void 0 === xs || xs.touchDown … [truncated]
+       FF === YK.d.Attack ? VK("primary-fire", cF, KF, IF) : FF === YK.d.Use ? VK("alt-fire", cF, KF, IF) : FF === YK.d.Action1 ? (! function(FF) {
+         (0, aF.sendColyMessage)(uF.ek, FF)
+       }(cF), cF && null !== IF && void 0 !== IF && IF.isGun() && IF.reload(Date.now())) : FF === YK.d.Action2 ? cF ? null === IF || void 0 === IF || IF.touchDownSecondary() : null === IF || void 0 === IF || IF.touchUpSecondary() : cF ? null === IF || void 0 === IF || IF.touchDown … [truncated]
```

#### 3230. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27567` → after: `L27365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27365) · [Before (L27567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27567)

```diff
-       (0, ix.k)(vs.d.DownFireSecondary), (0, ix.k)(vs.d.UpFireSecondary)
+       (0, zK.n)(xF.b.DownFireSecondary), (0, zK.n)(xF.b.UpFireSecondary)
```

#### 3231. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27571` → after: `L27369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27369) · [Before (L27571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27571)

```diff
-         this.aimAtCentre = ss, this.touchCodes = new Map, this.pressedItems = new Map, this.interactTouches = new Map, this.boostTouches = new Set, this.attackRepeat = new px.c, this.queuedBoost = null, this.boostCooldownEnd = 0
+         this.aimAtCentre = FF, this.touchCodes = new Map, this.pressedItems = new Map, this.interactTouches = new Map, this.boostTouches = new Set, this.attackRepeat = new JK.e, this.queuedBoost = null, this.boostCooldownEnd = 0
```

#### 3232. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27580` → after: `L27378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27378) · [Before (L27580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27580)

```diff
-         if (ds === Fx.c.Interact) return this.interactTouches.set(ss, {
+         if (cF === YK.d.Interact) return this.interactTouches.set(FF, {
```

#### 3233. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27584-L27586` → after: `L27382-L27384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27382-L27384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27382-L27384) · [Before (L27584-L27586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27584-L27586)

```diff
-           qte: Vx.d.getCurrentState().isActive
-         }), void(0, ix.f)(!0);
-         if (ds === Fx.c.Boost) return this.boostTouches.add(ss), void this.boost();
+           qte: QK.c.getCurrentState().isActive
+         }), void(0, zK.h)(!0);
+         if (cF === YK.d.Boost) return this.boostTouches.add(FF), void this.boost();
```

#### 3234. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27589` → after: `L27387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27387) · [Before (L27589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27589)

```diff
-           this.pressedItems.set(ds, ss), ex(ds, !0, ss, xs), ds === Fx.c.Attack && this.attackRepeat.start()
+           this.pressedItems.set(cF, FF), tK(cF, !0, FF, IF), cF === YK.d.Attack && this.attackRepeat.start()
```

#### 3235. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27598` → after: `L27396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27396) · [Before (L27598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27598)

```diff
-         return Bs ? (this.move(ss, ds, xs), this.interactTouches.delete(ss), (0, ix.f)(!1), Bs.qte || Bs.dragged || this.interact(), !0) : this.release(ss, fs)
+         return sF ? (this.move(FF, cF, IF), this.interactTouches.delete(FF), (0, zK.h)(!1), sF.qte || sF.dragged || this.interact(), !0) : this.release(FF, KF)
```

#### 3236. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27601` → after: `L27399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27399) · [Before (L27601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27601)

```diff
-         if (this.interactTouches.delete(ss) || this.boostTouches.delete(ss)) return (0, ix.f)(!1), !0;
+         if (this.interactTouches.delete(FF) || this.boostTouches.delete(FF)) return (0, zK.h)(!1), !0;
```

#### 3237. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27607` → after: `L27405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27405) · [Before (L27607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27607)

```diff
-         return xs === Fx.c.Attack && this.attackRepeat.stop(), ex(xs, !1, this.pressedItems.get(xs), ds), this.pressedItems.delete(xs), !0
+         return IF === YK.d.Attack && this.attackRepeat.stop(), tK(IF, !1, this.pressedItems.get(IF), cF), this.pressedItems.delete(IF), !0
```

#### 3238. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27617-L27619` → after: `L27415-L27417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27415-L27417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27415-L27417) · [Before (L27617-L27619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27617-L27619)

```diff
-         const ds = Vx.d.getCurrentState().isActive;
-         (0, ix.f)(!0);
-         const xs = (0, Ws.e)();
+         const cF = QK.c.getCurrentState().isActive;
+         (0, zK.h)(!0);
+         const IF = (0, DF.h)();
```

#### 3239. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27621` → after: `L27419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27419) · [Before (L27621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27621)

```diff
-         const fs = xs.uH.qJs(xs.I5),
+         const KF = IF.dD.csF(IF.lN),
```

#### 3240. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27633-L27634` → after: `L27431-L27432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27431-L27432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27431-L27432) · [Before (L27633-L27634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27633-L27634)

```diff
-             const ss = (0, Ws.e)(),
-               xs = ss.uH.qJs(ss.I5);
+             const FF = (0, DF.h)(),
+               IF = FF.dD.csF(FF.lN);
```

#### 3241. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27644` → after: `L27442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27442) · [Before (L27644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27644)

```diff
-         void 0 !== wj(Kj((0, Ws.e)())) && (this.aimAtCentre(), null === (ss = ux()) || void 0 === ss || ss._performAltAction(), Rx())
+         void 0 !== Qc(kc((0, DF.h)())) && (this.aimAtCentre(), null === (FF = SK()) || void 0 === FF || FF._performAltAction(), RK())
```

#### 3242. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27647-L27648` → after: `L27445-L27446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27445-L27446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27445-L27446) · [Before (L27647-L27648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27647-L27648)

```diff
-     var bx = xs(39774);
-     var Wx = xs(10927);
+     var fK = IF(39611);
+     var MK = IF(10878);
```

#### 3243. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27658` → after: `L27456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27456) · [Before (L27658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27658)

```diff
-       (0, Kx.l)(Ax), cx ??= Qs.k.JF("leaveGame", (() => {
+       (0, rK.p)(TK), eK ??= mF.k.HJ("leaveGame", (() => {
```

#### 3244. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27662` → after: `L27460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27460) · [Before (L27662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27662)

```diff
-             Hx = !1, zx(!1), Qx(!1), (0, Kx.l)(null)
+             DK = !1, dK(!1), UK(!1), (0, rK.p)(null)
```

#### 3245. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27667-L27668` → after: `L27465-L27466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27465-L27466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27465-L27466) · [Before (L27667-L27668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27667-L27668)

```diff
-       if (ss === Nx.j.UiCapture && 0 !== (ds & Nx.u.TouchControls) && (Hx = 0 !== (Bs & Nx.u.TouchControls)), ss === Nx.j.UiCapture && 0 !== (ds & Nx.u.ScreenshotMode) && zx(0 !== (Bs & Nx.u.ScreenshotMode)), Qx(Hx), Ix()) switch (ss) {
-         case Nx.j.Joystick:
+       if (FF === oK.h.UiCapture && 0 !== (cF & oK.x.TouchControls) && (DK = 0 !== (sF & oK.x.TouchControls)), FF === oK.h.UiCapture && 0 !== (cF & oK.x.ScreenshotMode) && dK(0 !== (sF & oK.x.ScreenshotMode)), UK(DK), OK()) switch (FF) {
+         case oK.h.Joystick:
```

#### 3246. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27671` → after: `L27469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27469) · [Before (L27671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27671)

```diff
-         case Nx.j.TouchButton:
+         case oK.h.TouchButton:
```

#### 3247. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27678-L27680` → after: `L27476-L27478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27476-L27478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27476-L27478) · [Before (L27678-L27680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27678-L27680)

```diff
-                 const ss = (0, Ws.e)();
-                 ss.uH.GBs().touchJump = ds, ss.uH.vJs(ss.I5).jumping = ds;
-                 const fs = ss.uH.qJs(ss.I5);
+                 const FF = (0, DF.h)();
+                 FF.dD.EsF().touchJump = cF, FF.dD.tsF(FF.lN).jumping = cF;
+                 const KF = FF.dD.csF(FF.lN);
```

#### 3248. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27686` → after: `L27484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27484) · [Before (L27686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27686)

```diff
-                   const ss = (0, Ws.e)().uH.qJs((0, Ws.e)().I5);
+                   const FF = (0, DF.h)().dD.csF((0, DF.h)().lN);
```

#### 3249. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27691` → after: `L27489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27489) · [Before (L27691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27691)

```diff
-                 ds && Qs.k.EE("SwapCameraZoom");
+                 cF && mF.k.YG("SwapCameraZoom");
```

#### 3250. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27698` → after: `L27496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27496) · [Before (L27698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27698)

```diff
-                 ds && Qs.k.EE("DropItemKeyPressed", ss === Nx.t.DropStack);
+                 cF && mF.k.YG("DropItemKeyPressed", FF === oK.t.DropStack);
```

#### 3251. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27701` → after: `L27499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27499) · [Before (L27701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27701)

```diff
-                 ds && ((0, Ws.e)().uH.GBs().toggleFly = !0, xs && yx && lx(Tx, !1))
+                 cF && ((0, DF.h)().dD.EsF().toggleFly = !0, IF && aK && yK(xK, !1))
```

#### 3252. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27703` → after: `L27501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27501) · [Before (L27703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27703)

```diff
-           }(ds, 0 !== (Bs & Kx.b))
+           }(cF, 0 !== (sF & rK.e))
```

#### 3253. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27709` → after: `L27507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27507) · [Before (L27709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27709)

```diff
-       ss !== vx && (vx = ss, null === (ds = (0, Ws.e)()) || void 0 === ds || ds.Qfs(ss))
+       FF !== LK && (LK = FF, null === (cF = (0, DF.h)()) || void 0 === cF || cF.qKF(FF))
```

#### 3254. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27713-L27714` → after: `L27511-L27512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27511-L27512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27511-L27512) · [Before (L27713-L27714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27713-L27714)

```diff
-       const xs = (0, Ws.e)().uH.GBs();
-       xs.joystickHeading = -Ex.e.fastATan2(ds, ss), xs.joyStickMoveVec = {
+       const IF = (0, DF.h)().dD.EsF();
+       IF.joystickHeading = -iK.d.fastATan2(cF, FF), IF.joyStickMoveVec = {
```

#### 3255. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27717` → after: `L27515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27515) · [Before (L27717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27717)

```diff
-       }, (0, wx.updateTouchMoveSpeed)((0, Ws.e)())
+       }, (0, GK.updateTouchMoveSpeed)((0, DF.h)())
```

#### 3256. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27725` → after: `L27523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27523) · [Before (L27725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27725)

```diff
-       const ss = (0, Ws.e)(),
+       const FF = (0, DF.h)(),
```

#### 3257. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27727` → after: `L27525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27525) · [Before (L27727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27727)

```diff
-       ss.uH.GBs().touchCrouch = ds, ss.uH.vJs(ss.I5).setCrouching(ds), (0, wx.updateTouchMoveSpeed)(ss)
+       FF.dD.EsF().touchCrouch = cF, FF.dD.tsF(FF.lN).setCrouching(cF), (0, GK.updateTouchMoveSpeed)(FF)
```

#### 3258. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27739` → after: `L27537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27537) · [Before (L27739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27739)

```diff
-       if (ss === Ix() || ss && !(0, Ws.e)()) return;
+       if (FF === OK() || FF && !(0, DF.h)()) return;
```

#### 3259. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27741-L27742` → after: `L27539-L27540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27539-L27540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27539-L27540) · [Before (L27741-L27742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27741-L27742)

```diff
-       zs.g.setMultiplierType(zs.d, (0, qx.H)(is.c.get("clientEscMenuOptions")));
-       const ds = (0, Ws.e)().uH.GBs();
+       yF.i.setMultiplierType(yF.e, (0, bK.B)(JF.c.get("clientEscMenuOptions")));
+       const cF = (0, DF.h)().dD.EsF();
```

#### 3260. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27745` → after: `L27543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27543) · [Before (L27745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27745)

```diff
-         const ds = (0, Ws.e)(),
+         const cF = (0, DF.h)(),
```

#### 3261. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27747` → after: `L27545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27545) · [Before (L27747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27747)

```diff
-           fs = () => !rj.b.aimsFromBody(ds) || xs().aimsAtCursor,
+           KF = () => !bc.e.aimsFromBody(cF) || IF().aimsAtCursor,
```

#### 3262. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27749` → after: `L27547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27547) · [Before (L27749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27749)

```diff
-             ds.RV = (0, Ws.d)().getBlockReach(ds.I5), rj.b.aimsFromBody(ds) || (ds.Dfs = null, ds.sJs = null)
+             cF.LJ = (0, DF.d)().getBlockReach(cF.lN), bc.e.aimsFromBody(cF) || (cF.OKF = null, cF.UKF = null)
```

#### 3263. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27752` → after: `L27550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27550) · [Before (L27752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27752)

```diff
-             Ks(), Bs(), ds.zfs()
+             kF(), sF(), cF.DKF()
```

#### 3264. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27756-L27757` → after: `L27554-L27555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27554-L27555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27554-L27555) · [Before (L27756-L27757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27756-L27757)

```diff
-             if (Bs.aimsAtCursor) return Bs.aimAtClientPoint(ss, fs), void ds.zfs();
-             if (rj.b.aimsFromBody(ds)) return;
+             if (sF.aimsAtCursor) return sF.aimAtClientPoint(FF, KF), void cF.DKF();
+             if (bc.e.aimsFromBody(cF)) return;
```

#### 3265. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27763` → after: `L27561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27561) · [Before (L27763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27763)

```diff
-             ds.Dfs = [Ys.x, Ys.y, Ys.z], ds.sJs = [isNaN(Xs.x) ? 1 : Xs.x, isNaN(Xs.y) ? 0 : Xs.y, isNaN(Xs.z) ? 0 : Xs.z];
+             cF.OKF = [uF.x, uF.y, uF.z], cF.UKF = [isNaN(iF.x) ? 1 : iF.x, isNaN(iF.y) ? 0 : iF.y, isNaN(iF.z) ? 0 : iF.z];
```

#### 3266. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27766-L27770` → after: `L27564-L27568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27564-L27568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27564-L27568) · [Before (L27766-L27770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27766-L27770)

```diff
-             (0, Ws.d)().xds(rs, rs);
-             const qs = (0, Ws.d)().getBlockReach(ds.I5),
-               Ns = ds.pickBlock(rs, Es, ds.camera.ejs + qs, (ss => 0 !== ss));
-             if (Ns && Ns.vds && (0, Lx.q)((0, Ws.d)().getLifeformEyePos(ds.I5, !1), Ns.position) < qs) return ds.RV = ds.camera.ejs + qs, void ds.zfs();
-             ds.RV = 0
+             (0, DF.d)().gFF(bF, bF);
+             const rF = (0, DF.d)().getBlockReach(cF.lN),
+               GF = cF.pickBlock(bF, oF, cF.camera.MFF + rF, (FF => 0 !== FF));
+             if (GF && GF.McF && (0, kK.l)((0, DF.d)().getLifeformEyePos(cF.lN, !1), GF.position) < rF) return cF.LJ = cF.camera.MFF + rF, void cF.DKF();
+             cF.LJ = 0
```

#### 3267. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27780` → after: `L27578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27578) · [Before (L27780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27780)

```diff
-             Ns(), qs && (qs = !1, ds.uH.dBs(ds.I5).kBs())
+             GF(), rF && (rF = !1, cF.dD.nsF(cF.lN).UAF())
```

#### 3268. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27784` → after: `L27582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27582) · [Before (L27784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27784)

```diff
-             if (rs = ss, xs.qte || Gs.er) return;
+             if (bF = FF, IF.qte || AF.nu) return;
```

#### 3269. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27786-L27789` → after: `L27584-L27587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27584-L27587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27584-L27587) · [Before (L27786-L27789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27786-L27789)

```diff
-             const Xs = null !== (fs = ds.sJs) && void 0 !== fs ? fs : ds.camera.Gds(),
-               Ns = Ws.g.localPlayerPickActionHelper.getPickEntityResult(Xs);
-             if (!ds.lfs && !Ns) return;
-             const Ks = null === (Bs = ds.lfs) || void 0 === Bs ? void 0 : Bs.position.join("|");
+             const iF = null !== (KF = cF.UKF) && void 0 !== KF ? KF : cF.camera.ccF(),
+               GF = DF.l.localPlayerPickActionHelper.getPickEntityResult(iF);
+             if (!cF.LKF && !GF) return;
+             const kF = null === (sF = cF.LKF) || void 0 === sF ? void 0 : sF.position.join("|");
```

#### 3270. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27793-L27797` → after: `L27591-L27595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27591-L27595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27591-L27595) · [Before (L27793-L27797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27793-L27797)

```diff
-               const fs = null !== (ss = ds.sJs) && void 0 !== ss ? ss : ds.camera.Gds(),
-                 Bs = Ws.g.localPlayerPickActionHelper.getPickEntityResult(fs);
-               if (!ds.lfs && !Bs) return;
-               const Gs = null === (xs = ds.lfs) || void 0 === xs ? void 0 : xs.position.join("|");
-               (Ks === Gs && Ks || Ns === Bs && Ns) && ((0, ix.k)(vs.d.TouchDownLong), ds.uH.dBs(ds.I5).nBs(), qs = !0)
+               const KF = null !== (FF = cF.UKF) && void 0 !== FF ? FF : cF.camera.ccF(),
+                 sF = DF.l.localPlayerPickActionHelper.getPickEntityResult(KF);
+               if (!cF.LKF && !sF) return;
+               const AF = null === (IF = cF.LKF) || void 0 === IF ? void 0 : IF.position.join("|");
+               (kF === AF && kF || GF === sF && GF) && ((0, zK.n)(xF.b.TouchDownLong), cF.dD.nsF(cF.lN).hAF(), rF = !0)
```

#### 3271. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27801` → after: `L27599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27599) · [Before (L27801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27801)

```diff
-             rs = null, qs = !1, Ns(), Gs.holds(Fx.c.Attack) || Gs.holds(Fx.c.Use) || (ds.uH.dBs(ds.I5).kBs(), (0, ix.k)(vs.d.UpFirePrimary)), Bs()
+             bF = null, rF = !1, GF(), AF.holds(YK.d.Attack) || AF.holds(YK.d.Use) || (cF.dD.nsF(cF.lN).UAF(), (0, zK.n)(xF.b.UpFirePrimary)), sF()
```

#### 3272. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27804` → after: `L27602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27602) · [Before (L27804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27804)

```diff
-             Gs.release(ss, ds) || Xs.delete(ss) && ((0, ix.f)(!1), ss === rs && Ls())
+             AF.release(FF, cF) || iF.delete(FF) && ((0, zK.h)(!1), FF === bF && YF())
```

#### 3273. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27807-L27808` → after: `L27605-L27606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27605-L27606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27605-L27606) · [Before (L27807-L27808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27807-L27808)

```diff
-             for (const ds of Gs.ids())(0, bx.d)(ss.touches, ds) || Vs(ds, ss);
-             for (const ds of Xs.keys())(0, bx.d)(ss.touches, ds) || Vs(ds, ss)
+             for (const cF of AF.ids())(0, fK.g)(FF.touches, cF) || zF(cF, FF);
+             for (const cF of iF.keys())(0, fK.g)(FF.touches, cF) || zF(cF, FF)
```

#### 3274. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27829` → after: `L27627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27627) · [Before (L27829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27829)

```diff
-               const Ns = Fx.i.hitZone(Es, qs);
+               const GF = YK.g.hitZone(oF, rF);
```

#### 3275. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27831` → after: `L27629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27629) · [Before (L27831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27831)

```diff
-                 Ns.code !== Fx.c.Interact && (Ks(), Bs(), ds.zfs()), Gs.press(Ys, Ns.code, xs, Es, qs);
+                 GF.code !== YK.d.Interact && (kF(), sF(), cF.DKF()), AF.press(uF, GF.code, IF, oF, rF);
```

#### 3276. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27839` → after: `L27637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27637) · [Before (L27839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27839)

```diff
-                 qte: Vx.d.getCurrentState().isActive
+                 qte: QK.c.getCurrentState().isActive
```

#### 3277. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27841` → after: `L27639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27639) · [Before (L27841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27841)

```diff
-               Xs.set(Ys, Ls), (0, ix.f)(!0), null === rs && ws(Ys, Ls)
+               iF.set(uF, YF), (0, zK.h)(!0), null === bF && QF(uF, YF)
```

#### 3278. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27854` → after: `L27652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27652) · [Before (L27854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27854)

```diff
-               qs && (ps(qs, Bs, Es), xs === rs && (Gs.er || Ys(Bs, Es), !fs() && qs.dragged && Ks()))
+               rF && (VF(rF, sF, oF), IF === bF && (AF.nu || uF(sF, oF), !KF() && rF.dragged && kF()))
```

#### 3279. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27867` → after: `L27665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27665) · [Before (L27867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27867)

```diff
-               Xs.delete(Bs), (0, ix.f)(!1), ps(Ns, Es, qs);
+               iF.delete(sF), (0, zK.h)(!1), VF(GF, oF, rF);
```

#### 3280. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27870` → after: `L27668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27668) · [Before (L27870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27870)

```diff
-               (ws || Ks && !Gs.er) && Ys(Es, qs), ws && ((0, ix.k)(vs.d.TouchShort), (0, Ox.c)(), ds.uH.dBs(ds.I5).hBs()), (Ks || ws) && Ls()
+               (QF || kF && !AF.nu) && uF(oF, rF), QF && ((0, zK.n)(xF.b.TouchShort), (0, BK.g)(), cF.dD.nsF(cF.lN).ZAF()), (kF || QF) && YF()
```

#### 3281. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27884-L27885` → after: `L27682-L27683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27682-L27683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27682-L27683) · [Before (L27884-L27885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27884-L27885)

```diff
-       vx && (0, Ws.e)().Qfs(!0);
-       const fs = Oj.c.subscribe("canCrouch", (ss => {
+       LK && (0, DF.h)().qKF(!0);
+       const KF = Sc.b.subscribe("canCrouch", (FF => {
```

#### 3282. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27888-L27889` → after: `L27686-L27687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27686-L27687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27686-L27687) · [Before (L27888-L27889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27888-L27889)

```diff
-         Bs = (0, Qs.m)(Wx.d, (() => {
-           (0, wx.updateTouchMoveSpeed)((0, Ws.e)())
+         sF = (0, mF.o)(MK.b, (() => {
+           (0, GK.updateTouchMoveSpeed)((0, DF.h)())
```

#### 3283. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27893-L27894` → after: `L27691-L27692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27691-L27692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27691-L27692) · [Before (L27893-L27894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27893-L27894)

```diff
-         const ss = (0, Ws.e)();
-         ds.touchJump = !1, ss.uH.vJs(ss.I5).jumping = !1, lx(!1, !1), mx(!1), ds.isTouchscreen = !1
+         const FF = (0, DF.h)();
+         cF.touchJump = !1, FF.dD.tsF(FF.lN).jumping = !1, yK(!1, !1), HK(!1), cF.isTouchscreen = !1
```

#### 3284. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27898` → after: `L27696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27696) · [Before (L27898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27898)

```diff
-     const nx = [1, 110, 0, 8, "c", 139, 7, "e", 6, 186, 255, "length", 3, "a", 131, "undefined", void 0, "d", 240, 2, 63, "fromCodePoint", 12, "push", 91, 8191, 88, 13, 14, 60, 4, "h", 9, 5, "f", null, 23, "b", 72, 45, "g", 171, 195, 144, 62, 21, "i", 103, 25, 127, 128, "k", !0,  … [truncated]
+     const nK = [2, 0, 1, 8, 3, 54, 186, 7, 5, 196, "d", 255, "length", 30, 145, "e", "undefined", void 0, "b", "c", 199, 63, 6, "fromCodePoint", 12, "push", "a", 80, 132, 19, 9, "g", 91, 122, 46, 8191, 88, 13, 14, 147, 139, 4, "=", ";", " ", 15, 162, 180, 34, 103, 27, 20, "f", "h … [truncated]
```

#### 3285. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27901` → after: `L27699-L27716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27699-L27716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27699-L27716) · [Before (L27901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27901)

```diff
-       return ss[nx[11]] = nx[0], typeof Lf !== nx[15] && Lf ? (new Lf).decode(new Vf(ss[nx[2]])) : typeof Ff !== nx[15] && Ff ? Ff.from(ss[nx[2]]).toString("utf-8") : uf(ss[nx[2]])
+       return FF[nK[12]] = nK[2], typeof Qs !== nK[16] && Qs ? (new Qs).decode(new Ys(FF[nK[1]])) : typeof zs !== nK[16] && zs ? zs.from(FF[nK[1]]).toString("utf-8") : Vs(FF[nK[1]])
+     }
+ 
+     function jK(FF, cF, IF) {
+       if (FF === function(FF) {
+           return typeof hK[FF] === nK[16] ? hK[FF] = function(...FF) {
+             for (wK(FF[nK[12]] = nK[2], FF[nK[26]] = 'fVnxgj3k/60U"oa[E%m=eKQ#]DS{)$GyvX*5Z7A4?1w<i^.qtNFd}&:>2~Wu!|M9O8srIzC_`+pTbhR,P(@H;YJLBcl', FF[nK[27]] = "" + (FF[nK[1]] || ""), FF[-nK[29]] = FF[nK[27]].length, FF[nK[10]] = [], FF[-nK[33]] = nK[1], FF[-nK[34]] = nK[1], FF[ … [truncated]
+               if (FF[nK[30]] = FF[nK[26]].indexOf(FF[nK[27]][FF[nK[28]]]), FF[nK[30]] !== -nK[2])
+                 if (FF[nK[31]] < nK[1]) FF[nK[31]] = FF[nK[30]];
+                 else {
+                   wK(FF[nK[31]] += FF[nK[30]] * nK[32], FF[-nK[33]] |= FF[nK[31]] << FF[-nK[34]], FF[-nK[34]] += (FF[nK[31]] & nK[35]) > nK[36] ? nK[37] : nK[38]);
+                   do {
+                     wK(FF[nK[10]].push(FF[-nK[33]] & nK[11]), FF[-nK[33]] >>= nK[3], FF[-nK[34]] -= nK[3])
+                   } while (FF[-nK[34]] > nK[7]);
+                   FF[nK[31]] = -nK[2]
+                 } return FF[nK[31]] > -nK[2] && FF[nK[10]].push((FF[-nK[33]] | FF[nK[31]] << FF[-nK[34]]) & nK[11]), ZK(FF[nK[10]])
+ ... (2 more added lines; see GitHub link above)
```

#### 3286. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27909-L27910` → after: `L27724-L27725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27724-L27725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27724-L27725) · [Before (L27909-L27910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27909-L27910)

```diff
-     hx(kx = {}, Px = ['wpDM1|HA]Vez>q6m;eO7#Pb0*dD8;|A0"mHjmH*IA', "L>7h{/U1gSi&hQ1C)wyqM/KZPj%hlqr<1ep", 'dDBq&#"ZsQPLbM~B)=gAq2UhmCI,T,&^LP[+0OCg12P?badIPWA813pOK', "AgKw|891KXacy;xq{$%NR^**(6v!ga2BYBznZjOOhW", "9bgwG^]Nv1*Qb1tu$DAWabJ&<x", "6*aA679AR2:Qy1]w(2D+", ":b]~!*r;T(o_ … [truncated]
-         hx(ss[nx[11]] = nx[2], ss[nx[13]] = [function() {
+     wK(hK = {}, mK = ['p~tE6"w:~f/v)Z^>y~0&%', "5JA.om_<+ayjz&6*q<", "w(]wKI8<", 'D9O"h8<_oh/y<', 'C#o.gmNKLI18cc2Zb9_"b4lTGfLoT?5t<]1^h', "wI@.$A)_ZQHK,Zr1ZI@/U9Ct%VH|Y", "P%i(Pml:0Ebh*w|wDjsNLneDDKwb7hXnfdF:Kzae~#[8D`2%S#(l5{/<", '5"o*S0bZ~a|Zl?BTPi>zH+1[+a}DXIdk.?iBh.{yadfsrKD … [truncated]
+         wK(FF[nK[12]] = nK[1], FF[nK[14]] = [function() {
```

#### 3287. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27918` → after: `L27733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27733) · [Before (L27918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27918)

```diff
-         }], ss[nx[0]] = nx[16], ss[nx[4]] = []);
+         }], FF[nK[2]] = nK[17], FF[nK[0]] = []);
```

#### 3288. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27920` → after: `L27735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27735) · [Before (L27920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27920)

```diff
-           hx(ss[nx[0]] = Object, ss[nx[4]][nx[23]]("".__proto__.constructor.name))
+           wK(FF[nK[2]] = Object, FF[nK[0]][nK[25]]("".__proto__.constructor.name))
```

#### 3289. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27922-L27925` → after: `L27737-L27740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27737-L27740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L27737-L27740) · [Before (L27922-L27925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L27922-L27925)

```diff
-         ss: for (ss[nx[12]] = nx[2]; ss[nx[12]] < ss[nx[13]][nx[11]]; ss[nx[12]]++) try {
-           for (ss[nx[0]] = ss[nx[13]][ss[nx[12]]](), ss[-nx[14]] = nx[2]; ss[-nx[14]] < ss[nx[4]][nx[11]]; ss[-nx[14]]++)
-             if (typeof ss[nx[0]][ss[nx[4]][ss[-nx[14]]]] === nx[15]) continue ss;
-           return ss[nx[0]]
+         FF: for (FF[nK[13]] = nK[1]; FF[nK[13]] < FF[nK[14]][nK[12]]; FF[nK[13]]++) try {
+           for (FF[nK[2]] = FF[nK[14]][FF[nK[13]]](), FF[nK[15]] = nK[1]; FF[nK[15]] < FF[nK[0]][nK[12]]; FF[nK[15]]++)
+             if (typeof FF[nK[2]][FF[nK[0]][FF[nK[15]]]] === nK[16]) continue FF;
+           return FF[nK[2]]
```
