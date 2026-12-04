# Changed — Bundle Modifications Report (Part 031 / 175)

- **Updated at**: `2026-12-05T00:12 JST`
- **Part**: `31 / 175` (**404** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 030](part-030.md) · [Part 032 →](part-032.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/119.js` (0vgmun.d6cc5321 → d74n7s.47e0d8cb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/119.js` (3890 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d)

#### 2701. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23433` → after: `L23654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23654) · [Before (L23433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23433)

```diff
-             if ((0, wI.d)(QI) !== RI || null === eI) return;
+             if ((0, is.c)(Bs) !== ds || null === Ys) return;
```

#### 2702. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23436-L23437` → after: `L23657-L23658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23657-L23658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23657-L23658) · [Before (L23436-L23437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23436-L23437)

```diff
-             }), 2e3)), sI.MR = eI, II.bloxd.client.gameRecorder.recordLifeformHealth(QI, TI, eI), MR(sI)
-           })), sI.hideNametagSub = lI.m.subscribe("appManagerUpdated|areNametagsHidden", (II => {
+             }), 2e3)), xs.lJ = Ys, ss.bloxd.client.gameRecorder.recordLifeformHealth(Bs, Gs, Ys), rj(xs)
+           })), xs.hideNametagSub = qs.k.subscribe("appManagerUpdated|areNametagsHidden", (ss => {
```

#### 2703. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23442-L23445` → after: `L23663-L23666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23663-L23666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23663-L23666) · [Before (L23442-L23445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23442-L23445)

```diff
-             (null !== (II = sI.nameTagInfo) && void 0 !== II && null !== (RI = II.content) && void 0 !== RI && RI.some(cI.Jb) || null !== (WI = sI.nameTagInfo) && void 0 !== WI && null !== (QI = WI.subtitle) && void 0 !== QI && QI.some(cI.Jb)) && MR(sI)
-           })), sI._visibilityCombinator.setBooleanType("nametagEnabled", !ZI.b.get("areNametagsHidden"));
-           const WI = (0, CI.b)(II);
-           sI.MR = WI.getHealthFrac(RI);
+             (null !== (ss = xs.nameTagInfo) && void 0 !== ss && null !== (ds = ss.content) && void 0 !== ds && ds.some(Ks.Nb) || null !== (fs = xs.nameTagInfo) && void 0 !== fs && null !== (Bs = fs.subtitle) && void 0 !== Bs && Bs.some(Ks.Nb)) && rj(xs)
+           })), xs._visibilityCombinator.setBooleanType("nametagEnabled", !Ts.c.get("areNametagsHidden"));
+           const fs = (0, Zs.c)(ss);
+           xs.lJ = fs.getHealthFrac(ds);
```

#### 2704. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23455` → after: `L23676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23676) · [Before (L23455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23455)

```diff
-           II.pU in II.DX && RI in II.DX[II.pU] && ("nameTagInfo" in II.DX[II.pU][RI] && (sI.nameTagInfo = II.DX[II.pU][RI].nameTagInfo), "nameColour" in II.DX[II.pU][RI] && (sI.nameColour = II.DX[II.pU][RI].nameColour)), MR(sI)
+           ss.I5 in ss.sV && ds in ss.sV[ss.I5] && ("nameTagInfo" in ss.sV[ss.I5][ds] && (xs.nameTagInfo = ss.sV[ss.I5][ds].nameTagInfo), "nameColour" in ss.sV[ss.I5][ds] && (xs.nameColour = ss.sV[ss.I5][ds].nameColour)), rj(xs)
```

#### 2705. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23460` → after: `L23681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23681) · [Before (L23460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23460)

```diff
-             const II = OR(sI.pG);
+             const ss = Ej(xs.e_);
```

#### 2706. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23466` → after: `L23687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23687) · [Before (L23466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23466)

```diff
-             JR(sI.pG) && NI(sI) && MR(sI)
+             Lj(xs.e_) && Ms(xs) && rj(xs)
```

#### 2707. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23469` → after: `L23690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23690) · [Before (L23469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23469)

```diff
-         bK: function(II, RI) {
+         UH: function(ss, ds) {
```

#### 2708. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23472` → after: `L23693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23693) · [Before (L23472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23472)

```diff
-         lB: function(II, RI) {
+         rD: function(ss, ds) {
```

#### 2709. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23474` → after: `L23695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23695) · [Before (L23474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23474)

```diff
-           IR(RI), PI.delete(RI), oI.delete(RI.pG), lI.m.unsubscribe(RI.entityMeshScalingSub), lI.m.unsubscribe(RI.nameTagInfoSub), lI.m.unsubscribe(RI.priorityNametagSub), lI.m.unsubscribe(RI.rankUpdateSub), lI.m.unsubscribe(RI.hideNameSub), lI.m.unsubscribe(RI.nameChangedSub), l … [truncated]
+           dj(ds), Ds.delete(ds), hs.delete(ds.e_), qs.k.unsubscribe(ds.entityMeshScalingSub), qs.k.unsubscribe(ds.nameTagInfoSub), qs.k.unsubscribe(ds.priorityNametagSub), qs.k.unsubscribe(ds.rankUpdateSub), qs.k.unsubscribe(ds.hideNameSub), qs.k.unsubscribe(ds.nameChangedSub), q … [truncated]
```

#### 2710. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23481` → after: `L23702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23702) · [Before (L23481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23481)

```diff
-       VI = QI().create(),
+       as = Bs().create(),
```

#### 2711. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23486` → after: `L23707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23707) · [Before (L23486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23486)

```diff
-   42120: (II, RI, sI) => {
+   42210: (ss, ds, xs) => {
```

#### 2712. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23490-L23493` → after: `L23711-L23714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23711-L23714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23711-L23714) · [Before (L23490-L23493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23490-L23493)

```diff
-     var WI = sI(41081),
-       QI = sI(40678),
-       TI = sI(40521),
-       eI = sI(437),
+     var fs = xs(41142),
+       Bs = xs(40737),
+       Gs = xs(40546),
+       Ys = xs(467),
```

#### 2713. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23495-L23497` → after: `L23716-L23718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23716-L23718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23716-L23718) · [Before (L23495-L23497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23495-L23497)

```diff
-       MI = sI(40792),
-       OI = sI(40401);
-     const lI = sI(42125).c,
+       rs = xs(40847),
+       Es = xs(40422);
+     const qs = xs(42216).e,
```

#### 2714. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23502-L23503` → after: `L23723-L23724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23723-L23724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23723-L23724) · [Before (L23502-L23503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23502-L23503)

```diff
-       const RI = II.dA.rU(),
-         sI = (0, WI.m)(II.dA, "phBox", (0, QI.d)({
+       const ds = ss.CE.x_(),
+         xs = (0, fs.q)(ss.CE, "phBox", (0, Bs.b)({
```

#### 2715. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23510` → after: `L23731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23731) · [Before (L23510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23510)

```diff
-         Uq: RI,
+         Dw: ds,
```

#### 2716. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23518` → after: `L23739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23739) · [Before (L23518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23518)

```diff
-       }).mirror, sI.visibility = .5, sI.lH(!1);
+       }).mirror, xs.visibility = .5, xs.dW(!1);
```

#### 2717. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23528` → after: `L23749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23749) · [Before (L23528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23528)

```diff
-         WK: function(RI, WI) {
+         pH: function(ds, fs) {
```

#### 2718. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23530` → after: `L23751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23751) · [Before (L23530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23530)

```diff
-           WI.instance = sI.createInstance(`mesh overlay ${RI}`), II.dA.aq(WI.instance, !1, null), WI.lastFlash = Date.now(), null === (QI = II.zK.iQI(RI)) || void 0 === QI || QI.meshEnabledCombinator.forceUpdate()
+           fs.instance = xs.createInstance(`mesh overlay ${ds}`), ss.CE.xL(fs.instance, !1, null), fs.lastFlash = Date.now(), null === (Bs = ss.uH.sBs(ds)) || void 0 === Bs || Bs.meshEnabledCombinator.forceUpdate()
```

#### 2719. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23532` → after: `L23753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23753) · [Before (L23532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23532)

```diff
-         lB: function(II, RI) {
+         rD: function(ss, ds) {
```

#### 2720. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23535` → after: `L23756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23756) · [Before (L23535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23535)

```diff
-         bK: function(RI, sI) {
+         UH: function(ds, xs) {
```

#### 2721. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23538-L23539` → after: `L23759-L23760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23759-L23760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23759-L23760) · [Before (L23538-L23539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23538-L23539)

```diff
-             const RI = (0, MI.getCaughtUpMeshRotation)(II, eI.pG).renderRotation,
-               sI = II.zK.bII(eI.pG).BII;
+             const ds = (0, rs.getCaughtUpMeshRotation)(ss, Ys.e_).renderRotation,
+               xs = ss.uH.gjs(Ys.e_).Pjs;
```

#### 2722. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23541` → after: `L23762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23762) · [Before (L23541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23541)

```diff
-             if (gI().set(JI, sI[0], sI[1] + lI.playerHitboxHeights.head / 2, sI[2] + .1), gI().QX(JI, JI, sI, RI[2]), gI().sX(JI, JI, sI, RI[0]), gI().WX(JI, JI, sI, RI[1]), (0, TI.n)(eI.instance, JI[0], JI[1], JI[2]), eI.instance.rotation.set(RI[0], RI[1], RI[2]), WI > eI.lastFl … [truncated]
+             if (Xs().set(Ls, xs[0], xs[1] + qs.playerHitboxHeights.head / 2, xs[2] + .1), Xs().KL(Ls, Ls, xs, ds[2]), Xs().qL(Ls, Ls, xs, ds[0]), Xs().NL(Ls, Ls, xs, ds[1]), (0, Gs.s)(Ys.instance, Ls[0], Ls[1], Ls[2]), Ys.instance.rotation.set(ds[0], ds[1], ds[2]), fs > Ys.lastFl … [truncated]
```

#### 2723. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23548` → after: `L23769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23769) · [Before (L23548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23548)

```diff
-   42133: (II, RI, sI) => {
+   42219: (ss, ds, xs) => {
```

#### 2724. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23552-L23553` → after: `L23773-L23774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23773-L23774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23773-L23774) · [Before (L23552-L23553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23552-L23553)

```diff
-     var WI = sI(786),
-       QI = sI(40521);
+     var fs = xs(1026),
+       Bs = xs(40546);
```

#### 2725. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23564` → after: `L23785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23785) · [Before (L23564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23564)

```diff
-           ee: null,
+           wd: null,
```

#### 2726. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23568` → after: `L23789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23789) · [Before (L23568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23568)

```diff
-         WK: function(II, RI) {
+         pH: function(ss, ds) {
```

#### 2727. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23571` → after: `L23792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23792) · [Before (L23571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23571)

```diff
-         lB: function(II, RI) {
+         rD: function(ss, ds) {
```

#### 2728. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23574` → after: `L23795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23795) · [Before (L23574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23574)

```diff
-         bK: function(RI, sI) {
+         UH: function(ds, xs) {
```

#### 2729. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23580` → after: `L23801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23801) · [Before (L23580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23580)

```diff
-             const RI = null === WI.ee ? 0 : lI(II, II.zK.bII(WI.pG).bTI, WI.ee);
+             const ds = null === fs.wd ? 0 : qs(ss, ss.uH.gjs(fs.e_).CBs, fs.wd);
```

#### 2730. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23582` → after: `L23803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23803) · [Before (L23582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23582)

```diff
-               for (let sI = 0; sI < TI; sI++) WI.meshes.push(cI(II, WI.pG));
+               for (let xs = 0; xs < Gs; xs++) fs.meshes.push(Ks(ss, fs.e_));
```

#### 2731. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23585` → after: `L23806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23806) · [Before (L23585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23585)

```diff
-               QI && zI(II, WI, sI, eI[sI], WI.ee, gI[sI]), WI._shown[sI] !== QI && (WI._shown[sI] = QI, WI.meshes[sI].lH(QI))
+               Bs && ws(ss, fs, xs, Ys[xs], fs.wd, Xs[xs]), fs._shown[xs] !== Bs && (fs._shown[xs] = Bs, fs.meshes[xs].dW(Bs))
```

#### 2732. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23598` → after: `L23819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23819) · [Before (L23598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23598)

```diff
-       const WI = II.uc;
+       const fs = ss.fN;
```

#### 2733. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23603` → after: `L23824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23824) · [Before (L23603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23603)

```diff
-         AI(TI, RI, WI, MI, OI) || II.FA.sII(MI, sI, OI) || (eI[QI] = MI, gI[QI] = OI, QI++)
+         Ns(Gs, ds, fs, rs, Es) || ss.mE.Bjs(rs, xs, Es) || (Ys[Bs] = rs, Xs[Bs] = Es, Bs++)
```

#### 2734. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23615-L23616` → after: `L23836-L23837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23836-L23837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23836-L23837) · [Before (L23615-L23616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23615-L23616)

```diff
-       const sI = II.dA.xTI.createInstance(`floatingMesh_${RI}_${(0,WI.h)()}`);
-       return II.dA.aq(sI), sI.lH(!1), sI
+       const xs = ss.CE.ABs.createInstance(`floatingMesh_${ds}_${(0,fs.f)()}`);
+       return ss.CE.xL(xs), xs.dW(!1), xs
```

#### 2735. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23620` → after: `L23841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23841) · [Before (L23620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23620)

```diff
-       const gI = II.uc,
+       const Xs = ss.fN,
```

#### 2736. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23625` → after: `L23846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23846) · [Before (L23625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23625)

```diff
-       AI[3 * sI] === MI && AI[3 * sI + 1] === OI && AI[3 * sI + 2] === lI || (AI[3 * sI] = MI, AI[3 * sI + 1] = OI, AI[3 * sI + 2] = lI, (0, QI.n)(RI.meshes[sI], MI, OI, lI))
+       Ns[3 * xs] === rs && Ns[3 * xs + 1] === Es && Ns[3 * xs + 2] === qs || (Ns[3 * xs] = rs, Ns[3 * xs + 1] = Es, Ns[3 * xs + 2] = qs, (0, Bs.s)(ds.meshes[xs], rs, Es, qs))
```

#### 2737. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23628` → after: `L23849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23849) · [Before (L23628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23628)

```diff
-   42136: (II, RI, sI) => {
+   42228: (ss, ds, xs) => {
```

#### 2738. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23632-L23635` → after: `L23853-L23856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23853-L23856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23853-L23856) · [Before (L23632-L23635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23632-L23635)

```diff
-     var WI = sI(2473),
-       QI = sI(2835),
-       TI = sI(40775),
-       eI = sI(39836);
+     var fs = xs(2396),
+       Bs = xs(2793),
+       Gs = xs(40828),
+       Ys = xs(39868);
```

#### 2739. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23654` → after: `L23875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23875) · [Before (L23654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23654)

```diff
-         WK: function(RI, sI) {
+         pH: function(ds, xs) {
```

#### 2740. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23657-L23658` → after: `L23878-L23879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23878-L23879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23878-L23879) · [Before (L23657-L23658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23657-L23658)

```diff
-               if (II.vx.forcedCameraDirectionTransitionMs <= 0 || null === RI) {
-                 if (null === RI) II.camera.LII = null, II.camera.CII = null;
+               if (ss.oR.forcedCameraDirectionTransitionMs <= 0 || null === ds) {
+                 if (null === ds) ss.camera.zjs = null, ss.camera.ajs = null;
```

#### 2741. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23661-L23664` → after: `L23882-L23885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23882-L23885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23882-L23885) · [Before (L23661-L23664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23661-L23664)

```diff
-                     OA: sI,
-                     NQI: WI
-                   } = (0, TI.c)(RI);
-                   II.camera.LII = WI, II.camera.CII = sI
+                     LE: xs,
+                     EBs: fs
+                   } = (0, Gs.e)(ds);
+                   ss.camera.zjs = fs, ss.camera.ajs = xs
```

#### 2742. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23674-L23676` → after: `L23895-L23897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23895-L23897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23895-L23897) · [Before (L23674-L23676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23674-L23676)

```diff
-                 OA: QI,
-                 NQI: eI
-               } = (0, TI.c)(RI);
+                 LE: Bs,
+                 EBs: Ys
+               } = (0, Gs.e)(ds);
```

#### 2743. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23682` → after: `L23903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23903) · [Before (L23682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23682)

```diff
-               sI.directionTransitionStart = gI, sI.directionTransitionEnd = gI + II.vx.forcedCameraDirectionTransitionMs, II.camera.LII = WI.pitch, II.camera.CII = WI.heading
+               xs.directionTransitionStart = Xs, xs.directionTransitionEnd = Xs + ss.oR.forcedCameraDirectionTransitionMs, ss.camera.zjs = fs.pitch, ss.camera.ajs = fs.heading
```

#### 2744. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23686-L23687` → after: `L23907-L23908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23907-L23908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23907-L23908) · [Before (L23686-L23687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23686-L23687)

```diff
-               if (II.vx.cameraRollTransitionMs <= 0) return II.camera.XA = RI, sI.rollTransitionFrom = null, sI.rollTransitionTo = null, sI.rollTransitionStart = null, void(sI.rollTransitionEnd = null);
-               sI.rollTransitionFrom = II.camera.XA, sI.rollTransitionTo = RI;
+               if (ss.oR.cameraRollTransitionMs <= 0) return ss.camera.gE = ds, xs.rollTransitionFrom = null, xs.rollTransitionTo = null, xs.rollTransitionStart = null, void(xs.rollTransitionEnd = null);
+               xs.rollTransitionFrom = ss.camera.gE, xs.rollTransitionTo = ds;
```

#### 2745. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23689` → after: `L23910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23910) · [Before (L23689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23689)

```diff
-               sI.rollTransitionStart = WI, sI.rollTransitionEnd = WI + II.vx.cameraRollTransitionMs
+               xs.rollTransitionStart = fs, xs.rollTransitionEnd = fs + ss.oR.cameraRollTransitionMs
```

#### 2746. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23720-L23721` → after: `L23941-L23942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23941-L23942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23941-L23942) · [Before (L23720-L23721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23720-L23721)

```diff
-           }, OI(II.vx.cameraRotationOffset), lI(II.vx.cameraPositionOffset), (0, QI.onGameReset)((() => {
-             II.camera.LII = null, II.camera.CII = null, II.camera.XA = 0, OI(gI), lI(MI), sI.directionTransitionFrom = null, sI.directionTransitionTo = null, sI.directionTransitionStart = null, sI.directionTransitionEnd = null, sI.rollTransitionFrom = null, sI.rollTransitionTo =  … [truncated]
+           }, Es(ss.oR.cameraRotationOffset), qs(ss.oR.cameraPositionOffset), (0, Bs.onGameReset)((() => {
+             ss.camera.zjs = null, ss.camera.ajs = null, ss.camera.gE = 0, Es(Xs), qs(rs), xs.directionTransitionFrom = null, xs.directionTransitionTo = null, xs.directionTransitionStart = null, xs.directionTransitionEnd = null, xs.rollTransitionFrom = null, xs.rollTransitionTo =  … [truncated]
```

#### 2747. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23724` → after: `L23945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23945) · [Before (L23724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23724)

```diff
-         lB: function(II, RI) {
+         rD: function(ss, ds) {
```

#### 2748. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23727` → after: `L23948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23948) · [Before (L23727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23727)

```diff
-         bK: function(RI, sI) {
+         UH: function(ds, xs) {
```

#### 2749. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23735-L23736` → after: `L23956-L23957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23956-L23957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23956-L23957) · [Before (L23735-L23736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23735-L23736)

```diff
-               gI = (0, eI.n)(TI);
-             TI >= 1 ? (II.camera.LII = sI.pitch, II.camera.CII = lI(sI.heading), WI.directionTransitionFrom = null, WI.directionTransitionTo = null, WI.directionTransitionStart = null, WI.directionTransitionEnd = null) : (II.camera.LII = RI.pitch + (sI.pitch - RI.pitch) * gI, II. … [truncated]
+               Xs = (0, Ys.k)(Gs);
+             Gs >= 1 ? (ss.camera.zjs = xs.pitch, ss.camera.ajs = qs(xs.heading), fs.directionTransitionFrom = null, fs.directionTransitionTo = null, fs.directionTransitionStart = null, fs.directionTransitionEnd = null) : (ss.camera.zjs = ds.pitch + (xs.pitch - ds.pitch) * Xs, ss. … [truncated]
```

#### 2750. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23740-L23741` → after: `L23961-L23962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23961-L23962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23961-L23962) · [Before (L23740-L23741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23740-L23741)

```diff
-               sI = (0, eI.n)(RI);
-             RI >= 1 ? (II.camera.XA = WI.rollTransitionTo, WI.rollTransitionFrom = null, WI.rollTransitionTo = null, WI.rollTransitionStart = null, WI.rollTransitionEnd = null) : II.camera.XA = WI.rollTransitionFrom + (WI.rollTransitionTo - WI.rollTransitionFrom) * sI
+               xs = (0, Ys.k)(ds);
+             ds >= 1 ? (ss.camera.gE = fs.rollTransitionTo, fs.rollTransitionFrom = null, fs.rollTransitionTo = null, fs.rollTransitionStart = null, fs.rollTransitionEnd = null) : ss.camera.gE = fs.rollTransitionFrom + (fs.rollTransitionTo - fs.rollTransitionFrom) * xs
```

#### 2751. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23756` → after: `L23977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23977) · [Before (L23756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23756)

```diff
-       return QI > Math.PI ? QI -= sI : QI < -Math.PI && (QI += sI), II + QI
+       return Bs > Math.PI ? Bs -= xs : Bs < -Math.PI && (Bs += xs), ss + Bs
```

#### 2752. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23763` → after: `L23984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23984) · [Before (L23763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23763)

```diff
-       }(II) ? II : sI;
+       }(ss) ? ss : xs;
```

#### 2753. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23767` → after: `L23988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23988) · [Before (L23767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23767)

```diff
-   41989: (II, RI, sI) => {
+   42098: (ss, ds, xs) => {
```

#### 2754. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23773-L23774` → after: `L23994-L23995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23994-L23995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23994-L23995) · [Before (L23773-L23774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23773-L23774)

```diff
-     var WI = sI(40235),
-       QI = sI(41249);
+     var fs = xs(40264),
+       Bs = xs(41315);
```

#### 2755. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23777` → after: `L23998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L23998) · [Before (L23777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23777)

```diff
-         this.sG = null, this.STI = null, this.heldItemPositionParams = {}, this.maxWalkingAngleOverride = null, this._walkingAngleLastTick = 0, this._posePaused = !1, this.pG = void 0
+         this.Y_ = null, this.zBs = null, this.heldItemPositionParams = {}, this.maxWalkingAngleOverride = null, this._walkingAngleLastTick = 0, this._posePaused = !1, this.e_ = void 0
```

#### 2756. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23786-L23787` → after: `L24007-L24008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24007-L24008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24007-L24008) · [Before (L23786-L23787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23786-L23787)

```diff
-         bK: function(RI, sI) {
-           for (const QI of sI) QI.STI.HTI && ((0, WI.pausesOutOfView)(II, QI.pG, QI.sG) ? QI._posePaused = !0 : MI(II, QI))
+         UH: function(ds, xs) {
+           for (const Bs of xs) Bs.zBs.aBs && ((0, fs.pausesOutOfView)(ss, Bs.e_, Bs.Y_) ? Bs._posePaused = !0 : rs(ss, Bs))
```

#### 2757. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23793` → after: `L24014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24014) · [Before (L23793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23793)

```diff
-       const sI = II.zK.tQI(RI);
+       const xs = ss.uH.JBs(ds);
```

#### 2758. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23799` → after: `L24020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24020) · [Before (L23799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23799)

```diff
-       const sI = RI.pG;
+       const xs = ds.e_;
```

#### 2759. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23803` → after: `L24024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24024) · [Before (L23803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23803)

```diff
-       } = II.zK.getState(sI, "updateWalkingState");
+       } = ss.uH.getState(xs, "updateWalkingState");
```

#### 2760. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23806` → after: `L24027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24027) · [Before (L23806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23806)

```diff
-       const TI = II.zK.getState(sI, "animator");
+       const Gs = ss.uH.getState(xs, "animator");
```

#### 2761. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23810` → after: `L24031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24031) · [Before (L23810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23810)

```diff
-   42145: (II, RI, sI) => {
+   42232: (ss, ds, xs) => {
```

#### 2762. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23814-L23818` → after: `L24035-L24039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24035-L24039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24035-L24039) · [Before (L23814-L23818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23814-L23818)

```diff
-     var WI = sI(39504),
-       QI = sI(35),
-       TI = sI(41332),
-       eI = sI(40321),
-       gI = sI(41278);
+     var fs = xs(39551),
+       Bs = xs(19),
+       Gs = xs(41401),
+       Ys = xs(40354),
+       Xs = xs(41340);
```

#### 2763. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23834` → after: `L24055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24055) · [Before (L23834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23834)

```diff
-         WK: function(RI, sI) {
+         pH: function(ds, xs) {
```

#### 2764. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23836-L23838` → after: `L24057-L24059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24057-L24059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24057-L24059) · [Before (L23836-L23838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23836-L23838)

```diff
-           sI.isAlive = (0, gI.d)("_isAlive", null === (OI = II.DX[II.pU]) || void 0 === OI || null === (lI = OI[sI.pG]) || void 0 === lI ? void 0 : lI._isAlive), sI._isAliveSub = QI.m.subscribe(`otherEntitySettingsClientifiedEId|${sI.pG}|_isAlive`, (II => {
-             sI.isAlive = (0, gI.d)("_isAlive", II), (0, TI.updateLocalPlayerHeldItem)()
-           })), sI.addedTime = Date.now(), sI._hasPriorityNametagSub = QI.m.subscribe(`otherEntitySettingsClientifiedEId|${sI.pG}|hasPriorityNametag`, (II => {
+           xs.isAlive = (0, Xs.e)("_isAlive", null === (Es = ss.sV[ss.I5]) || void 0 === Es || null === (qs = Es[xs.e_]) || void 0 === qs ? void 0 : qs._isAlive), xs._isAliveSub = Bs.k.subscribe(`otherEntitySettingsClientifiedEId|${xs.e_}|_isAlive`, (ss => {
+             xs.isAlive = (0, Xs.e)("_isAlive", ss), (0, Gs.updateLocalPlayerHeldItem)()
+           })), xs.addedTime = Date.now(), xs._hasPriorityNametagSub = Bs.k.subscribe(`otherEntitySettingsClientifiedEId|${xs.e_}|hasPriorityNametag`, (ss => {
```

#### 2765. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23842` → after: `L24063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24063) · [Before (L23842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23842)

```diff
-             zK: AI
+             uH: Ns
```

#### 2766. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23844` → after: `L24065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24065) · [Before (L23844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23844)

```diff
-           sI.meshEnabledCombinator = new WI.b(((WI, TI) => {
+           xs.meshEnabledCombinator = new fs.e(((fs, Gs) => {
```

#### 2767. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23846` → after: `L24067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24067) · [Before (L23846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23846)

```diff
-             (0, eI.r)(II, RI, WI);
+             (0, Ys.q)(ss, ds, fs);
```

#### 2768. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23848` → after: `L24069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24069) · [Before (L23848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23848)

```diff
-               lI = AI.DQI(RI),
+               qs = Ns.xBs(ds),
```

#### 2769. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23854` → after: `L24075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24075) · [Before (L23854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23854)

```diff
-               if (null !== (JI = null === (qI = II.DX[II.pU][sI.pG]) || void 0 === qI ? void 0 : qI.hasPriorityNametag) && void 0 !== JI && JI)
+               if (null !== (Ls = null === (Vs = ss.sV[ss.I5][xs.e_]) || void 0 === Vs ? void 0 : Vs.hasPriorityNametag) && void 0 !== Ls && Ls)
```

#### 2770. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23857` → after: `L24078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24078) · [Before (L23857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23857)

```diff
-               (zI || sI.drawnHidden) && (RI = !1), (0, eI.r)(II, cI, RI)
+               (ws || xs.drawnHidden) && (ds = !1), (0, Ys.q)(ss, Ks, ds)
```

#### 2771. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23861-L23863` → after: `L24082-L24084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24082-L24084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24082-L24084) · [Before (L23861-L23863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23861-L23863)

```diff
-             XI && (XI.forceSetEnabled = !!OI && null, XI.instance.lH(null !== (wI = XI.forceSetEnabled) && void 0 !== wI ? wI : XI.isEnabled));
-             sI.pG !== II.pU && (WI ? AI.LWI(RI, "collideTerrain") || AI.vG(RI, "collideTerrain") : AI.LWI(RI, "collideTerrain") && AI.rG(RI, "collideTerrain")), RI === II.pU && QI.m.QA("clientPlayerModelVisible", OI)
-           })), AI.getState(RI, AI.names.LA).enabledCombinator = new WI.b
+             Fs && (Fs.forceSetEnabled = !!Es && null, Fs.instance.dW(null !== (is = Fs.forceSetEnabled) && void 0 !== is ? is : Fs.isEnabled));
+             xs.e_ !== ss.I5 && (fs ? Ns.tfs(ds, "collideTerrain") || Ns.R_(ds, "collideTerrain") : Ns.tfs(ds, "collideTerrain") && Ns.S_(ds, "collideTerrain")), ds === ss.I5 && Bs.k.EE("clientPlayerModelVisible", Es)
+           })), Ns.getState(ds, Ns.names.lE).enabledCombinator = new fs.e
```

#### 2772. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23865-L23866` → after: `L24086-L24087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24086-L24087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24086-L24087) · [Before (L23865-L23866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23865-L23866)

```diff
-         lB: function(II, RI) {
-           QI.m.unsubscribe(RI._isAliveSub), QI.m.unsubscribe(RI._hasPriorityNametagSub)
+         rD: function(ss, ds) {
+           Bs.k.unsubscribe(ds._isAliveSub), Bs.k.unsubscribe(ds._hasPriorityNametagSub)
```

#### 2773. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23871` → after: `L24092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24092) · [Before (L23871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23871)

```diff
-   42148: (II, RI, sI) => {
+   42237: (ss, ds, xs) => {
```

#### 2774. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23875-L23876` → after: `L24096-L24097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24096-L24097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24096-L24097) · [Before (L23875-L23876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23875-L23876)

```diff
-     var WI = sI(40970),
-       QI = sI(41209);
+     var fs = xs(41045),
+       Bs = xs(41282);
```

#### 2775. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23889` → after: `L24110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24110) · [Before (L23889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23889)

```diff
-           QI.d.dropExpired(Date.now())
+           Bs.c.dropExpired(Date.now())
```

#### 2776. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23891` → after: `L24112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24112) · [Before (L23891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23891)

```diff
-         bK: function(RI, sI) {
+         UH: function(ds, xs) {
```

#### 2777. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23894` → after: `L24115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24115) · [Before (L23894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23894)

```diff
-             const RI = II.zK.MQI(TI.pG);
+             const ds = ss.uH.RJs(Gs.e_);
```

#### 2778. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23896-L23897` → after: `L24117-L24118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24117-L24118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24117-L24118) · [Before (L23896-L23897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23896-L23897)

```diff
-             const sI = (0, WI.h)(TI.startedAtMs, TI.endsAtMs, QI);
-             RI.mesh.KA.set(sI, sI, sI), RI.offset[1] = TI.centreOffsetY + TI.halfHeight * (sI - WI.o)
+             const xs = (0, fs.i)(Gs.startedAtMs, Gs.endsAtMs, Bs);
+             ds.mesh.yE.set(xs, xs, xs), ds.offset[1] = Gs.centreOffsetY + Gs.halfHeight * (xs - fs.o)
```

#### 2779. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23903` → after: `L24124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24124) · [Before (L23903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23903)

```diff
-   42152: (II, RI, sI) => {
+   42243: (ss, ds, xs) => {
```

#### 2780. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23908-L23909` → after: `L24129-L24130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24129-L24130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24129-L24130) · [Before (L23908-L23909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23908-L23909)

```diff
-     var WI = sI(237),
-       QI = sI(437),
+     var fs = xs(856),
+       Bs = xs(467),
```

#### 2781. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23911-L23913` → after: `L24132-L24134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24132-L24134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24132-L24134) · [Before (L23911-L23913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23911-L23913)

```diff
-       eI = sI(39504),
-       gI = sI(2854),
-       MI = sI(40226);
+       Ys = xs(39551),
+       Xs = xs(2807),
+       rs = xs(40248);
```

#### 2782. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23917` → after: `L24138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24138) · [Before (L23917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23917)

```diff
-       cI = WI.i.kA,
+       Ks = fs.e.SE,
```

#### 2783. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23933` → after: `L24154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24154) · [Before (L23933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23933)

```diff
-       let xI = new Float64Array(2 * WI.i.maxNumVisibleEntitiesOfSingleType);
+       let gs = new Float64Array(2 * fs.e.maxNumVisibleEntitiesOfSingleType);
```

#### 2784. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23940` → after: `L24161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24161) · [Before (L23940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23940)

```diff
-         const WI = `${II}|${RI}|${sI}`,
+         const fs = `${ss}|${ds}|${xs}`,
```

#### 2785. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23958` → after: `L24179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24179) · [Before (L23958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23958)

```diff
-           vl: null,
+           Rr: null,
```

#### 2786. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23968-L23971` → after: `L24189-L24192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24189-L24192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24189-L24192) · [Before (L23968-L23971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23968-L23971)

```diff
-         WK: function(sI, WI) {
-           if (!WI.addMeshComponent || !WI.removeMeshComponent) throw new Error(`Added hidingMeshManager without addMeshComponent or removeMeshComponent ${WI.addMeshComponent} ${WI.removeMeshComponent}`);
-           if (WI._lastPos = TI().create(), TI().copy(WI._lastPos, II.zK.Fk(sI)), null !== WI.movingHideDist && QI.add(WI), 0 === RI.size && (TI().set(HI, 1 / 0, 1 / 0, 1 / 0), TI().copy(SI, HI)), ZI(WI), nI(WI, WI._competesForCap), WI.immediatelyUpdate) {
-             dI(WI, II.zK.Fk(II.pU))
+         pH: function(xs, fs) {
+           if (!fs.addMeshComponent || !fs.removeMeshComponent) throw new Error(`Added hidingMeshManager without addMeshComponent or removeMeshComponent ${fs.addMeshComponent} ${fs.removeMeshComponent}`);
+           if (fs._lastPos = Gs().create(), Gs().copy(fs._lastPos, ss.uH.JR(xs)), null !== fs.movingHideDist && Bs.add(fs), 0 === ds.size && (Gs().set(Rs, 1 / 0, 1 / 0, 1 / 0), Gs().copy(es, Rs)), Ts(fs), Us(fs, fs._competesForCap), fs.immediatelyUpdate) {
+             Hs(fs, ss.uH.JR(ss.I5))
```

#### 2787. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23974` → after: `L24195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24195) · [Before (L23974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23974)

```diff
-         lB: function(II, RI) {
+         rD: function(ss, ds) {
```

#### 2788. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23978` → after: `L24199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24199) · [Before (L23978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23978)

```diff
-           const MI = II.camera.Fk(),
+           const rs = ss.camera.JR(),
```

#### 2789. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23991` → after: `L24212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24212) · [Before (L23991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23991)

```diff
-                 if (QI.size < WI.i.maxNumVisibleEntitiesOfSingleType) {
+                 if (Bs.size < fs.e.maxNumVisibleEntitiesOfSingleType) {
```

#### 2790. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23997-L23998` → after: `L24218-L24219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24218-L24219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24218-L24219) · [Before (L23997-L23998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L23997-L23998)

```diff
-                 for (const sI of QI) xI[eI++] = TI().sqrDist(RI, II.zK.Fk(sI.pG));
-                 bI.set(sI, XI(xI, eI, WI.i.maxNumVisibleEntitiesOfSingleType - 1))
+                 for (const xs of Bs) gs[Ys++] = Gs().sqrDist(ds, ss.uH.JR(xs.e_));
+                 us.set(xs, Fs(gs, Ys, fs.e.maxNumVisibleEntitiesOfSingleType - 1))
```

#### 2791. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24002` → after: `L24223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24223) · [Before (L24002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24002)

```diff
-             const sI = II.zK.Fk(RI.pG);
+             const xs = ss.uH.JR(ds.e_);
```

#### 2792. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24007` → after: `L24228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24228) · [Before (L24007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24007)

```diff
-           if (!KI) II: for (const II of sI)
+           if (!Ws) ss: for (const ss of xs)
```

#### 2793. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24021-L24022` → after: `L24242-L24243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24242-L24243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24242-L24243) · [Before (L24021-L24022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24021-L24022)

```diff
-           zK: QI
-         } = II, lI = RI.pG, AI = QI.Fk(lI);
+           uH: Bs
+         } = ss, qs = ds.e_, Ns = Bs.JR(qs);
```

#### 2794. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24030` → after: `L24251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24251) · [Before (L24030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24030)

```diff
-           JI = Math.max(cI, null !== (WI = RI.movingHideDist) && void 0 !== WI ? WI : 0),
+           Ls = Math.max(Ks, null !== (fs = ds.movingHideDist) && void 0 !== fs ? fs : 0),
```

#### 2795. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24032` → after: `L24253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24253) · [Before (L24032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24032)

```diff
-           XI = qI && (RI.displayOutsideLoadedChunk || (0, gI.d)().QII(Math.floor(AI[0]), Math.floor(AI[1]), Math.floor(AI[2])));
+           Fs = Vs && (ds.displayOutsideLoadedChunk || (0, Xs.d)().Yjs(Math.floor(Ns[0]), Math.floor(Ns[1]), Math.floor(Ns[2])));
```

#### 2796. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24034` → after: `L24255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24255) · [Before (L24034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24034)

```diff
-         const wI = bI.get(RI.vl),
+         const is = us.get(ds.Rr),
```

#### 2797. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24036` → after: `L24257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24257) · [Before (L24036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24036)

```diff
-         RI.isMeshShown !== EI && (EI ? (QI.MQI(lI) || (RI.addMeshComponent(), (0, MI.f)(II, lI)), RI.addShadow && !QI.getState(lI, QI.names.LA) && (QI.vG(lI, QI.names.LA, {
+         ds.isMeshShown !== Os && (Os ? (Bs.RJs(qs) || (ds.addMeshComponent(), (0, rs.h)(ss, qs)), ds.addShadow && !Bs.getState(qs, Bs.names.lE) && (Bs.R_(qs, Bs.names.lE, {
```

#### 2798. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24038` → after: `L24259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24259) · [Before (L24038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24038)

```diff
-         }), QI.getState(lI, QI.names.LA).enabledCombinator = new eI.b)) : (RI.removeMeshComponent(), RI.addShadow && QI.getState(lI, QI.names.LA) && QI.rG(lI, QI.names.LA)), RI.isMeshShown = EI)
+         }), Bs.getState(qs, Bs.names.lE).enabledCombinator = new Ys.e)) : (ds.removeMeshComponent(), ds.addShadow && Bs.getState(qs, Bs.names.lE) && Bs.S_(qs, Bs.names.lE)), ds.isMeshShown = Os)
```

#### 2799. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24056-L24058` → after: `L24277-L24279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24277-L24279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24277-L24279) · [Before (L24056-L24058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24056-L24058)

```diff
-         if (II._competesForCap = RI, !II.vl) return;
-         let sI = kI.get(II.vl);
-         RI ? (sI || (sI = new Set, kI.set(II.vl, sI)), sI.add(II)) : sI && (sI.delete(II), 0 === sI.size && (kI.delete(II.vl), bI.delete(II.vl)))
+         if (ss._competesForCap = ds, !ss.Rr) return;
+         let xs = ps.get(ss.Rr);
+         ds ? (xs || (xs = new Set, ps.set(ss.Rr, xs)), xs.add(ss)) : xs && (xs.delete(ss), 0 === xs.size && (ps.delete(ss.Rr), us.delete(ss.Rr)))
```

#### 2800. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24062` → after: `L24283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24283) · [Before (L24062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24062)

```diff
-         let WI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II.zK.Fk(sI.pG);
+         let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.uH.JR(xs.e_);
```

#### 2801. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24069` → after: `L24290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24290) · [Before (L24069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24069)

```diff
-         const MI = `${QI}|${TI}|${eI}`,
+         const rs = `${Bs}|${Gs}|${Ys}`,
```

#### 2802. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24134` → after: `L24355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24355) · [Before (L24134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24134)

```diff
-       return Math.max(II.hideDist, null !== (RI = II.movingHideDist) && void 0 !== RI ? RI : 0)
+       return Math.max(ss.hideDist, null !== (ds = ss.movingHideDist) && void 0 !== ds ? ds : 0)
```

#### 2803. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24140` → after: `L24361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24361) · [Before (L24140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24140)

```diff
-       return RI < sI ? sI - RI : RI > WI ? RI - WI : 0
+       return ds < xs ? xs - ds : ds > fs ? ds - fs : 0
```

#### 2804. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24143` → after: `L24364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24364) · [Before (L24143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24143)

```diff
-   41986: (II, RI, sI) => {
+   42090: (ss, ds, xs) => {
```

#### 2805. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24148-L24154` → after: `L24369-L24375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24369-L24375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24369-L24375) · [Before (L24148-L24154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24148-L24154)

```diff
-     var WI = sI(40707),
-       QI = sI(40235),
-       TI = sI(40299),
-       eI = sI(40288),
-       gI = sI(40771),
-       MI = sI(41249),
-       OI = sI(41264);
+     var fs = xs(40764),
+       Bs = xs(40264),
+       Gs = xs(40337),
+       Ys = xs(40330),
+       Xs = xs(40821),
+       rs = xs(41315),
+       Es = xs(41327);
```

#### 2806. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24161-L24162` → after: `L24382-L24383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24382-L24383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24382-L24383) · [Before (L24161-L24162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24161-L24162)

```diff
-           sG: null,
-           STI: null,
+           Y_: null,
+           zBs: null,
```

#### 2807. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24178-L24179` → after: `L24399-L24400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24399-L24400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24399-L24400) · [Before (L24178-L24179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24178-L24179)

```diff
-         bK: function(RI, sI) {
-           for (const WI of sI) WI.STI.HTI && ((0, QI.pausesOutOfView)(II, WI.pG, WI.sG) ? (WI._posePaused = !0, cI(II, WI, RI)) : JI(II, WI, RI))
+         UH: function(ds, xs) {
+           for (const fs of xs) fs.zBs.aBs && ((0, Bs.pausesOutOfView)(ss, fs.e_, fs.Y_) ? (fs._posePaused = !0, Ks(ss, fs, ds)) : Ls(ss, fs, ds))
```

#### 2808. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24185` → after: `L24406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24406) · [Before (L24185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24185)

```diff
-       const sI = II.zK.BQI(RI);
+       const xs = ss.uH.fBs(ds);
```

#### 2809. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24190` → after: `L24411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24411) · [Before (L24190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24190)

```diff
-       const WI = II.zK.JQI(RI.pG);
+       const fs = ss.uH.vJs(ds.e_);
```

#### 2810. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24193` → after: `L24414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24414) · [Before (L24193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24193)

```diff
-       (0, OI.d)(II, RI.pG) || "gliding" === QI || "driving" === QI || (EI(II, RI) ? kI(II, RI, WI) : "zombie" !== QI && bI(II, RI, WI, zI(II, RI), sI))
+       (0, Es.c)(ss, ds.e_) || "gliding" === Bs || "driving" === Bs || (Os(ss, ds) ? ps(ss, ds, fs) : "zombie" !== Bs && us(ss, ds, fs, ws(ss, ds), xs))
```

#### 2811. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24197` → after: `L24418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24418) · [Before (L24197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24197)

```diff
-       return II.zK.getState(RI.pG, "animator")
+       return ss.uH.getState(ds.e_, "animator")
```

#### 2812. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24203` → after: `L24424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24424) · [Before (L24203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24203)

```diff
-       const QI = II.zK.JQI(RI.pG),
+       const Bs = ss.uH.vJs(ds.e_),
```

#### 2813. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24207-L24208` → after: `L24428-L24429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24428-L24429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24428-L24429) · [Before (L24207-L24208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24207-L24208)

```diff
-         AI = RI.pG === II.pU ? gI.e.getPlayerFacingPitch(II) : QI.cameraPitch,
-         cI = null === (WI = II.zK.mQI(RI.pG)) || void 0 === WI ? void 0 : WI.Av,
+         Ns = ds.e_ === ss.I5 ? Xs.b.getPlayerFacingPitch(ss) : Bs.cameraPitch,
+         Ks = null === (fs = ss.uH.jBs(ds.e_)) || void 0 === fs ? void 0 : fs.YH,
```

#### 2814. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24210` → after: `L24431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24431) · [Before (L24210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24210)

```diff
-         XI = (0, OI.d)(II, RI.pG),
+         Fs = (0, Es.c)(ss, ds.e_),
```

#### 2815. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24212` → after: `L24433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24433) · [Before (L24212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24212)

```diff
-         dI = (0, MI.getRigController)(II, RI.pG),
+         Hs = (0, rs.getRigController)(ss, ds.e_),
```

#### 2816. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24240` → after: `L24461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24461) · [Before (L24240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24240)

```diff
-         OI = gI ? II.zK.getState(RI.pG, "updateWalkingState").walkingAngle : 0;
+         Es = Xs ? ss.uH.getState(ds.e_, "updateWalkingState").walkingAngle : 0;
```

#### 2817. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24253` → after: `L24474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24474) · [Before (L24253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24253)

```diff
-       return (0, MI.rigHasAction)(II, RI.pG, WI.q)
+       return (0, rs.rigHasAction)(ss, ds.e_, fs.n)
```

#### 2818. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24257` → after: `L24478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24478) · [Before (L24257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24257)

```diff
-       (!RI.consumedNetworkArmSwing || sI.armSwinging && !(0, MI.rigActionPlaying)(II, RI.pG, WI.q)) && (0, MI.playRigAction)(II, RI.pG, WI.q), RI.consumedNetworkArmSwing = !0, RI._queuedSwing = !1
+       (!ds.consumedNetworkArmSwing || xs.armSwinging && !(0, rs.rigActionPlaying)(ss, ds.e_, fs.n)) && (0, rs.playRigAction)(ss, ds.e_, fs.n), ds.consumedNetworkArmSwing = !0, ds._queuedSwing = !1
```

#### 2819. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24262` → after: `L24483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24483) · [Before (L24262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24262)

```diff
-       const gI = II.RD,
+       const Xs = ss.Zk,
```

#### 2820. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24265` → after: `L24486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24486) · [Before (L24265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24265)

```diff
-           FI: OI
+           uJ: Es
```

#### 2821. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24267` → after: `L24488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24488) · [Before (L24267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24267)

```diff
-       sI.armSwinging || !RI.consumedNetworkArmSwing ? (RI.consumedNetworkArmSwing = !0, MI >= OI ? (TI = QI / OI, RI._queuedSwing = !1) : MI >= .65 * OI && !RI._queuedSwing && (RI._queuedSwing = !0)) : RI._queuedSwing && MI >= OI && (TI = Math.min(QI, MI - OI) / OI, RI._queuedSwi … [truncated]
+       xs.armSwinging || !ds.consumedNetworkArmSwing ? (ds.consumedNetworkArmSwing = !0, rs >= Es ? (Gs = Bs / Es, ds._queuedSwing = !1) : rs >= .65 * Es && !ds._queuedSwing && (ds._queuedSwing = !0)) : ds._queuedSwing && rs >= Es && (Gs = Math.min(Bs, rs - Es) / Es, ds._queuedSwi … [truncated]
```

#### 2822. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24281-L24282` → after: `L24502-L24503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24502-L24503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24502-L24503) · [Before (L24281-L24282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24281-L24282)

```diff
-       const sI = II.zK.JQI(RI.pG),
-         WI = RI.pG === II.pU ? gI.e.getPlayerFacingPitch(II) : sI.cameraPitch,
+       const xs = ss.uH.vJs(ds.e_),
+         fs = ds.e_ === ss.I5 ? Xs.b.getPlayerFacingPitch(ss) : xs.cameraPitch,
```

#### 2823. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24290` → after: `L24511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24511) · [Before (L24290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24290)

```diff
-       } = II.zK.getState(RI.pG, "updateWalkingState"), QI = zI(II, RI);
+       } = ss.uH.getState(ds.e_, "updateWalkingState"), Bs = ws(ss, ds);
```

#### 2824. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24301-L24303` → after: `L24522-L24524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24522-L24524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24522-L24524) · [Before (L24301-L24303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24301-L24303)

```diff
-     const rI = (0, TI.d)({
-       FI: 250,
-       mI: {
+     const cs = (0, Gs.e)({
+       uJ: 250,
+       eJ: {
```

#### 2825. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24308` → after: `L24529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24529) · [Before (L24308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24308)

```diff
-               BI: "catmull-rom-spline",
+               bJ: "catmull-rom-spline",
```

#### 2826. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24314` → after: `L24535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24535) · [Before (L24314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24314)

```diff
-               BI: "catmull-rom-spline",
+               bJ: "catmull-rom-spline",
```

#### 2827. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24320` → after: `L24541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24541) · [Before (L24320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24320)

```diff
-               BI: "catmull-rom-spline",
+               bJ: "catmull-rom-spline",
```

#### 2828. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24326` → after: `L24547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24547) · [Before (L24326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24326)

```diff
-               BI: "catmull-rom-spline",
+               bJ: "catmull-rom-spline",
```

#### 2829. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24332` → after: `L24553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24553) · [Before (L24332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24332)

```diff
-               BI: "catmull-rom-spline",
+               bJ: "catmull-rom-spline",
```

#### 2830. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24340` → after: `L24561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24561) · [Before (L24340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24340)

```diff
-   42156: (II, RI, sI) => {
+   42250: (ss, ds, xs) => {
```

#### 2831. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24344` → after: `L24565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24565) · [Before (L24344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24344)

```diff
-     var WI = sI(2854);
+     var fs = xs(2807);
```

#### 2832. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24356` → after: `L24577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24577) · [Before (L24356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24356)

```diff
-         WK: function(II, sI) {
+         pH: function(ss, xs) {
```

#### 2833. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24365-L24366` → after: `L24586-L24587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24586-L24587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24586-L24587) · [Before (L24365-L24366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24365-L24366)

```diff
-         const sI = II.zK.Fk(RI.pG),
-           QI = (0, WI.d)().QII(sI[0], sI[1], sI[2]);
+         const xs = ss.uH.JR(ds.e_),
+           Bs = (0, fs.d)().Yjs(xs[0], xs[1], xs[2]);
```

#### 2834. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24371` → after: `L24592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24592) · [Before (L24371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24371)

```diff
-   42024: (II, RI, sI) => {
+   42129: (ss, ds, xs) => {
```

#### 2835. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24376-L24383` → after: `L24597-L24604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24597-L24604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24597-L24604) · [Before (L24376-L24383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24376-L24383)

```diff
-     var WI = sI(40346),
-       QI = sI(39459),
-       TI = sI(40238),
-       eI = sI(41081),
-       gI = sI(40521);
-     const MI = TI.VJ.Up(),
-       OI = new TI.VJ(0, -.5, .5),
-       lI = new TI.VJ(.16, .01, .1).scaleInPlace(1.4),
+     var fs = xs(40387),
+       Bs = xs(39501),
+       Gs = xs(40271),
+       Ys = xs(41142),
+       Xs = xs(40546);
+     const rs = Gs.kK.Up(),
+       Es = new Gs.kK(0, -.5, .5),
+       qs = new Gs.kK(.16, .01, .1).scaleInPlace(1.4),
```

#### 2836. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24410-L24412` → after: `L24631-L24633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24631-L24633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24631-L24633) · [Before (L24410-L24412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24410-L24412)

```diff
-         WK: function(RI, sI) {
-           if (sI._targetEId = (0, QI.d)(sI.lineToEId), !II.zK.bII(sI.pG)) return console.warn(`Skipping line from entity ${sI.pG}, which has no position`), void II.zK.rG(sI.pG, "lineToEntity");
-           sI._thisPos = TI.VJ.Zero(), sI._targetPos = TI.VJ.Zero(), sI._forward = TI.VJ.Zero(), sI._right = TI.VJ.Zero(), sI._up = TI.VJ.Zero(), sI._quat = TI.Quaternion.Zero(), sI._displacement = TI.VJ.Zero(), sI._cameraOffset = TI.VJ.Zero(), sI._initialCameraOffset = TI.VJ.Zero … [truncated]
+         pH: function(ds, xs) {
+           if (xs._targetEId = (0, Bs.c)(xs.lineToEId), !ss.uH.gjs(xs.e_)) return console.warn(`Skipping line from entity ${xs.e_}, which has no position`), void ss.uH.S_(xs.e_, "lineToEntity");
+           xs._thisPos = Gs.kK.Zero(), xs._targetPos = Gs.kK.Zero(), xs._forward = Gs.kK.Zero(), xs._right = Gs.kK.Zero(), xs._up = Gs.kK.Zero(), xs._quat = Gs.Quaternion.Zero(), xs._displacement = Gs.kK.Zero(), xs._cameraOffset = Gs.kK.Zero(), xs._initialCameraOffset = Gs.kK.Zero … [truncated]
```

#### 2837. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24423` → after: `L24644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24644) · [Before (L24423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24423)

```diff
-           }()), sI._line.color = cI, sI._line.uq = !1, II.dA.aq(sI._line)
+           }()), xs._line.color = Ks, xs._line.jL = !1, ss.CE.xL(xs._line)
```

#### 2838. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24425` → after: `L24646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24646) · [Before (L24425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24425)

```diff
-         lB: function(II, RI) {
+         rD: function(ss, ds) {
```

#### 2839. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24428` → after: `L24649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24649) · [Before (L24428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24428)

```diff
-         bK: function(RI, sI) {
+         UH: function(ds, xs) {
```

#### 2840. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24435-L24438` → after: `L24656-L24659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24656-L24659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24656-L24659) · [Before (L24435-L24438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24435-L24438)

```diff
-       const sI = II.zK.bII(RI._targetEId);
-       if (!sI) return RI._line.lH(!1), void(RI._enabled = null);
-       const WI = RI._thisPos.eA(II.zK.bII(RI.pG).BII);
-       (0, gI.n)(RI._line, WI.x, WI.y, WI.z);
+       const xs = ss.uH.gjs(ds._targetEId);
+       if (!xs) return ds._line.dW(!1), void(ds._enabled = null);
+       const fs = ds._thisPos.NE(ss.uH.gjs(ds.e_).Pjs);
+       (0, Xs.s)(ds._line, fs.x, fs.y, fs.z);
```

#### 2841. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24442-L24444` → after: `L24663-L24665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24663-L24665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24663-L24665) · [Before (L24442-L24444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24442-L24444)

```diff
-               eI = II.zK.BQI(RI._targetEId);
-             if (!eI) return QI.eA(WI.BII), kI.NON_HUMANOID;
-             const gI = II.dA.hU,
+               Ys = ss.uH.fBs(ds._targetEId);
+             if (!Ys) return Bs.NE(fs.Pjs), ps.NON_HUMANOID;
+             const Xs = ss.CE.B_,
```

#### 2842. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24446` → after: `L24667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24667) · [Before (L24446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24446)

```diff
-                 sG: MI
+                 Y_: rs
```

#### 2843. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24451` → after: `L24672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24672) · [Before (L24451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24451)

```diff
-               return TI.VJ.TransformCoordinatesToRef(OI, II, QI), kI.THIRD_PERSON_HUMANOID
+               return Gs.kK.TransformCoordinatesToRef(Es, ss, Bs), ps.THIRD_PERSON_HUMANOID
```

#### 2844. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24453-L24456` → after: `L24674-L24677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24674-L24677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24674-L24677) · [Before (L24453-L24456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24453-L24456)

```diff
-             if (RI._targetEId !== II.pU) return QI.eA(WI.BII), QI.y += .8, kI.THIRD_PERSON_HUMANOID;
-             const cI = II.camera.pitch + II.camera.OX[0],
-               zI = II.camera.heading + II.camera.OX[1],
-               JI = II.camera.XA + II.camera.OX[2];
+             if (ds._targetEId !== ss.I5) return Bs.NE(fs.Pjs), Bs.y += .8, ps.THIRD_PERSON_HUMANOID;
+             const Ks = ss.camera.pitch + ss.camera.iL[0],
+               ws = ss.camera.heading + ss.camera.iL[1],
+               Ls = ss.camera.gE + ss.camera.iL[2];
```

#### 2845. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24458` → after: `L24679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24679) · [Before (L24458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24458)

```diff
-             const qI = II.zK.bII(II.camera.EII).BII;
+             const Vs = ss.uH.gjs(ss.camera.pjs).Pjs;
```

#### 2846. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24462` → after: `L24683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24683) · [Before (L24462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24462)

```diff
-           RI._targetPos.subtractToRef(sI, RI._displacement), null === RI._enabled ? QI === kI.FIRST_PERSON_HUMANOID ? (RI._initialCameraOffset.VV(RI._cameraOffset), RI._enabled = !1, RI._line.lH(!1)) : (RI._enabled = !0, RI._line.lH(!0)) : !1 !== RI._enabled || QI === kI.FIRST_PE … [truncated]
+           ds._targetPos.subtractToRef(xs, ds._displacement), null === ds._enabled ? Bs === ps.FIRST_PERSON_HUMANOID ? (ds._initialCameraOffset.Xk(ds._cameraOffset), ds._enabled = !1, ds._line.dW(!1)) : (ds._enabled = !0, ds._line.dW(!0)) : !1 !== ds._enabled || Bs === ps.FIRST_PE … [truncated]
```

#### 2847. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24467-L24468` → after: `L24688-L24689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24688-L24689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24688-L24689) · [Before (L24467-L24468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24467-L24468)

```diff
-         XI = TI.VJ.CrossToRef(MI, cI, RI._right).normalizeToRef(RI._right),
-         wI = TI.VJ.CrossToRef(cI, XI, RI._up),
+         Fs = Gs.kK.CrossToRef(rs, Ks, ds._right).normalizeToRef(ds._right),
+         is = Gs.kK.CrossToRef(Ks, Fs, ds._up),
```

#### 2848. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24470` → after: `L24691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24691) · [Before (L24470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24470)

```diff
-       (0, gI.r)(RI._line, EI.x, EI.y, EI.z, EI.w);
+       (0, Xs.w)(ds._line, Os.x, Os.y, Os.z, Os.w);
```

#### 2849. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24472` → after: `L24693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24693) · [Before (L24472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24472)

```diff
-       RI._line.KA.set(1, bI, eI)
+       ds._line.yE.set(1, us, Ys)
```

#### 2850. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24478` → after: `L24699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24699) · [Before (L24478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24478)

```diff
-   42165: (II, RI, sI) => {
+   42252: (ss, ds, xs) => {
```

#### 2851. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24483-L24485` → after: `L24704-L24706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24704-L24706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24704-L24706) · [Before (L24483-L24485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24483-L24485)

```diff
-     var WI = sI(2835),
-       QI = sI(39504),
-       TI = sI(437),
+     var fs = xs(2793),
+       Bs = xs(39551),
+       Gs = xs(467),
```

#### 2852. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24487-L24495` → after: `L24708-L24716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24708-L24716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24708-L24716) · [Before (L24487-L24495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24487-L24495)

```diff
-       gI = sI(35),
-       MI = sI(2473),
-       OI = sI(2399),
-       lI = sI(8205),
-       AI = sI(30),
-       cI = sI(936),
-       zI = sI(2854),
-       JI = sI(1498),
-       qI = sI(421);
+       Xs = xs(19),
+       rs = xs(2396),
+       Es = xs(2304),
+       qs = xs(8215),
+       Ns = xs(16),
+       Ks = xs(1183),
+       ws = xs(2807),
+       Ls = xs(439),
+       Vs = xs(456);
```

#### 2853. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24502` → after: `L24723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24723) · [Before (L24502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24502)

```diff
-       return (0, cI.K)((0, cI.r)(AI.b.get("clientEscMenuOptions")))
+       return (0, Ks.G)((0, Ks.p)(Ns.c.get("clientEscMenuOptions")))
```

#### 2854. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24508` → after: `L24729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24729) · [Before (L24508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24508)

```diff
-         RI = "number" === typeof II && isFinite(II) ? II : 1
+         ds = "number" === typeof ss && isFinite(ss) ? ss : 1
```

#### 2855. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24512` → after: `L24733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24733) · [Before (L24512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24512)

```diff
-       const sI = (RI, sI, WI) => II.FA.sII(RI, sI, WI);
+       const xs = (ds, xs, fs) => ss.mE.Bjs(ds, xs, fs);
```

#### 2856. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24515` → after: `L24736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24736) · [Before (L24515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24515)

```diff
-         const RI = Math.min((0, zI.d)().getEyeCappingBodyHeight(II.pU), function() {
+         const ds = Math.min((0, ws.d)().getEyeCappingBodyHeight(ss.I5), function() {
```

#### 2857. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24517-L24518` → after: `L24738-L24739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24738-L24739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24738-L24739) · [Before (L24517-L24518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24517-L24518)

```diff
-           const WI = II.pU,
-             QI = null === (RI = II.zK.JQI(WI)) || void 0 === RI ? void 0 : RI.ridingVehicleEId;
+           const fs = ss.I5,
+             Bs = null === (ds = ss.uH.vJs(fs)) || void 0 === ds ? void 0 : ds.ridingVehicleEId;
```

#### 2858. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24520-L24524` → after: `L24741-L24745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24741-L24745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24741-L24745) · [Before (L24520-L24524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24520-L24524)

```diff
-           const TI = II.zK.bII(WI).BII,
-             gI = II.zK.hQI(II.camera.EII);
-           null !== gI && void 0 !== gI && gI.TTI ? gI.TTI(EI, !0, kI) : eI().set(EI, 0, 0, 0), Number.isFinite(EI[0]) && Number.isFinite(EI[2]) || eI().set(EI, 0, 0, 0);
-           const MI = II.uc;
-           return (0, cI.G)(TI[0] + MI[0] + EI[0], TI[1] + MI[1], TI[2] + MI[2] + EI[2], (0, zI.d)().getLifeformEyeHeight(WI), sI)
+           const Gs = ss.uH.gjs(fs).Pjs,
+             Xs = ss.uH.wBs(ss.camera.pjs);
+           null !== Xs && void 0 !== Xs && Xs.pBs ? Xs.pBs(Os, !0, ps) : Ys().set(Os, 0, 0, 0), Number.isFinite(Os[0]) && Number.isFinite(Os[2]) || Ys().set(Os, 0, 0, 0);
+           const rs = ss.fN;
+           return (0, Ks.C)(Gs[0] + rs[0] + Os[0], Gs[1] + rs[1], Gs[2] + rs[2] + Os[2], (0, ws.d)().getLifeformEyeHeight(fs), xs)
```

#### 2859. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24527-L24528` → after: `L24748-L24749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24748-L24749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24748-L24749) · [Before (L24527-L24528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24527-L24528)

```diff
-         const WI = II.dA.TRI();
-         return (0, cI.z)(RI, WI.near, WI.fov, (0, cI.v)(II.dA.engine))
+         const fs = ss.CE.Lds();
+         return (0, Ks.u)(ds, fs.near, fs.fov, (0, Ks.s)(ss.CE.engine))
```

#### 2860. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24530-L24532` → after: `L24751-L24753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24751-L24753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24751-L24753) · [Before (L24530-L24532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24530-L24532)

```diff
-       return gI.m.subscribe(`entityScale|${II.pU}`, (function() {
-         const RI = II.zK.hQI(II.camera.EII);
-         RI && ((0, zI.d)().removeFromEyeHeightCache(II.pU), RI.offset[1] = Math.min((0, zI.d)().getLifeformEyeHeight(II.pU), TI()))
+       return Xs.k.subscribe(`entityScale|${ss.I5}`, (function() {
+         const ds = ss.uH.wBs(ss.camera.pjs);
+         ds && ((0, ws.d)().removeFromEyeHeightCache(ss.I5), ds.offset[1] = Math.min((0, ws.d)().getLifeformEyeHeight(ss.I5), Gs()))
```

#### 2861. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24538` → after: `L24759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24759) · [Before (L24538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24538)

```diff
-           fovMultiplier: new QI.g,
+           fovMultiplier: new Bs.k,
```

#### 2862. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24545` → after: `L24766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24766) · [Before (L24545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24545)

```diff
-         bK: function(sI, WI) {
+         UH: function(xs, fs) {
```

#### 2863. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24547-L24551` → after: `L24768-L24772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24768-L24772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24768-L24772) · [Before (L24547-L24551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24547-L24551)

```diff
-             const WI = II.zK.hQI(II.camera.EII),
-               gI = II.zK.getState(QI.pG, "movement"),
-               MI = II.zK.aWI(QI.pG).physicsState,
-               EI = II.zK.Y5(QI.pG);
-             eI().set(XI, EI.qX[0], MI.type === lI.q.GLIDER ? EI.qX[1] : 0, EI.qX[2]);
+             const fs = ss.uH.wBs(ss.camera.pjs),
+               Xs = ss.uH.getState(Bs.e_, "movement"),
+               rs = ss.uH.qJs(Bs.e_).physicsState,
+               Os = ss.uH.Uss(Bs.e_);
+             Ys().set(Fs, Os.RL[0], rs.type === qs.p.GLIDER ? Os.RL[1] : 0, Os.RL[2]);
```

#### 2864. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24553-L24559` → after: `L24774-L24780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24774-L24780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24774-L24780) · [Before (L24553-L24559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24553-L24559)

```diff
-               bI = 4 * (gI._flying ? II.vx.flySpeedMultiplier : 1);
-             let xI = cI.n;
-             kI > bI && (xI += Math.min(.033 * (kI - 4), .5) * RI), xI *= QI.fovMultiplier.getTotalMultipliedVal(), QI.zoomKeyPressed && II.vx.canUseZoomKey && (xI *= .2), xI *= (0, cI.r)(AI.b.get("clientEscMenuOptions")) / 100, xI = Math.min(xI, cI.k), QI.movementBasedFov = QI.mo … [truncated]
-             const SI = (0, zI.d)().getLifeformEyeHeight(QI.pG);
-             if (wI[1] += SI, !1 === AI.b.get("clientEscMenuOptions").disableBobbing) {
-               const RI = (0, zI.d)().getIsStoodOnBlock(QI.pG);
-               0 === kI || !1 === RI || 0 !== II.camera.xII ? this.state.bobbleProgress = 0 : this.state.bobbleProgress += sI / (140 - 2 * (0, OI.f)(kI, 1, 100));
+               us = 4 * (Xs._flying ? ss.oR.flySpeedMultiplier : 1);
+             let gs = Ks.m;
+             ps > us && (gs += Math.min(.033 * (ps - 4), .5) * ds), gs *= Bs.fovMultiplier.getTotalMultipliedVal(), Bs.zoomKeyPressed && ss.oR.canUseZoomKey && (gs *= .2), gs *= (0, Ks.p)(Ns.c.get("clientEscMenuOptions")) / 100, gs = Math.min(gs, Ks.j), Bs.movementBasedFov = Bs.mo … [truncated]
+             const es = (0, ws.d)().getLifeformEyeHeight(Bs.e_);
+             if (is[1] += es, !1 === Ns.c.get("clientEscMenuOptions").disableBobbing) {
+               const ds = (0, ws.d)().getIsStoodOnBlock(Bs.e_);
+               0 === ps || !1 === ds || 0 !== ss.camera.ejs ? this.state.bobbleProgress = 0 : this.state.bobbleProgress += xs / (140 - 2 * (0, Es.g)(ps, 1, 100));
```

#### 2865. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24561` → after: `L24782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24782) · [Before (L24561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24561)

```diff
-               this.state.bobbleValue = (0, JI.tb)(this.state.bobbleValue, WI, .1);
+               this.state.bobbleValue = (0, Ls.ob)(this.state.bobbleValue, fs, .1);
```

#### 2866. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24565-L24566` → after: `L24786-L24787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24786-L24787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24786-L24787) · [Before (L24565-L24566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24565-L24566)

```diff
-             const HI = (0, zI.d)().fII(QI.pG),
-               pI = qI.b.clamp(HI / 3 * .08, .04, 1);
+             const Rs = (0, ws.d)().hjs(Bs.e_),
+               Ss = Vs.e.clamp(Rs / 3 * .08, .04, 1);
```

#### 2867. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24568` → after: `L24789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24789) · [Before (L24568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24568)

```diff
-               for (let II = 0; II < 3; II++) WI.offset[II] = (0, JI.tb)(WI.offset[II], wI[II], pI);
+               for (let ss = 0; ss < 3; ss++) fs.offset[ss] = (0, Ls.ob)(fs.offset[ss], is[ss], Ss);
```

#### 2868. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24577` → after: `L24798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24798) · [Before (L24577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24577)

```diff
-   42168: (II, RI, sI) => {
+   42254: (ss, ds, xs) => {
```

#### 2869. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24581-L24582` → after: `L24802-L24803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24802-L24803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24802-L24803) · [Before (L24581-L24582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24581-L24582)

```diff
-     var WI = sI(6515),
-       QI = sI(237);
+     var fs = xs(6668),
+       Bs = xs(856);
```

#### 2870. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24608-L24611` → after: `L24829-L24832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24829-L24832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24829-L24832) · [Before (L24608-L24611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24608-L24611)

```diff
-           const OI = II.zK.Fk(II.pU),
-             lI = II.camera.oII(),
-             AI = II.camera.uII();
-           RI[0] = OI[2], RI[1] = OI[1] + QI.i.gw * QI.i.playerEyeToHeightRatio, RI[2] = OI[0], RI[3] = lI[2], RI[4] = lI[1], RI[5] = lI[0], RI[6] = AI[2], RI[7] = AI[1], RI[8] = AI[0];
+           const Es = ss.uH.JR(ss.I5),
+             qs = ss.camera.Gds(),
+             Ns = ss.camera.fds();
+           ds[0] = Es[2], ds[1] = Es[1] + Bs.e.gV * Bs.e.playerEyeToHeightRatio, ds[2] = Es[0], ds[3] = qs[2], ds[4] = qs[1], ds[5] = qs[0], ds[6] = Ns[2], ds[7] = Ns[1], ds[8] = Ns[0];
```

#### 2871. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24617` → after: `L24838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24838) · [Before (L24617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24617)

```diff
-         bK: null
+         UH: null
```

#### 2872. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24621` → after: `L24842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24842) · [Before (L24621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24621)

```diff
-   42174: (II, RI, sI) => {
+   42262: (ss, ds, xs) => {
```

#### 2873. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24625` → after: `L24846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24846) · [Before (L24625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24625)

```diff
-     var WI = sI(437),
+     var fs = xs(467),
```

#### 2874. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24627-L24628` → after: `L24848-L24849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24848-L24849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24848-L24849) · [Before (L24627-L24628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24627-L24628)

```diff
-       TI = sI(35),
-       eI = sI(2473);
+       Gs = xs(19),
+       Ys = xs(2396);
```

#### 2875. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24645-L24646` → after: `L24866-L24867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24866-L24867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24866-L24867) · [Before (L24645-L24646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24645-L24646)

```diff
-         WK: function(RI, sI) {
-           sI.thisPlayerTeleportSub = TI.m.subscribe(`otherPlayerTeleported|${RI}`, (RI => {
+         pH: function(ds, xs) {
+           xs.thisPlayerTeleportSub = Gs.k.subscribe(`otherPlayerTeleported|${ds}`, (ds => {
```

#### 2876. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24650` → after: `L24871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24871) · [Before (L24650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24650)

```diff
-             const QI = II.zK.Fk(II.pU);
+             const Bs = ss.uH.JR(ss.I5);
```

#### 2877. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24652` → after: `L24873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24873) · [Before (L24652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24652)

```diff
-           })), sI.localPlayerTeleportSub = TI.m.subscribe("localPlayerTeleported", (WI => {
+           })), xs.localPlayerTeleportSub = Gs.k.subscribe("localPlayerTeleported", (fs => {
```

#### 2878. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24658` → after: `L24879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24879) · [Before (L24658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24658)

```diff
-             const eI = II.zK.getState(RI, "smoothToServerPos");
+             const Ys = ss.uH.getState(ds, "smoothToServerPos");
```

#### 2879. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24662-L24663` → after: `L24883-L24884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24883-L24884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24883-L24884) · [Before (L24662-L24663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24662-L24663)

```diff
-         lB: function(RI, sI) {
-           TI.m.unsubscribe(sI.thisPlayerTeleportSub), TI.m.unsubscribe(sI.localPlayerTeleportSub);
+         rD: function(ds, xs) {
+           Gs.k.unsubscribe(xs.thisPlayerTeleportSub), Gs.k.unsubscribe(xs.localPlayerTeleportSub);
```

#### 2880. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24665-L24666` → after: `L24886-L24887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24886-L24887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24886-L24887) · [Before (L24665-L24666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24665-L24666)

```diff
-             zK: WI
-           } = II, QI = WI.iQI(RI);
+             uH: fs
+           } = ss, Bs = fs.sBs(ds);
```

#### 2881. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24668` → after: `L24889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24889) · [Before (L24668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24668)

```diff
-           const eI = WI.getState(RI, WI.names.LA);
+           const Ys = fs.getState(ds, fs.names.lE);
```

#### 2882. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24672` → after: `L24893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24893) · [Before (L24672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24672)

```diff
-           const WI = II.zK.Fk(II.pU);
+           const fs = ss.uH.JR(ss.I5);
```

#### 2883. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24683` → after: `L24904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24904) · [Before (L24683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24683)

```diff
-             const RI = II.zK.getState(QI.pG, "smoothToServerPos");
+             const ds = ss.uH.getState(Bs.e_, "smoothToServerPos");
```

#### 2884. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24694-L24695` → after: `L24915-L24916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24915-L24916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24915-L24916) · [Before (L24694-L24695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24694-L24695)

```diff
-         zK: WI
-       } = II, QI = WI.iQI(RI.pG);
+         uH: fs
+       } = ss, Bs = fs.sBs(ds.e_);
```

#### 2885. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24697` → after: `L24918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24918) · [Before (L24697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24697)

```diff
-       const TI = WI.getState(RI.pG, WI.names.LA);
+       const Gs = fs.getState(ds.e_, fs.names.lE);
```

#### 2886. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24713-L24714` → after: `L24934-L24935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24934-L24935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24934-L24935) · [Before (L24713-L24714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24713-L24714)

```diff
-         const QI = null === (sI = II.zK.JQI(II.pU)) || void 0 === sI ? void 0 : sI.ridingVehicleEId;
-         return !!QI && QI === (null === (WI = II.zK.JQI(RI.pG)) || void 0 === WI ? void 0 : WI.ridingVehicleEId)
+         const Bs = null === (xs = ss.uH.vJs(ss.I5)) || void 0 === xs ? void 0 : xs.ridingVehicleEId;
+         return !!Bs && Bs === (null === (fs = ss.uH.vJs(ds.e_)) || void 0 === fs ? void 0 : fs.ridingVehicleEId)
```

#### 2887. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24718` → after: `L24939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24939) · [Before (L24718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24718)

```diff
-       }(RI.pG)
+       }(ds.e_)
```

#### 2888. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24729` → after: `L24950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24950) · [Before (L24729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24729)

```diff
-   42176: (II, RI, sI) => {
+   42268: (ss, ds, xs) => {
```

#### 2889. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24735` → after: `L24956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24956) · [Before (L24735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24735)

```diff
-     var WI = sI(437),
+     var fs = xs(467),
```

#### 2890. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24737-L24742` → after: `L24958-L24963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24958-L24963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24958-L24963) · [Before (L24737-L24742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24737-L24742)

```diff
-       TI = sI(39444),
-       eI = sI(39442),
-       gI = sI(11309),
-       MI = sI(2854),
-       OI = sI(41159),
-       lI = sI(41249);
+       Gs = xs(39488),
+       Ys = xs(39486),
+       Xs = xs(11351),
+       rs = xs(2807),
+       Es = xs(41235),
+       qs = xs(41315);
```

#### 2891. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24755` → after: `L24976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24976) · [Before (L24755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24755)

```diff
-         WK: (II, RI) => {
+         pH: (ss, ds) => {
```

#### 2892. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24758` → after: `L24979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24979) · [Before (L24758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24758)

```diff
-         lB: null,
+         rD: null,
```

#### 2893. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24762-L24763` → after: `L24983-L24984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24983-L24984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24983-L24984) · [Before (L24762-L24763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24762-L24763)

```diff
-             if (!II.zK.iQI(MI.pG).isAlive) continue;
-             const RI = II.zK.aWI(MI.pG);
+             if (!ss.uH.sBs(rs.e_).isAlive) continue;
+             const ds = ss.uH.qJs(rs.e_);
```

#### 2894. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24766-L24768` → after: `L24987-L24989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24987-L24989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24987-L24989) · [Before (L24766-L24768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24766-L24768)

```diff
-             if (II.bloxd.getResolvedPhysicsSettings(MI.pG, sI).disableFootstepSounds) continue;
-             const cI = II.zK.Fk(MI.pG);
-             let JI = WI.Wk(Math.floor(cI[0]), Math.ceil(cI[1]) - 1, Math.floor(cI[2]));
+             if (ss.bloxd.getResolvedPhysicsSettings(rs.e_, xs).disableFootstepSounds) continue;
+             const Ks = ss.uH.JR(rs.e_);
+             let Ls = fs.kF(Math.floor(Ks[0]), Math.ceil(Ks[1]) - 1, Math.floor(Ks[2]));
```

#### 2895. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24773` → after: `L24994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24994) · [Before (L24773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24773)

```diff
-             const qI = QI().Ge(MI.lastPos, cI);
+             const Vs = Bs().FX(rs.lastPos, Ks);
```

#### 2896. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24775` → after: `L24996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24996) · [Before (L24775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24775)

```diff
-             const XI = (0, lI.getRigFootfallPhase)(II, MI.pG);
+             const Fs = (0, qs.getRigFootfallPhase)(ss, rs.e_);
```

#### 2897. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24777-L24780` → after: `L24998-L25001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24998-L25001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L24998-L25001) · [Before (L24777-L24780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24777-L24780)

```diff
-             const wI = Number.isNaN(XI) ? MI.distSinceLastSound > AI : MI.stepPending;
-             if (RI.isOnGround() && 0 !== JI && (wI && !gI.l[JI].Sz)) {
-               const II = (0, TI.i)(`step_${(0,OI.c)(JI,!1)}`);
-               void 0 !== II && eI.e.play(II, .15), MI.distSinceLastSound = 0, MI.stepPending = !1
+             const is = Number.isNaN(Fs) ? rs.distSinceLastSound > Ns : rs.stepPending;
+             if (ds.isOnGround() && 0 !== Ls && (is && !Xs.f[Ls].UN)) {
+               const ss = (0, Gs.e)(`step_${(0,Es.c)(Ls,!1)}`);
+               void 0 !== ss && Ys.b.play(ss, .15), rs.distSinceLastSound = 0, rs.stepPending = !1
```

#### 2898. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24793` → after: `L25014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25014) · [Before (L24793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24793)

```diff
-   42181: (II, RI, sI) => {
+   42273: (ss, ds, xs) => {
```

#### 2899. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24799-L24800` → after: `L25020-L25021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25020-L25021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25020-L25021) · [Before (L24799-L24800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24799-L24800)

```diff
-         WK: function(II, RI) {},
-         lB: function(II, RI) {},
+         pH: function(ss, ds) {},
+         rD: function(ss, ds) {},
```

#### 2900. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24808` → after: `L25029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25029) · [Before (L24808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24808)

```diff
-   42064: (II, RI, sI) => {
+   42162: (ss, ds, xs) => {
```

#### 2901. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24813-L24814` → after: `L25034-L25035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25034-L25035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25034-L25035) · [Before (L24813-L24814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24813-L24814)

```diff
-     var WI = sI(2835),
-       QI = sI(437),
+     var fs = xs(2793),
+       Bs = xs(467),
```

#### 2902. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24816-L24820` → after: `L25037-L25041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25037-L25041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25037-L25041) · [Before (L24816-L24820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24816-L24820)

```diff
-       eI = sI(2944),
-       gI = sI(42039),
-       MI = sI(1532),
-       OI = sI(40808),
-       lI = sI(40771);
+       Ys = xs(2912),
+       Xs = xs(42138),
+       rs = xs(1484),
+       Es = xs(40864),
+       qs = xs(40821);
```

#### 2903. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24829` → after: `L25050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25050) · [Before (L24829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24829)

```diff
-           if (console.assert(1 === sI.length, "There should only be one entity with updateServerOfMovement."), II.zK.iQI(II.pU).isAlive)
+           if (console.assert(1 === xs.length, "There should only be one entity with updateServerOfMovement."), ss.uH.sBs(ss.I5).isAlive)
```

#### 2904. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24832` → after: `L25053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25053) · [Before (L24832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24832)

```diff
-               const RI = II.zK.bII(II.pU).uWI;
+               const ds = ss.uH.gjs(ss.I5).rJs;
```

#### 2905. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24834-L24835` → after: `L25055-L25056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25055-L25056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25055-L25056) · [Before (L24834-L24835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24834-L24835)

```diff
-               const sI = II.zK.JQI(gI.pG),
-                 cI = II.zK.aWI(gI.pG),
+               const xs = ss.uH.vJs(Xs.e_),
+                 Ks = ss.uH.qJs(Xs.e_),
```

#### 2906. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24837-L24854` → after: `L25058-L25075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25058-L25075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25058-L25075) · [Before (L24837-L24854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24837-L24854)

```diff
-                   Wl: RI[0],
-                   Ql: RI[1],
-                   Tl: RI[2],
-                   gl: (0, OI.r)(II.bloxd.getResolvedPhysicsSettings(gI.pG, cI.physicsState), cI.steeringHeading, lI.e.getPlayerFacingHeading(II)),
-                   el: sI.heading,
-                   Ml: sI.speed,
-                   Ol: sI.jumping,
-                   Al: sI.crouching,
-                   cl: sI.cameraPitch,
-                   zl: sI.armSwinging,
-                   Jl: null !== (QI = II.iWI) && void 0 !== QI ? QI : TI().copy(AI, II.camera.oII()),
-                   ql: sI.cameraDirection,
-                   Xl: (0, WI.getLastReceivedPacketId)(),
-                   wl: II.uc,
-                   El: sI.bunnyHopDisabled,
-                   kl: sI.toggleFly,
- ... (2 more removed lines; see GitHub link above)
+                   ar: ds[0],
+                   lr: ds[1],
+                   mr: ds[2],
+                   Qr: (0, Es.r)(ss.bloxd.getResolvedPhysicsSettings(Xs.e_, Ks.physicsState), Ks.steeringHeading, qs.b.getPlayerFacingHeading(ss)),
+                   Ir: xs.heading,
+                   kr: xs.speed,
+                   Pr: xs.jumping,
+                   nr: xs.crouching,
+                   Mr: xs.cameraPitch,
+                   tr: xs.armSwinging,
+                   hr: null !== (Bs = ss.sJs) && void 0 !== Bs ? Bs : Gs().copy(Ns, ss.camera.Gds()),
+                   Dr: xs.cameraDirection,
+                   sE: (0, fs.getLastReceivedPacketId)(),
+                   jE: ss.fN,
+                   dE: xs.bunnyHopDisabled,
+                   xE: xs.toggleFly,
+ ... (2 more added lines; see GitHub link above)
```

#### 2907. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24856` → after: `L25077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25077) · [Before (L24856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24856)

```diff
-               isNaN(zI.Ml) && (console.error("speed was NaN! Setting to 0"), zI.Ml = 0);
+               isNaN(ws.kr) && (console.error("speed was NaN! Setting to 0"), ws.kr = 0);
```

#### 2908. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24870` → after: `L25091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25091) · [Before (L24870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24870)

```diff
-               JI.pitch = II.camera.pitch, qI.speed = sI.speed, 0 === JI.pitch && (qI.speed *= 1.3), (0, WI.sendColyMessage)(eI.di, zI)
+               Ls.pitch = ss.camera.pitch, Vs.speed = xs.speed, 0 === Ls.pitch && (Vs.speed *= 1.3), (0, fs.sendColyMessage)(Ys.wi, ws)
```

#### 2909. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24880` → after: `L25101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25101) · [Before (L24880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24880)

```diff
-   42183: (II, RI, sI) => {
+   42279: (ss, ds, xs) => {
```

#### 2910. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24884-L24892` → after: `L25105-L25113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25105-L25113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25105-L25113) · [Before (L24884-L24892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24884-L24892)

```diff
-     var WI = sI(40951),
-       QI = sI(8205),
-       TI = sI(4371),
-       eI = sI(39444),
-       gI = sI(35),
-       MI = sI(39442),
-       OI = sI(39491),
-       lI = sI(2854),
-       AI = sI(42191);
+     var fs = xs(41014),
+       Bs = xs(8215),
+       Gs = xs(4348),
+       Ys = xs(39488),
+       Xs = xs(19),
+       rs = xs(39486),
+       Es = xs(39531),
+       qs = xs(2807),
+       Ns = xs(42284);
```

#### 2911. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24896` → after: `L25117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25117) · [Before (L24896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24896)

```diff
-       return "water" === (0, WI.o)(II)
+       return "water" === (0, fs.k)(ss)
```

#### 2912. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24905-L24910` → after: `L25126-L25143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25126-L25143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25126-L25143) · [Before (L24905-L24910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24905-L24910)

```diff
-           loop: null,
-           fadeFrom: 0,
-           fadeTo: 0,
-           fadeStartMs: 0,
-           fadeMs: 0,
-           loopTarget: 0,
+           loops: {
+             waterUnder: {
+               sound: null,
+               fadeFrom: 0,
+               fadeTo: 0,
+               fadeStartMs: 0,
+               fadeMs: 0,
+               target: 0
+             },
+             waterMove: {
+               sound: null,
+               fadeFrom: 0,
+               fadeTo: 0,
+               fadeStartMs: 0,
+               fadeMs: 0,
+               target: 0
+ ... (2 more added lines; see GitHub link above)
```

#### 2913. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24920-L24921` → after: `L25153-L25154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25153-L25154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25153-L25154) · [Before (L24920-L24921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24920-L24921)

```diff
-         WK: (II, RI) => {
-           RI.rules = new AI.d({
+         pH: (ss, ds) => {
+           ds.rules = new Ns.g({
```

#### 2914. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24923-L24924` → after: `L25156-L25157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25156-L25157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25156-L25157) · [Before (L24923-L24924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24923-L24924)

```diff
-               const WI = (0, eI.i)(II);
-               (0, TI.w)("audio") && (0, TI.o)("audio", `water: play ${null!==WI&&void 0!==WI?WI:II} volume ${RI.toFixed(2)}`), WI && MI.e.play(WI, RI).rate(sI)
+               const fs = (0, Ys.e)(ss);
+               (0, Gs.p)("audio") && (0, Gs.k)("audio", `water: play ${null!==fs&&void 0!==fs?fs:ss} volume ${ds.toFixed(2)}`), fs && rs.b.play(fs, ds).rate(xs)
```

#### 2915. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24928` → after: `L25161-L25162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25161-L25162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25161-L25162) · [Before (L24928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24928)

```diff
-               null === (WI = RI.loop) || void 0 === WI || WI.stop(), RI.loop = MI.e.play(sI, 0, II, void 0, void 0, !0), (0, TI.w)("audio") && (0, TI.o)("audio", `water: play ${sI} loop`), XI(RI, 0), RI.loopTarget = 0
+               const Bs = ds.loops[xs];
+               null === (fs = Bs.sound) || void 0 === fs || fs.stop(), Bs.sound = rs.b.play(xs, 0, ss, void 0, void 0, !0), (0, Gs.p)("audio") && (0, Gs.k)("audio", `water: play ${xs} loop`), Fs(Bs, 0), Bs.target = 0
```

#### 2916. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24930-L24931` → after: `L25164-L25166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25164-L25166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25164-L25166) · [Before (L24930-L24931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24930-L24931)

```diff
-             fadeLoop: (II, sI) => {
-               const WI = RI.loop;
+             fadeLoop: (ss, xs, fs) => {
+               const Bs = ds.loops[ss],
+                 Gs = Bs.sound;
```

#### 2917. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24933-L24936` → after: `L25168-L25172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25168-L25172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25168-L25172) · [Before (L24933-L24936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24933-L24936)

```diff
-               const QI = function(II, RI) {
-                 const sI = II.fadeMs > 0 ? Math.min(1, Math.max(0, (RI - II.fadeStartMs) / II.fadeMs)) : 1;
-                 return II.fadeFrom + (II.fadeTo - II.fadeFrom) * sI
-               }(RI, performance.now());
+               const Ys = performance.now(),
+                 Xs = function(ss, ds) {
+                   const xs = ss.fadeMs > 0 ? Math.min(1, Math.max(0, (ds - ss.fadeStartMs) / ss.fadeMs)) : 1;
+                   return ss.fadeFrom + (ss.fadeTo - ss.fadeFrom) * xs
+                 }(Bs, Ys);
```

#### 2918. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24939` → after: `L25175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25175) · [Before (L24939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24939)

```diff
-               WI.fade(QI, TI, sI), RI.fadeFrom = QI, RI.fadeTo = TI, RI.fadeStartMs = performance.now(), RI.fadeMs = sI, RI.loopTarget = II
+               Gs.fade(Xs, rs, fs), Bs.fadeFrom = Xs, Bs.fadeTo = rs, Bs.fadeStartMs = Ys, Bs.fadeMs = fs, Bs.target = xs
```

#### 2919. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24941` → after: `L25177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25177) · [Before (L24941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24941)

```diff
-             stopLoop: () => {
+             stopLoop: ss => {
```

#### 2920. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24943` → after: `L25179-L25180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25179-L25180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25179-L25180) · [Before (L24943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24943)

```diff
-               null === (II = RI.loop) || void 0 === II || II.stop(), RI.loop = null, XI(RI, 0), RI.loopTarget = 0
+               const fs = ds.loops[ss];
+               null === (xs = fs.sound) || void 0 === xs || xs.stop(), fs.sound = null, Fs(fs, 0), fs.target = 0
```

#### 2921. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24945` → after: `L25182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25182) · [Before (L24945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24945)

```diff
-             muffle: OI.f,
+             muffle: Es.e,
```

#### 2922. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24947-L24949` → after: `L25184-L25188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25184-L25188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25184-L25188) · [Before (L24947-L24949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24947-L24949)

```diff
-           }), MI.e.preloadAtIdle(AI.c), RI.volumeWatch = gI.m.subscribe("appManagerUpdated|soundVolume", (() => {
-             const II = RI.loop;
-             II && (II.setRelativeVolume(RI.loopTarget), XI(RI, II.getVolume()))
+           }), rs.b.preloadAtIdle(Ns.e), ds.volumeWatch = Xs.k.subscribe("appManagerUpdated|soundVolume", (() => {
+             for (const ss of Ns.d) {
+               const xs = ds.loops[ss];
+               xs.sound && (xs.sound.setRelativeVolume(xs.target), Fs(xs, xs.sound.getVolume()))
+             }
```

#### 2923. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24952` → after: `L25191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25191) · [Before (L24952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24952)

```diff
-         lB: (II, RI) => {
+         rD: (ss, ds) => {
```

#### 2924. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24954` → after: `L25193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25193) · [Before (L24954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24954)

```diff
-           null === (sI = RI.rules) || void 0 === sI || sI.reset(), RI.rules = null, RI.volumeWatch && (gI.m.unsubscribe(RI.volumeWatch), RI.volumeWatch = null)
+           null === (xs = ds.rules) || void 0 === xs || xs.reset(), ds.rules = null, ds.volumeWatch && (Xs.k.unsubscribe(ds.volumeWatch), ds.volumeWatch = null)
```

#### 2925. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24959` → after: `L25198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25198) · [Before (L24959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24959)

```diff
-             TI = null !== (WI = II.dA.pTI) && void 0 !== WI ? WI : 0;
+             Gs = null !== (fs = ss.CE.lBs) && void 0 !== fs ? fs : 0;
```

#### 2926. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24962` → after: `L25201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25201) · [Before (L24962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24962)

```diff
-               sI = II.zK.aWI(eI.pG);
+               xs = ss.uH.qJs(Ys.e_);
```

#### 2927. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24964-L24965` → after: `L25203-L25204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25203-L25204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25203-L25204) · [Before (L24964-L24965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24964-L24965)

```diff
-             const WI = II.zK.Y5(eI.pG),
-               gI = II.zK.Fk(eI.pG);
+             const fs = ss.uH.Uss(Ys.e_),
+               Xs = ss.uH.JR(Ys.e_);
```

#### 2928. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24976` → after: `L25215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25215) · [Before (L24976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24976)

```diff
-             JI ? eI.fluidIsWater && !lI || (eI.fluidIsWater = wI(WI.Ec.base, II.uc)) : eI.fluidIsWater = !1;
+             Ls ? Ys.fluidIsWater && !qs || (Ys.fluidIsWater = is(fs.Uq.base, ss.fN)) : Ys.fluidIsWater = !1;
```

#### 2929. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24978-L24980` → after: `L25217-L25222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25217-L25222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25217-L25222) · [Before (L24978-L24980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24978-L24980)

```diff
-             XI && !eI.underRequested && (eI.underRequested = !0, MI.e.preload(AI.b));
-             const EI = (XI || eI.eyeInWater) && qI(II, eI.pG, sI),
-               kI = WI.qX,
+             if (Fs && !Ys.underRequested) {
+               Ys.underRequested = !0;
+               for (const ss of Ns.d) rs.b.preload(ss)
+             }
+             const Os = (Fs || Ys.eyeInWater) && Vs(ss, Ys.e_, xs),
+               ps = fs.RL,
```

#### 2930. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24982` → after: `L25224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25224) · [Before (L24982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24982)

```diff
-             RI.nA({
+             ds.zE({
```

#### 2931. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24988` → after: `L25230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25230) · [Before (L24988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24988)

```diff
-               dD: bI,
+               rM: us,
```

#### 2932. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24991` → after: `L25233-L25234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25233-L25234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25233-L25234) · [Before (L24991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L24991)

```diff
-               Ge: OI,
+               y: Xs[1],
+               FX: Es,
```

#### 2933. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25000` → after: `L25243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25243) · [Before (L25000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25000)

```diff
-       return II.zK.iQI(RI).isAlive && sI.physicsState.type === QI.q.DEFAULT && !sI._flying && !II.bloxd.getResolvedPhysicsSettings(RI, sI.physicsState).disableFootstepSounds
+       return ss.uH.sBs(ds).isAlive && xs.physicsState.type === Bs.p.DEFAULT && !xs._flying && !ss.bloxd.getResolvedPhysicsSettings(ds, xs.physicsState).disableFootstepSounds
```

#### 2934. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25012` → after: `L25255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25255) · [Before (L25012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25012)

```diff
-       return zI(sI.Wk(WI, QI, TI)) || zI(sI.Wk(WI, QI + 1, TI))
+       return ws(xs.kF(fs, Bs, Gs)) || ws(xs.kF(fs, Bs + 1, Gs))
```

#### 2935. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25015` → after: `L25258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25258) · [Before (L25015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25015)

```diff
-   42325: (II, RI, sI) => {
+   42431: (ss, ds, xs) => {
```

#### 2936. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25017-L25018` → after: `L25260-L25261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25260-L25261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25260-L25261) · [Before (L25017-L25018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25017-L25018)

```diff
-       b: () => bI,
-       e: () => kI
+       e: () => us,
+       h: () => ps
```

#### 2937. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25020-L25031` → after: `L25263-L25274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25263-L25274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25263-L25274) · [Before (L25020-L25031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25020-L25031)

```diff
-     var WI = sI(237),
-       QI = sI(2868),
-       TI = sI(1611),
-       eI = sI(2260),
-       gI = sI(36396),
-       MI = sI(6003),
-       OI = sI(2862),
-       lI = sI(5513),
-       AI = sI(38883),
-       cI = sI(39156),
-       zI = sI(39172),
-       JI = sI(35);
+     var fs = xs(856),
+       Bs = xs(2822),
+       Gs = xs(1538),
+       Ys = xs(2162),
+       Xs = xs(36458),
+       rs = xs(5902),
+       Es = xs(2817),
+       qs = xs(5436),
+       Ns = xs(38869),
+       Ks = xs(39144),
+       ws = xs(39150),
+       Ls = xs(19);
```

#### 2938. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25053-L25054` → after: `L25296-L25297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25296-L25297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25296-L25297) · [Before (L25053-L25054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25053-L25054)

```diff
-         kI = new zI.d(eI, (() => 0), (II => {
-           (0, OI.c)("memory", II)
+         ps = new ws.c(Ys, (() => 0), (ss => {
+           (0, Es.f)("memory", ss)
```

#### 2939. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25058` → after: `L25301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25301) · [Before (L25058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25058)

```diff
-           const [RI, sI] = II.FA.yV, QI = Math.max(WI.i.defaultChunkHorizAddDistance, RI - qI);
+           const [ds, xs] = ss.mE.Wk, Bs = Math.max(fs.e.defaultChunkHorizAddDistance, ds - Vs);
```

#### 2940. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25064` → after: `L25307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25307) · [Before (L25064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25064)

```diff
-           return (0, MI.r)(QI), (0, MI.e)(II.FA, TI), (0, cI.o)(...(0, MI.i)(TI))
+           return (0, rs.l)(Bs), (0, rs.c)(ss.mE, Gs), (0, Ks.y)(...(0, rs.e)(Gs))
```

#### 2941. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25066` → after: `L25309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25309) · [Before (L25066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25066)

```diff
-         return null === sI ? (0, zI.j)(RI) && (gI = RI) : TI = -1 / 0, sI
+         return null === xs ? (0, ws.n)(ds) && (Xs = ds) : Gs = -1 / 0, xs
```

#### 2942. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25068-L25069` → after: `L25311-L25312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25311-L25312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25311-L25312) · [Before (L25068-L25069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25068-L25069)

```diff
-         1 === sI ? xI("shed", II, WI, RI.memoryBytes()) : console.warn(`wasm memory: shed again (${II}): shed ${sI}`, WI.wasmMemoryShed)
-       }), (() => II.FA.yV[0])), (0, QI.M)((() => {
+         1 === xs ? gs("shed", ss, fs, ds.memoryBytes()) : console.warn(`wasm memory: shed again (${ss}): shed ${xs}`, fs.wasmMemoryShed)
+       }), (() => ss.mE.Wk[0])), (0, Bs.Z)((() => {
```

#### 2943. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25076-L25078` → after: `L25319-L25321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25319-L25321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25319-L25321) · [Before (L25076-L25078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25076-L25078)

```diff
-       const bI = JI.m.subscribe("appManagerUpdated|gameState", (II => {
-         "inGame" === II && (JI.m.unsubscribe(bI), (0, lI.g)((() => {
-           kI.reserveAtJoin((0, zI.h)(RI.memoryBytes())), AI()
+       const us = Ls.k.subscribe("appManagerUpdated|gameState", (ss => {
+         "inGame" === ss && (Ls.k.unsubscribe(us), (0, qs.h)((() => {
+           ps.reserveAtJoin((0, ws.j)(ds.memoryBytes())), Ns()
```

#### 2944. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25102-L25104` → after: `L25345-L25347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25345-L25347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25345-L25347) · [Before (L25102-L25104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25102-L25104)

```diff
-         MI = `${(0,zI.A)(RI)} (${RI}): ${QI}`,
-         OI = `wasm_memory_${II}_${RI}_m${(0,AI.f)(WI)}`;
-       (0, TI.rq)(new Error(MI), {
+         rs = `${(0,ws.A)(ds)} (${ds}): ${Bs}`,
+         Es = `wasm_memory_${ss}_${ds}_m${(0,Ns.h)(fs)}`;
+       (0, Gs.Zw)(new Error(rs), {
```

#### 2945. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25112` → after: `L25355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25355) · [Before (L25112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25112)

```diff
-   41927: (II, RI, sI) => {
+   42019: (ss, ds, xs) => {
```

#### 2946. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25115` → after: `L25358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25358) · [Before (L25115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25115)

```diff
-       i: () => eI
+       f: () => Ys
```

#### 2947. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25117-L25118` → after: `L25360-L25361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25360-L25361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25360-L25361) · [Before (L25117-L25118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25117-L25118)

```diff
-     var WI = sI(40437),
-       QI = sI(4486);
+     var fs = xs(40457),
+       Bs = xs(4478);
```

#### 2948. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25123-L25124` → after: `L25366-L25367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25366-L25367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25366-L25367) · [Before (L25123-L25124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25123-L25124)

```diff
-       } = II.dA;
-       return "FJ" in RI && RI._gl.isContextLost()
+       } = ss.CE;
+       return "mK" in ds && ds._gl.isContextLost()
```

#### 2949. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25131` → after: `L25374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25374) · [Before (L25131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25131)

```diff
-       if (!("aU" in II)) {
+       if (!("f_" in ss)) {
```

#### 2950. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25134` → after: `L25377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25377) · [Before (L25134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25134)

```diff
-         const II = (0, QI.k)();
+         const ss = (0, Bs.j)();
```

#### 2951. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25137` → after: `L25380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25380) · [Before (L25137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25137)

```diff
-           gI = (0, WI.e)(RI);
+           Xs = (0, fs.d)(ds);
```

#### 2952. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25142-L25143` → after: `L25385-L25386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25385-L25386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25385-L25386) · [Before (L25142-L25143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25142-L25143)

```diff
-       const eI = II.iJ(),
-         gI = eI.FJ.add((() => {
+       const Ys = ss.IK(),
+         Xs = Ys.mK.add((() => {
```

#### 2953. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25150-L25151` → after: `L25393-L25394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25393-L25394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25393-L25394) · [Before (L25150-L25151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25150-L25151)

```diff
-         MI = II.aU.addOnce((() => {
-           eI.FJ.remove(gI)
+         rs = ss.f_.addOnce((() => {
+           Ys.mK.remove(Xs)
```

#### 2954. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25154` → after: `L25397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25397) · [Before (L25154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25154)

```diff
-         eI.FJ.remove(gI), II.aU.remove(MI)
+         Ys.mK.remove(Xs), ss.f_.remove(rs)
```

#### 2955. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25158` → after: `L25401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25401) · [Before (L25158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25158)

```diff
-   42451: (II, RI, sI) => {
+   42548: (ss, ds, xs) => {
```

#### 2956. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25164-L25171` → after: `L25407-L25414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25407-L25414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25407-L25414) · [Before (L25164-L25171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25164-L25171)

```diff
-     var WI = sI(197),
-       QI = sI(226),
-       TI = sI(1881),
-       eI = sI(2254),
-       gI = sI(1895),
-       MI = sI(39601),
-       OI = sI(795),
-       lI = sI(4503);
+     var fs = xs(724),
+       Bs = xs(849),
+       Gs = xs(1820),
+       Ys = xs(2156),
+       Xs = xs(1831),
+       rs = xs(39642),
+       Es = xs(1034),
+       qs = xs(4495);
```

#### 2957. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25174` → after: `L25417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25417) · [Before (L25174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25174)

```diff
-       (0, eI.reportClientError)("matchmake_failed", II, WI.k[WI.k.SHADER_PACK])
+       (0, Ys.reportClientError)("matchmake_failed", ss, fs.i[fs.i.SHADER_PACK])
```

#### 2958. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25192-L25193` → after: `L25435-L25436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25435-L25436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25435-L25436) · [Before (L25192-L25193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25192-L25193)

```diff
-         eI = (0, MI.b)();
-       WI && null !== eI && await gI.c.reportShaderPackSession(II, {
+         Ys = (0, rs.c)();
+       fs && null !== Ys && await Xs.b.reportShaderPackSession(ss, {
```

#### 2959. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25196` → after: `L25439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25439) · [Before (L25196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25196)

```diff
-         game: (0, TI.d)(RI, QI.B, "other"),
+         game: (0, Gs.f)(ds, Bs.C, "other"),
```

#### 2960. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25202` → after: `L25445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25445) · [Before (L25202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25202)

```diff
-   36501: (II, RI, sI) => {
+   36551: (ss, ds, xs) => {
```

#### 2961. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25207` → after: `L25450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25450) · [Before (L25207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25207)

```diff
-       e: () => WI
+       d: () => fs
```

#### 2962. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25210` → after: `L25453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25453) · [Before (L25210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25210)

```diff
-   42879: (II, RI, sI) => {
+   42977: (ss, ds, xs) => {
```

#### 2963. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25212-L25213` → after: `L25455-L25456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25455-L25456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25455-L25456) · [Before (L25212-L25213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25212-L25213)

```diff
-       e: () => eI,
-       g: () => gI,
+       b: () => Ys,
+       f: () => Xs,
```

#### 2964. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25225` → after: `L25468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25468) · [Before (L25225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25225)

```diff
-       return WI.set(II, (null !== (RI = WI.get(II)) && void 0 !== RI ? RI : 0) + 1), TI(), () => {
+       return fs.set(ss, (null !== (ds = fs.get(ss)) && void 0 !== ds ? ds : 0) + 1), Gs(), () => {
```

#### 2965. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25239` → after: `L25482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25482) · [Before (L25239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25239)

```diff
-   43028: (II, RI, sI) => {
+   43146: (ss, ds, xs) => {
```

#### 2966. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25277` → after: `L25520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25520) · [Before (L25277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25277)

```diff
-   43015: (II, RI, sI) => {
+   43129: (ss, ds, xs) => {
```

#### 2967. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25279` → after: `L25522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25522) · [Before (L25279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25279)

```diff
-       e: () => QI
+       d: () => Bs
```

#### 2968. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25281` → after: `L25524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25524) · [Before (L25281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25281)

```diff
-     var WI = sI(2399);
+     var fs = xs(2304);
```

#### 2969. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25284` → after: `L25527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25527) · [Before (L25284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25284)

```diff
-       return (0, WI.m)(II, RI) < sI
+       return (0, fs.q)(ss, ds) < xs
```

#### 2970. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25287` → after: `L25530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25530) · [Before (L25287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25287)

```diff
-   40165: (II, RI, sI) => {
+   40184: (ss, ds, xs) => {
```

#### 2971. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25289` → after: `L25532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25532) · [Before (L25289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25289)

```diff
-       c: () => WI.l
+       e: () => fs.f
```

#### 2972. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25291` → after: `L25534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25534) · [Before (L25291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25291)

```diff
-     var WI = sI(11309)
+     var fs = xs(11351)
```

#### 2973. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25293` → after: `L25536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25536) · [Before (L25293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25293)

```diff
-   40172: (II, RI, sI) => {
+   40188: (ss, ds, xs) => {
```

#### 2974. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25295` → after: `L25538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25538) · [Before (L25295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25295)

```diff
-       e: () => WI.r
+       d: () => fs.n
```

#### 2975. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25297` → after: `L25540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25540) · [Before (L25297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25297)

```diff
-     var WI = sI(40176)
+     var fs = xs(40190)
```

#### 2976. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25299` → after: `L25542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25542) · [Before (L25299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25299)

```diff
-   40156: (II, RI, sI) => {
+   40177: (ss, ds, xs) => {
```

#### 2977. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25303` → after: `L25546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25546) · [Before (L25303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25303)

```diff
-     const WI = [() => sI(40165).c, () => sI(40172).e, () => sI(39655).c, () => sI(40226).e, () => sI(40792).getCaughtUpMeshRotation, () => sI(40824).tickMovementPrePhysics, () => sI(40862).c, () => [sI(40916).tickMovementInputsPrePhysics, sI(40955).x, sI(41186).b, sI(41202).e], ( … [truncated]
+     const fs = [() => xs(40184).e, () => xs(40188).d, () => xs(39692).d, () => xs(40248).d, () => xs(40847).getCaughtUpMeshRotation, () => xs(40880).tickMovementPrePhysics, () => xs(40909).d, () => [xs(40971).tickMovementInputsPrePhysics, xs(41027).w, xs(41260).e, xs(41280).d], ( … [truncated]
```

#### 2978. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25306` → after: `L25549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25549) · [Before (L25306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25306)

```diff
-       return await II(), sI(43008)
+       return await ss(), xs(43121)
```

#### 2979. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25309` → after: `L25552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25552) · [Before (L25309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25309)

```diff
-   43008: (II, RI, sI) => {
+   43121: (ss, ds, xs) => {
```

#### 2980. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25311-L25312` → after: `L25554-L25555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25554-L25555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25554-L25555) · [Before (L25311-L25312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25311-L25312)

```diff
-       InGameUi: () => QI.d,
-       LobbyLeaderboard: () => rI.e,
+       InGameUi: () => Bs.b,
+       LobbyLeaderboard: () => cs.c,
```

#### 2981. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25319-L25326` → after: `L25562-L25569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25562-L25569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25562-L25569) · [Before (L25319-L25326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25319-L25326)

```diff
-     var WI = sI(39459),
-       QI = sI(39627),
-       TI = sI(1394),
-       eI = sI(2944),
-       gI = sI(11150),
-       MI = sI(1485),
-       OI = sI(1605),
-       lI = sI(8238);
+     var fs = xs(39501),
+       Bs = xs(39665),
+       Gs = xs(1339),
+       Ys = xs(2912),
+       Xs = xs(11193),
+       rs = xs(1446),
+       Es = xs(1536),
+       qs = xs(8247);
```

#### 2982. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25342-L25343` → after: `L25585-L25586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25585-L25586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25585-L25586) · [Before (L25342-L25343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25342-L25343)

```diff
-         const RI = "string" === typeof II ? II : JSON.stringify(II);
-         return Promise.reject(new Error(`Matchmake answer holds no seat (${typeof II}): ${String(RI).slice(0,150)}`))
+         const ds = "string" === typeof ss ? ss : JSON.stringify(ss);
+         return Promise.reject(new Error(`Matchmake answer holds no seat (${typeof ss}): ${String(ds).slice(0,150)}`))
```

#### 2983. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25348` → after: `L25591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25591) · [Before (L25348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25348)

```diff
-           if (II.aborted) return void WI((0, MI.i)(II));
+           if (ss.aborted) return void fs((0, rs.e)(ss));
```

#### 2984. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25351` → after: `L25594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25594) · [Before (L25351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25351)

```diff
-               QI.giveUp((0, MI.i)(II))
+               Bs.giveUp((0, rs.e)(ss))
```

#### 2985. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25362` → after: `L25605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25605) · [Before (L25362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25362)

```diff
-         return null !== (II = null === (RI = this.seatRequest) || void 0 === RI ? void 0 : RI.leg) && void 0 !== II ? II : this.lastLeg
+         return null !== (ss = null === (ds = this.seatRequest) || void 0 === ds ? void 0 : ds.leg) && void 0 !== ss ? ss : this.lastLeg
```

#### 2986. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25366` → after: `L25609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25609) · [Before (L25366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25366)

```diff
-         if (null !== sI && void 0 !== sI && sI.givenUp) throw new lI.h(sI.leg);
+         if (null !== xs && void 0 !== xs && xs.givenUp) throw new qs.i(xs.leg);
```

#### 2987. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25374` → after: `L25617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25617) · [Before (L25374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25374)

```diff
-           this.giveUp(new lI.h(this.leg))
+           this.giveUp(new qs.i(this.leg))
```

#### 2988. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25388` → after: `L25631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25631) · [Before (L25388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25388)

```diff
-             this.opened = !0, this.countdown.socketOpened(), (0, OI.I)("wasm_socket_open", performance.now())
+             this.opened = !0, this.countdown.socketOpened(), (0, Es.K)("wasm_socket_open", performance.now())
```

#### 2989. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25405-L25423` → after: `L25648-L25666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25648-L25666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25648-L25666) · [Before (L25405-L25423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25405-L25423)

```diff
-     var zI = sI(1475),
-       JI = sI(41894),
-       qI = sI(41954),
-       XI = sI(38872),
-       wI = sI(30),
-       EI = sI(39571),
-       kI = sI(39581),
-       bI = sI(4503),
-       xI = sI(36501),
-       SI = sI(873),
-       HI = sI(40449),
-       pI = sI(6201),
-       vI = sI(1686),
-       KI = sI(2854),
-       rI = sI(40144),
-       dI = sI(2452),
- ... (3 more removed lines; see GitHub link above)
+     var ws = xs(1429),
+       Ls = xs(41994),
+       Vs = xs(42052),
+       Fs = xs(38862),
+       is = xs(16),
+       Os = xs(39612),
+       ps = xs(39624),
+       us = xs(4495),
+       gs = xs(36551),
+       es = xs(1108),
+       Rs = xs(40469),
+       Ss = xs(6126),
+       bs = xs(1621),
+       Ws = xs(2807),
+       cs = xs(40173),
+       Hs = xs(2367),
+ ... (3 more added lines; see GitHub link above)
```

#### 2990. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25427-L25428` → after: `L25670-L25671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25670-L25671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25670-L25671) · [Before (L25427-L25428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25427-L25428)

```diff
-           const sI = (0, KI.h)();
-           if (!sI || null !== (RI = sI.zK.JQI(sI.pU)) && void 0 !== RI && RI.crouching) return !1;
+           const xs = (0, Ws.e)();
+           if (!xs || null !== (ds = xs.uH.vJs(xs.I5)) && void 0 !== ds && ds.crouching) return !1;
```

#### 2991. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25430` → after: `L25673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25673) · [Before (L25430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25430)

```diff
-           return (0, ZI.e)(WI.getLifeformEyePos(sI.pU, !1), II, WI.getBlockReach(sI.pU))
+           return (0, Ts.d)(fs.getLifeformEyePos(xs.I5, !1), ss, fs.getBlockReach(xs.I5))
```

#### 2992. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25437-L25439` → after: `L25680-L25682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25680-L25682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25680-L25682) · [Before (L25437-L25439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25437-L25439)

```diff
-               VO: !1,
-               Ke: II,
-               de: null
+               oB: !1,
+               gB: ss,
+               eB: null
```

#### 2993. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25441` → after: `L25684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25684) · [Before (L25441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25441)

```diff
-             (0, nI.sendColyMessage)(eI.Bh, {
+             (0, Us.sendColyMessage)(Ys.Xh, {
```

#### 2994. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25443-L25444` → after: `L25686-L25687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25686-L25687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25686-L25687) · [Before (L25443-L25444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25443-L25444)

```diff
-               mO: jI.e.DownFirePrimary
-             }, !0), (0, nI.sendColyMessage)(eI.Bh, {
+               lB: vs.d.DownFirePrimary
+             }, !0), (0, Us.sendColyMessage)(Ys.Xh, {
```

#### 2995. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25446` → after: `L25689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25689) · [Before (L25446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25446)

```diff
-               mO: jI.e.UpFirePrimary
+               lB: vs.d.UpFirePrimary
```

#### 2996. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25451` → after: `L25694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25694) · [Before (L25451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25451)

```diff
-     var FI = sI(437),
+     var Cs = xs(467),
```

#### 2997. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25453-L25454` → after: `L25696-L25697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25696-L25697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25696-L25697) · [Before (L25453-L25454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25453-L25454)

```diff
-       mI = sI(41615);
-     const VI = "custom-button-";
+       zs = xs(41679);
+     const as = "custom-button-";
```

#### 2998. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25457` → after: `L25700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25700) · [Before (L25457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25457)

```diff
-       (0, nI.sendColyMessage)(eI.Kh, II, !0)
+       (0, Us.sendColyMessage)(Ys.hi, ss, !0)
```

#### 2999. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25461-L25463` → after: `L25704-L25706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25704-L25706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25704-L25706) · [Before (L25461-L25463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25461-L25463)

```diff
-       (0, nI.sendColyMessage)(eI.Mh, {
-         UO: II,
-         GO: "a"
+       (0, Us.sendColyMessage)(Ys.ji, {
+         gr: ss,
+         er: "a"
```

#### 3000. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25468-L25469` → after: `L25711-L25712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25711-L25712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25711-L25712) · [Before (L25468-L25469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25468-L25469)

```diff
-         const RI = (0, KI.h)();
-         for (const sI of RI.inputs.down.eventNames()) sI.startsWith(VI) && RI.inputs.unbind(sI);
+         const ds = (0, Ws.e)();
+         for (const xs of ds.inputs.down.eventNames()) xs.startsWith(as) && ds.inputs.unbind(xs);
```

#### 3001. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25475` → after: `L25718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25718) · [Before (L25475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25475)

```diff
-           const II = VI + sI;
+           const ss = as + xs;
```

#### 3002. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25488` → after: `L25731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25731) · [Before (L25488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25488)

```diff
-         sI ? DI(VI + RI) : BI(VI + RI)
+         xs ? ls(as + ds) : os(as + ds)
```

#### 3003. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25491` → after: `L25734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25734) · [Before (L25491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25491)

```diff
-         mI.g.setMultiplierType(mI.e, II)
+         zs.g.setMultiplierType(zs.d, ss)
```

#### 3004. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25494-L25497` → after: `L25737-L25740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25737-L25740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25737-L25740) · [Before (L25494-L25497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25494-L25497)

```diff
-         (0, nI.sendColyMessage)(eI.kj);
-         const II = (0, KI.h)(),
-           RI = II.zK.Y5(II.pU);
-         RI && (iI().set(RI.qX, 0, 0, 0), iI().set(RI.m_, 0, 0, 0), iI().set(RI.B_, 0, 0, 0))
+         (0, Us.sendColyMessage)(Ys.Mj);
+         const ss = (0, Ws.e)(),
+           ds = ss.uH.Uss(ss.I5);
+         ds && (As().set(ds.RL, 0, 0, 0), As().set(ds.Fss, 0, 0, 0), As().set(ds.Oss, 0, 0, 0))
```

#### 3005. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25501-L25502` → after: `L25744-L25745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25744-L25745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25744-L25745) · [Before (L25501-L25502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25501-L25502)

```diff
-         RI = II, (0, nI.sendColyMessage)(eI.Gj, {
-           RA: RI
+         ds = ss, (0, Us.sendColyMessage)(Ys.ck, {
+           bX: ds
```

#### 3006. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25506-L25509` → after: `L25749-L25752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25749-L25752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25749-L25752) · [Before (L25506-L25509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25506-L25509)

```diff
-     var fI = sI(41374),
-       YI = sI(35),
-       UI = sI(39915),
-       GI = sI(2477);
+     var Is = xs(41440),
+       Qs = xs(19),
+       ks = xs(39952),
+       Ps = xs(2407);
```

#### 3007. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25535` → after: `L25778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25778) · [Before (L25535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25535)

```diff
-         lO: TI
+         Wr: Gs
```

#### 3008. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25562` → after: `L25805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25805) · [Before (L25562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25562)

```diff
-         lO: TI,
+         Wr: Gs,
```

#### 3009. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25576-L25578` → after: `L25819-L25821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25819-L25821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25819-L25821) · [Before (L25576-L25578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25576-L25578)

```diff
-         const II = (0, KI.h)(),
-           RI = II.pU;
-         if (!II.zK.EQI(RI)) return NI = {
+         const ss = (0, Ws.e)(),
+           ds = ss.I5;
+         if (!ss.uH.ZJs(ds)) return Ms = {
```

#### 3010. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25583` → after: `L25826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25826) · [Before (L25583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25583)

```diff
-         const sI = II.zK.XQI(RI),
+         const xs = ss.uH.TJs(ds),
```

#### 3011. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25591` → after: `L25834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25834) · [Before (L25591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25591)

```diff
-             } = WI.getRecipesForItem(RI, II.name)[II.lO];
+             } = fs.getRecipesForItem(ds, ss.name)[ss.Wr];
```

#### 3012. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25594` → after: `L25837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25837) · [Before (L25594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25594)

```diff
-               lO: II.lO,
+               Wr: ss.Wr,
```

#### 3013. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25606` → after: `L25849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25849) · [Before (L25606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25606)

```diff
-       }), [...GI.i, "syncedInvenFromServer", "craftingRecipesEdited", aI])
+       }), [...Ps.f, "syncedInvenFromServer", "craftingRecipesEdited", ts])
```

#### 3014. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25617` → after: `L25860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25860) · [Before (L25617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25617)

```diff
-         } = (0, KI.d)(), TI = (0, KI.h)().pU;
+         } = (0, Ws.d)(), Gs = (0, Ws.e)().I5;
```

#### 3015. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25628` → after: `L25871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25871) · [Before (L25628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25628)

```diff
-         for (let MI = 0; MI < UI.f; MI++) {
+         for (let rs = 0; rs < ks.g; rs++) {
```

#### 3016. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25650` → after: `L25893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25893) · [Before (L25650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25650)

```diff
-         uI = II, YI.m.QA(aI)
+         ns = ss, Qs.k.EE(ts)
```

#### 3017. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25655` → after: `L25898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25898) · [Before (L25655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25655)

```diff
-           lO: sI,
+           Wr: xs,
```

#### 3018. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25658` → after: `L25901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25901) · [Before (L25658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25658)

```diff
-         const QI = (0, KI.h)(),
+         const Bs = (0, Ws.e)(),
```

#### 3019. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25660-L25662` → after: `L25903-L25905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25903-L25905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25903-L25905) · [Before (L25660-L25662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25660-L25662)

```diff
-           gI = TI.craftingManager.craftItem(QI.pU, QI.zK.XQI(QI.pU), RI, sI, null !== WI && void 0 !== WI ? WI : 1 / 0);
-         if (gI.AO > 0) {
-           const II = TI.client.inventoryPrediction.record(fI.d.craft(TI.craftingManager, QI.pU, RI, sI, gI.AO));
+           Xs = Gs.craftingManager.craftItem(Bs.I5, Bs.uH.TJs(Bs.I5), ds, xs, null !== fs && void 0 !== fs ? fs : 1 / 0);
+         if (Xs.cr > 0) {
+           const ss = Gs.client.inventoryPrediction.record(Is.b.craft(Gs.craftingManager, Bs.I5, ds, xs, Xs.cr));
```

#### 3020. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25664-L25668` → after: `L25907-L25911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25907-L25911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25907-L25911) · [Before (L25664-L25668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25664-L25668)

```diff
-             (0, nI.sendColyMessage)(eI.Tg, {
-               OO: II,
-               lO: RI,
-               AO: sI,
-               Ee: WI
+             (0, Us.sendColyMessage)(Ys.oh, {
+               br: ss,
+               Wr: ds,
+               cr: xs,
+               uB: fs
```

#### 3021. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25670` → after: `L25913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25913) · [Before (L25670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25670)

```diff
-           }(RI, sI, gI.AO, II)
+           }(ds, xs, Xs.cr, ss)
```

#### 3022. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25681-L25682` → after: `L25924-L25925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25924-L25925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25924-L25925) · [Before (L25681-L25682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25681-L25682)

```diff
-           TI = (0, KI.h)(),
-           gI = QI.craftingManager.salvageItem(TI.zK.XQI(TI.pU), RI, sI, WI);
+           Gs = (0, Ws.e)(),
+           Xs = Bs.craftingManager.salvageItem(Gs.uH.TJs(Gs.I5), ds, xs, fs);
```

#### 3023. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25684-L25687` → after: `L25927-L25930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25927-L25930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25927-L25930) · [Before (L25684-L25687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25684-L25687)

```diff
-         return gI && (MI = RI, OI = WI, lI = QI.client.inventoryPrediction.record(fI.d.salvage(QI.craftingManager, RI, WI)), (0, nI.sendColyMessage)(eI.oj, {
-           Ll: MI,
-           Cl: OI,
-           Ee: lI
+         return Xs && (rs = ds, Es = fs, qs = Bs.client.inventoryPrediction.record(Is.b.salvage(Bs.craftingManager, ds, fs)), (0, Us.sendColyMessage)(Ys.Nj, {
+           zB: rs,
+           aB: Es,
+           uB: qs
```

#### 3024. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25697-L25700` → after: `L25940-L25943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25940-L25943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25940-L25943) · [Before (L25697-L25700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25697-L25700)

```diff
-         QI = RI, TI = sI, gI = WI, (0, nI.sendColyMessage)(eI.$g, {
-           mM: QI,
-           DM: TI,
-           VM: gI
+         Bs = ds, Gs = xs, Xs = fs, (0, Us.sendColyMessage)(Ys.zh, {
+           Hr: Bs,
+           Ur: Gs,
+           vr: Xs
```

#### 3025. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25704-L25708` → after: `L25947-L25951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25947-L25951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25947-L25951) · [Before (L25704-L25708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25704-L25708)

```diff
-     var RR = sI(40176),
-       sR = sI(40764),
-       WR = sI(237),
-       QR = sI(11309),
-       TR = sI(8205),
+     var xj = xs(40190),
+       fj = xs(40812),
+       Jj = xs(856),
+       Bj = xs(11351),
+       Gj = xs(8215),
```

#### 3026. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25710-L25714` → after: `L25953-L25957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25953-L25957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25953-L25957) · [Before (L25710-L25714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25710-L25714)

```diff
-       gR = sI(5984),
-       MR = sI(40771),
-       OR = sI(41352),
-       lR = sI(43018);
-     const AR = WR.i.entityInteractReach + 1;
+       Xj = xs(5881),
+       rj = xs(40821),
+       Ej = xs(41419),
+       qj = xs(43134);
+     const Nj = Jj.e.entityInteractReach + 1;
```

#### 3027. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25718` → after: `L25961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25961) · [Before (L25718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25718)

```diff
-       return null !== (RI = MR.e.aimsFromBody(II) ? II.iWI : null) && void 0 !== RI ? RI : II.camera.oII()
+       return null !== (ds = rj.b.aimsFromBody(ss) ? ss.sJs : null) && void 0 !== ds ? ds : ss.camera.Gds()
```

#### 3028. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25723-L25724` → after: `L25966-L25967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25966-L25967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25966-L25967) · [Before (L25723-L25724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25723-L25724)

```diff
-       const QI = (0, KI.h)(),
-         TI = null !== (RI = null === (sI = QI.zK.qQI(QI.pU)) || void 0 === sI ? void 0 : sI.selectedItem) && void 0 !== RI ? RI : null,
+       const Bs = (0, Ws.e)(),
+         Gs = null !== (ds = null === (xs = Bs.uH.UJs(Bs.I5)) || void 0 === xs ? void 0 : xs.selectedItem) && void 0 !== ds ? ds : null,
```

#### 3029. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25726` → after: `L25969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25969) · [Before (L25726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25726)

```diff
-       if ((0, gR.f)(null === TI || void 0 === TI ? void 0 : TI.typeObj.type) && QI.zK.JQI(QI.pU).crouching) return;
+       if ((0, Xj.c)(null === Gs || void 0 === Gs ? void 0 : Gs.typeObj.type) && Bs.uH.vJs(Bs.I5).crouching) return;
```

#### 3030. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25728` → after: `L25971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25971) · [Before (L25728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25728)

```diff
-         const RI = (0, KI.h)().zK.bII((0, KI.h)().pU).position;
+         const ds = (0, Ws.e)().uH.gjs((0, Ws.e)().I5).position;
```

#### 3031. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25732-L25734` → after: `L25975-L25977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25975-L25977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25975-L25977) · [Before (L25732-L25734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25732-L25734)

```diff
-       }(eI) ? KI.k.localPlayerPickActionHelper.pickCameraRayEntity(II, WR.i.entityInteractReach) : null;
-       return gI && (0, sR.f)(gI.eId) ? (0, sR.b)(gI.eId) : null !== (WI = function(II) {
-         const RI = (0, KI.h)(),
+       }(Ys) ? Ws.g.localPlayerPickActionHelper.pickCameraRayEntity(ss, Jj.e.entityInteractReach) : null;
+       return Xs && (0, fj.g)(Xs.eId) ? (0, fj.e)(Xs.eId) : null !== (fs = function(ss) {
+         const ds = (0, Ws.e)(),
```

#### 3032. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25736` → after: `L25979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25979) · [Before (L25736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25736)

```diff
-           WI = null === RI.iWI || II === RI.iWI ? RI.EWI : RI.pickBlock(null, II, sI.getBlockReach(RI.pU), RI.wWI);
+           fs = null === ds.sJs || ss === ds.sJs ? ds.Zfs : ds.pickBlock(null, ss, xs.getBlockReach(ds.I5), ds.yfs);
```

#### 3033. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25739` → after: `L25982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25982) · [Before (L25739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25739)

```diff
-           kRI: QI,
+           vds: Bs,
```

#### 3034. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25742` → after: `L25985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25985) · [Before (L25742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25742)

```diff
-         if ((0, QR.x)((0, QR.i)(QI))) return QR.l[QI].meta.open ? lR.d.close : lR.d.open;
+         if ((0, Bj.n)((0, Bj.d)(Bs))) return Bj.f[Bs].meta.open ? qj.h.close : qj.h.open;
```

#### 3035. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25746` → after: `L25989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25989) · [Before (L25746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25746)

```diff
-         if ((0, OR.j)(eI) || (0, OR.E)(eI, sI.playerCanChangePos(RI.pU, ...TI))) return lR.d.open;
+         if ((0, Ej.k)(Ys) || (0, Ej.z)(Ys, xs.playerCanChangePos(ds.I5, ...Gs))) return qj.h.open;
```

#### 3036. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25748` → after: `L25991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR25991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L25991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L25991) · [Before (L25748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25748)

```diff
-       }(II)) && void 0 !== WI ? WI : gI ? function(II, RI, sI) {
+       }(ss)) && void 0 !== fs ? fs : Xs ? function(ss, ds, xs) {
```

#### 3037. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25757-L25759` → after: `L26000-L26002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26000-L26002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26000-L26002) · [Before (L25757-L25759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25757-L25759)

```diff
-           OI = (0, OR.x)(eI, TI, RI);
-         if (null !== OI) return "Milk" === OI ? lR.d.milk : "Sheared" === (null === MI || void 0 === MI ? void 0 : MI.metaInfo) ? void 0 : lR.d.shear;
-         const lI = null !== (WI = null === MI || void 0 === MI ? void 0 : MI.ownerDbId) && void 0 !== WI ? WI : null,
+           Es = (0, Ej.w)(Ys, Gs, ds);
+         if (null !== Es) return "Milk" === Es ? qj.h.milk : "Sheared" === (null === rs || void 0 === rs ? void 0 : rs.metaInfo) ? void 0 : qj.h.shear;
+         const qs = null !== (fs = null === rs || void 0 === rs ? void 0 : rs.ownerDbId) && void 0 !== fs ? fs : null,
```

#### 3038. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25761-L25769` → after: `L26004-L26012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26004-L26012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26004-L26012) · [Before (L25761-L25769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25761-L25769)

```diff
-         if ((0, OR.i)(TI, eI)) {
-           if (null === lI && (0, OR.u)(TI, eI)) return lR.d.tame;
-           const II = null === lI && (0, OR.r)(TI, eI) ? (0, OR.B)(TI) : void 0;
-           return void 0 !== II ? (0, lR.u)(II) : AI && (0, OR.q)(TI, eI) ? lR.d.feed : void 0
-         }
-         const cI = (0, KI.h)(),
-           zI = cI.zK.aWI(cI.pU).physicsState.type === TR.q.DEFAULT,
-           JI = null === sI || (0, gR.f)(sI.typeObj.type);
-         return "Saddled" === (null === MI || void 0 === MI ? void 0 : MI.metaInfo) && zI && JI && (null === lI || AI) ? lR.d.ride : void 0
+         if ((0, Ej.j)(Gs, Ys)) {
+           if (null === qs && (0, Ej.v)(Gs, Ys)) return qj.h.tame;
+           const ss = null === qs && (0, Ej.r)(Gs, Ys) ? (0, Ej.y)(Gs) : void 0;
+           return void 0 !== ss ? (0, qj.s)(ss) : Ns && (0, Ej.o)(Gs, Ys) ? qj.h.feed : void 0
+         }
+         const Ks = (0, Ws.e)(),
+           ws = Ks.uH.qJs(Ks.I5).physicsState.type === Gj.p.DEFAULT,
+           Ls = null === xs || (0, Xj.c)(xs.typeObj.type);
+         return "Saddled" === (null === rs || void 0 === rs ? void 0 : rs.metaInfo) && ws && Ls && (null === qs || Ns) ? qj.h.ride : void 0
```

#### 3039. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25774` → after: `L26017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26017) · [Before (L25774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25774)

```diff
-       const sI = (0, KI.h)().zK.bII(II);
+       const xs = (0, Ws.e)().uH.gjs(ss);
```

#### 3040. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25780-L25781` → after: `L26023-L26024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26023-L26024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26023-L26024) · [Before (L25780-L25781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25780-L25781)

```diff
-       const QI = (0, KI.h)();
-       if (null !== (sI = QI.DX[QI.pU][II]) && void 0 !== sI && sI.interactable) return !0;
+       const Bs = (0, Ws.e)();
+       if (null !== (xs = Bs.sV[Bs.I5][ss]) && void 0 !== xs && xs.interactable) return !0;
```

#### 3041. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25786` → after: `L26029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26029) · [Before (L25786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25786)

```diff
-       return null !== TI && ((0, OR.i)(TI, RI) || null !== (0, OR.x)(RI, TI, 0) || "Saddled" === (null === (WI = eI.getColyseusEntity(II)) || void 0 === WI ? void 0 : WI.metaInfo))
+       return null !== Gs && ((0, Ej.j)(Gs, ds) || null !== (0, Ej.w)(ds, Gs, 0) || "Saddled" === (null === (fs = Ys.getColyseusEntity(ss)) || void 0 === fs ? void 0 : fs.metaInfo))
```

#### 3042. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25793` → after: `L26036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26036) · [Before (L25793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25793)

```diff
-         const RI = (0, KI.h)(),
+         const ds = (0, Ws.e)(),
```

#### 3043. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25797-L25798` → after: `L26040-L26041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26040-L26041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26040-L26041) · [Before (L25797-L25798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25797-L25798)

```diff
-           WI = RI.DX[RI.pU],
-           QI = RI.zK.bII(RI.pU).position,
+           fs = ds.sV[ds.I5],
+           Bs = ds.uH.gjs(ds.I5).position,
```

#### 3044. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25806` → after: `L26049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26049) · [Before (L25806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25806)

```diff
-           const [lI, AI, zI] = RI.zK.bII(cI).position, JI = sI.getColyseusEntity(cI);
+           const [qs, Ns, ws] = ds.uH.gjs(Ks).position, Ls = xs.getColyseusEntity(Ks);
```

#### 3045. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25818-L25819` → after: `L26061-L26062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26061-L26062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26061-L26062) · [Before (L25818-L25819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25818-L25819)

```diff
-       const sI = null === (RI = (0, KI.h)().zK.nQI(II)) || void 0 === RI ? void 0 : RI.lifeformType;
-       return eR.j.includes(sI) ? sI : null
+       const xs = null === (ds = (0, Ws.e)().uH.nJs(ss)) || void 0 === ds ? void 0 : ds.lifeformType;
+       return Yj.n.includes(xs) ? xs : null
```

#### 3046. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25821` → after: `L26064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26064) · [Before (L25821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25821)

```diff
-     var ER = sI(2473);
+     var Oj = xs(2396);
```

#### 3047. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25852` → after: `L26095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26095) · [Before (L25852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25852)

```diff
-         }, this.pickaxe = new lR.b, this.touchCandidates = new XR
+         }, this.pickaxe = new qj.e, this.touchCandidates = new Fj
```

#### 3048. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25856` → after: `L26099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26099) · [Before (L25856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25856)

```diff
-         const WI = (0, KI.h)(),
+         const fs = (0, Ws.e)(),
```

#### 3049. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25866-L25871` → after: `L26109-L26114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26109-L26114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26109-L26114) · [Before (L25866-L25871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25866-L25871)

```diff
-             const QI = RI ? cR(WI) : null !== (eI = WI.iWI) && void 0 !== eI ? eI : WI.camera.oII(),
-               AI = WI.zK.Fk(WI.pU),
-               cI = RI && null !== (gI = null === (MI = WI.EWI) || void 0 === MI ? void 0 : MI.kRI) && void 0 !== gI ? gI : 0,
-               zI = RI ? null === (OI = WI.zK.qQI(WI.pU)) || void 0 === OI || null === (lI = OI.selectedItem) || void 0 === lI ? void 0 : lI.name : void 0,
-               JI = RI && WI.zK.JQI(WI.pU).crouching,
-               qI = RI ? WI.camera.SII : 0,
+             const Bs = ds ? Kj(fs) : null !== (Ys = fs.sJs) && void 0 !== Ys ? Ys : fs.camera.Gds(),
+               Ns = fs.uH.JR(fs.I5),
+               Ks = ds && null !== (Xs = null === (rs = fs.Zfs) || void 0 === rs ? void 0 : rs.vds) && void 0 !== Xs ? Xs : 0,
+               ws = ds ? null === (Es = fs.uH.UJs(fs.I5)) || void 0 === Es || null === (qs = Es.selectedItem) || void 0 === qs ? void 0 : qs.name : void 0,
+               Ls = ds && fs.uH.vJs(fs.I5).crouching,
+               Vs = ds ? fs.camera.Rjs : 0,
```

#### 3050. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25878-L25879` → after: `L26121-L26122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26121-L26122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26121-L26122) · [Before (L25878-L25879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25878-L25879)

```diff
-                   const RI = (0, sR.m)(null, II);
-                   if (null !== RI) return (0, sR.b)(RI)
+                   const ds = (0, fj.l)(null, ss);
+                   if (null !== ds) return (0, fj.e)(ds)
```

#### 3051. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25882` → after: `L26125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26125) · [Before (L25882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25882)

```diff
-               II.shown === eI && II.label === (null !== WI && void 0 !== WI ? WI : null) || (II.shown = eI, II.label = null !== WI && void 0 !== WI ? WI : null, TI = !0)
+               ss.shown === Ys && ss.label === (null !== fs && void 0 !== fs ? fs : null) || (ss.shown = Ys, ss.label = null !== fs && void 0 !== fs ? fs : null, Gs = !0)
```

#### 3052. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25886` → after: `L26129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26129) · [Before (L25886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25886)

```diff
-         const AI = null === (RI = WI.EWI) || void 0 === RI ? void 0 : RI.kRI;
+         const Ns = null === (ds = fs.Zfs) || void 0 === ds ? void 0 : ds.vds;
```

#### 3053. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25891-L25892` → after: `L26134-L26135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26134-L26135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26134-L26135) · [Before (L25891-L25892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25891-L25892)

```diff
-           this.block.prevBlockId !== RI && (this.block.prevClientOptStr = `${II.rootName}CrosshairText`, this.block.prevBlockId = RI);
-           const sI = null !== (cI = QI.getClientPredictedOption(WI.pU, this.block.prevClientOptStr)) && void 0 !== cI ? cI : QI.getDefaultItemStat(RI, "CrosshairText");
+           this.block.prevBlockId !== ds && (this.block.prevClientOptStr = `${ss.rootName}CrosshairText`, this.block.prevBlockId = ds);
+           const xs = null !== (Ks = Bs.getClientPredictedOption(fs.I5, this.block.prevClientOptStr)) && void 0 !== Ks ? Ks : Bs.getDefaultItemStat(ds, "CrosshairText");
```

#### 3054. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25897-L25898` → after: `L26140-L26141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26140-L26141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26140-L26141) · [Before (L25897-L25898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25897-L25898)

```diff
-             const RI = (0, KI.h)(),
-               sI = RI.zK.mQI(RI.pU).fistItem;
+             const ds = (0, Ws.e)(),
+               xs = ds.uH.jBs(ds.I5).fistItem;
```

#### 3055. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25900` → after: `L26143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26143) · [Before (L25900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25900)

```diff
-             const WI = null !== sI.targetedPosition ? RI.Wk(sI.targetedPosition) : 0;
+             const fs = null !== xs.targetedPosition ? ds.kF(xs.targetedPosition) : 0;
```

#### 3056. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25903-L25905` → after: `L26146-L26148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26146-L26148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26146-L26148) · [Before (L25903-L25905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25903-L25905)

```diff
-             if (QI.getBlockTypeIsHarvestable(RI.pU, WI)) return null;
-             const TI = null !== (II = QI.getItemStat(RI.pU, WI, "harvestLevel")) && void 0 !== II ? II : 0;
-             return RR.u[TI] ? RR.u[TI] : null
+             if (Bs.getBlockTypeIsHarvestable(ds.I5, fs)) return null;
+             const Gs = null !== (ss = Bs.getItemStat(ds.I5, fs, "harvestLevel")) && void 0 !== ss ? ss : 0;
+             return xj.p[Gs] ? xj.p[Gs] : null
```

#### 3057. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25908` → after: `L26151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26151) · [Before (L25908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25908)

```diff
-         return this.target = (0, GI.s)(zI, {
+         return this.target = (0, Ps.v)(ws, {
```

#### 3058. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25912` → after: `L26155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26155) · [Before (L25912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25912)

```diff
-           blockText: null !== (sI = this.block.text) && void 0 !== sI ? sI : null,
+           blockText: null !== (xs = this.block.text) && void 0 !== xs ? xs : null,
```

#### 3059. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25921` → after: `L26164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26164) · [Before (L25921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25921)

```diff
-           return null !== (II = null === (RI = pR) || void 0 === RI ? void 0 : RI.target) && void 0 !== II ? II : bR
+           return null !== (ss = null === (ds = Sj) || void 0 === ds ? void 0 : ds.target) && void 0 !== ss ? ss : uj
```

#### 3060. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25926` → after: `L26169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26169) · [Before (L25926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25926)

```diff
-           const sI = (0, OI.Y)((() => {
+           const xs = (0, Es.X)((() => {
```

#### 3061. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25939` → after: `L26182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26182) · [Before (L25939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25939)

```diff
-     var rR = sI(40325);
+     var cj = xs(40366);
```

#### 3062. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25942` → after: `L26185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26185) · [Before (L25942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25942)

```diff
-       return (0, YI.o)(`otherEntitySettingsClientifiedEId|${(0,KI.h)().pU}|_isAlive`, II)
+       return (0, Qs.m)(`otherEntitySettingsClientifiedEId|${(0,Ws.e)().I5}|_isAlive`, ss)
```

#### 3063. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25949-L25951` → after: `L26192-L26194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26192-L26194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26192-L26194) · [Before (L25949-L25951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25949-L25951)

```diff
-             const sI = (0, KI.h)(),
-               WI = null === (II = sI.DX[sI.pU]) || void 0 === II ? void 0 : II[sI.pU];
-             return void 0 !== WI && "_isAlive" in WI && (null !== (RI = WI._isAlive) && void 0 !== RI ? RI : rR.b._isAlive)
+             const xs = (0, Ws.e)(),
+               fs = null === (ss = xs.sV[xs.I5]) || void 0 === ss ? void 0 : ss[xs.I5];
+             return void 0 !== fs && "_isAlive" in fs && (null !== (ds = fs._isAlive) && void 0 !== ds ? ds : cj.c._isAlive)
```

#### 3064. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25957` → after: `L26200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26200) · [Before (L25957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25957)

```diff
-         ironChestOpenRequested: (0, GI.e)("OpenIronChest", (function(II) {
+         ironChestOpenRequested: (0, Ps.d)("OpenIronChest", (function(ss) {
```

#### 3065. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25971` → after: `L26214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26214) · [Before (L25971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25971)

```diff
-           watch: II => (0, YI.o)("EffectUpdate", (RI => {
+           watch: ss => (0, Qs.m)("EffectUpdate", (ds => {
```

#### 3066. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25973` → after: `L26216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26216) · [Before (L25973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25973)

```diff
-               UR: sI,
+               Kj: xs,
```

#### 3067. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25976` → after: `L26219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26219) · [Before (L25976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25976)

```diff
-             (0, WI.n)(sI) && II(QI)
+             (0, fs.k)(xs) && ss(Bs)
```

#### 3068. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25987` → after: `L26230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26230) · [Before (L25987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25987)

```diff
-             fQ: sI,
+             xB: xs,
```

#### 3069. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25989` → after: `L26232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26232) · [Before (L25989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25989)

```diff
-             YQ: QI
+             fB: Bs
```

#### 3070. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L25996-L25997` → after: `L26239-L26240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26239-L26240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26239-L26240) · [Before (L25996-L25997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L25996-L25997)

```diff
-         this.inventoryOpen = !1, YI.m.subscribe("DropItemKeyPressed", (II => {
-           this.inventoryOpen ? YI.m.QA("DropInvenItem", II) : YI.m.QA("DropHotbarItem", II)
+         this.inventoryOpen = !1, Qs.k.subscribe("DropItemKeyPressed", (ss => {
+           this.inventoryOpen ? Qs.k.EE("DropInvenItem", ss) : Qs.k.EE("DropHotbarItem", ss)
```

#### 3071. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26004-L26008` → after: `L26247-L26251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26247-L26251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26247-L26251) · [Before (L26004-L26008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26004-L26008)

```diff
-     var CR = sI(41376),
-       FR = sI(41168),
-       iR = sI(41388),
-       mR = sI(42468),
-       VR = sI(1498);
+     var Zj = xs(41445),
+       Cj = xs(41237),
+       Aj = xs(41453),
+       zj = xs(42562),
+       aj = xs(439);
```

#### 3072. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26013` → after: `L26256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26256) · [Before (L26013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26013)

```diff
-         WI = sI.JA.metadatas[II];
+         fs = xs.pE.metadatas[ss];
```

#### 3073. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26015` → after: `L26258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26258) · [Before (L26015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26015)

```diff
-       const QI = (0, KI.h)().pU,
+       const Bs = (0, Ws.e)().I5,
```

#### 3074. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26021` → after: `L26264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26264) · [Before (L26021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26021)

```diff
-       const gI = null === (RI = KI.k.itemsClient[II]) || void 0 === RI ? void 0 : RI.armourReduction;
+       const Xs = null === (ds = Ws.g.itemsClient[ss]) || void 0 === ds ? void 0 : ds.armourReduction;
```

#### 3075. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26032` → after: `L26275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26275) · [Before (L26032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26032)

```diff
-             for (const RI of Object.keys((0, KI.d)().JA.metadatas)) {
+             for (const ds of Object.keys((0, Ws.d)().pE.metadatas)) {
```

#### 3076. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26037` → after: `L26280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26280) · [Before (L26037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26037)

```diff
-           }(), (0, GI.u)((II => {
+           }(), (0, Ps.x)((ss => {
```

#### 3077. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26054` → after: `L26297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26297) · [Before (L26054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26054)

```diff
-               QI = null === II ? null : (0, GI.s)(RI[WI], II);
+               Bs = null === ss ? null : (0, Ps.v)(ds[fs], ss);
```

#### 3078. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26071-L26072` → after: `L26314-L26315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26314-L26315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26314-L26315) · [Before (L26071-L26072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26071-L26072)

```diff
-       const II = (0, KI.h)();
-       return II.zK.EQI(II.pU) ? II.zK.wQI(II.pU) : null
+       const ss = (0, Ws.e)();
+       return ss.uH.ZJs(ss.I5) ? ss.uH.yJs(ss.I5) : null
```

#### 3079. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26079` → after: `L26322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26322) · [Before (L26079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26079)

```diff
-         attributes: (0, FR.d)(II.attributes)
+         attributes: (0, Cj.f)(ss.attributes)
```

#### 3080. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26085-L26086` → after: `L26328-L26329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26328-L26329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26328-L26329) · [Before (L26085-L26086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26085-L26086)

```diff
-       if (!II.VT || null === II.tT) return null;
-       const RI = [...II.tT];
+       if (!ss.pd || null === ss.gd) return null;
+       const ds = [...ss.gd];
```

#### 3081. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26088` → after: `L26331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26331) · [Before (L26088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26088)

```diff
-       if ("Iron" === II.DT) {
+       if ("Iron" === ss.ud) {
```

#### 3082. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26093` → after: `L26336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26336) · [Before (L26093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26093)

```diff
-           GM: [...null !== (WI = II.client.ironChestPasskeyCache.getCachedPasskeyForChest(RI)) && void 0 !== WI ? WI : [0, 0, 0, 0]]
+           YX: [...null !== (fs = ss.client.ironChestPasskeyCache.getCachedPasskeyForChest(ds)) && void 0 !== fs ? fs : [0, 0, 0, 0]]
```

#### 3083. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26099` → after: `L26342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26342) · [Before (L26099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26099)

```diff
-         type: II.DT,
+         type: ss.ud,
```

#### 3084. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26101` → after: `L26344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26344) · [Before (L26101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26101)

```diff
-         numSlots: II.VT.numSlots,
+         numSlots: ss.pd.numSlots,
```

#### 3085. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26125` → after: `L26368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26368) · [Before (L26125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26125)

```diff
-         displayName: null !== (RI = eI.attributes.customDisplayName) && void 0 !== RI ? RI : gI.getItemStat((0, KI.h)().pU, MI, "displayName"),
+         displayName: null !== (ds = Ys.attributes.customDisplayName) && void 0 !== ds ? ds : Xs.getItemStat((0, Ws.e)().I5, rs, "displayName"),
```

#### 3086. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26127` → after: `L26370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26370) · [Before (L26127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26127)

```diff
-         clipSize: null !== (sI = null !== (WI = null === (QI = eI.attributes.customAttributes.gunStats) || void 0 === QI ? void 0 : QI.clipSize) && void 0 !== WI ? WI : null === (TI = ER.c.get(`${MI}GunStats`)) || void 0 === TI ? void 0 : TI.clipSize) && void 0 !== sI ? sI : II.t … [truncated]
+         clipSize: null !== (xs = null !== (fs = null === (Bs = Ys.attributes.customAttributes.gunStats) || void 0 === Bs ? void 0 : Bs.clipSize) && void 0 !== fs ? fs : null === (Gs = Oj.c.get(`${rs}GunStats`)) || void 0 === Gs ? void 0 : Gs.clipSize) && void 0 !== xs ? xs : ss.t … [truncated]
```

#### 3087. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26144` → after: `L26387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26387) · [Before (L26144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26144)

```diff
-           II.VT ? RI = II.VT.items.map(UR) : II.inCreative && (GR ??= iR.d.map((II => ({
+           ss.pd ? ds = ss.pd.items.map(kj) : ss.inCreative && (Pj ??= Aj.d.map((ss => ({
```

#### 3088. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26147` → after: `L26390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26390) · [Before (L26147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26147)

```diff
-             attributes: (0, FR.h)(II)
+             attributes: (0, Cj.j)(ss)
```

#### 3089. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26158` → after: `L26401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26401) · [Before (L26158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26158)

```diff
-         }), [...GI.i, "chestToggleFromServer", "syncedInvenFromServer", hR], (0, GI.o)("creative")),
+         }), [...Ps.f, "chestToggleFromServer", "syncedInvenFromServer", jd], (0, Ps.n)("creative")),
```

#### 3090. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26172` → after: `L26415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26415) · [Before (L26172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26172)

```diff
-         }), [...GI.i, "localPlayerNewShotsLeft"], (0, GI.m)("DisplayName", "GunStats")),
+         }), [...Ps.f, "localPlayerNewShotsLeft"], (0, Ps.j)("DisplayName", "GunStats")),
```

#### 3091. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26178-L26179` → after: `L26421-L26422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26421-L26422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26421-L26422) · [Before (L26178-L26179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26178-L26179)

```diff
-               } = (0, KI.d)(), RI = (0, KI.h)().pU, sI = {};
-               for (const QI of Object.keys(RR.r)) II.getPossibleEnchantments(RI, QI).length > 0 && (sI[QI] = !0);
+               } = (0, Ws.d)(), ds = (0, Ws.e)().I5, xs = {};
+               for (const Bs of Object.keys(xj.n)) ss.getPossibleEnchantments(ds, Bs).length > 0 && (xs[Bs] = !0);
```

#### 3092. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26181` → after: `L26424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26424) · [Before (L26181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26181)

```diff
-               for (const QI of Object.keys(mR.g)) WI[QI] = !0;
+               for (const Bs of Object.keys(zj.h)) fs[Bs] = !0;
```

#### 3093. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26194` → after: `L26437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26437) · [Before (L26194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26194)

```diff
-             RI = (0, KI.h)().pU,
+             ds = (0, Ws.e)().I5,
```

#### 3094. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26201` → after: `L26444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26444) · [Before (L26201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26201)

```diff
-             publicLobby: (0, VR.L)((0, vI.b)().lobbyName),
+             publicLobby: (0, aj.G)((0, bs.d)().lobbyName),
```

#### 3095. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26204` → after: `L26447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26447) · [Before (L26204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26204)

```diff
-         }), ["connectedGameChanged"], (0, GI.m)("ShowInCreativeInven"))
+         }), ["connectedGameChanged"], (0, Ps.j)("ShowInCreativeInven"))
```

#### 3096. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26211-L26219` → after: `L26454-L26462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26454-L26462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26454-L26462) · [Before (L26211-L26219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26211-L26219)

```diff
-       hotbarSlotRequested: (0, GI.e)("setSelectedInventorySlotI"),
-       hotbarScrolled: (0, GI.e)("ScrollInventorySlot"),
-       hotbarDropRequested: (0, GI.e)("DropHotbarItem"),
-       inventoryDropRequested: (0, GI.e)("DropInvenItem"),
-       numberKeyPressed: (0, GI.e)("numkeyPressed"),
-       chestToggled: (0, GI.e)("chestToggleFromServer"),
-       chestRefreshed: (0, GI.e)("chestRefreshedFromServer", Rs),
-       inventorySynced: (0, GI.e)("syncedInvenFromServer", Rs),
-       enchantingTableOpened: (0, GI.e)("enchantingTable", (II => {
+       hotbarSlotRequested: (0, Ps.d)("setSelectedInventorySlotI"),
+       hotbarScrolled: (0, Ps.d)("ScrollInventorySlot"),
+       hotbarDropRequested: (0, Ps.d)("DropHotbarItem"),
+       inventoryDropRequested: (0, Ps.d)("DropInvenItem"),
+       numberKeyPressed: (0, Ps.d)("numkeyPressed"),
+       chestToggled: (0, Ps.d)("chestToggleFromServer"),
+       chestRefreshed: (0, Ps.d)("chestRefreshedFromServer", xd),
+       inventorySynced: (0, Ps.d)("syncedInvenFromServer", xd),
+       enchantingTableOpened: (0, Ps.d)("enchantingTable", (ss => {
```

#### 3097. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26222` → after: `L26465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26465) · [Before (L26222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26222)

```diff
-           Hl: sI
+           Yr: xs
```

#### 3098. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26232-L26233` → after: `L26475-L26476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26475-L26476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26475-L26476) · [Before (L26232-L26233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26232-L26233)

```diff
-       const II = (0, KI.h)();
-       return II.zK.wQI(II.pU)
+       const ss = (0, Ws.e)();
+       return ss.uH.yJs(ss.I5)
```

#### 3099. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26237` → after: `L26480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26480) · [Before (L26237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26237)

```diff
-         const RI = (0, KI.h)();
+         const ds = (0, Ws.e)();
```

#### 3100. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26239` → after: `L26482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26482) · [Before (L26239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26239)

```diff
-         RI.zK.XQI(RI.pU).setSelectedSlotIndex(II), sI = II, (0, nI.sendColyMessage)(eI.ji, sI)
+         ds.uH.TJs(ds.I5).setSelectedSlotIndex(ss), xs = ss, (0, Us.sendColyMessage)(Ys.Bi, xs)
```

#### 3101. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26275-L26277` → after: `L26518-L26520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26518-L26520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26518-L26520) · [Before (L26275-L26277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26275-L26277)

```diff
-         II = (0, KI.d)().client.inventoryPrediction.predict(fI.d.closeChest()), (0, nI.sendColyMessage)(eI.Hg, {
-           Ee: II
-         }), YI.m.QA(hR)
+         ss = (0, Ws.d)().client.inventoryPrediction.predict(Is.b.closeChest()), (0, Us.sendColyMessage)(Ys.eh, {
+           uB: ss
+         }), Qs.k.EE(jd)
```

#### 3102. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26285` → after: `L26528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26528) · [Before (L26285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26285)

```diff
-           GM: sI
+           YX: xs
```

#### 3103. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26288-L26290` → after: `L26531-L26533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26531-L26533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26531-L26533) · [Before (L26288-L26290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26288-L26290)

```diff
-           (0, nI.sendColyMessage)(eI.lg, {
-             rT: II,
-             GM: RI
+           (0, Us.sendColyMessage)(Ys.Dg, {
+             gf: ss,
+             YX: ds
```

#### 3104. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26297` → after: `L26540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR26540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L26540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/119.js#L26540) · [Before (L26297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/119.js#L26297)

```diff
-           GM: sI
+           YX: xs
```
