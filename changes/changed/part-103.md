# Changed — Bundle Modifications Report (Part 103 / 150)

- **Updated at**: `2026-12-05T01:40 JST`
- **Part**: `103 / 150` (**383** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 102](part-102.md) · [Part 104 →](part-104.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (d74n7s.47e0d8cb → tjvbl.ddc90569 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (176 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d)

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2720` → after: `L2720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR2720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2720) · [Before (L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2720)

```diff
-                   return [1.07 * ds, xs < 0 ? xs : xs + .004]
+                   return [1.07 * cF, IF < 0 ? IF : IF + .004]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2912` → after: `L2912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR2912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L2912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2912) · [Before (L2912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2912)

```diff
-         ss.at[0] = ds[0] + Bs * (20 + 130 * this.random()), ss.at[1] = 84 + (null !== (fs = Md[this.kind].cloudLift) && void 0 !== fs ? fs : 0) + 24 * this.random(), ss.at[2] = xs
+         FF.at[0] = cF[0] + sF * (20 + 130 * this.random()), FF.at[1] = 84 + (null !== (KF = ZI[this.kind].cloudLift) && void 0 !== KF ? KF : 0) + 24 * this.random(), FF.at[2] = IF
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2931` → after: `L2931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR2931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L2931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2931) · [Before (L2931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2931)

```diff
-     var hd = xs(3409);
+     var NI = IF(3339);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2956` → after: `L2956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR2956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L2956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2956) · [Before (L2956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2956)

```diff
-         blendMode: hd.f.Add
+         blendMode: NI.g.Add
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2982` → after: `L2982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR2982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L2982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2982) · [Before (L2982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2982)

```diff
-     var xx = xs(41784);
+     var vI = IF(41523);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3045` → after: `L3045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3045) · [Before (L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3045)

```diff
-         Bs = fs < 1 ? .45 + .3 * fs : Bx + .25 * xs,
+         sF = KF < 1 ? .45 + .3 * KF : IK + .25 * IF,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3289-L3291` → after: `L3289-L3291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3289-L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3289-L3291) · [Before (L3289-L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3289-L3291)

```diff
-         this.carZ = ss, this.boxes.length = 0, this.lamps.length = 0, this.eye = this.lampEye.next(ds), this.eye && (Xx(this.boxes, xs, fs - .1, ss, ...cx), Xx(this.boxes, xs, fs - .1, ss, ...Hx)), this.heads.WE(), this.tails.WE(), this.headHalos.WE(), this.tailHalos.WE();
-         for (const Bs of this.beams) Bs.WE();
-         for (const Bs of this.all()) Bs.WE()
+         this.carZ = FF, this.boxes.length = 0, this.lamps.length = 0, this.eye = this.lampEye.next(cF), this.eye && (AK(this.boxes, IF, KF - .1, FF, ...eK), AK(this.boxes, IF, KF - .1, FF, ...DK)), this.heads.TG(), this.tails.TG(), this.headHalos.TG(), this.tailHalos.TG();
+         for (const sF of this.beams) sF.TG();
+         for (const sF of this.all()) sF.TG()
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3294` → after: `L3294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3294) · [Before (L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3294)

```diff
-         for (const ds of this.ownPools) ds.WE();
+         for (const cF of this.ownPools) cF.TG();
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3351` → after: `L3351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3351) · [Before (L3351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3351)

```diff
-         const [Gs, Ys, Xs] = ss.endsWith("Kart") ? Wx : vx;
+         const [AF, uF, iF] = FF.endsWith("Kart") ? MK : LK;
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3394` → after: `L3394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3394) · [Before (L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3394)

```diff
-         for (const Xs of Gs) Xs.WE();
+         for (const iF of AF) iF.TG();
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3455` → after: `L3455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3455) · [Before (L3455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3455)

```diff
-               return ss.endsWith("Kart") ? Ix : "INTERNAL_MESH_Car" === ss ? Qx : "INTERNAL_MESH_Truck" === ss ? kx : null
+               return FF.endsWith("Kart") ? OK : "INTERNAL_MESH_Car" === FF ? UK : "INTERNAL_MESH_Truck" === FF ? hK : null
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3458-L3459` → after: `L3458-L3459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3458-L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3458-L3459) · [Before (L3458-L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3458-L3459)

```diff
-             Ys = (0, Ls.k)(ss % 5),
-             Xs = null !== (qs = null === Gs || void 0 === Gs ? void 0 : Gs.kindOf(Ys)) && void 0 !== qs ? qs : null;
+             uF = (0, YF.l)(FF % 5),
+             iF = null !== (rF = null === AF || void 0 === AF ? void 0 : AF.kindOf(uF)) && void 0 !== rF ? rF : null;
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3490` → after: `L3490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3490) · [Before (L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3490)

```diff
-         const xs = `${ss?"o":"s"}${ds}`;
+         const IF = `${FF?"o":"s"}${cF}`;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3610` → after: `L3610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3610) · [Before (L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3610)

```diff
-         !ss || this.state && this.state.kind === ss.kind || (this.x = "cop" === ss.kind ? ds : ss.x, this.release());
+         !FF || this.state && this.state.kind === FF.kind || (this.x = "cop" === FF.kind ? cF : FF.x, this.release());
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3613` → after: `L3613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3613) · [Before (L3613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3613)

```diff
-         (this.ramAt = Bs ? null !== (fs = this.ramAt) && void 0 !== fs ? fs : this.nowMs : null, ss && this.state && this.state.kind === ss.kind && null !== this.drawnZ && Math.abs(this.drawnZ - ss.z) < 25) ? this.offset = this.drawnZ - ss.z: (this.offset = 0, this.speed = null ! … [truncated]
+         (this.ramAt = sF ? null !== (KF = this.ramAt) && void 0 !== KF ? KF : this.nowMs : null, FF && this.state && this.state.kind === FF.kind && null !== this.drawnZ && Math.abs(this.drawnZ - FF.z) < 25) ? this.offset = this.drawnZ - FF.z: (this.offset = 0, this.speed = null ! … [truncated]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3630` → after: `L3630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3630) · [Before (L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3630)

```diff
-           const ss = Math.min(1, (this.nowMs - (null !== (Es = this.ramAt) && void 0 !== Es ? Es : this.nowMs)) / (null !== (qs = rs.inMs) && void 0 !== qs ? qs : 2e3));
+           const FF = Math.min(1, (this.nowMs - (null !== (oF = this.ramAt) && void 0 !== oF ? oF : this.nowMs)) / (null !== (rF = bF.inMs) && void 0 !== rF ? rF : 2e3));
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3676-L3677` → after: `L3676-L3677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3676-L3677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3676-L3677) · [Before (L3676-L3677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3676-L3677)

```diff
-                 anchor: [this.x + 1.3 * (null !== (Ls = fs.blink) && void 0 !== Ls ? Ls : 0), ss + 1.6, Bs - 2.6],
-                 visible: ds && 0 !== (null !== (Vs = fs.blink) && void 0 !== Vs ? Vs : 0)
+                 anchor: [this.x + 1.3 * (null !== (YF = KF.blink) && void 0 !== YF ? YF : 0), FF + 1.6, sF - 2.6],
+                 visible: cF && 0 !== (null !== (zF = KF.blink) && void 0 !== zF ? zF : 0)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3749` → after: `L3749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3749) · [Before (L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3749)

```diff
-             const ss = this.kindsFor(Ys.ratio < 0, null !== (ds = Ys.scale) && void 0 !== ds ? ds : 1).kindOf(Ys.item);
+             const FF = this.kindsFor(uF.ratio < 0, null !== (cF = uF.scale) && void 0 !== cF ? cF : 1).kindOf(uF.item);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3773` → after: `L3773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3773) · [Before (L3773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3773)

```diff
-           this.carLights.lit = ss.on, this.carLights.shaded = ss.on && (null !== (xs = ss.shade) && void 0 !== xs ? xs : 1) >= 1, this.carLights.darkness = ss.on ? null !== (fs = ss.shade) && void 0 !== fs ? fs : 1 : 0
+           this.carLights.lit = FF.on, this.carLights.shaded = FF.on && (null !== (IF = FF.shade) && void 0 !== IF ? IF : 1) >= 1, this.carLights.darkness = FF.on ? null !== (KF = FF.shade) && void 0 !== KF ? KF : 1 : 0
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3776` → after: `L3776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3776) · [Before (L3776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3776)

```diff
-           const ds = null !== (Bs = ss.slot) && void 0 !== Bs ? Bs : "cop" === (null === (Gs = ss.rival) || void 0 === Gs ? void 0 : Gs.kind) ? "behind" : "ahead";
+           const cF = null !== (sF = FF.slot) && void 0 !== sF ? sF : "cop" === (null === (AF = FF.rival) || void 0 === AF ? void 0 : AF.kind) ? "behind" : "ahead";
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3779` → after: `L3779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3779) · [Before (L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3779)

```diff
-         else if ("cones" === ss.op) this.coneLamps.hL(ss);
+         else if ("cones" === FF.op) this.coneLamps.vB(FF);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3804` → after: `L3804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3804) · [Before (L3804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3804)

```diff
-         this.blinkers.WE(), this.carLights.WE(ds, fs, this.me[0], this.me[1]), this.drivers.WE(fs);
+         this.blinkers.TG(), this.carLights.TG(cF, KF, this.me[0], this.me[1]), this.drivers.TG(KF);
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3817` → after: `L3817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3817) · [Before (L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3817)

```diff
-           if (null !== this.coastFromMs && null === ps.knockedAt && ss.ratio < 0) ps.holdFrom ??= Rs, Rs = Math.min(null !== (Ys = ps.heldAt) && void 0 !== Ys ? Ys : Rs, Xf(Rs, Yf(ps.holdFrom, ds))), ps.heldAt = Rs;
+           if (null !== this.coastFromMs && null === VF.knockedAt && FF.ratio < 0) VF.holdFrom ??= fF, fF = Math.min(null !== (uF = VF.heldAt) && void 0 !== uF ? uF : fF, As(fF, ss(VF.holdFrom, cF))), VF.heldAt = fF;
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3839` → after: `L3839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3839) · [Before (L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3839)

```diff
-           cs < 1 && (es += .7 * Math.sin(cs * Math.PI)), this.drivers.place(Os, ss.item, null !== (Gs = ss.scale) && void 0 !== Gs ? Gs : 1, ss.ratio < 0, gs, es, Rs, Ss, !bs && null === ps.knockedAt && !Ws);
+           LF < 1 && (pF += .7 * Math.sin(LF * Math.PI)), this.drivers.place(SF, FF.item, null !== (AF = FF.scale) && void 0 !== AF ? AF : 1, FF.ratio < 0, RF, pF, fF, MF, !eF && null === VF.knockedAt && !DF);
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3842` → after: `L3842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3842) · [Before (L3842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3842)

```diff
-           if ((bs || Ws) && fs.hide(us), !Hs || !bs && Ws || Hs.kind.hide(Hs.slot), Ws && !bs) null === Hs || void 0 === Hs || Hs.kind.write(Hs.slot, gs, es + .35 + .09 * Math.sin(this.nowMs / 260 + Os), Rs), null === (rs = this.water) || void 0 === rs || rs.hoverCar(gs, es, Rs,  … [truncated]
+           if ((eF || DF) && KF.hide(tF), !CF || !eF && DF || CF.kind.hide(CF.slot), DF && !eF) null === CF || void 0 === CF || CF.kind.write(CF.slot, RF, pF + .35 + .09 * Math.sin(this.nowMs / 260 + SF), fF), null === (bF = this.water) || void 0 === bF || bF.hoverCar(RF, pF, fF,  … [truncated]
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3845-L3846` → after: `L3845-L3846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3845-L3846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3845-L3846) · [Before (L3845-L3846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3845-L3846)

```diff
-             if (fs.write(us, gs, es, Rs), null === ps.knockedAt) this.carLights.car(ss.item, gs, es, Rs, null !== (ws = ss.scale) && void 0 !== ws ? ws : 1, ss.ratio < 0);
-             else this.carLights.silhouette(ss.item, gs, es, Rs, null !== (Ls = ss.scale) && void 0 !== Ls ? Ls : 1);
+             if (KF.write(tF, RF, pF, fF), null === VF.knockedAt) this.carLights.car(FF.item, RF, pF, fF, null !== (QF = FF.scale) && void 0 !== QF ? QF : 1, FF.ratio < 0);
+             else this.carLights.silhouette(FF.item, RF, pF, fF, null !== (YF = FF.scale) && void 0 !== YF ? YF : 1);
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3848` → after: `L3848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3848) · [Before (L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3848)

```diff
-               Bs = null === ps.knockedAt ? Ns(ss, xs, this.nowMs) || ds : 0;
+               sF = null === VF.knockedAt ? GF(FF, IF, this.nowMs) || cF : 0;
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3850` → after: `L3850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3850) · [Before (L3850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3850)

```diff
-             if (0 !== Bs) this.blinkers.pair(ss.item, gs, es, Rs, null !== (Vs = ss.scale) && void 0 !== Vs ? Vs : 1, Bs);
+             if (0 !== sF) this.blinkers.pair(FF.item, RF, pF, fF, null !== (zF = FF.scale) && void 0 !== zF ? zF : 1, sF);
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3853` → after: `L3853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3853) · [Before (L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3853)

```diff
-             if (null === ps.knockedAt && Gs && Math.floor(this.nowMs / 400) % 2 === 0) this.blinkers.pair(ss.item, gs, es, Rs, null !== (Fs = ss.scale) && void 0 !== Fs ? Fs : 1, -1), this.blinkers.pair(ss.item, gs, es, Rs, null !== (is = ss.scale) && void 0 !== is ? is : 1, 1)
+             if (null === VF.knockedAt && AF && Math.floor(this.nowMs / 400) % 2 === 0) this.blinkers.pair(FF.item, RF, pF, fF, null !== (BF = FF.scale) && void 0 !== BF ? BF : 1, -1), this.blinkers.pair(FF.item, RF, pF, fF, null !== (JF = FF.scale) && void 0 !== JF ? JF : 1, 1)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3900` → after: `L3900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3900) · [Before (L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3900)

```diff
-       return ss >= ds + 8 ? ss : ds + 8 * Math.exp((ss - ds - 8) / 8)
+       return FF >= cF + 8 ? FF : cF + 8 * Math.exp((FF - cF - 8) / 8)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3925` → after: `L3925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR3925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3925) · [Before (L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3925)

```diff
-         blendMode: hd.f.Standard,
+         blendMode: NI.g.Standard,
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4459` → after: `L4459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4459) · [Before (L4459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4459)

```diff
-         }, this.listeners = new Set, this.nextId = 1, this.car = 0, this.carNav = -1, this.levelIndex = 0, this.levelNav = -1, this.levels = [], this.stepTimer = null, this.UK = !1, this.hold = new Tf, this.link = void 0, this.link = {
+         }, this.listeners = new Set, this.nextId = 1, this.car = 0, this.carNav = -1, this.levelIndex = 0, this.levelNav = -1, this.levels = [], this.stepTimer = null, this.lY = !1, this.hold = new Cs, this.link = void 0, this.link = {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4555` → after: `L4555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4555) · [Before (L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4555)

```diff
-         this.UK || (this.hold.stop(), this.client.press(ss))
+         this.lY || (this.hold.stop(), this.client.press(FF))
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4559` → after: `L4559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4559) · [Before (L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4559)

```diff
-         if (this.UK) return;
+         if (this.lY) return;
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4576` → after: `L4576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4576) · [Before (L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4576)

```diff
-         if (this.UK || "level" !== xs.screen || xs.level.warn) return !1;
+         if (this.lY || "level" !== IF.screen || IF.level.warn) return !1;
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4581-L4582` → after: `L4581-L4582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4581-L4582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4581-L4582) · [Before (L4581-L4582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4581-L4582)

```diff
-             Xs = null !== (fs = Ys[0]) && void 0 !== fs ? fs : 0,
-             rs = null !== (Bs = Ys[Ys.length - 1]) && void 0 !== Bs ? Bs : ss.length - 1,
+             iF = null !== (KF = uF[0]) && void 0 !== KF ? KF : 0,
+             bF = null !== (sF = uF[uF.length - 1]) && void 0 !== sF ? sF : FF.length - 1,
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4591` → after: `L4591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4591) · [Before (L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4591)

```diff
-         if (this.UK) return;
+         if (this.lY) return;
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4614` → after: `L4614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4614) · [Before (L4614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4614)

```diff
-         if (!this.UK) {
+         if (!this.lY) {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4634` → after: `L4634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4634) · [Before (L4634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4634)

```diff
-           level: "level" === ss.screen && this.levels.length > 0 ? Bs(this.levels, this.levelIndex, null !== (ds = ss.level.warn) && void 0 !== ds ? ds : null) : null
+           level: "level" === FF.screen && this.levels.length > 0 ? sF(this.levels, this.levelIndex, null !== (cF = FF.level.warn) && void 0 !== cF ? cF : null) : null
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4638` → after: `L4638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4638) · [Before (L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4638)

```diff
-         this.UK = !0, this.clearStepTimer(), this.hold.stop(), this.listeners.clear()
+         this.lY = !0, this.clearStepTimer(), this.hold.stop(), this.listeners.clear()
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4654` → after: `L4654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4654) · [Before (L4654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4654)

```diff
-     function Zf(ss, ds) {
+     function as(FF, cF) {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4670-L4675` → after: `L4670-L4675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4670-L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4670-L4675) · [Before (L4670-L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4670-L4675)

```diff
-     var Af = xs(1956),
-       zf = xs(4126),
-       af = xs(2102),
-       lf = xs(2492),
-       of = xs(1805),
-       mf = xs(1518);
+     var Ps = IF(1905),
+       Ts = IF(4061),
+       ds = IF(2029),
+       Xs = IF(2441),
+       ys = IF(1740),
+       ls = IF(1490);
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4685` → after: `L4685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4685) · [Before (L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4685)

```diff
-         className: `CdBig ${fs}`,
+         className: `CdBig ${KF}`,
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4715` → after: `L4715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4715) · [Before (L4715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4715)

```diff
-           const fs = `+${xs.toLocaleString()}`;
+           const KF = `+${IF.toLocaleString()}`;
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4742-L4743` → after: `L4742-L4743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4742-L4743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4742-L4743) · [Before (L4742-L4743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4742-L4743)

```diff
-         className: `CdCoin ${ds}`,
-         children: (0, mf.jsx)(lf.d, {
+         className: `CdCoin ${cF}`,
+         children: (0, ls.jsx)(Xs.c, {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4759` → after: `L4759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4759) · [Before (L4759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4759)

```diff
-         className: `CdBar ${Bs}`,
+         className: `CdBar ${sF}`,
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4777` → after: `L4777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4777) · [Before (L4777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4777)

```diff
-         className: `CdPips CdPips-${fs}`,
+         className: `CdPips CdPips-${KF}`,
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4792` → after: `L4792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4792) · [Before (L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4792)

```diff
-         className: `CdFStar ${ds}`,
+         className: `CdFStar ${cF}`,
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4805` → after: `L4805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4805) · [Before (L4805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4805)

```diff
-         className: `CdStarMini ${fs}`,
+         className: `CdStarMini ${KF}`,
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4838` → after: `L4838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4838) · [Before (L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4838)

```diff
-       Xs && null === qs.current && (qs.current = null !== (Ns = null === Ys || void 0 === Ys ? void 0 : Ys.ui) && void 0 !== Ns ? Ns : null);
+       iF && null === rF.current && (rF.current = null !== (GF = null === uF || void 0 === uF ? void 0 : uF.ui) && void 0 !== GF ? GF : null);
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4849` → after: `L4849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4849) · [Before (L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4849)

```diff
-       const Ls = (0, of.f)((() => {
+       const YF = (0, ys.h)((() => {
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4851` → after: `L4851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4851) · [Before (L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4851)

```diff
-         Gs || (xs(), qs.current = null, rs(null !== (ss = null === Ys || void 0 === Ys ? void 0 : Ys.link.takeTicket()) && void 0 !== ss ? ss : null))
+         AF || (IF(), rF.current = null, bF(null !== (FF = null === uF || void 0 === uF ? void 0 : uF.link.takeTicket()) && void 0 !== FF ? FF : null))
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4854` → after: `L4854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4854) · [Before (L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4854)

```diff
-         className: ws ? `${fs} CdWait` : fs,
+         className: QF ? `${KF} CdWait` : KF,
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4881` → after: `L4881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4881) · [Before (L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4881)

```diff
-         className: `CdPill CdPill-${fs} ${Bs}`,
+         className: `CdPill CdPill-${KF} ${sF}`,
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4985` → after: `L4985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4985) · [Before (L4985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4985)

```diff
-                 fs.press(`tab:${ds}`)
+                 KF.press(`tab:${cF}`)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4995` → after: `L4995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR4995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4995) · [Before (L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4995)

```diff
-               className: `CdBoardRow CdRank${ss.rank}${ss.me?" CdBoardMe":""}`,
+               className: `CdBoardRow CdRank${FF.rank}${FF.me?" CdBoardMe":""}`,
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5017` → after: `L5017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5017) · [Before (L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5017)

```diff
-               children: Ys.mine ? `${Ys.mine.metres.toLocaleString()} m` : "no run yet"
+               children: uF.mine ? `${uF.mine.metres.toLocaleString()} m` : "no run yet"
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5098` → after: `L5098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5098) · [Before (L5098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5098)

```diff
-           "--acc": rs ? GJ : xs
+           "--acc": bF ? KA : IF
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5105` → after: `L5105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5105) · [Before (L5105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5105)

```diff
-             colour: rs ? GJ : xs
+             colour: bF ? KA : IF
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5148` → after: `L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5148) · [Before (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5148)

```diff
-               children: ["NEXT: LEVEL ", null !== (ds = Gs.campaignNext) && void 0 !== ds ? ds : 1]
+               children: ["NEXT: LEVEL ", null !== (cF = AF.campaignNext) && void 0 !== cF ? cF : 1]
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5155` → after: `L5155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5155) · [Before (L5155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5155)

```diff
-           }) : `PLAY LEVEL ${null!==(xs=Gs.campaignNext)&&void 0!==xs?xs:1}`,
+           }) : `PLAY LEVEL ${null!==(IF=AF.campaignNext)&&void 0!==IF?IF:1}`,
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5166` → after: `L5166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5166) · [Before (L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5166)

```diff
-           status: Gs.pitOpen ? Gs.pitReady ? `${Gs.pitReady} READY` : "POWER-UPS" : null !== (Bs = Gs.pitNote) && void 0 !== Bs ? Bs : "LOCKED",
+           status: AF.pitOpen ? AF.pitReady ? `${AF.pitReady} READY` : "POWER-UPS" : null !== (sF = AF.pitNote) && void 0 !== sF ? sF : "LOCKED",
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5177` → after: `L5177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5177) · [Before (L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5177)

```diff
-           status: Gs.todayRank ? `YOU #${Gs.todayRank} ${fs[0]}` : "ALL-TIME BEST",
+           status: AF.todayRank ? `YOU #${AF.todayRank} ${KF[0]}` : "ALL-TIME BEST",
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5193` → after: `L5193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5193) · [Before (L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5193)

```diff
-         Xs = null !== (ds = null === Ys || void 0 === Ys || null === (xs = Ys.mine) || void 0 === xs ? void 0 : xs.rank) && void 0 !== ds ? ds : null;
+         iF = null !== (cF = null === uF || void 0 === uF || null === (IF = uF.mine) || void 0 === IF ? void 0 : IF.rank) && void 0 !== cF ? cF : null;
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5221` → after: `L5221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5221) · [Before (L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5221)

```diff
-                 text: Bs.best > 0 ? `${Bs.best.toLocaleString()} M` : "SET A BEST!",
+                 text: sF.best > 0 ? `${sF.best.toLocaleString()} M` : "SET A BEST!",
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5268` → after: `L5268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5268) · [Before (L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5268)

```diff
-       const Ys = null !== (ds = Bs.play) && void 0 !== ds ? ds : null,
+       const uF = null !== (cF = sF.play) && void 0 !== cF ? cF : null,
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5348` → after: `L5348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5348) · [Before (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5348)

```diff
-         children: [Xs ? Ns : Es(!0), (0, mf.jsxs)("div", {
+         children: [iF ? GF : oF(!0), (0, ls.jsxs)("div", {
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5361` → after: `L5361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5361) · [Before (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5361)

```diff
-       const Bs = null !== (ds = null === xs || void 0 === xs ? void 0 : xs.rows.slice(0, 3)) && void 0 !== ds ? ds : [],
+       const sF = null !== (cF = null === IF || void 0 === IF ? void 0 : IF.rows.slice(0, 3)) && void 0 !== cF ? cF : [],
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5386` → after: `L5386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5386) · [Before (L5386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5386)

```diff
-             className: `CdTodayRow${1===ss.rank?" CdTodayFirst":""}${ss.rank<=3?` CdTodayRank${ss.rank}`:""}${ss.me?" CdTodayMe":""}`,
+             className: `CdTodayRow${1===FF.rank?" CdTodayFirst":""}${FF.rank<=3?` CdTodayRank${FF.rank}`:""}${FF.me?" CdTodayMe":""}`,
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5398` → after: `L5398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5398) · [Before (L5398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5398)

```diff
-             className: "CdTodayRow CdTodayMe" + (xs.mine && xs.mine.rank <= 3 ? ` CdTodayRank${xs.mine.rank}` : ""),
+             className: "CdTodayRow CdTodayMe" + (IF.mine && IF.mine.rank <= 3 ? ` CdTodayRank${IF.mine.rank}` : ""),
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5407` → after: `L5407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5407) · [Before (L5407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5407)

```diff
-               children: xs.mine ? `${xs.mine.metres.toLocaleString()} m` : "no run yet"
+               children: IF.mine ? `${IF.mine.metres.toLocaleString()} m` : "no run yet"
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5427` → after: `L5427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5427) · [Before (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5427)

```diff
-         className: `CdQuest${xs?" CdQuestDaily":""}${Bs?" CdQuestDone":""}${fs?" CdQuestExtra":""}`,
+         className: `CdQuest${IF?" CdQuestDaily":""}${sF?" CdQuestDone":""}${KF?" CdQuestExtra":""}`,
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5460` → after: `L5460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5460) · [Before (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5460)

```diff
-           backgroundImage: `url(${fs})`
+           backgroundImage: `url(${KF})`
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5507` → after: `L5507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5507) · [Before (L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5507)

```diff
-                 animationDelay: `${FJ[ds]}ms`
+                 animationDelay: `${YA[cF]}ms`
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5512` → after: `L5512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5512) · [Before (L5512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5512)

```diff
-                 "--at": `${Bs}ms`
+                 "--at": `${sF}ms`
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5523` → after: `L5523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5523) · [Before (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5523)

```diff
-                   animationDelay: `${Bs}ms`
+                   animationDelay: `${sF}ms`
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5531-L5533` → after: `L5531-L5533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5531-L5533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5531-L5533) · [Before (L5531-L5533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5531-L5533)

```diff
-                       "--a": `${xs}deg`,
-                       "--d": `${fs}em`,
-                       "--r": `${Gs}deg`,
+                       "--a": `${IF}deg`,
+                       "--d": `${KF}em`,
+                       "--r": `${AF}deg`,
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5535` → after: `L5535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5535) · [Before (L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5535)

```diff
-                       animationDelay: `${Bs+ds%3*40}ms`
+                       animationDelay: `${sF+cF%3*40}ms`
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5560` → after: `L5560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5560) · [Before (L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5560)

```diff
-           "--land": `${FJ[xs]+iJ}ms`
+           "--land": `${YA[IF]+zA}ms`
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5591` → after: `L5591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5591) · [Before (L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5591)

```diff
-       const Xs = Bs.stars >= 3 && null !== (ds = Bs.maxed) && void 0 !== ds ? ds : null,
+       const iF = sF.stars >= 3 && null !== (cF = sF.maxed) && void 0 !== cF ? cF : null,
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5620` → after: `L5620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5620) · [Before (L5620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5620)

```diff
-         className: `CdResult CdFin${Xs?" CdStarsMaxed":""}${"new"===Xs?" CdResultMaxed":""}`,
+         className: `CdResult CdFin${iF?" CdStarsMaxed":""}${"new"===iF?" CdResultMaxed":""}`,
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5623` → after: `L5623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5623) · [Before (L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5623)

```diff
-           "--badge": `${OJ}ms`
+           "--badge": `${BA}ms`
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5649` → after: `L5649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5649) · [Before (L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5649)

```diff
-             animationDelay: `${Vs}ms`
+             animationDelay: `${zF}ms`
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5662` → after: `L5662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5662) · [Before (L5662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5662)

```diff
-                   animationDelay: `${OJ}ms`
+                   animationDelay: `${BA}ms`
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5830` → after: `L5830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5830) · [Before (L5830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5830)

```diff
-             text: null !== (ds = null !== (xs = null === (fs = Gs.gate) || void 0 === fs ? void 0 : fs.head) && void 0 !== xs ? xs : Gs.head) && void 0 !== ds ? ds : Xs.text,
+             text: null !== (cF = null !== (IF = null === (KF = AF.gate) || void 0 === KF ? void 0 : KF.head) && void 0 !== IF ? IF : AF.head) && void 0 !== cF ? cF : iF.text,
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5839` → after: `L5839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5839) · [Before (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5839)

```diff
-               text: `${Gs.metres.toLocaleString()}`,
+               text: `${AF.metres.toLocaleString()}`,
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5902` → after: `L5902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5902) · [Before (L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5902)

```diff
-                 Ys.press(`gate:${null!==(ss=null===(ds=Gs.gate)||void 0===ds?void 0:ds.fix.id)&&void 0!==ss?ss:""}`)
+                 uF.press(`gate:${null!==(FF=null===(cF=AF.gate)||void 0===cF?void 0:cF.fix.id)&&void 0!==FF?FF:""}`)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5977` → after: `L5977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR5977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5977) · [Before (L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5977)

```diff
-             else if (vJ.has(fs.code)) fs.repeat || xs.press(`warn:${ds.choices[Gs.current].id}`);
+             else if (LA.has(KF.code)) KF.repeat || IF.press(`warn:${cF.choices[AF.current].id}`);
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6018` → after: `L6018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6018) · [Before (L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6018)

```diff
-                   xs.press(`warn:${ss.id}`)
+                   IF.press(`warn:${FF.id}`)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6047` → after: `L6047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6047) · [Before (L6047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6047)

```diff
-       return `rgb(${Math.round((xs>>16&255)*ds)}, ${Math.round((xs>>8&255)*ds)}, ${Math.round((255&xs)*ds)})`
+       return `rgb(${Math.round((IF>>16&255)*cF)}, ${Math.round((IF>>8&255)*cF)}, ${Math.round((255&IF)*cF)})`
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6057` → after: `L6057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6057) · [Before (L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6057)

```diff
-         gE: Xs
+         CG: iF
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6062` → after: `L6062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6062) · [Before (L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6062)

```diff
-           animationDuration: `${fs}s`
+           animationDuration: `${KF}s`
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6072` → after: `L6072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6072) · [Before (L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6072)

```diff
-           "--carDashTilt": `${Bs}deg`
+           "--carDashTilt": `${sF}deg`
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6076` → after: `L6076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6076) · [Before (L6076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6076)

```diff
-           children: void 0 === Xs ? rs : (0, mf.jsx)("div", {
+           children: void 0 === iF ? bF : (0, ls.jsx)("div", {
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6079` → after: `L6079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6079) · [Before (L6079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6079)

```diff
-               transform: `rotateY(${Xs}deg)`
+               transform: `rotateY(${iF}deg)`
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6093` → after: `L6093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6093) · [Before (L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6093)

```diff
-         transform: `translate3d(${fs*xs}px, ${-Bs*xs}px, ${Gs*xs}px)`
+         transform: `translate3d(${KF*IF}px, ${-sF*IF}px, ${AF*IF}px)`
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6095-L6096` → after: `L6095-L6096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6095-L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6095-L6096) · [Before (L6095-L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6095-L6096)

```diff
-         width: `${ss}px`,
-         height: `${xs}px`,
+         width: `${FF}px`,
+         height: `${IF}px`,
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6106` → after: `L6106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6106) · [Before (L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6106)

```diff
-           style: qs(Ys, Xs, `translateZ(${rs/2}px)`, yJ)
+           style: rF(uF, iF, `translateZ(${bF/2}px)`, aA)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6108` → after: `L6108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6108) · [Before (L6108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6108)

```diff
-           style: qs(Ys, Xs, `rotateY(180deg) translateZ(${rs/2}px)`, ZJ)
+           style: rF(uF, iF, `rotateY(180deg) translateZ(${bF/2}px)`, qA)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6110` → after: `L6110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6110) · [Before (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6110)

```diff
-           style: qs(rs, Xs, `rotateY(90deg) translateZ(${Ys/2}px)`, CJ)
+           style: rF(bF, iF, `rotateY(90deg) translateZ(${uF/2}px)`, PA)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6112` → after: `L6112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6112) · [Before (L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6112)

```diff
-           style: qs(rs, Xs, `rotateY(-90deg) translateZ(${Ys/2}px)`, AJ)
+           style: rF(bF, iF, `rotateY(-90deg) translateZ(${uF/2}px)`, TA)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6114` → after: `L6114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6114) · [Before (L6114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6114)

```diff
-           style: qs(Ys, rs, `rotateX(90deg) translateZ(${Xs/2}px)`, TJ)
+           style: rF(uF, bF, `rotateX(90deg) translateZ(${iF/2}px)`, xA)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6116` → after: `L6116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6116) · [Before (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6116)

```diff
-           style: qs(Ys, rs, `rotateX(-90deg) translateZ(${Xs/2}px)`, zJ)
+           style: rF(uF, bF, `rotateX(-90deg) translateZ(${iF/2}px)`, dA)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6139` → after: `L6139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6139) · [Before (L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6139)

```diff
-         Bs = [QJ([0, -3.2, 0], [7, 1, 9], "#33363b"), QJ([0, -1.4, 0], [8, 2.6, 10], "#868c94"), QJ([-2.6, .9, 0], [3.2, 2, 9.4], ds), QJ([2.6, .9, 0], [3.2, 2, 9.4], ds), QJ([0, 1.2, 0], [2, 2.4, 8], xs), QJ([0, 3, .6], [3.6, 1.4, ss >= 3 ? 5.4 : 4], ss >= 3 ? ds : "#2b2e33"), Q … [truncated]
+         sF = [UA([0, -3.2, 0], [7, 1, 9], "#33363b"), UA([0, -1.4, 0], [8, 2.6, 10], "#868c94"), UA([-2.6, .9, 0], [3.2, 2, 9.4], cF), UA([2.6, .9, 0], [3.2, 2, 9.4], cF), UA([0, 1.2, 0], [2, 2.4, 8], IF), UA([0, 3, .6], [3.6, 1.4, FF >= 3 ? 5.4 : 4], FF >= 3 ? cF : "#2b2e33"), U … [truncated]
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6172` → after: `L6172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6172) · [Before (L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6172)

```diff
-                 text: `${ds.index+1}/${ds.total}`,
+                 text: `${cF.index+1}/${cF.total}`,
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6347` → after: `L6347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6347) · [Before (L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6347)

```diff
-         className: `CdUpgrade CdUpgrade-${ds}`,
+         className: `CdUpgrade CdUpgrade-${cF}`,
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6355` → after: `L6355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6355) · [Before (L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6355)

```diff
-             gE: "speed" === ds ? void 0 : -58,
+             CG: "speed" === cF ? void 0 : -58,
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6473` → after: `L6473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6473) · [Before (L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6473)

```diff
-                 children: [(0, mf.jsx)(jB, {}), " ", xs.soon ? "COMING SOON" : `BEAT LEVEL ${null!==(ds=xs.needs)&&void 0!==ds?ds:xs.index} FIRST`]
+                 children: [(0, ls.jsx)(gA, {}), " ", IF.soon ? "COMING SOON" : `BEAT LEVEL ${null!==(cF=IF.needs)&&void 0!==cF?cF:IF.index} FIRST`]
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6487` → after: `L6487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6487) · [Before (L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6487)

```diff
-             const Gs = (null !== (Bs = xs.stripStart) && void 0 !== Bs ? Bs : 0) + ds;
+             const AF = (null !== (sF = IF.stripStart) && void 0 !== sF ? sF : 0) + cF;
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6489` → after: `L6489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6489) · [Before (L6489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6489)

```diff
-               className: `CdLevelTile${Gs===xs.index?" Current":""}${ss.open?"":" Locked"}${ss.open&&ss.stars>=3?" Maxed":""}`,
+               className: `CdLevelTile${AF===IF.index?" Current":""}${FF.open?"":" Locked"}${FF.open&&FF.stars>=3?" Maxed":""}`,
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6604-L6606` → after: `L6604-L6606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6604-L6606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6604-L6606) · [Before (L6604-L6606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6604-L6606)

```diff
-               Bs.current.style.left = rs(qs), Gs.current.style.left = rs(Ns + ds.fix), "catch" === ds.phase ? (xs = "Coming", Es = "TRAIN COMING!") : qs > ds.zc + 2 ? (xs = "Won", Es = "YOU BEAT IT!") : ss >= 0 ? (xs = "Lead", Es = `YOU LEAD ${ss} m`) : (xs = "Behind", Es = `TRAI … [truncated]
-               const Ks = `${xs}:${Es}`;
-               Ks !== Xs && (Xs = Ks, fs.current.className = `CdFreight CdFreight${xs}`, Ys.current.textContent = Es)
+               sF.current.style.left = bF(rF), AF.current.style.left = bF(GF + cF.fix), "catch" === cF.phase ? (IF = "Coming", oF = "TRAIN COMING!") : rF > cF.zc + 2 ? (IF = "Won", oF = "YOU BEAT IT!") : FF >= 0 ? (IF = "Lead", oF = `YOU LEAD ${FF} m`) : (IF = "Behind", oF = `TRAI … [truncated]
+               const kF = `${IF}:${oF}`;
+               kF !== iF && (iF = kF, KF.current.className = `CdFreight CdFreight${IF}`, uF.current.textContent = oF)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6711` → after: `L6711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6711) · [Before (L6711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6711)

```diff
-         className: `CdLanes${Ns?` CdLanes-${Ns}`:""}${fs?" CdLanesOut":""}`,
+         className: `CdLanes${GF?` CdLanes-${GF}`:""}${KF?" CdLanesOut":""}`,
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6716` → after: `L6716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6716) · [Before (L6716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6716)

```diff
-               className: `CdLanePip${xs}${ss===Gs?" CdLaneMe":""}`
+               className: `CdLanePip${IF}${FF===AF?" CdLaneMe":""}`
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6823` → after: `L6823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6823) · [Before (L6823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6823)

```diff
-                 keyLabel: `${fs+1}`,
+                 keyLabel: `${KF+1}`,
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6859` → after: `L6859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6859) · [Before (L6859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6859)

```diff
-         className: `CdUpgrade CdPerk-${ds.id}`,
+         className: `CdUpgrade CdPerk-${cF.id}`,
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6871` → after: `L6871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6871) · [Before (L6871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6871)

```diff
-                 rotate: `${qs.tilt}deg`
+                 rotate: `${rF.tilt}deg`
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6886` → after: `L6886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6886) · [Before (L6886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6886)

```diff
-             children: ds.next ? `Next: ${ds.next}` : ds.now
+             children: cF.next ? `Next: ${cF.next}` : cF.now
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6911-L6912` → after: `L6911-L6912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6911-L6912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6911-L6912) · [Before (L6911-L6912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6911-L6912)

```diff
-     var EB = xs(88),
-       qB = xs(16);
+     var iu = IF(103),
+       bu = IF(26);
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6923` → after: `L6923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6923) · [Before (L6923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6923)

```diff
-           className: `CdCopPulse CdCopPulse-s${null!==(ds=xs.step)&&void 0!==ds?ds:0}${fs?" CdCopPulse-quiet":""}`,
+           className: `CdCopPulse CdCopPulse-s${null!==(cF=IF.step)&&void 0!==cF?cF:0}${KF?" CdCopPulse-quiet":""}`,
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6928` → after: `L6928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6928) · [Before (L6928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6928)

```diff
-           className: `CdCopSide CdCopSide-${fs.kind} ${fs.side<0?"CdCopSide-L":"CdCopSide-R"}`
+           className: `CdCopSide CdCopSide-${KF.kind} ${KF.side<0?"CdCopSide-L":"CdCopSide-R"}`
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6941` → after: `L6941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6941) · [Before (L6941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6941)

```diff
-         className: `CdRival CdRival-${xs.kind}${fs?" CdRivalHold":""}`,
+         className: `CdRival CdRival-${IF.kind}${KF?" CdRivalHold":""}`,
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6943` → after: `L6943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6943) · [Before (L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6943)

```diff
-           "--hold": `${null!==(ds=xs.hold)&&void 0!==ds?ds:0}`
+           "--hold": `${null!==(cF=IF.hold)&&void 0!==cF?cF:0}`
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6945` → after: `L6945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6945) · [Before (L6945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6945)

```diff
-         children: ["cop" === xs.kind ? "\ud83d\udea8" : "\ud83d\udc7b", " ", xs.who, " ", fs ? "PULL OVER!" : Bs ? "ram" === Bs.kind ? "RAM!" : "BOX-IN!" : "cop" === xs.kind ? `${xs.gap} m behind` : xs.gap >= 0 ? `${xs.gap} m ahead` : `you lead by ${-xs.gap} m`]
+         children: ["cop" === IF.kind ? "\ud83d\udea8" : "\ud83d\udc7b", " ", IF.who, " ", KF ? "PULL OVER!" : sF ? "ram" === sF.kind ? "RAM!" : "BOX-IN!" : "cop" === IF.kind ? `${IF.gap} m behind` : IF.gap >= 0 ? `${IF.gap} m ahead` : `you lead by ${-IF.gap} m`]
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6972` → after: `L6972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6972) · [Before (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6972)

```diff
-                 className: `CdKeyPip${xs}`
+                 className: `CdKeyPip${IF}`
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6978` → after: `L6978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6978) · [Before (L6978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6978)

```diff
-                 children: null !== (ds = fs.label) && void 0 !== ds ? ds : "KEY"
+                 children: null !== (cF = KF.label) && void 0 !== cF ? cF : "KEY"
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6982` → after: `L6982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6982) · [Before (L6982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6982)

```diff
-             className: `CdFuel${Ys?" CdFuelCrit":Bs<=.25?" CdFuelLow":Bs<=.5&&Bs>.4?" CdFuelHalf":""}${xs.fuelFast?" CdFuelFast":""}`,
+             className: `CdFuel${uF?" CdFuelCrit":sF<=.25?" CdFuelLow":sF<=.5&&sF>.4?" CdFuelHalf":""}${IF.fuelFast?" CdFuelFast":""}`,
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6989` → after: `L6989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR6989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L6989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6989) · [Before (L6989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6989)

```diff
-                 "--p": `${Math.round(100*Bs)}%`
+                 "--p": `${Math.round(100*sF)}%`
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7152` → after: `L7152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7152) · [Before (L7152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7152)

```diff
-       } = (0, qB.o)(["isTouchScreen"]);
+       } = (0, bu.n)(["isTouchScreen"]);
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7197` → after: `L7197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7197) · [Before (L7197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7197)

```diff
-         Ys = null !== (ds = xs.finish) && void 0 !== ds ? ds : xs.best;
+         uF = null !== (cF = IF.finish) && void 0 !== cF ? cF : IF.best;
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7205` → after: `L7205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7205) · [Before (L7205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7205)

```diff
-           Es !== ds && Bs.current && (ds = Es, Bs.current.textContent = Es.toLocaleString(), Bs.current.dataset.t = Bs.current.textContent, null === (qs = Gs.current) || void 0 === qs || qs.style.setProperty("--p", `${Math.min(100,Ys>0?Es/Ys*100:0)}%`));
+           oF !== cF && sF.current && (cF = oF, sF.current.textContent = oF.toLocaleString(), sF.current.dataset.t = sF.current.textContent, null === (rF = AF.current) || void 0 === rF || rF.style.setProperty("--p", `${Math.min(100,uF>0?oF/uF*100:0)}%`));
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7261` → after: `L7261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7261) · [Before (L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7261)

```diff
-       const [Ys, Xs] = (0, Ks.useState)([]), rs = (0, Ks.useRef)(null), [Es, qs] = (0, Ks.useState)(0), Ns = (0, Ks.useRef)(null !== (ds = null === fs || void 0 === fs ? void 0 : fs.id) && void 0 !== ds ? ds : 0);
+       const [uF, iF] = (0, kF.useState)([]), bF = (0, kF.useRef)(null), [oF, rF] = (0, kF.useState)(0), GF = (0, kF.useRef)(null !== (cF = null === KF || void 0 === KF ? void 0 : KF.id) && void 0 !== cF ? cF : 0);
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7328` → after: `L7328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7328) · [Before (L7328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7328)

```diff
-             transform: `translate(${Xs}px, ${rs}px) scale(0.5)`,
+             transform: `translate(${iF}px, ${bF}px) scale(0.5)`,
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7331` → after: `L7331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7331) · [Before (L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7331)

```diff
-             transform: `translate(${Xs}px, ${rs-70}px) scale(1.4)`,
+             transform: `translate(${iF}px, ${bF-70}px) scale(1.4)`,
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7336` → after: `L7336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7336) · [Before (L7336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7336)

```diff
-             transform: `translate(${Es}px, ${qs}px) scale(0.6)`,
+             transform: `translate(${oF}px, ${rF}px) scale(0.6)`,
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7404-L7407` → after: `L7404-L7407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7404-L7407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7404-L7407) · [Before (L7404-L7407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7404-L7407)

```diff
-       const xs = Zf(ds, "ui"),
-         fs = Zf(ds, "garage"),
-         Bs = Zf(ds, "level"),
-         Gs = (0, zf.b)(),
+       const IF = as(cF, "ui"),
+         KF = as(cF, "garage"),
+         sF = as(cF, "level"),
+         AF = (0, Ts.d)(),
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7451` → after: `L7451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7451) · [Before (L7451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7451)

```diff
-             }, `${xs.result.kind}${xs.result.metres}${xs.result.coins}`), fs && (0, mf.jsx)(MJ, {
+             }, `${IF.result.kind}${IF.result.metres}${IF.result.coins}`), KF && (0, ls.jsx)(ZA, {
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7478` → after: `L7478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7478) · [Before (L7478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7478)

```diff
-       const fs = Zf(xs, "burst");
+       const KF = as(IF, "burst");
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7490-L7491` → after: `L7490-L7491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7490-L7491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7490-L7491) · [Before (L7490-L7491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7490-L7491)

```diff
-       const xs = Zf(ds, "flash"),
-         fs = Zf(ds, "pop");
+       const IF = as(cF, "flash"),
+         KF = as(cF, "pop");
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7505-L7506` → after: `L7505-L7506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7505-L7506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7505-L7506) · [Before (L7505-L7506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7505-L7506)

```diff
-       const xs = Zf(ds, "freight"),
-         fs = Zf(ds, "lanes");
+       const IF = as(cF, "freight"),
+         KF = as(cF, "lanes");
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7571` → after: `L7571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7571) · [Before (L7571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7571)

```diff
-             ds && !(0, af.isTypingInInput)() && (ss.stopPropagation(), ss.repeat || fs || (0, Af.s)() || ("dir" in ds ? xs.browse(ds.dir, !0) : (xs.press(ds.button), xs.takeTicket())))
+             cF && !(0, ds.isTypingInInput)() && (FF.stopPropagation(), FF.repeat || KF || (0, Ps.n)() || ("dir" in cF ? IF.browse(cF.dir, !0) : (IF.press(cF.button), IF.takeTicket())))
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7667` → after: `L7667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7667) · [Before (L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7667)

```diff
-           return null !== (ss = es) && void 0 !== ss && ss.readDrawnPosition(Bs, bs) ? bs[0] - (null !== (ds = null === (xs = Gs) || void 0 === xs ? void 0 : xs.shiftAt(bs[2])) && void 0 !== ds ? ds : 0) : null
+           return null !== (FF = pF) && void 0 !== FF && FF.readDrawnPosition(sF, eF) ? eF[0] - (null !== (cF = null === (IF = AF) || void 0 === IF ? void 0 : IF.shiftAt(eF[2])) && void 0 !== cF ? cF : 0) : null
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7695` → after: `L7695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7695) · [Before (L7695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7695)

```diff
-           es = ss, Gs = new Gf(ss, Bs), Ys = new Cs(ss, Bs), Xs = new dx(ss, Bs), rs = new Cj(ss, Bs), Es = new td(ss), qs = new Rs(ss, Bs), Ns = new Kf(ss, Bs), Ls = new Hf(ss), Vs = new rj(ss), ps = new Uj(ss, Bs), us = new Oj(ss), gs = new ys(ss, Bs), Gs.water = Ns, ss.setCros … [truncated]
+           pF = FF, AF = new Ks(FF, sF), uF = new dF(FF, sF), iF = new WI(FF, sF), bF = new dc(FF, sF), oF = new jI(FF), rF = new fF(FF, sF), GF = new rs(FF, sF), YF = new es(FF), zF = new bc(FF), VF = new ac(FF, sF), tF = new Sc(FF), RF = new PF(FF, sF), AF.water = GF, FF.setCros … [truncated]
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7700` → after: `L7700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7700) · [Before (L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7700)

```diff
-           var xs, fs, Bs, Ks, ws, Fs, es, Rs, Ss, bs, Ws, cs, Hs, vs, Us, ys, Zs, Cs, As, zs, as, ls, os, ms;
+           var IF, KF, sF, kF, QF, BF, pF, fF, MF, eF, DF, LF, CF, xF, aF, PF, TF, dF, XF, yF, lF, HF, OF, UF;
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7762` → after: `L7762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7762) · [Before (L7762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7762)

```diff
-                   return null !== (ss = null === (ds = Vs) || void 0 === ds ? void 0 : ds.freightFront()) && void 0 !== ss ? ss : null
+                   return null !== (FF = null === (cF = zF) || void 0 === cF ? void 0 : cF.freightFront()) && void 0 !== FF ? FF : null
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7772` → after: `L7772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7772) · [Before (L7772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7772)

```diff
-               if (null === (cs = Vs) || void 0 === cs || cs.lE(Is.x, Is.y, Is.z, Is.size, Is.growMs), Is.ball) null === (ns = ps) || void 0 === ns || ns.ball(Is.x, Is.y, Is.z, Is.size, Is.growMs, !0 === Is.lava, !0 === Is.meteor);
+               if (null === (LF = zF) || void 0 === LF || LF.ZG(hF.x, hF.y, hF.z, hF.size, hF.growMs), hF.ball) null === (jF = VF) || void 0 === jF || jF.ball(hF.x, hF.y, hF.z, hF.size, hF.growMs, !0 === hF.lava, !0 === hF.meteor);
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7784` → after: `L7784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7784) · [Before (L7784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7784)

```diff
-               null === (ys = gs) || void 0 === ys || ys.hL(Is);
+               null === (PF = RF) || void 0 === PF || PF.vB(hF);
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7787` → after: `L7787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7787) · [Before (L7787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7787)

```diff
-               null === (Zs = gs) || void 0 === Zs || Zs.setLights(Is.on, null !== (Cs = Is.shade) && void 0 !== Cs ? Cs : 1), null === (As = Gs) || void 0 === As || As.hL(Is);
+               null === (TF = RF) || void 0 === TF || TF.setLights(hF.on, null !== (dF = hF.shade) && void 0 !== dF ? dF : 1), null === (XF = AF) || void 0 === XF || XF.vB(hF);
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7790` → after: `L7790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7790) · [Before (L7790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7790)

```diff
-               Ts.freight(null), null === (zs = Vs) || void 0 === zs || zs.clear(), null === (as = ps) || void 0 === as || as.clear(), null === (ls = us) || void 0 === ls || ls.clear(), null === (os = Gs) || void 0 === os || os.hL(Is);
+               qF.freight(null), null === (yF = zF) || void 0 === yF || yF.clear(), null === (lF = VF) || void 0 === lF || lF.clear(), null === (HF = tF) || void 0 === HF || HF.clear(), null === (OF = AF) || void 0 === OF || OF.vB(hF);
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7799` → after: `L7799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7799) · [Before (L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7799)

```diff
-               null === (ms = Gs) || void 0 === ms || ms.hL(Is)
+               null === (UF = AF) || void 0 === UF || UF.vB(hF)
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7808` → after: `L7808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3dR7808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-083f40635c82bfb8c8c91c21190dfc6c48f75e752d9cc7a9bbba40fcf6636f3d) · [After (L7808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7808) · [Before (L7808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7808)

```diff
-               cs = Math.abs(xs) > 120 ? cs : cs + (Math.max(0, xs) - cs) * Math.min(1, ss / 120)
+               LF = Math.abs(IF) > 120 ? LF : LF + (Math.max(0, IF) - LF) * Math.min(1, FF / 120)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L4)

```diff
-   41784: (ss, ds, xs) => {
+   41523: (FF, cF, IF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L8)

```diff
-     var fs = xs(41790);
+     var KF = IF(41528);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L17)

```diff
-         const ds = null !== (ss = this.free.pop()) && void 0 !== ss ? ss : this.count++;
+         const cF = null !== (FF = this.free.pop()) && void 0 !== FF ? FF : this.count++;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L74)

```diff
-   42709: (ss, ds, xs) => {
+   42393: (FF, cF, IF) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L81)

```diff
-     var Ys = xs(41784);
+     var uF = IF(41523);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L90)

```diff
-         if (ss.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${ss.id} with < 2 waypoints`);
+         if (FF.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${FF.id} with < 2 waypoints`);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L92) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L92)

```diff
-         if (!ds) return void(this.unshown.has(ss.itemName) || (this.unshown.add(ss.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${ss.itemName}"`)));
+         if (!cF) return void(this.unshown.has(FF.itemName) || (this.unshown.add(FF.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${FF.itemName}"`)));
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L162` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L162) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L162)

```diff
-         null === (ss = this.pipeVisualizer) || void 0 === ss || ss.jR()
+         null === (FF = this.pipeVisualizer) || void 0 === FF || FF.YV()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L167)

```diff
-         const rs = null === (Xs = this.api.dBs(ss)) || void 0 === Xs ? void 0 : Xs.name;
+         const bF = null === (iF = this.api.nsF(FF)) || void 0 === iF ? void 0 : iF.name;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L171) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L171)

```diff
-     var Ns = xs(42716);
+     var GF = IF(42395);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L188-L189` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L188-L189) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L188-L189)

```diff
-         zE: () => {
-           fs.jR()
+         mG: () => {
+           KF.YV()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L196` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L196) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L196)

```diff
-   42721: (ss, ds, xs) => {
+   42397: (FF, cF, IF) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L198) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L198)

```diff
-       b: () => Gs,
+       c: () => AF,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L202-L203` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L202-L203) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L202-L203)

```diff
-     var fs = xs(42723),
-       Bs = xs(19);
+     var KF = IF(42405),
+       sF = IF(34);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L218` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L218) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L218)

```diff
-         const Gs = fs.f[ds];
+         const AF = KF.d[cF];
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L224` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L224) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L224)

```diff
-         this.EE({
+         this.YG({
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L236` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L236) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L236)

```diff
-         const Bs = fs.i[ds];
+         const sF = KF.e[cF];
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L242)

```diff
-             }), null === this.view.reward) this.EE({
+             }), null === this.view.reward) this.YG({
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L244) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L244)

```diff
-             reward: null !== (Gs = this.queued.shift()) && void 0 !== Gs ? Gs : null
+             reward: null !== (AF = this.queued.shift()) && void 0 !== AF ? AF : null
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L258)

```diff
-           this.rewardTimer = null, this.EE({
+           this.rewardTimer = null, this.YG({
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L260` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L260) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L260)

```diff
-             reward: null !== (ss = this.queued.shift()) && void 0 !== ss ? ss : null
+             reward: null !== (FF = this.queued.shift()) && void 0 !== FF ? FF : null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L268) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L268)

```diff
-         this.view = ss, Bs.k.EE(Gs, ss)
+         this.view = FF, sF.k.YG(AF, FF)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L272` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L272) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L272)

```diff
-   42716: (ss, ds, xs) => {
+   42395: (FF, cF, IF) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L276)

```diff
-     var fs = xs(66);
+     var KF = IF(83);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L280-L283` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L280-L283) · [Before (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L280-L283)

```diff
-     var Xs = xs(2009),
-       rs = xs(4154),
-       Es = xs(3872),
-       qs = xs(42721);
+     var iF = IF(1942),
+       bF = IF(4094),
+       oF = IF(3793),
+       rF = IF(42397);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L291` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L291) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L291)

```diff
-           !ss || ds || Ks || "loading" === Ns || (ds = !0, (0, Xs.f)({
+           !FF || cF || kF || "loading" === GF || (cF = !0, (0, iF.c)({
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L300` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L300) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L300)

```diff
-           xs.e(182).then((() => xs(56663))).then((ss => {
+           IF.e(182).then((() => IF(56573))).then((FF => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L304` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L304) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L304)

```diff
-             Ks || (Vs = (0, Es.P)((0, fs.createElement)(ds, {
+             kF || (zF = (0, oF.Y)((0, KF.createElement)(cF, {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L308) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L308)

```diff
-             Ks || (Ns = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, rs.g)(ss) ? " (chunk load failed)" : ""), ss))
+             kF || (GF = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, bF.h)(FF) ? " (chunk load failed)" : ""), FF))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L321) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L321)

```diff
-   42723: (ss, ds, xs) => {
+   42405: (FF, cF, IF) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L324-L326` → after: `L324-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L324-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L324-L326) · [Before (L324-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L324-L326)

```diff
-       f: () => fs,
-       i: () => Xs,
-       j: () => Ys
+       d: () => KF,
+       e: () => iF,
+       h: () => uF
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L393` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L393) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L393)

```diff
-       text: `A free ${Bs} is waiting for you`,
+       text: `A free ${sF} is waiting for you`,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L397` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L397) · [Before (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L397)

```diff
-       text: `Here's your ${Bs}`,
+       text: `Here's your ${sF}`,
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L404` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-dbe5718d3eb0e8c14d85be2f38ebb6aecf631d212212cdef1a8f10e6deb460c9) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L404) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-classicClient.js#L404)

```diff
-     fs.flatMap((ss => [...Gs[ss].steps.map((ds => `${ss}:${ds.key}`)), `${ss}:done`]))
+     KF.flatMap((FF => [...AF[FF].steps.map((cF => `${FF}:${cF.key}`)), `${FF}:done`]))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L4)

```diff
-   42721: (ss, ds, xs) => {
+   42397: (FF, cF, IF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L6)

```diff
-       b: () => Gs,
+       c: () => AF,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L10-L11)

```diff
-     var fs = xs(42723),
-       Bs = xs(19);
+     var KF = IF(42405),
+       sF = IF(34);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L26)

```diff
-         const Gs = fs.f[ds];
+         const AF = KF.d[cF];
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L32)

```diff
-         this.EE({
+         this.YG({
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L44)

```diff
-         const Bs = fs.i[ds];
+         const sF = KF.e[cF];
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L50)

```diff
-             }), null === this.view.reward) this.EE({
+             }), null === this.view.reward) this.YG({
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L52)

```diff
-             reward: null !== (Gs = this.queued.shift()) && void 0 !== Gs ? Gs : null
+             reward: null !== (AF = this.queued.shift()) && void 0 !== AF ? AF : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L66` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L66) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L66)

```diff
-           this.rewardTimer = null, this.EE({
+           this.rewardTimer = null, this.YG({
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L68)

```diff
-             reward: null !== (ss = this.queued.shift()) && void 0 !== ss ? ss : null
+             reward: null !== (FF = this.queued.shift()) && void 0 !== FF ? FF : null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L76)

```diff
-         this.view = ss, Bs.k.EE(Gs, ss)
+         this.view = FF, sF.k.YG(AF, FF)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L80)

```diff
-   42716: (ss, ds, xs) => {
+   42395: (FF, cF, IF) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L84)

```diff
-     var fs = xs(66);
+     var KF = IF(83);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L88-L91` → after: `L88-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L88-L91) · [Before (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L88-L91)

```diff
-     var Xs = xs(2009),
-       rs = xs(4154),
-       Es = xs(3872),
-       qs = xs(42721);
+     var iF = IF(1942),
+       bF = IF(4094),
+       oF = IF(3793),
+       rF = IF(42397);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L99) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L99)

```diff
-           !ss || ds || Ks || "loading" === Ns || (ds = !0, (0, Xs.f)({
+           !FF || cF || kF || "loading" === GF || (cF = !0, (0, iF.c)({
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L108)

```diff
-           xs.e(182).then((() => xs(56663))).then((ss => {
+           IF.e(182).then((() => IF(56573))).then((FF => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L112)

```diff
-             Ks || (Vs = (0, Es.P)((0, fs.createElement)(ds, {
+             kF || (zF = (0, oF.Y)((0, KF.createElement)(cF, {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L116)

```diff
-             Ks || (Ns = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, rs.g)(ss) ? " (chunk load failed)" : ""), ss))
+             kF || (GF = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, bF.h)(FF) ? " (chunk load failed)" : ""), FF))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L129)

```diff
-   42723: (ss, ds, xs) => {
+   42405: (FF, cF, IF) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L132-L134` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L132-L134) · [Before (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L132-L134)

```diff
-       f: () => fs,
-       i: () => Xs,
-       j: () => Ys
+       d: () => KF,
+       e: () => iF,
+       h: () => uF
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L201)

```diff
-       text: `A free ${Bs} is waiting for you`,
+       text: `A free ${sF} is waiting for you`,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L205` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L205) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L205)

```diff
-       text: `Here's your ${Bs}`,
+       text: `Here's your ${sF}`,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7cR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-2d54a1695081c58073ee8ace6dda33a54cf7d0ca87aa6fe921c727b2c39fbf7c) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L212) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L212)

```diff
-     fs.flatMap((ss => [...Gs[ss].steps.map((ds => `${ss}:${ds.key}`)), `${ss}:done`]))
+     KF.flatMap((FF => [...AF[FF].steps.map((cF => `${FF}:${cF.key}`)), `${FF}:done`]))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-clutch-clutchClient.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-clutch-clutchClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-49f17b0154508a09f05bb97c665a5cb2c3c0094c8dafc705d7b766acbe43a59d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-clutch-clutchClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-49f17b0154508a09f05bb97c665a5cb2c3c0094c8dafc705d7b766acbe43a59dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-49f17b0154508a09f05bb97c665a5cb2c3c0094c8dafc705d7b766acbe43a59d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-clutch-clutchClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-clutch-clutchClient.js#L4)

```diff
-   42725: (ss, ds, xs) => {
+   42412: (FF, cF, IF) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L4)

```diff
-   40066: (ss, ds, xs) => {
+   39891: (FF, cF, IF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L7-L9` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L7-L9) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L7-L9)

```diff
-       d: () => es,
-       h: () => Rs,
-       k: () => Ls
+       e: () => pF,
+       g: () => fF,
+       i: () => YF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L11)

```diff
-     var fs = xs(1311),
+     var KF = IF(1294),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L13-L26` → after: `L13-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L13-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L13-L26) · [Before (L13-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L13-L26)

```diff
-       Gs = xs(66),
-       Ys = xs(88),
-       Xs = xs(1651),
-       rs = xs(1774),
-       Es = xs(1646),
-       qs = xs(1501),
-       Ns = xs(1418),
-       Ks = xs(40070),
-       ws = xs(1518);
- 
-     function Ls(ss) {
-       const [ds, xs] = (0, Gs.useState)((() => (0, Ks.g)(ss)));
-       return (0, Gs.useEffect)((() => (xs((0, Ks.g)(ss)), (0, Ks.D)((() => {
-         xs((0, Ks.g)(ss))
+       AF = IF(83),
+       uF = IF(103),
+       iF = IF(1602),
+       bF = IF(1714),
+       oF = IF(1600),
+       rF = IF(1473),
+       GF = IF(1393),
+       kF = IF(39894),
+       QF = IF(1490);
+ 
+     function YF(FF) {
+       const [cF, IF] = (0, AF.useState)((() => (0, kF.m)(FF)));
+       return (0, AF.useEffect)((() => (IF((0, kF.m)(FF)), (0, kF.L)((() => {
+         IF((0, kF.m)(FF))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L45)

```diff
-       const xs = (0, Ks.i)(ss),
+       const IF = (0, kF.p)(FF),
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L47)

```diff
-       return !xs.slice(fs + 1).some((ds => (0, Ks.s)(ss, ds)))
+       return !IF.slice(KF + 1).some((cF => (0, kF.x)(FF, cF)))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L57) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L57)

```diff
-       const rs = ds && (0, Ks.p)(Bs, Gs),
+       const bF = cF && (0, kF.u)(sF, AF),
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L59)

```diff
-         Ns = Ys ? fs : xs;
+         GF = uF ? KF : IF;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L62)

```diff
-         null === Xs || void 0 === Xs || Xs(), (0, Ks.l)(Bs, Gs)
+         null === iF || void 0 === iF || iF(), (0, kF.t)(sF, AF)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L64-L65` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L64-L65) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L64-L65)

```diff
-         (0, Ks.f)(Bs)
-       }), (0, qs.s)("popup", null !== Ns && void 0 !== Ns ? Ns : xs, ws, ds && null !== Ns, null, rs ? void 0 : "controller:menusSkipTutorial")
+         (0, kF.k)(sF)
+       }), (0, rF.u)("popup", null !== GF && void 0 !== GF ? GF : IF, QF, cF && null !== GF, null, bF ? void 0 : "controller:menusSkipTutorial")
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L78)

```diff
-       } = (0, Ns.I)(), Xs = is(ds, xs);
+       } = (0, GF.F)(), iF = JF(cF, IF);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L85) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L85)

```diff
-           children: [(0, Ks.p)(ds, xs) && (0, ws.jsx)(rs.g, {
+           children: [(0, kF.u)(cF, IF) && (0, QF.jsx)(bF.h, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L88)

```diff
-               null === Gs || void 0 === Gs || Gs(), (0, Ks.l)(ds, xs)
+               null === AF || void 0 === AF || AF(), (0, kF.t)(cF, IF)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L94)

```diff
-               (0, Ks.c)(xs)
+               (0, kF.d)(IF)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L98) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L98)

```diff
-           }), !Xs && (0, ws.jsx)(rs.g, {
+           }), !iF && (0, QF.jsx)(bF.h, {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L101)

```diff
-               (0, Ks.f)(ds)
+               (0, kF.k)(cF)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L172)

```diff
-       } = (0, Xs.b)({
+       } = (0, iF.d)({
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L232)

```diff
-       }), (0, Es.g)())
+       }), (0, oF.k)())
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L273) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L273)

```diff
-       }), (0, Es.g)()) : null
+       }), (0, oF.k)()) : null
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L276)

```diff
-   41824: (ss, ds, xs) => {
+   41556: (FF, cF, IF) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L282-L283` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L282-L283) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L282-L283)

```diff
-         this.EE = ss, this.beforeOpen = ds, this.afterClose = xs, this.open = !1, this.UK = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
-           this.isEnabled() && !this.UK && (this.open = !0, this.beforeOpen(this), this.emit())
+         this.YG = FF, this.beforeOpen = cF, this.afterClose = IF, this.open = !1, this.lY = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
+           this.isEnabled() && !this.lY && (this.open = !0, this.beforeOpen(this), this.emit())
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L301` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L301) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L301)

```diff
-         this.open = !1, this.emit(), this.UK = !0
+         this.open = !1, this.emit(), this.lY = !0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L307` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L307) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L307)

```diff
-         this.UK || (this.snapshot = this.buildSnapshot(), this.EE(this.snapshot))
+         this.lY || (this.snapshot = this.buildSnapshot(), this.YG(this.snapshot))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L311)

```diff
-   40070: (ss, ds, xs) => {
+   39894: (FF, cF, IF) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L314-L316` → after: `L314-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L314-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L314-L316) · [Before (L314-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L314-L316)

```diff
-       C: () => Zs,
-       D: () => as,
-       b: () => rs,
+       F: () => yF,
+       I: () => TF,
+       L: () => lF,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L319-L322` → after: `L319-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L319-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L319-L321) · [Before (L319-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L319-L322)

```diff
-       f: () => ys,
-       g: () => Ws,
-       i: () => es,
-       l: () => Ts,
+       h: () => iF,
+       k: () => PF,
+       m: () => DF,
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L324` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L323) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L324)

```diff
-       s: () => bs,
+       t: () => qF,
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L326` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L325-L326) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L326)

```diff
-       x: () => As
+       x: () => eF,
+       y: () => dF
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L328` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L328) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L328)

```diff
-     var fs = xs(31);
+     var KF = IF(49);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L363` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L363) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L363)

```diff
-         const ss = fs.i.getItem(Es);
+         const FF = KF.g.getItem(oF);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L370` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L370) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L370)

```diff
-           ..."object" === typeof ss && null !== ss ? ss : {}
+           ..."object" === typeof FF && null !== FF ? FF : {}
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L381-L385` → after: `L381-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L381-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L381-L385) · [Before (L381-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L381-L385)

```diff
-       }, fs.i.setItem(Es, Ks))
-     }
- 
-     function es(ss) {
-       return "docsOverview" === ss ? Gs : "aiHelperOverview" === ss ? Ys : ws ? Bs[ws] : []
+       }, KF.g.setItem(oF, kF))
+     }
+ 
+     function pF(FF) {
+       return "docsOverview" === FF ? AF : "aiHelperOverview" === FF ? uF : QF ? sF[QF] : []
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L399` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L399) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L399)

```diff
-           return Fs ? Fs.name === ss : "welcome" === ss
+           return BF ? BF.name === FF : "welcome" === FF
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L408) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L408)

```diff
-       return null !== (ds = es(ss).find((ds => bs(ss, ds)))) && void 0 !== ds ? ds : null
+       return null !== (cF = pF(FF).find((cF => eF(FF, cF)))) && void 0 !== cF ? cF : null
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L460)

```diff
-       const xs = ds ? ss : ws === ss ? null : ws;
+       const IF = cF ? FF : QF === FF ? null : QF;
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L468` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L468) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L468)

```diff
-     function as(ss) {
+     function lF(FF) {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L474` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-92708b6ab8e1161e71e192d625b6b59461508b0e0ca814ca0fd54b49a23c9001) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L474) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L474)

```diff
-   41854: ss => {
+   41576: FF => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-cooking-cookingClient.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-cooking-cookingClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-53d3f1a139dcb86494bda2e385afa80f4d0a709a1d3aba17771b42f706bdd9a6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-cooking-cookingClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-53d3f1a139dcb86494bda2e385afa80f4d0a709a1d3aba17771b42f706bdd9a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-53d3f1a139dcb86494bda2e385afa80f4d0a709a1d3aba17771b42f706bdd9a6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-cooking-cookingClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-cooking-cookingClient.js#L4)

```diff
-   42848: (ss, ds, xs) => {
+   42539: (FF, cF, IF) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-defusal-defusalClient.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-defusal-defusalClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e659a2823eafcce15a3c5a4cc4dcd3ce30e18d91e7504221a3d494c3555b387a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-defusal-defusalClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e659a2823eafcce15a3c5a4cc4dcd3ce30e18d91e7504221a3d494c3555b387aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e659a2823eafcce15a3c5a4cc4dcd3ce30e18d91e7504221a3d494c3555b387a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-defusal-defusalClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-defusal-defusalClient.js#L4)

```diff
-   42851: (ss, ds, xs) => {
+   42547: (FF, cF, IF) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (122 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L4)

```diff
-   39810: (ss, ds, xs) => {
+   39651: (FF, cF, IF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L7-L9` → after: `L7-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L7-L12) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L7-L9)

```diff
-       h: () => is,
-       j: () => Ks,
-       m: () => Ns
+       i: () => SF,
+       m: () => QF,
+       p: () => tF,
+       q: () => kF,
+       s: () => VF,
+       t: () => JF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L11-L18` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L14-L22) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L11-L18)

```diff
-     var fs = xs(36659),
-       Bs = xs(3872),
-       Gs = xs(3875),
-       Ys = xs(10785),
-       Xs = xs(1765),
-       rs = xs(66),
-       Es = xs(88),
-       qs = xs(1518);
+     var KF = IF(36439),
+       sF = IF(3793),
+       AF = IF(3798),
+       uF = IF(10705),
+       iF = IF(1710),
+       bF = IF(39656),
+       oF = IF(83),
+       rF = IF(103),
+       GF = IF(1490);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L22-L23` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L26-L27) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L22-L23)

```diff
-       return (0, Xs.f)(Bs.i, (0, Bs.A)()), (0, qs.jsx)(qs.Fragment, {
-         children: null === (ss = (0, Bs.A)()) || void 0 === ss ? void 0 : ss.content
+       return (0, iF.g)(sF.f, (0, sF.J)()), (0, GF.jsx)(GF.Fragment, {
+         children: null === (FF = (0, sF.J)()) || void 0 === FF ? void 0 : FF.content
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L32-L33` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L36-L37) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L32-L33)

```diff
-       (0, Xs.f)(Bs.i, (0, Bs.A)());
-       const Es = null === (ds = (0, Bs.A)()) || void 0 === ds ? void 0 : ds.menu;
+       (0, iF.g)(sF.f, (0, sF.J)());
+       const bF = null === (cF = (0, sF.J)()) || void 0 === cF ? void 0 : cF.menu;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L36-L37` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L40-L41) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L36-L37)

```diff
-         xs || (null === Es || void 0 === Es || null === (ss = Es.onClose) || void 0 === ss || ss.call(Es), (0, Gs.r)())
-       }), [xs, Es]), (0, rs.useEffect)((() => xs ? (0, Ys.i)(Gs.A, Gs.f) : void 0), [xs]), (0, qs.jsx)(fs.e, {
+         IF || (null === bF || void 0 === bF || null === (FF = bF.onClose) || void 0 === FF || FF.call(bF), (0, AF.p)())
+       }), [IF, bF]), (0, oF.useEffect)((() => IF ? (0, uF.g)(AF.x, AF.f) : void 0), [IF]), (0, GF.jsx)(KF.e, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L43-L44` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L47) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L43-L44)

```diff
-     const ws = new Map,
-       Ls = new Set;
+     const YF = new Map;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L46-L48` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L49-L51) · [Before (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L46-L48)

```diff
-     function Vs(ss, ds) {
-       ds ? ws.set(ss, ds) : ws.delete(ss);
-       for (const xs of Ls) xs()
+     function zF(FF) {
+       let cF = YF.get(FF);
+       return cF || (cF = new bF.b, YF.set(FF, cF)), cF
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L56-L61` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L59) · [Before (L56-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L56-L61)

```diff
-       return (0, rs.useLayoutEffect)((() => {
-         const ss = xs.current;
-         return Vs(ds, ss), () => {
-           ws.get(ds) === ss && Vs(ds, null)
-         }
-       }), [ds]), (0, qs.jsx)("div", {
+       return (0, oF.useLayoutEffect)((() => zF(cF).claim(IF.current)), [cF]), (0, GF.jsx)("div", {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L63` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L61) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L63)

```diff
-         id: `clientGameHud-${ds}`,
+         id: `clientGameHud-${cF}`,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L75-L87` → after: `L77-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L77-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L77-L92) · [Before (L75-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L75-L87)

```diff
-       const [fs, Bs] = (0, rs.useState)((() => {
-         var ss;
-         return null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null
-       }));
-       return (0, rs.useEffect)((() => {
-         const ss = () => {
-           var ss;
-           Bs(null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null)
-         };
-         return Ls.add(ss), ss(), () => {
-           Ls.delete(ss)
-         }
-       }), [xs]), fs ? (0, Es.createPortal)(ds, fs) : null
+       const KF = JF(IF);
+       return KF ? (0, rF.createPortal)(cF, KF) : null
+     }
+     const VF = new bF.b;
+ 
+     function tF() {
+       const FF = (0, bF.f)(VF);
+       return (0, GF.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === FF ? void 0 : {
+           "--top-hud-floor": `${FF}px`
+         },
+         children: (0, GF.jsx)(BF, {
+           placement: "topCentre"
+         })
+       })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L90` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L95) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L90)

```diff
-   36659: (ss, ds, xs) => {
+   36439: (FF, cF, IF) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L94-L95` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L99-L100) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L94-L95)

```diff
-     var fs = xs(5946),
-       Bs = xs(5948);
+     var KF = IF(5867),
+       sF = IF(5869);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L106` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L111) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L106)

```diff
-       return (0, Bs.c)(!0, xs, Gs, rs), (0, fs.d)(Xs, xs), xs || Ys ? ds : null
+       return (0, sF.e)(!0, IF, AF, bF), (0, KF.d)(iF, IF), IF || uF ? cF : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L109` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L114) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L109)

```diff
-   36875: (ss, ds, xs) => {
+   36654: (FF, cF, IF) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L111-L115` → after: `L116-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L116-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L116-L120) · [Before (L111-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L111-L115)

```diff
-       c: () => Xs,
-       g: () => rs,
-       k: () => Es,
-       o: () => qs,
-       s: () => Ls
+       e: () => iF,
+       h: () => bF,
+       l: () => oF,
+       n: () => rF,
+       r: () => zF
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L117-L120` → after: `L122-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L122-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L122-L125) · [Before (L117-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L117-L120)

```diff
-     var fs = xs(66),
-       Bs = xs(4986),
-       Gs = xs(3953),
-       Ys = xs(19);
+     var KF = IF(83),
+       sF = IF(4905),
+       AF = IF(3874),
+       uF = IF(34);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L126` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L131) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L126)

```diff
-       const [ds] = (0, Bs.b)(), [xs, Gs] = (0, fs.useState)(!1);
+       const [cF] = (0, sF.e)(), [IF, AF] = (0, KF.useState)(!1);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L129-L130` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L134-L135) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L129-L130)

```diff
-         const ds = document.querySelector(`.${rs}`),
-           xs = document.querySelector(`.${Es}`),
+         const cF = document.querySelector(`.${bF}`),
+           IF = document.querySelector(`.${oF}`),
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L146` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L151) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L146)

```diff
-     const Ns = `.InGameUi .${rs}`,
+     const GF = `.InGameUi .${bF}`,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L148` → after: `L153-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L153-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L153-L157) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L148)

```diff
-       ws = 1e3;
+       QF = 1e3,
+       YF = {
+         top: null,
+         bottom: null
+       };
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L153` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L162) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L153)

```diff
-       const [Bs, rs] = (0, fs.useState)(null);
+       const [sF, bF] = (0, KF.useState)(YF), oF = (0, KF.useRef)(null);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L175` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L192) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L175)

```diff
-           if (0 === Ls.length && !xs) return void rs(null);
+           if (0 === zF.length && !IF) return void rF(null, QF);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L177-L179` → after: `L194-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L194-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L194-L196) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L177-L179)

```diff
-             Fs = Math.max(null !== (Gs = null === Vs || void 0 === Vs ? void 0 : Vs.getBoundingClientRect().bottom) && void 0 !== Gs ? Gs : 0, ...Ls.map((ss => ss.getBoundingClientRect().bottom))),
-             is = null !== (Ys = null === ds || void 0 === ds || null === (Es = ds.offsetParent) || void 0 === Es ? void 0 : Es.getBoundingClientRect().top) && void 0 !== Ys ? Ys : 0;
-           rs(Math.ceil(Fs + Xs / 2) - Math.round(is))
+             JF = Math.max(null !== (AF = null === BF || void 0 === BF ? void 0 : BF.getBoundingClientRect().bottom) && void 0 !== AF ? AF : 0, ...zF.map((FF => FF.getBoundingClientRect().bottom))),
+             SF = null !== (uF = null === cF || void 0 === cF || null === (bF = cF.offsetParent) || void 0 === bF ? void 0 : bF.getBoundingClientRect().top) && void 0 !== uF ? uF : 0;
+           rF(Math.ceil(JF + iF / 2) - Math.round(SF), QF)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L183` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L201) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L183)

```diff
-         const Ls = (0, Ys.m)(Gs.e, Es);
+         const BF = (0, uF.o)(AF.e, YF);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L185` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L203) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L185)

```diff
-           fs.disconnect(), clearInterval(qs), window.removeEventListener("resize", Es), Ls()
+           oF.current = null, KF.disconnect(), clearInterval(zF), window.removeEventListener("resize", YF), BF()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L187` → after: `L205-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L205-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L205-L208) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L187)

```diff
-       }), [ss, ds, xs]), Bs
+       }), [FF, cF, IF]), (0, KF.useLayoutEffect)((() => {
+         var FF;
+         null === (FF = oF.current) || void 0 === FF || FF.call(oF)
+       }), [sF.top]), sF
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L190` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L211) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L190)

```diff
-   39838: (ss, ds, xs) => {
+   39684: (FF, cF, IF) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L196` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L217) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L196)

```diff
-     var fs = xs(66);
+     var KF = IF(83);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L207` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L228) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L207)

```diff
-       return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
+       return `${Math.floor(FF/60)}:${String(FF%60).padStart(2,"0")}`
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L216` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L237) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L216)

```diff
-           xs((ds => (null === ds || void 0 === ds ? void 0 : ds.endsAt) === ss && ds.value === fs ? ds : {
+           IF((cF => (null === cF || void 0 === cF ? void 0 : cF.endsAt) === FF && cF.value === KF ? cF : {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L235` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L256) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L235)

```diff
-   39872: (ss, ds, xs) => {
+   39727: (FF, cF, IF) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L237` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L258) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L237)

```diff
-       e: () => Bs
+       c: () => sF
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L264` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L285) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L264)

```diff
-   10785: (ss, ds, xs) => {
+   10705: (FF, cF, IF) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L267` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L288) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L267)

```diff
-       i: () => Bs
+       g: () => sF
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L284` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L305) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L284)

```diff
-   41827: (ss, ds, xs) => {
+   41560: (FF, cF, IF) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L290` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L311) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L290)

```diff
-       } = xs, Ys = null !== (fs = ss.text) && void 0 !== fs ? fs : ss, Xs = (Ys.x / 100 - .5) * Bs, rs = (Ys.y / 100 - .5) * Gs, Es = Bs / 2 - ds.x;
+       } = IF, uF = null !== (KF = FF.text) && void 0 !== KF ? KF : FF, iF = (uF.x / 100 - .5) * sF, bF = (uF.y / 100 - .5) * AF, oF = sF / 2 - cF.x;
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L295` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L316) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L295)

```diff
-       const qs = Math.min(0 === Xs ? 1 / 0 : Es / Math.abs(Xs), rs > 0 ? (Gs / 2 - ds.bottom) / rs : rs < 0 ? (ds.top - Gs / 2) / rs : 1 / 0);
+       const rF = Math.min(0 === iF ? 1 / 0 : oF / Math.abs(iF), bF > 0 ? (AF / 2 - cF.bottom) / bF : bF < 0 ? (cF.top - AF / 2) / bF : 1 / 0);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L308` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L329) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L308)

```diff
-   42627: (ss, ds, xs) => {
+   42324: (FF, cF, IF) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L310` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L331) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L310)

```diff
-       c: () => Bs
+       b: () => sF
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L316` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L337) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L316)

```diff
-       return 0 !== ds && Math.abs(xs - ds) < fs ? ds : xs
+       return 0 !== cF && Math.abs(IF - cF) < KF ? cF : IF
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L319` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L340) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L319)

```diff
-   42873: (ss, ds, xs) => {
+   42569: (FF, cF, IF) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L321` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L342) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L321)

```diff
-       d: () => rs
+       c: () => bF
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L323-L327` → after: `L344-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L344-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L344-L348) · [Before (L323-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L323-L327)

```diff
-     var fs = xs(39872),
-       Bs = xs(1418),
-       Gs = xs(1477),
-       Ys = xs(41767),
-       Xs = xs(41827);
+     var KF = IF(39727),
+       sF = IF(1393),
+       AF = IF(1442),
+       uF = IF(41517),
+       iF = IF(41560);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L334` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L355) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L334)

```diff
-         }, this.render = null, this.UK = !1, this.Qp = () => {
+         }, this.render = null, this.lY = !1, this.GV = () => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L339` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L360) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L339)

```diff
-         }, window.addEventListener("resize", this.Qp), null === (xs = window.visualViewport) || void 0 === xs || xs.addEventListener("resize", this.Qp)
+         }, window.addEventListener("resize", this.GV), null === (IF = window.visualViewport) || void 0 === IF || IF.addEventListener("resize", this.GV)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L346` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L367) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L346)

```diff
-           null === (fs = this.markers.get(ss)) || void 0 === fs || fs.stopObserving(), this.markers.delete(ss), ds && !this.UK ? (this.markers.set(ss, this.mount(ds)), this.refs.set(ss, xs)) : this.refs.delete(ss)
+           null === (KF = this.markers.get(FF)) || void 0 === KF || KF.stopObserving(), this.markers.delete(FF), cF && !this.lY ? (this.markers.set(FF, this.mount(cF)), this.refs.set(FF, IF)) : this.refs.delete(FF)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L358` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L379) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L358)

```diff
-         Gs && (Gs.target ??= [0, 0, 0], Gs.target[0] = ds, Gs.target[1] = xs, Gs.target[2] = fs, this.place(Gs), this.EB(Gs, Bs && Math.hypot(ds - Bs[0], xs - Bs[1], fs - Bs[2])))
+         AF && (AF.target ??= [0, 0, 0], AF.target[0] = cF, AF.target[1] = IF, AF.target[2] = KF, this.place(AF), this.vc(AF, sF && Math.hypot(cF - sF[0], IF - sF[1], KF - sF[2])))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L366` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L387) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L366)

```diff
-         this.UK = !0, window.removeEventListener("resize", this.Qp), null === (ss = window.visualViewport) || void 0 === ss || ss.removeEventListener("resize", this.Qp);
+         this.lY = !0, window.removeEventListener("resize", this.GV), null === (FF = window.visualViewport) || void 0 === FF || FF.removeEventListener("resize", this.GV);
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L383` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L404) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L383)

```diff
-           rs = null !== Gs && void 0 !== Gs ? Gs : ds.projectWorldPosToScreenPos(ss.target),
+           bF = null !== AF && void 0 !== AF ? AF : cF.projectWorldPosToScreenPos(FF.target),
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L389` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L410) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L389)

```diff
-         (0, Ys.c)(ss.root, Math.round(100 * Es.x) / 100, Math.round(100 * Es.y) / 100)
+         (0, uF.d)(FF.root, Math.round(100 * oF.x) / 100, Math.round(100 * oF.y) / 100)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L394` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L415) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L394)

```diff
-         (null === ss.metres || (0, fs.e)(ds, ss.metres, ss.metresShownAt)) && (ss.metres = Math.round(ds), ss.metresShownAt = xs, ss.distance.textContent = (0, Bs.B)(Gs.h.get().getCurrentLanguageCode(), this.distanceKey, {
+         (null === FF.metres || (0, KF.c)(cF, FF.metres, FF.metresShownAt)) && (FF.metres = Math.round(cF), FF.metresShownAt = IF, FF.distance.textContent = (0, sF.x)(AF.h.get().getCurrentLanguageCode(), this.distanceKey, {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L429` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L450) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L429)

```diff
-   42860: (ss, ds, xs) => {
+   42551: (FF, cF, IF) => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L434-L440` → after: `L455-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L455-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L455-L461) · [Before (L434-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L434-L440)

```diff
-     var Bs = xs(66),
-       Gs = xs(3872),
-       Ys = xs(42866),
-       Xs = xs(40190),
-       rs = xs(39850),
-       Es = xs(2102),
-       qs = xs(19);
+     var sF = IF(83),
+       AF = IF(3793),
+       uF = IF(42553),
+       iF = IF(40013),
+       bF = IF(39697),
+       oF = IF(2029),
+       rF = IF(34);
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L534` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L555) · [Before (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L534)

```diff
-         for (let Ys = 0; Ys < 4; Ys++) xs.push((Bs = Ys * ds + .35, Gs = (Ys + 1) * ds - .35, Vs(`M${Ks+(fs=6+ss)*Math.cos(Bs)} ${Ks+fs*Math.sin(Bs)} A${fs} ${fs} 0 0 1 ${Ks+fs*Math.cos(Gs)} ${Ks+fs*Math.sin(Gs)}`, 2)));
+         for (let uF = 0; uF < 4; uF++) IF.push((sF = uF * cF + .35, AF = (uF + 1) * cF - .35, zF(`M${kF+(KF=6+FF)*Math.cos(sF)} ${kF+KF*Math.sin(sF)} A${KF} ${KF} 0 0 1 ${kF+KF*Math.cos(AF)} ${kF+KF*Math.sin(AF)}`, 2)));
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L539` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L560) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L539)

```diff
-       marksman: ss => [Vs(`M${26-ss/2} ${39+ss/2} L32 33 L${38+ss/2} ${39+ss/2}`, 2), ws(14 - ss, Ks, 24 - ss, Ks, 1.5), ws(40 + ss, Ks, 50 + ss, Ks, 1.5), ws(14 - ss, 30, 14 - ss, 34, 1.5), ws(50 + ss, 30, 50 + ss, 34, 1.5)],
+       marksman: FF => [zF(`M${26-FF/2} ${39+FF/2} L32 33 L${38+FF/2} ${39+FF/2}`, 2), QF(14 - FF, kF, 24 - FF, kF, 1.5), QF(40 + FF, kF, 50 + FF, kF, 1.5), QF(14 - FF, 30, 14 - FF, 34, 1.5), QF(50 + FF, 30, 50 + FF, 34, 1.5)],
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L548` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L569) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L548)

```diff
-           ]) xs.push(Vs(`M${Ks+fs*ds} ${Ks+Bs*(ds-5)} L${Ks+fs*ds} ${Ks+Bs*ds} L${Ks+fs*(ds-5)} ${Ks+Bs*ds}`, 2));
+           ]) IF.push(zF(`M${kF+KF*cF} ${kF+sF*(cF-5)} L${kF+KF*cF} ${kF+sF*cF} L${kF+KF*(cF-5)} ${kF+sF*cF}`, 2));
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L561-L563` → after: `L582-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L582-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L582-L584) · [Before (L561-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L561-L563)

```diff
-       } = ss, Bs = `<${ds}`;
-       for (const [Gs, Ys] of Object.entries(xs)) Bs += ` ${Gs}="${Ys}"`;
-       return void 0 === fs ? `${Bs}/>` : `${Bs}>${fs}</${ds}>`
+       } = FF, sF = `<${cF}`;
+       for (const [AF, uF] of Object.entries(IF)) sF += ` ${AF}="${uF}"`;
+       return void 0 === KF ? `${sF}/>` : `${sF}>${KF}</${cF}>`
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L588` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L609) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L588)

```diff
-         } = this, Gs = Bs.isAlive(this.localPlayerId) && null !== (xs = null === (fs = Bs.dBs(this.localPlayerId)) || void 0 === fs ? void 0 : fs.name) && void 0 !== xs ? xs : null, Ys = (Xs = Gs) && Ns[Xs] || null;
+         } = this, AF = sF.isAlive(this.localPlayerId) && null !== (IF = null === (KF = sF.nsF(this.localPlayerId)) || void 0 === KF ? void 0 : KF.name) && void 0 !== IF ? IF : null, uF = (iF = AF) && GF[iF] || null;
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L598` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L619) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L598)

```diff
-           ws = null !== rs && void 0 !== rs ? rs : 0;
+           QF = null !== bF && void 0 !== bF ? bF : 0;
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L610-L611` → after: `L631-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L631-L632) · [Before (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L610-L611)

```diff
-           return `<svg viewBox="0 0 64 64">${Os[ss](ds).map(ps).join("")}</svg>`
-         }(ss, ds), this.shapes = Array.from(null !== (xs = null === (fs = this.element.firstElementChild) || void 0 === fs ? void 0 : fs.children) && void 0 !== xs ? xs : [])) : ds !== this.drawnGap && (this.drawnGap = ds, function(ss, ds, xs) {
+           return `<svg viewBox="0 0 64 64">${SF[FF](cF).map(VF).join("")}</svg>`
+         }(FF, cF), this.shapes = Array.from(null !== (IF = null === (KF = this.element.firstElementChild) || void 0 === KF ? void 0 : KF.children) && void 0 !== IF ? IF : [])) : cF !== this.drawnGap && (this.drawnGap = cF, function(FF, cF, IF) {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L625` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L646) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L625)

```diff
-         const xs = ss * Xs.l / 2;
+         const IF = FF * iF.g / 2;
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L636` → after: `L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L657) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L636)

```diff
-     var gs = xs(1311),
+     var RF = IF(1294),
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L638-L644` → after: `L659-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L659-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L659-L665) · [Before (L638-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L638-L644)

```diff
-       Rs = xs(39810),
-       Ss = xs(36875),
-       bs = xs(1418),
-       Ws = xs(1765),
-       cs = xs(39838),
-       Hs = xs(42871),
-       vs = xs(42627);
+       fF = IF(39651),
+       MF = IF(36654),
+       eF = IF(1393),
+       DF = IF(1710),
+       LF = IF(39684),
+       CF = IF(42561),
+       xF = IF(42324);
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L661` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L682) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L661)

```diff
-         this.wire = ss, qs.k.EE(Us, ss, !0)
+         this.wire = FF, rF.k.YG(aF, FF, !0)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L664` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L685) · [Before (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L664)

```diff
-         const ds = "scoreboard" === ss[0] ? (0, vs.c)(ss[5], this.scoreboard.endsAt) : 0;
+         const cF = "scoreboard" === FF[0] ? (0, xF.b)(FF[5], this.scoreboard.endsAt) : 0;
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L668` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L689) · [Before (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L668)

```diff
-         }, qs.k.EE(Ts, this.scoreboard, !0)
+         }, rF.k.YG(qF, this.scoreboard, !0)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L671` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L692) · [Before (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L671)

```diff
-     var Zs = xs(1518);
+     var TF = IF(1490);
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L684` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L705) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L684)

```diff
-         className: es()(ds, `Owner-${Bs||"None"}`, `Leader-${Ys||"None"}`, {
+         className: pF()(cF, `Owner-${sF||"None"}`, `Leader-${uF||"None"}`, {
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L694` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L715) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L694)

```diff
-             width: `${Gs}%`
+             width: `${AF}%`
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L706` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L727) · [Before (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L706)

```diff
-         } = (0, bs.I)();
+         } = (0, eF.F)();
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L720` → after: `L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L741) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L720)

```diff
-                   className: es()("FrontlinePointMarkerHomeTurf", `Team-${Bs}`),
+                   className: pF()("FrontlinePointMarkerHomeTurf", `Team-${sF}`),
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L732` → after: `L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L753) · [Before (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L732)

```diff
-       as = {
+       lF = {
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L753-L754` → after: `L774-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L774-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L774-L775) · [Before (L753-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L753-L754)

```diff
-       const Gs = (0, Ws.f)(Us, ds.getWire()),
-         Ys = (0, Ws.f)(Ts, ds.getScoreboard());
+       const AF = (0, DF.g)(aF, cF.getWire()),
+         uF = (0, DF.g)(qF, cF.getScoreboard());
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L766` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L787) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L766)

```diff
-         }), (0, Zs.jsx)(Rs.h, {
+         }), (0, TF.jsx)(fF.i, {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L779` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L800) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L779)

```diff
-         } = (0, bs.I)();
+         } = (0, eF.F)();
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L783` → after: `L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L804) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L783)

```diff
-             className: es()("FrontlinePlate", `Status-${fs}`, `Leader-${Gs||"None"}`),
+             className: pF()("FrontlinePlate", `Status-${KF}`, `Leader-${AF||"None"}`),
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L800` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L821) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L800)

```diff
-                   children: xs(as[fs])
+                   children: IF(lF[KF])
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L817` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L838) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L817)

```diff
-             className: es()("FrontlinePlate", "FrontlineAlert", `Tone-${Bs}`),
+             className: pF()("FrontlinePlate", "FrontlineAlert", `Tone-${sF}`),
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L835` → after: `L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L856) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L835)

```diff
-         } = (0, bs.I)(), fs = (0, Bs.useRef)(null), Gs = function(ss, ds) {
+         } = (0, eF.F)(), KF = (0, sF.useRef)(null), AF = function(FF, cF) {
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L840-L841` → after: `L861-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L861-L862) · [Before (L840-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L840-L841)

```diff
-             const xs = document.querySelector(`.${Ss.g}`),
-               Bs = document.querySelector(`.${Ss.k}`),
+             const IF = document.querySelector(`.${MF.h}`),
+               sF = document.querySelector(`.${MF.l}`),
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L846` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L867) · [Before (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L846)

```diff
-                   Xs = ds.getBoundingClientRect().width - 2 * (null !== (ss = null === Gs || void 0 === Gs ? void 0 : Gs.getBoundingClientRect().width) && void 0 !== ss ? ss : 0),
+                   iF = cF.getBoundingClientRect().width - 2 * (null !== (FF = null === AF || void 0 === AF ? void 0 : AF.getBoundingClientRect().width) && void 0 !== FF ? FF : 0),
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L850` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L871) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L850)

```diff
-                   Ks = Math.min(rs - qs, Ns - rs) - Ss.c - Xs / 2,
+                   kF = Math.min(bF - rF, GF - bF) - MF.e - iF / 2,
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L852-L853` → after: `L873-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L873-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L873-L874) · [Before (L852-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L852-L853)

```diff
-                   Ls = ws ? (window.innerWidth - Xs) / 2 - Ss.c : Ks;
-                 ds.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(Ls,14*Ys)))}px`), fs(ws)
+                   YF = QF ? (window.innerWidth - iF) / 2 - MF.e : kF;
+                 cF.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(YF,14*uF)))}px`), KF(QF)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L912` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L933) · [Before (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L912)

```diff
-       } = (0, bs.I)(), Ys = String(xs).padStart(3, "0"), Xs = Ys.search(/[1-9]/), rs = -1 === Xs ? Ys : Ys.slice(0, Xs), Es = Math.min(20, Math.floor(xs / fs * 20));
+       } = (0, eF.F)(), uF = String(IF).padStart(3, "0"), iF = uF.search(/[1-9]/), bF = -1 === iF ? uF : uF.slice(0, iF), oF = Math.min(20, Math.floor(IF / KF * 20));
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L914` → after: `L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L935) · [Before (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L914)

```diff
-         className: es()("FrontlineTeamScore", Bs, `Team-${ds}`),
+         className: pF()("FrontlineTeamScore", sF, `Team-${cF}`),
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L960` → after: `L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L981) · [Before (L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L960)

```diff
-         children: (0, cs.b)(xs)
+         children: (0, LF.d)(IF)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L973` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L994) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L973)

```diff
-     var Ms = xs(42873);
+     var NF = IF(42569);
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L976` → after: `L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L997) · [Before (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L976)

```diff
-         this.hud = ss, this.points = new Ms.d({
+         this.hud = FF, this.points = new NF.c({
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L988-L989` → after: `L1009-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1009-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1009-L1010) · [Before (L988-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L988-L989)

```diff
-     var hs = xs(8192),
-       Ds = xs(4154);
+     var EF = IF(8246),
+       gF = IF(4094);
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1008` → after: `L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1029) · [Before (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1008)

```diff
-         }, qs.k.EE(sj, this.view, !0)
+         }, rF.k.YG(WF, this.view, !0)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1011-L1012` → after: `L1032-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1032-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1032-L1033) · [Before (L1011-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1011-L1012)

```diff
-     var dj = xs(3574);
-     const xj = (0, Bs.lazy)((() => (0, Ds.c)(Promise.all([xs.e(294), xs.e(247)]).then((() => xs(56667))), (ss => ss.FrontlineMvpLineup)))),
+     var Fc = IF(3499);
+     const cc = (0, sF.lazy)((() => (0, gF.d)(Promise.all([IF.e(293), IF.e(247)]).then((() => IF(56582))), (FF => FF.FrontlineMvpLineup)))),
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1026-L1027` → after: `L1047-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1047-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1047-L1048) · [Before (L1026-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1026-L1027)

```diff
-       const xs = (0, Ws.f)(sj, ds.getView()),
-         fs = (0, cs.d)(xs.endsAt);
+       const IF = (0, DF.g)(WF, cF.getView()),
+         KF = (0, LF.e)(IF.endsAt);
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1040-L1041` → after: `L1061-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1061-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1061-L1062) · [Before (L1040-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1040-L1041)

```diff
-       } = (0, bs.I)();
-       (0, Bs.useEffect)((() => (0, dj.c)()), []);
+       } = (0, eF.F)();
+       (0, sF.useEffect)((() => (0, Fc.d)()), []);
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1055` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1076) · [Before (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1055)

```diff
-         className: es()("FrontlineRoundEnd", `Result-${Ys}`),
+         className: pF()("FrontlineRoundEnd", `Result-${uF}`),
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1124-L1125` → after: `L1145-L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1145-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1145-L1146) · [Before (L1124-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1124-L1125)

```diff
-       } = (0, bs.I)(), [Bs, Gs, Ys, Xs, rs] = ds, [Es, qs] = fs(function(ss, ds) {
-         return 1 === ds && "damage" !== ss ? `frontlineRoundEnd:${ss}One` : `frontlineRoundEnd:${ss}`
+       } = (0, eF.F)(), [sF, AF, uF, iF, bF] = cF, [oF, rF] = KF(function(FF, cF) {
+         return 1 === cF && "damage" !== FF ? `frontlineRoundEnd:${FF}One` : `frontlineRoundEnd:${FF}`
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1131` → after: `L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1152) · [Before (L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1131)

```diff
-         className: es()("FrontlineMvpCard", `Place-${xs+1}`, `Team-${Gs}`),
+         className: pF()("FrontlineMvpCard", `Place-${IF+1}`, `Team-${AF}`),
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1133` → after: `L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1154) · [Before (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1133)

```diff
-           "--revealMs": `${fj[xs]}ms`
+           "--revealMs": `${Ic[IF]}ms`
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1169` → after: `L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1190) · [Before (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1169)

```diff
-         null === (ss = Ns) || void 0 === ss || ss.dW(!xs), null === (ds = Ks) || void 0 === ds || ds.dW(!fs)
+         null === (FF = GF) || void 0 === FF || FF.pR(!IF), null === (cF = kF) || void 0 === cF || cF.pR(!KF)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1173` → after: `L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1194) · [Before (L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1173)

```diff
-           qs = ss, Ns = new us(ss, Xs), Ks = new Ys.b(ss, Xs), ws = new ts(rs), Fs(), Ls = (0, Gs.P)((0, Bs.createElement)(Bs.Fragment, null, (0, Bs.createElement)(os, {
+           rF = FF, GF = new tF(FF, iF), kF = new uF.d(FF, iF), QF = new wF(bF), BF(), YF = (0, AF.Y)((0, sF.createElement)(sF.Fragment, null, (0, sF.createElement)(OF, {
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1188` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1209) · [Before (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1188)

```diff
-           null === (xs = Ns) || void 0 === xs || xs.frame(ss, ds.tanHalfFovY), null === (fs = Ks) || void 0 === fs || fs.frame(ds.cameraHeading), null === (Bs = ws) || void 0 === Bs || Bs.frame(ds, null !== (Gs = null === (Ys = qs) || void 0 === Ys ? void 0 : Ys.getPositionView(X … [truncated]
+           null === (IF = GF) || void 0 === IF || IF.frame(FF, cF.tanHalfFovY), null === (KF = kF) || void 0 === KF || KF.frame(cF.cameraHeading), null === (sF = QF) || void 0 === sF || sF.frame(cF, null !== (AF = null === (uF = rF) || void 0 === uF ? void 0 : uF.getPositionView(i … [truncated]
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1191` → after: `L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1212) · [Before (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1191)

```diff
-           "frontlineHud" === ss ? rs.ZE(ds) : "frontlineScoreboard" === ss ? rs.receiveScoreboard(ds) : "frontlineRoundEnd" === ss ? Es.ZE(ds) : "frontlinePrefs" === ss && (Vs = ds, Fs())
+           "frontlineHud" === FF ? bF.OG(cF) : "frontlineScoreboard" === FF ? bF.receiveScoreboard(cF) : "frontlineRoundEnd" === FF ? oF.OG(cF) : "frontlinePrefs" === FF && (zF = cF, BF())
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1196` → after: `L1217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1217) · [Before (L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1196)

```diff
-   42871: (ss, ds, xs) => {
+   42561: (FF, cF, IF) => {
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1200-L1201` → after: `L1221-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1221-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1221-L1222) · [Before (L1200-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1200-L1201)

```diff
-     var fs = xs(66),
-       Bs = xs(1518);
+     var KF = IF(83),
+       sF = IF(1490);
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1220` → after: `L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1241) · [Before (L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1220)

```diff
-   42866: (ss, ds, xs) => {
+   42553: (FF, cF, IF) => {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1222` → after: `L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1243) · [Before (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1222)

```diff
-       b: () => Xs
+       d: () => iF
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1224` → after: `L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1245) · [Before (L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1224)

```diff
-     var fs = xs(19);
+     var KF = IF(34);
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1239` → after: `L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1260) · [Before (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1239)

```diff
-         }, this.maxHealth = null, this.lJ = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = ss => {
+         }, this.maxHealth = null, this.uA = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = FF => {
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1241` → after: `L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1262) · [Before (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1241)

```diff
-           this.clearHits(), this.root = ss, this.lowLayer = null !== (ds = null === ss || void 0 === ss ? void 0 : ss.querySelector(".DamageFeedbackLow")) && void 0 !== ds ? ds : null, this.arcLayer = null !== (xs = null === ss || void 0 === ss ? void 0 : ss.querySelector(".Damag … [truncated]
+           this.clearHits(), this.root = FF, this.lowLayer = null !== (cF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".DamageFeedbackLow")) && void 0 !== cF ? cF : null, this.arcLayer = null !== (IF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".Damag … [truncated]
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1249` → after: `L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1270) · [Before (L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1249)

```diff
-             zJ: xs
+             sA: IF
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1275-L1276` → after: `L1296-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1296-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1296-L1297) · [Before (L1275-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1275-L1276)

```diff
-         if (this.readHealth = ss, this.readShield = ds, this.readMaxHealth = xs, null === ss || void 0 === ss || !xs) return this.lastHealthPool = null, this.maxHealth = null, this.lJ = 1, this.dead = !1, void this.drawLow();
-         const fs = ss + (null !== ds && void 0 !== ds ? ds : 0);
+         if (this.readHealth = FF, this.readShield = cF, this.readMaxHealth = IF, null === FF || void 0 === FF || !IF) return this.lastHealthPool = null, this.maxHealth = null, this.uA = 1, this.dead = !1, void this.drawLow();
+         const KF = FF + (null !== cF && void 0 !== cF ? cF : 0);
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1288` → after: `L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1309) · [Before (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1288)

```diff
-         this.dead = ss <= 0, this.dead && this.clearHits(), this.lastHealthPool = fs, this.maxHealth = xs, this.lJ = ss > 0 ? ss / xs : 1, this.drawLow()
+         this.dead = FF <= 0, this.dead && this.clearHits(), this.lastHealthPool = KF, this.maxHealth = IF, this.uA = FF > 0 ? FF / IF : 1, this.drawLow()
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1308-L1311` → after: `L1329-L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1329-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1329-L1332) · [Before (L1308-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1308-L1311)

```diff
-         const ss = Es((Gs - this.lJ) / .25),
-           ds = Es((Ys - this.lJ) / .15000000000000002),
-           xs = this.lJ < Gs;
-         this.lowLayer.classList.toggle("Active", xs), this.lowLayer.classList.toggle("Critical", this.lJ < Ys), this.lowLayer.style.opacity = String(xs ? .55 + .3 * ss + .15 * ds : 0)
+         const FF = oF((AF - this.uA) / .25),
+           cF = oF((uF - this.uA) / .15000000000000002),
+           IF = this.uA < AF;
+         this.lowLayer.classList.toggle("Active", IF), this.lowLayer.classList.toggle("Critical", this.uA < uF), this.lowLayer.style.opacity = String(IF ? .55 + .3 * FF + .15 * cF : 0)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1363` → after: `L1384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1384) · [Before (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1363)

```diff
-         (null === ss.drawnAngle || Math.abs(ds - ss.drawnAngle) > .005) && (ss.drawnAngle = ds, ss.element.style.rotate = `${ds}rad`)
+         (null === FF.drawnAngle || Math.abs(cF - FF.drawnAngle) > .005) && (FF.drawnAngle = cF, FF.element.style.rotate = `${cF}rad`)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1368` → after: `L1389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1389) · [Before (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1368)

```diff
-         let Gs = this.flashes.find((ds => null === ds.angle || null === ss ? ds.angle === ss : rs(ds.angle, ss) < .5));
+         let AF = this.flashes.find((cF => null === cF.angle || null === FF ? cF.angle === FF : bF(cF.angle, FF) < .5));
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1418` → after: `L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1439) · [Before (L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1418)

```diff
-         Gs.glow.classList.toggle("Everywhere", null === ss), Ls.setProperty("--glowX", `${Es}px`), Ls.setProperty("--glowY", `${Ns}px`), Ls.setProperty("--glowRx", `${Ks}px`), Ls.setProperty("--glowRy", `${ws}px`), Gs.element.style.transformOrigin = `${Es}px ${Ns}px`, null === (B … [truncated]
+         AF.glow.classList.toggle("Everywhere", null === FF), YF.setProperty("--glowX", `${oF}px`), YF.setProperty("--glowY", `${GF}px`), YF.setProperty("--glowRx", `${kF}px`), YF.setProperty("--glowRy", `${QF}px`), AF.element.style.transformOrigin = `${oF}px ${GF}px`, null === (s … [truncated]
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1470` → after: `L1491-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1491-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1491-L1529) · [Before (L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1470)

```diff
-   8192: (ss, ds, xs) => {
+   39656: (FF, cF, IF) => {
+     IF.d(cF, {
+       b: () => sF,
+       f: () => AF
+     });
+     var KF = IF(83);
+     class sF {
+       constructor() {
+         this.value = null, this.listeners = new Set
+       }
+       set(FF) {
+         if (FF !== this.value) {
+           this.value = FF;
+           for (const FF of this.listeners) FF()
+         }
+       }
+ ... (23 more added lines; see GitHub link above)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1487` → after: `L1546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1546) · [Before (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1487)

```diff
-   41767: (ss, ds, xs) => {
+   41517: (FF, cF, IF) => {
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1489-L1490` → after: `L1548-L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1548-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1548-L1549) · [Before (L1489-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1489-L1490)

```diff
-       c: () => Ys,
-       g: () => Gs
+       d: () => uF,
+       e: () => AF
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1510` → after: `L1569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1569) · [Before (L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1510)

```diff
-       fs.x === ds && fs.y === xs || (fs.x = ds, fs.y = xs, ss.style.translate = `${ds}vw ${xs}vh`)
+       KF.x === cF && KF.y === IF || (KF.x = cF, KF.y = IF, FF.style.translate = `${cF}vw ${IF}vh`)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1513` → after: `L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1572) · [Before (L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1513)

```diff
-   40224: (ss, ds, xs) => {
+   40040: (FF, cF, IF) => {
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1515` → after: `L1574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67R1574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-72eb48cf9a2e0196a89327103b09db7095eb3cf9237780991c8efaca6babdd67) · [After (L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1574) · [Before (L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1515)

```diff
-       e: () => fs
+       b: () => KF
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ccd97afffbd82b0248ddbcd0cf86d2135cedcf9be87e83f6bb735a74b499e08b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ccd97afffbd82b0248ddbcd0cf86d2135cedcf9be87e83f6bb735a74b499e08bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ccd97afffbd82b0248ddbcd0cf86d2135cedcf9be87e83f6bb735a74b499e08b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js#L4)

```diff
-   42882: (ss, ds, xs) => {
+   42572: (FF, cF, IF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ccd97afffbd82b0248ddbcd0cf86d2135cedcf9be87e83f6bb735a74b499e08bR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ccd97afffbd82b0248ddbcd0cf86d2135cedcf9be87e83f6bb735a74b499e08b) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js#L63)

```diff
-             "ballState" === ss ? (rs = null !== (xs = ds.eId) && void 0 !== xs ? xs : null, rs || Vs()) : "frozen" === ss ? Xs = ds.frozen : "pitchInfo" === ss && (Es = ds.goalZRed, qs = ds.goalZBlue, Ns = Math.abs(qs - Es) / 2)
+             "ballState" === FF ? (bF = null !== (IF = cF.eId) && void 0 !== IF ? IF : null, bF || zF()) : "frozen" === FF ? iF = cF.frozen : "pitchInfo" === FF && (oF = cF.goalZRed, rF = cF.goalZBlue, GF = Math.abs(rF - oF) / 2)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ccd97afffbd82b0248ddbcd0cf86d2135cedcf9be87e83f6bb735a74b499e08bR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ccd97afffbd82b0248ddbcd0cf86d2135cedcf9be87e83f6bb735a74b499e08b) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js#L65)

```diff
-           zE: ss => {
+           mG: FF => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4)

```diff
-   36659: (ss, ds, xs) => {
+   36439: (FF, cF, IF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13a) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8-L9)

```diff
-     var fs = xs(5946),
-       Bs = xs(5948);
+     var KF = IF(5867),
+       sF = IF(5869);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L20-L25` → after: `L20-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13a) · [After (L20-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L20-L121) · [Before (L20-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L20-L25)

```diff
-       return (0, Bs.c)(!0, xs, Gs, rs), (0, fs.d)(Xs, xs), xs || Ys ? ds : null
-     }
-   },
-   39838: (ss, ds, xs) => {
-     xs.d(ds, {
-       b: () => Ys,
+       return (0, sF.e)(!0, IF, AF, bF), (0, KF.d)(iF, IF), IF || uF ? cF : null
+     }
+   },
+   36654: (FF, cF, IF) => {
+     IF.d(cF, {
+       e: () => iF,
+       h: () => bF,
+       l: () => oF,
+       n: () => rF,
+       r: () => zF
+     });
+     var KF = IF(83),
+       sF = IF(4905),
+       AF = IF(3874),
+       uF = IF(34);
+     const iF = 8,
+ ... (86 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L29` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13aR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13a) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L126) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L29)

```diff
-     var fs = xs(66);
+     var KF = IF(83);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L40` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13aR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13a) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L137) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L40)

```diff
-       return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
+       return `${Math.floor(FF/60)}:${String(FF%60).padStart(2,"0")}`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L49` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13aR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13a) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L146) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L49)

```diff
-           xs((ds => (null === ds || void 0 === ds ? void 0 : ds.endsAt) === ss && ds.value === fs ? ds : {
+           IF((cF => (null === cF || void 0 === cF ? void 0 : cF.endsAt) === FF && cF.value === KF ? cF : {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L68-L70` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13aR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13a) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L165-L167) · [Before (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L68-L70)

```diff
-   39872: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => Bs
+   39727: (FF, cF, IF) => {
+     IF.d(cF, {
+       c: () => sF
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L97-L98` → after: `L194-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13aR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13a) · [After (L194-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L194-L196) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L97-L98)

```diff
-   41798: (ss, ds, xs) => {
-     xs.d(ds, {
+   41536: (FF, cF, IF) => {
+     IF.d(cF, {
+       c: () => bF,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L100-L105` → after: `L198-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13aR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13a) · [After (L198-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L198-L202) · [Before (L100-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L100-L105)

```diff
-       e: () => Ys,
-       h: () => Xs,
-       l: () => Es,
-       n: () => Ns,
-       o: () => Ks,
-       q: () => qs
+       g: () => iF,
+       j: () => oF,
+       k: () => GF,
+       m: () => kF,
+       n: () => rF
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L196-L207` → after: `L293-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13aR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13a) · [After (L293-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L293-L304) · [Before (L196-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L196-L207)

```diff
-   41754: (ss, ds, xs) => {
-     xs.d(ds, {
-       d: () => Ys,
-       h: () => Xs
-     });
-     var fs = xs(456),
-       Bs = xs(36692),
-       Gs = xs(5161);
- 
-     function Ys(ss) {
-       const ds = (0, Gs.b)(ss);
-       return (0, fs.vc)(ss, void 0 === ds ? void 0 : (0, Bs.displayNameOf)(ds))
+   41505: (FF, cF, IF) => {
+     IF.d(cF, {
+       b: () => uF,
+       e: () => iF
+     });
+     var KF = IF(450),
+       sF = IF(36473),
+       AF = IF(5076);
+ 
+     function uF(FF) {
+       const cF = (0, AF.e)(FF);
+       return (0, KF.jc)(FF, void 0 === cF ? void 0 : (0, sF.displayNameOf)(cF))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L214-L220` → after: `L311-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13aR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7e2a658cdb071fc04e443eb5865f2c7ebf2ef465287f9b0e69e846ff05efd13a) · [After (L311-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L311-L317) · [Before (L214-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L214-L220)

```diff
-   41760: (ss, ds, xs) => {
-     xs.d(ds, {
-       b: () => Gs,
-       d: () => Xs,
-       f: () => Ys
-     });
-     var fs = xs(1201);
+   41509: (FF, cF, IF) => {
+     IF.d(cF, {
+       e: () => AF,
+       f: () => iF,
+       i: () => uF
+     });
+     var KF = IF(1196);
```
