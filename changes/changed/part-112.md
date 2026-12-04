# Changed — Bundle Modifications Report (Part 112 / 167)

- **Updated at**: `2026-12-05T00:18 JST`
- **Part**: `112 / 167` (**415** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 111](part-111.md) · [Part 113 →](part-113.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/98.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb · continued)

- **File**: `bundles/bloxd.io/chunks/js/98.js` (4908 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1)

#### 2195. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16528-L16529` → after: `L16689-L16690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16689-L16690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16689-L16690) · [Before (L16528-L16529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16528-L16529)

```diff
-           UU.setInput(pU.i.GroundSpeed, uU), UU.setInput(pU.i.ForwardSpeed, FU), UU.setInput(pU.i.VerticalSpeed, tU), UU.setInput(pU.i.TurnRate, aU), UU.setInput(pU.i.OnGround, Math.abs(tU) < CU ? 1 : 0)
-         }(tU, ZU / FU, QU / FU, WU / FU, kU / FU), uU._snapNext ? (uU._snapNext = !1, tU.markDiscontinuity()) : tU.addTravel(QU < vU * ZU ? -ZU : ZU)
+           ss.setInput(Ys.g.GroundSpeed, ds), ss.setInput(Ys.g.ForwardSpeed, xs), ss.setInput(Ys.g.VerticalSpeed, fs), ss.setInput(Ys.g.TurnRate, Bs), ss.setInput(Ys.g.OnGround, Math.abs(fs) < ps ? 1 : 0)
+         }(fs, ys / xs, Cs / xs, Ks / xs, as / xs), ds._snapNext ? (ds._snapNext = !1, fs.markDiscontinuity()) : fs.addTravel(Cs < us * ys ? -ys : ys)
```

#### 2196. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16533-L16534` → after: `L16694-L16695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16694-L16695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16694-L16695) · [Before (L16533-L16534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16533-L16534)

```diff
-       if (!uU._isVehicle || (0, oU.d)(UU, uU.GV)) return Number.NaN;
-       const FU = UU.Gy.getState(uU.GV, "meshRotation");
+       if (!ds._isVehicle || (0, Ns.b)(ss, ds.e_)) return Number.NaN;
+       const xs = ss.uH.getState(ds.e_, "meshRotation");
```

#### 2197. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16538` → after: `L16699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16699) · [Before (L16538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16538)

```diff
-   41068: (UU, uU, FU) => {
+   40981: (ss, ds, xs) => {
```

#### 2198. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16552` → after: `L16713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16713) · [Before (L16552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16552)

```diff
-     var tU = FU(402),
+     var fs = xs(467),
```

#### 2199. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16554-L16559` → after: `L16715-L16720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16715-L16720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16715-L16720) · [Before (L16554-L16559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16554-L16559)

```diff
-       gU = FU(41077),
-       pU = FU(41083),
-       nU = FU(221),
-       NU = FU(41092),
-       dU = FU(40684),
-       AU = FU(40387);
+       Gs = xs(40990),
+       Ys = xs(40997),
+       Xs = xs(856),
+       rs = xs(41003),
+       Es = xs(40546),
+       qs = xs(40264);
```

#### 2200. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16590` → after: `L16751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16751) · [Before (L16590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16590)

```diff
-       return tU > FU ? FU / tU : 1
+       return fs > xs ? xs / fs : 1
```

#### 2201. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16656` → after: `L16817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16817) · [Before (L16656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16656)

```diff
-         const aU = UU.Gy.getState(uU, "smoothToServerPos");
+         const Bs = ss.uH.getState(ds, "smoothToServerPos");
```

#### 2202. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16658` → after: `L16819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16819) · [Before (L16658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16658)

```diff
-         uU = null === (tU = UU.Gy.DaU(uU)) || void 0 === tU ? void 0 : tU.Qx
+         ds = null === (fs = ss.uH.wBs(ds)) || void 0 === fs ? void 0 : fs.SK
```

#### 2203. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16668` → after: `L16829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16829) · [Before (L16668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16668)

```diff
-       return !(null === UU || void 0 === UU || !UU.isEnabled()) && (!("JY" in UU) || UU.isVisible && (null === uU || (0, NU.e)(UU, uU)))
+       return !(null === ss || void 0 === ss || !ss.isEnabled()) && (!("J_" in ss) || ss.isVisible && (null === ds || (0, rs.h)(ss, ds)))
```

#### 2204. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16673-L16675` → after: `L16834-L16836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16834-L16836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16834-L16836) · [Before (L16673-L16675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16673-L16675)

```diff
-       const FU = uU.GV;
-       if (UU.Gy.DaU(FU)) return;
-       const tU = UU.Gy.sUU(FU).XUU,
+       const xs = ds.e_;
+       if (ss.uH.wBs(xs)) return;
+       const fs = ss.uH.gjs(xs).Pjs,
```

#### 2205. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16679` → after: `L16840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16840) · [Before (L16679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16679)

```diff
-       UU.Gy.setPosition(FU, hU(uU._skipped, uU._clock.ms, cU)), GU(uU), kU.clear(), BU(UU, FU, tU[0] - aU, tU[1] - gU, tU[2] - pU)
+       ss.uH.setPosition(xs, bs(ds._skipped, ds._clock.ms, Hs)), Rs(ds), as.clear(), ls(ss, xs, fs[0] - Bs, fs[1] - Gs, fs[2] - Ys)
```

#### 2206. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16683-L16684` → after: `L16844-L16845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16844-L16845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16844-L16845) · [Before (L16683-L16684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16683-L16684)

```diff
-       const tU = UU.Gy.getState(uU, "smoothToServerPos");
-       return null !== tU && void 0 !== tU && tU._skipping && !UU.Gy.DaU(uU) ? hU(tU._skipped, tU._clock.ms, FU) : (aU().copy(FU, UU.Gy.mC(uU)), FU)
+       const fs = ss.uH.getState(ds, "smoothToServerPos");
+       return null !== fs && void 0 !== fs && fs._skipping && !ss.uH.wBs(ds) ? bs(fs._skipped, fs._clock.ms, xs) : (Bs().copy(xs, ss.uH.JR(ds)), xs)
```

#### 2207. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16688` → after: `L16849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16849) · [Before (L16688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16688)

```diff
-       return UU.Gy.ZtU(uU, "smoothToServerPos") ? rU(UU, uU, FU) : aU().add(FU, UU.Gy.sUU(uU).XUU, UU.aK)
+       return ss.uH.tfs(ds, "smoothToServerPos") ? As(ss, ds, xs) : Bs().add(xs, ss.uH.gjs(ds).Pjs, ss.fN)
```

#### 2208. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16690` → after: `L16851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16851) · [Before (L16690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16690)

```diff
-     const kU = new Set;
+     const as = new Set;
```

#### 2209. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16694-L16695` → after: `L16855-L16856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16855-L16856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16855-L16856) · [Before (L16694-L16695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16694-L16695)

```diff
-       if (0 === FU && 0 === tU && 0 === aU || kU.has(uU)) return;
-       kU.add(uU);
+       if (0 === xs && 0 === fs && 0 === Bs || as.has(ds)) return;
+       as.add(ds);
```

#### 2210. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16697-L16700` → after: `L16858-L16861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16858-L16861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16858-L16861) · [Before (L16697-L16700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16697-L16700)

```diff
-         Gy: nU
-       } = UU, NU = UU.Io.ZY, AU = nU.sUU(uU).XUU, oU = nU.daU(uU);
-       if (null !== oU && void 0 !== oU && oU.sgU) {
-         if (oU.sgU.GgU) {
+         uH: Xs
+       } = ss, rs = ss.CE.B_, qs = Xs.gjs(ds).Pjs, Ns = Xs.RJs(ds);
+       if (null !== Ns && void 0 !== Ns && Ns.zBs) {
+         if (Ns.zBs.aBs) {
```

#### 2211. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16704` → after: `L16865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16865) · [Before (L16704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16704)

```diff
-           NU.setPosition(oU.rY, AU[0] + UU[0], AU[1] + UU[1], AU[2] + UU[2])
+           rs.setPosition(Ns.Y_, qs[0] + ss[0], qs[1] + ss[1], qs[2] + ss[2])
```

#### 2212. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16710` → after: `L16871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16871) · [Before (L16710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16710)

```diff
-         (0, dU.q)(UU, UU.position.x + FU, UU.position.y + tU, UU.position.z + aU), UU.SaU()
+         (0, Es.s)(ss, ss.position.x + xs, ss.position.y + fs, ss.position.z + Bs), ss.MJs()
```

#### 2213. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16712` → after: `L16873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16873) · [Before (L16712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16712)

```diff
-       const WU = nU.getState(uU, nU.names.Xo);
+       const Ks = Xs.getState(ds, Xs.names.lE);
```

#### 2214. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16715-L16718` → after: `L16876-L16879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16876-L16879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16876-L16879) · [Before (L16715-L16718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16715-L16718)

```diff
-       KU && (0, dU.q)(KU, KU.position.x + FU, KU.position.y + tU, KU.position.z + aU);
-       for (const dU of nU.oV(nU.names.Wy))
-         if (dU.Qx === uU) {
-           const uU = nU.sUU(dU.GV).XUU,
+       ws && (0, Es.s)(ws, ws.position.x + xs, ws.position.y + fs, ws.position.z + Bs);
+       for (const Es of Xs.F_(Xs.names.iH))
+         if (Es.SK === ds) {
+           const ds = Xs.gjs(Es.e_).Pjs,
```

#### 2215. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16722` → after: `L16883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16883) · [Before (L16722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16722)

```diff
-           uU[0] += FU, uU[1] += tU, uU[2] += aU, BU(UU, dU.GV, uU[0] - gU, uU[1] - pU, uU[2] - NU)
+           ds[0] += xs, ds[1] += fs, ds[2] += Bs, ls(ss, Es.e_, ds[0] - Gs, ds[1] - Ys, ds[2] - rs)
```

#### 2216. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16727-L16728` → after: `L16888-L16889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16888-L16889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16888-L16889) · [Before (L16727-L16728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16727-L16728)

```diff
-       const tU = UU.TtU,
-         aU = UU.XUU,
+       const fs = ss.rJs,
+         Bs = ss.Pjs,
```

#### 2217. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16736-L16737` → after: `L16897-L16898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16897-L16898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16897-L16898) · [Before (L16736-L16737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16736-L16737)

```diff
-       const uU = UU.Io.ZY,
-         FU = UU.Gy.xaU(UU.Gy.names.Xo),
+       const ds = ss.CE.B_,
+         xs = ss.uH.HJs(ss.uH.names.lE),
```

#### 2218. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16764-L16765` → after: `L16925-L16926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16925-L16926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16925-L16926) · [Before (L16764-L16765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16764-L16765)

```diff
-         const tU = UU.Gy.daU(FU);
-         return !!tU && (null !== tU.rY ? uU.has(tU.rY) && uU.getActuallyVisible(tU.rY) : jU(tU.mesh, dU))
+         const fs = ss.uH.RJs(xs);
+         return !!fs && (null !== fs.Y_ ? ds.has(fs.Y_) && ds.getActuallyVisible(fs.Y_) : Zs(fs.mesh, Es))
```

#### 2219. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16771` → after: `L16932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16932) · [Before (L16771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16771)

```diff
-           tU.add(uU), uU = null === (FU = UU.Gy.DaU(uU)) || void 0 === FU ? void 0 : FU.Qx
+           fs.add(ds), ds = null === (xs = ss.uH.wBs(ds)) || void 0 === xs ? void 0 : xs.SK
```

#### 2220. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16779` → after: `L16940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16940) · [Before (L16779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16779)

```diff
-           const FU = UU.Io.vY(),
+           const xs = ss.CE.x_(),
```

#### 2221. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16782-L16784` → after: `L16943-L16945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16943-L16945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16943-L16945) · [Before (L16782-L16784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16782-L16784)

```diff
-           dU = null, UU.Io.EgU() ? dU = null !== (pU = FU.frustumPlanes) && void 0 !== pU ? pU : null : null !== aU && (gU.b.GetPlanesToRef(aU.getTransformationMatrix(), NU), dU = NU), EU(null === (uU = UU.Gy.DaU(UU.camera.vUU)) || void 0 === uU ? void 0 : uU.Qx);
-           for (const tU of UU.Gy.oV(UU.Gy.names.Wy)) PU(tU.GV) && EU(tU.Qx);
-           for (const tU of UU.Gy.oV("lineToEntity")) jU(tU._line, dU) && (EU(tU.GV), EU(tU._targetEId))
+           Es = null, ss.CE.mBs() ? Es = null !== (Ys = xs.frustumPlanes) && void 0 !== Ys ? Ys : null : null !== Bs && (Gs.d.GetPlanesToRef(Bs.getTransformationMatrix(), rs), Es = rs), Ws(null === (ds = ss.uH.wBs(ss.camera.pjs)) || void 0 === ds ? void 0 : ds.SK);
+           for (const fs of ss.uH.F_(ss.uH.names.iH)) Ss(fs.e_) && Ws(fs.SK);
+           for (const fs of ss.uH.F_("lineToEntity")) Zs(fs._line, Es) && (Ws(fs.e_), Ws(fs._targetEId))
```

#### 2222. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16801` → after: `L16962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16962) · [Before (L16801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16801)

```diff
-         vy: function(UU, uU) {
+         pH: function(ss, ds) {
```

#### 2223. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16804` → after: `L16965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16965) · [Before (L16804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16804)

```diff
-         qT: function(UU, uU) {
+         rD: function(ss, ds) {
```

#### 2224. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16807` → after: `L16968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16968) · [Before (L16807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16807)

```diff
-         Py: function(uU, FU) {
+         UH: function(ds, xs) {
```

#### 2225. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16810` → after: `L16971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16971) · [Before (L16810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16810)

```diff
-             gU = UU.aK;
+             Gs = ss.fN;
```

#### 2226. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16819` → after: `L16980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16980) · [Before (L16819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16819)

```diff
-               tU._awakeIndex >= 0 || MU(UU.Gy.sUU(tU.GV), tU.serverPosition, FU) || GU(tU)
+               fs._awakeIndex >= 0 || os(ss.uH.gjs(fs.e_), fs.serverPosition, xs) || Rs(fs)
```

#### 2227. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16826` → after: `L16987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16987) · [Before (L16826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16826)

```diff
-               oU = UU.Gy.sUU(FU.GV);
+               Ns = ss.uH.gjs(xs.e_);
```

#### 2228. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16832-L16834` → after: `L16993-L16995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16993-L16995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16993-L16995) · [Before (L16832-L16834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16832-L16834)

```diff
-             const KU = UU.Gy.daU(FU.GV);
-             if (!KU || !(null !== (pU = null === (NU = KU.sgU) || void 0 === NU ? void 0 : NU.GgU) && void 0 !== pU ? pU : null === (dU = KU.mesh) || void 0 === dU ? void 0 : dU.isEnabled())) {
-               FU._skipping = !1, UU.Gy.setPosition(FU.GV, AU);
+             const ws = ss.uH.RJs(xs.e_);
+             if (!ws || !(null !== (Ys = null === (rs = ws.zBs) || void 0 === rs ? void 0 : rs.aBs) && void 0 !== Ys ? Ys : null === (Es = ws.mesh) || void 0 === Es ? void 0 : Es.isEnabled())) {
+               xs._skipping = !1, ss.uH.setPosition(xs.e_, qs);
```

#### 2229. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16837-L16838` → after: `L16998-L16999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16998-L16999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L16998-L16999) · [Before (L16837-L16838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16837-L16838)

```diff
-             if (null !== KU.rY && cU(FU.GV, KU.rY)) {
-               yU(FU, oU.position, tU, uU), UU.Gy.setPosition(FU.GV, AU);
+             if (null !== ws.Y_ && Hs(xs.e_, ws.Y_)) {
+               cs(xs, Ns.position, fs, ds), ss.uH.setPosition(xs.e_, qs);
```

#### 2230. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16844` → after: `L17005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17005) · [Before (L16844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16844)

```diff
-             (eU > 100 || eU < LU) && aU().copy(xU, AU), UU.Gy.setPosition(FU.GV, xU)
+             (Fs > 100 || Fs < Vs) && Bs().copy(Ls, qs), ss.uH.setPosition(xs.e_, Ls)
```

#### 2231. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16850` → after: `L17011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17011) · [Before (L16850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16850)

```diff
-   41066: (UU, uU, FU) => {
+   40973: (ss, ds, xs) => {
```

#### 2232. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16857-L16859` → after: `L17018-L17020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17018-L17020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17018-L17020) · [Before (L16857-L16859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16857-L16859)

```diff
-     var tU = FU(2358),
-       aU = FU(40387);
-     var gU = FU(41068);
+     var fs = xs(2304),
+       Bs = xs(40264);
+     var Gs = xs(40981);
```

#### 2233. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16868-L16869` → after: `L17029-L17030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17029-L17030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17029-L17030) · [Before (L16868-L16869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16868-L16869)

```diff
-           rY: null,
-           sgU: null,
+           Y_: null,
+           zBs: null,
```

#### 2234. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16878` → after: `L17039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17039) · [Before (L16878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16878)

```diff
-         vy: function(UU, uU) {
+         pH: function(ss, ds) {
```

#### 2235. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16881-L16882` → after: `L17042-L17043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17042-L17043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17042-L17043) · [Before (L16881-L16882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16881-L16882)

```diff
-         Py: function(uU, FU) {
-           for (const tU of FU) UU.Gy.ZtU(tU.GV, "humanoidMesh") || NU(UU, tU, uU), tU.sgU.GgU && ((0, aU.pausesOutOfView)(UU, tU.GV, tU.rY) ? tU._pausedDt += uU : KU(UU, tU, uU))
+         UH: function(ds, xs) {
+           for (const fs of xs) ss.uH.tfs(fs.e_, "humanoidMesh") || rs(ss, fs, ds), fs.zBs.aBs && ((0, Bs.pausesOutOfView)(ss, fs.e_, fs.Y_) ? fs._pausedDt += ds : ws(ss, fs, ds))
```

#### 2236. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16888` → after: `L17049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17049) · [Before (L16888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16888)

```diff
-       const [tU, aU, pU] = (0, gU.getDrawnPosition)(UU, uU.GV, dU), nU = uU._drawnPosition;
+       const [fs, Bs, Ys] = (0, Gs.getDrawnPosition)(ss, ds.e_, Es), Xs = ds._drawnPosition;
```

#### 2237. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16900` → after: `L17061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17061) · [Before (L16900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16900)

```diff
-       const FU = UU.Gy.getState(uU, "updateWalkingState");
+       const xs = ss.uH.getState(ds, "updateWalkingState");
```

#### 2238. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16908-L16909` → after: `L17069-L17070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17069-L17070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17069-L17070) · [Before (L16908-L16909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16908-L16909)

```diff
-           const aU = uU.GV,
-             gU = UU.Gy.getState(aU, "humanoidMesh");
+           const Bs = ds.e_,
+             Gs = ss.uH.getState(Bs, "humanoidMesh");
```

#### 2239. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16912` → after: `L17073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17073) · [Before (L16912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16912)

```diff
-             const uU = UU.Gy.LaU(aU);
+             const ds = ss.uH.vJs(Bs);
```

#### 2240. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16915-L16917` → after: `L17076-L17078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17076-L17078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17076-L17078) · [Before (L16915-L16917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16915-L16917)

```diff
-               const gU = null === (FU = UU.Gy.DaU(uU)) || void 0 === FU ? void 0 : FU.Qx;
-               return null === (tU = null !== (aU = gU ? UU.Gy.LaU(gU) : null) && void 0 !== aU ? aU : UU.Gy.LaU(uU)) || void 0 === tU ? void 0 : tU.speed
-             }(UU, aU)) && void 0 !== pU ? pU : uU.speed, void(oU = null !== (nU = gU.maxWalkingAngleOverride) && void 0 !== nU ? nU : uU.crouching ? .5 : null)
+               const Gs = null === (xs = ss.uH.wBs(ds)) || void 0 === xs ? void 0 : xs.SK;
+               return null === (fs = null !== (Bs = Gs ? ss.uH.vJs(Gs) : null) && void 0 !== Bs ? Bs : ss.uH.vJs(ds)) || void 0 === fs ? void 0 : fs.speed
+             }(ss, Bs)) && void 0 !== Ys ? Ys : ds.speed, void(Ns = null !== (Xs = Gs.maxWalkingAngleOverride) && void 0 !== Xs ? Xs : ds.crouching ? .5 : null)
```

#### 2241. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16919` → after: `L17080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17080) · [Before (L16919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16919)

```diff
-           AU = uU.drawnSpeed, oU = null !== (FU = null === (tU = UU.Gy.getState(aU, "fourLeggedMesh")) || void 0 === tU ? void 0 : tU.maxWalkingAngleOverride) && void 0 !== FU ? FU : null
+           qs = ds.drawnSpeed, Ns = null !== (xs = null === (fs = ss.uH.getState(Bs, "fourLeggedMesh")) || void 0 === fs ? void 0 : fs.maxWalkingAngleOverride) && void 0 !== xs ? xs : null
```

#### 2242. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16926` → after: `L17087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17087) · [Before (L16926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16926)

```diff
-       const nU = (gU ? tU : 1.3 * pU) * FU / (2 * uU.walkingLegSwingDuration);
+       const Xs = (Gs ? fs : 1.3 * Ys) * xs / (2 * ds.walkingLegSwingDuration);
```

#### 2243. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16935` → after: `L17096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17096) · [Before (L16935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16935)

```diff
-       return null !== uU ? uU : (0, tU.i)(.16 * (UU - pU) + .9, .9, 1.4)
+       return null !== ds ? ds : (0, fs.g)(.16 * (ss - Ys) + .9, .9, 1.4)
```

#### 2244. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16943` → after: `L17104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17104) · [Before (L16943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16943)

```diff
-   41013: (UU, uU, FU) => {
+   40921: (ss, ds, xs) => {
```

#### 2245. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16946` → after: `L17107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17107) · [Before (L16946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16946)

```diff
-       f: () => pU
+       g: () => Ys
```

#### 2246. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16948` → after: `L17109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17109) · [Before (L16948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16948)

```diff
-     const tU = new(FU(39243).d)(new URL(FU.p + FU.u(62), FU.b), {
+     const fs = new(xs(39095).e)(new URL(xs.p + xs.u(62), xs.b), {
```

#### 2247. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16952-L16954` → after: `L17113-L17115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17113-L17115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17113-L17115) · [Before (L16952-L16954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16952-L16954)

```diff
-     var aU = FU(41022),
-       gU = FU(4676);
-     const pU = new aU.b((async () => {
+     var Bs = xs(40930),
+       Gs = xs(4575);
+     const Ys = new Bs.e((async () => {
```

#### 2248. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16972` → after: `L17133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17133) · [Before (L16972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16972)

```diff
-         const UU = await FU.e(264).then((() => FU(56623)));
+         const ss = await xs.e(264).then((() => xs(56439)));
```

#### 2249. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16986` → after: `L17147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17147) · [Before (L16986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16986)

```diff
-         UU instanceof ErrorEvent || (0, gU.d)("The world couldn't load. Refresh the page to keep playing.")
+         ss instanceof ErrorEvent || (0, Gs.c)("The world couldn't load. Refresh the page to keep playing.")
```

#### 2250. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16991` → after: `L17152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17152) · [Before (L16991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16991)

```diff
-   41280: (UU, uU, FU) => {
+   41194: (ss, ds, xs) => {
```

#### 2251. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16994-L16995` → after: `L17155-L17156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17155-L17156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17155-L17156) · [Before (L16994-L16995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16994-L16995)

```diff
-       h: () => pU,
-       l: () => nU,
+       f: () => Ys,
+       j: () => Xs,
```

#### 2252. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L16997-L16999` → after: `L17158-L17160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17158-L17160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17158-L17160) · [Before (L16997-L16999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L16997-L16999)

```diff
-       q: () => oU,
-       u: () => KU,
-       x: () => xU
+       n: () => Ns,
+       r: () => ws,
+       u: () => Ls
```

#### 2253. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17001` → after: `L17162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17162) · [Before (L17001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17001)

```diff
-     var tU = FU(11340);
+     var fs = xs(11378);
```

#### 2254. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17023` → after: `L17184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17184) · [Before (L17023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17023)

```diff
-         boxes: tU.p.map(aU),
+         boxes: fs.n.map(Bs),
```

#### 2255. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17028` → after: `L17189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17189) · [Before (L17028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17028)

```diff
-         boxes: tU.w.map(aU),
+         boxes: fs.q.map(Bs),
```

#### 2256. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17041-L17042` → after: `L17202-L17203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17202-L17203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17202-L17203) · [Before (L17041-L17042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17041-L17042)

```diff
-         inner: dU("innerStairs", tU.s.innerLeft),
-         outer: dU("outerStairs", tU.s.outerLeft)
+         inner: Es("innerStairs", fs.p.innerLeft),
+         outer: Es("outerStairs", fs.p.outerLeft)
```

#### 2257. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17045-L17046` → after: `L17206-L17207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17206-L17207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17206-L17207) · [Before (L17045-L17046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17045-L17046)

```diff
-         inner: dU("upsideDownInnerStairs", tU.y.innerLeft),
-         outer: dU("upsideDownOuterStairs", tU.y.outerLeft)
+         inner: Es("upsideDownInnerStairs", fs.t.innerLeft),
+         outer: Es("upsideDownOuterStairs", fs.t.outerLeft)
```

#### 2258. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17052` → after: `L17213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17213) · [Before (L17052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17052)

```diff
-           if (null === uU) return UU ? NU : nU;
+           if (null === ds) return ss ? rs : Xs;
```

#### 2259. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17057` → after: `L17218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17218) · [Before (L17057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17057)

```diff
-       return 0 === aU ? tU : {
+       return 0 === Bs ? fs : {
```

#### 2260. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17059` → after: `L17220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17220) · [Before (L17059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17059)

```diff
-         key: `${tU.key}|turn${aU}`,
+         key: `${fs.key}|turn${Bs}`,
```

#### 2261. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17100` → after: `L17261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17261) · [Before (L17100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17100)

```diff
-         throw new Error(`Box face ${uU} has no axis for uv ${UU}`)
+         throw new Error(`Box face ${ds} has no axis for uv ${ss}`)
```

#### 2262. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17156` → after: `L17317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17317) · [Before (L17156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17156)

```diff
-   40931: (UU, uU, FU) => {
+   40821: (ss, ds, xs) => {
```

#### 2263. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17158` → after: `L17319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17319) · [Before (L17158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17158)

```diff
-       d: () => dU
+       b: () => Es
```

#### 2264. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17160` → after: `L17321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17321) · [Before (L17160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17160)

```diff
-     var tU = FU(402),
+     var fs = xs(467),
```

#### 2265. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17162` → after: `L17323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17323) · [Before (L17162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17162)

```diff
-       gU = FU(40937);
+       Gs = xs(40828);
```

#### 2266. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17168` → after: `L17329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17329) · [Before (L17168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17168)

```diff
-       return dU.isCameraDetachedFromPlayer(UU) && null !== (uU = pU.get(UU)) && void 0 !== uU ? uU : null
+       return Es.isCameraDetachedFromPlayer(ss) && null !== (ds = Ys.get(ss)) && void 0 !== ds ? ds : null
```

#### 2267. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17173` → after: `L17334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17334) · [Before (L17173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17173)

```diff
-         return !UU.Gy.DaU(UU.camera.vUU)
+         return !ss.uH.wBs(ss.camera.pjs)
```

#### 2268. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17180` → after: `L17341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17341) · [Before (L17180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17180)

```diff
-         const nU = UU.Gy.DaU(UU.camera.vUU);
+         const Xs = ss.uH.wBs(ss.camera.pjs);
```

#### 2269. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17186` → after: `L17347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17347) · [Before (L17186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17186)

```diff
-           dU = UU.Io.puU().nuU;
+           Es = ss.CE.Lds().Vds;
```

#### 2270. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17188-L17189` → after: `L17349-L17350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17349-L17350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17349-L17350) · [Before (L17188-L17189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17188-L17189)

```diff
-           followEntity: nU.Qx,
-           ggU: nU.ggU,
+           followEntity: Xs.SK,
+           pBs: Xs.pBs,
```

#### 2271. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17191` → after: `L17352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17352) · [Before (L17191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17191)

```diff
-           savedZoomDistance: UU.camera.GUU,
+           savedZoomDistance: ss.camera.ejs,
```

#### 2272. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17193` → after: `L17354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17354) · [Before (L17193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17193)

```diff
-           facingMode: null !== (FU = gU.facingMode) && void 0 !== FU ? FU : "frozen",
+           facingMode: null !== (xs = Gs.facingMode) && void 0 !== xs ? xs : "frozen",
```

#### 2273. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17196-L17198` → after: `L17357-L17359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17357-L17359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17357-L17359) · [Before (L17196-L17198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17196-L17198)

```diff
-         }), UU.camera.GUU = 0, UU.camera.PUU = 0, dU[0] = 0, dU[1] = 0, UU.Gy.LaU(UU.pY).heading = NU.heading, UU.Gy.JV(UU.camera.vUU, UU.Gy.names.Wy);
-         const AU = null !== (aU = gU.position) && void 0 !== aU ? aU : UU.camera.OUU();
-         return UU.Gy.setPosition(UU.camera.vUU, [AU[0], AU[1], AU[2]]), tU(UU), !0
+         }), ss.camera.ejs = 0, ss.camera.Rjs = 0, Es[0] = 0, Es[1] = 0, ss.uH.vJs(ss.I5).heading = rs.heading, ss.uH.S_(ss.camera.pjs, ss.uH.names.iH);
+         const qs = null !== (Bs = Gs.position) && void 0 !== Bs ? Bs : ss.camera.jds();
+         return ss.uH.setPosition(ss.camera.pjs, [qs[0], qs[1], qs[2]]), fs(ss), !0
```

#### 2274. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17203` → after: `L17364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17364) · [Before (L17203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17203)

```diff
-         null === (uU = UU.Gy.kaU(UU.pY)) || void 0 === uU || uU.xWU()
+         null === (ds = ss.uH.dBs(ss.I5)) || void 0 === ds || ds.hNs()
```

#### 2275. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17213` → after: `L17374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17374) · [Before (L17213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17213)

```diff
-         return null !== (uU = null === (FU = NU(UU)) || void 0 === FU ? void 0 : FU.facing.heading) && void 0 !== uU ? uU : UU.camera.heading
+         return null !== (ds = null === (xs = rs(ss)) || void 0 === xs ? void 0 : xs.facing.heading) && void 0 !== ds ? ds : ss.camera.heading
```

#### 2276. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17218-L17219` → after: `L17379-L17380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17379-L17380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17379-L17380) · [Before (L17218-L17219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17218-L17219)

```diff
-         if (!FU) return aU().copy(uU, UU.camera.YUU());
-         const tU = (0, gU.b)(FU.facing.heading, FU.facing.pitch);
+         if (!xs) return Bs().copy(ds, ss.camera.Gds());
+         const fs = (0, Gs.d)(xs.facing.heading, xs.facing.pitch);
```

#### 2277. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17230-L17231` → after: `L17391-L17392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17391-L17392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17391-L17392) · [Before (L17230-L17231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17230-L17231)

```diff
-         UU.Gy.cV(UU.camera.vUU, UU.Gy.names.Wy, {
-           Qx: FU.followEntity,
+         ss.uH.R_(ss.camera.pjs, ss.uH.names.iH, {
+           SK: xs.followEntity,
```

#### 2278. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17233-L17235` → after: `L17394-L17396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17394-L17396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17394-L17396) · [Before (L17233-L17235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17233-L17235)

```diff
-           ggU: FU.ggU
-         }), UU.camera.GUU = FU.savedZoomDistance, UU.camera.PUU = FU.savedZoomDistance;
-         const aU = UU.Io.puU().nuU;
+           pBs: xs.pBs
+         }), ss.camera.ejs = xs.savedZoomDistance, ss.camera.Rjs = xs.savedZoomDistance;
+         const Bs = ss.CE.Lds().Vds;
```

#### 2279. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17239` → after: `L17400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17400) · [Before (L17239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17239)

```diff
-         return null !== (uU = null === (FU = NU(UU)) || void 0 === FU ? void 0 : FU.savedZoomDistance) && void 0 !== uU ? uU : 0
+         return null !== (ds = null === (xs = rs(ss)) || void 0 === xs ? void 0 : xs.savedZoomDistance) && void 0 !== ds ? ds : 0
```

#### 2280. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17242` → after: `L17403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17403) · [Before (L17242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17242)

```diff
-         return null !== (uU = null === (FU = NU(UU)) || void 0 === FU ? void 0 : FU.savedRigShift) && void 0 !== uU ? uU : nU
+         return null !== (ds = null === (xs = rs(ss)) || void 0 === xs ? void 0 : xs.savedRigShift) && void 0 !== ds ? ds : Xs
```

#### 2281. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17245-L17246` → after: `L17406-L17407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17406-L17407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17406-L17407) · [Before (L17245-L17246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17245-L17246)

```diff
-           tU = FU && UU.Gy.sUU(FU.followEntity);
-         return !!tU && (FU.ggU ? FU.ggU(uU, !0, FU.followOffset) : aU().copy(uU, FU.followOffset), aU().add(uU, tU.XUU, uU), !0)
+           fs = xs && ss.uH.gjs(xs.followEntity);
+         return !!fs && (xs.pBs ? xs.pBs(ds, !0, xs.followOffset) : Bs().copy(ds, xs.followOffset), Bs().add(ds, fs.Pjs, ds), !0)
```

#### 2282. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17255` → after: `L17416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17416) · [Before (L17255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17255)

```diff
-         return null !== (uU = null === (FU = NU(UU)) || void 0 === FU ? void 0 : FU.facing.pitch) && void 0 !== uU ? uU : UU.camera.pitch
+         return null !== (ds = null === (xs = rs(ss)) || void 0 === xs ? void 0 : xs.facing.pitch) && void 0 !== ds ? ds : ss.camera.pitch
```

#### 2283. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17259` → after: `L17420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17420) · [Before (L17259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17259)

```diff
-         return WU(UU) ? oU(UU, uU) : aU().copy(uU, UU.camera.YUU())
+         return Ks(ss) ? Ns(ss, ds) : Bs().copy(ds, ss.camera.Gds())
```

#### 2284. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17268` → after: `L17429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17429) · [Before (L17268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17268)

```diff
-         uU(UU) ? UU.Gy.setPosition(UU.camera.vUU, tU) : FU(UU, {
+         ds(ss) ? ss.uH.setPosition(ss.camera.pjs, fs) : xs(ss, {
```

#### 2285. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17273` → after: `L17434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17434) · [Before (L17273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17273)

```diff
-         const NU = UU.Gy.LaU(UU.pY);
+         const rs = ss.uH.vJs(ss.I5);
```

#### 2286. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17278` → after: `L17439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17439) · [Before (L17278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17278)

```diff
-   41098: (UU, uU, FU) => {
+   41010: (ss, ds, xs) => {
```

#### 2287. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17282` → after: `L17442-L17443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17442-L17443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17442-L17443) · [Before (L17282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17282)

```diff
-       f: () => dU
+       g: () => rs,
+       j: () => Es
```

#### 2288. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17284` → after: `L17445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17445) · [Before (L17284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17284)

```diff
-     var tU = FU(41100);
+     var fs = xs(41014);
```

#### 2289. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17293` → after: `L17454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17454) · [Before (L17293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17293)

```diff
-         Re: tU
+         RL: fs
```

#### 2290. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17327` → after: `L17488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17488) · [Before (L17327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17327)

```diff
-       return (uU, FU, aU) => UU.fo.gUU(uU, FU, aU) ? "ground" : UU.fo.kuU(uU, FU, aU) ? "water" === (0, tU.k)(UU.fo.aUU(uU, FU, aU)) ? "ground" : "hazard" : "empty"
+       return (ds, xs, Bs) => ss.mE.Bjs(ds, xs, Bs) ? "ground" : ss.mE.jxs(ds, xs, Bs) ? "water" === (0, fs.k)(ss.mE.Jjs(ds, xs, Bs)) ? "ground" : "hazard" : "empty"
```

#### 2291. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17330` → after: `L17491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17491) · [Before (L17330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17330)

```diff
-   41756: (UU, uU, FU) => {
+   41683: (ss, ds, xs) => {
```

#### 2292. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17332` → after: `L17493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17493) · [Before (L17332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17332)

```diff
-       c: () => SU
+       e: () => Ts
```

#### 2293. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17334-L17335` → after: `L17495-L17496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17495-L17496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17495-L17496) · [Before (L17334-L17335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17334-L17335)

```diff
-     var tU = FU(41561),
-       aU = FU(402),
+     var fs = xs(41472),
+       Bs = xs(467),
```

#### 2294. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17337-L17345` → after: `L17498-L17506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17498-L17506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17498-L17506) · [Before (L17337-L17345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17337-L17345)

```diff
-       pU = FU(221),
-       nU = FU(41759),
-       NU = FU(41584),
-       dU = FU(39648),
-       AU = FU(39651),
-       oU = FU(2823),
-       WU = FU(2944),
-       KU = FU(708),
-       xU = FU(3436);
+       Ys = xs(856),
+       Xs = xs(41692),
+       rs = xs(41504),
+       Es = xs(39486),
+       qs = xs(39488),
+       Ns = xs(2793),
+       Ks = xs(2912),
+       ws = xs(726),
+       Ls = xs(3409);
```

#### 2295. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17369` → after: `L17530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17530) · [Before (L17369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17369)

```diff
-           blendMode: xU.g.Standard
+           blendMode: Ls.f.Standard
```

#### 2296. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17372` → after: `L17533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17533) · [Before (L17372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17372)

```diff
-           UU.playParticleEffect(uU, nU ? FU : null)
+           ss.playParticleEffect(ds, Xs ? xs : null)
```

#### 2297. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17434-L17436` → after: `L17595-L17597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17595-L17597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17595-L17597) · [Before (L17434-L17436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17434-L17436)

```diff
-     var qU = FU(393),
-       CU = FU(717),
-       vU = FU(384);
+     var Os = xs(462),
+       ps = xs(735),
+       us = xs(456);
```

#### 2298. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17463` → after: `L17624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17624) · [Before (L17463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17463)

```diff
-         uK: 2.5,
+         jN: 2.5,
```

#### 2299. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17494` → after: `L17655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17655) · [Before (L17494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17494)

```diff
-           blendMode: xU.g.OneOne
+           blendMode: Ls.f.OneOne
```

#### 2300. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17613` → after: `L17774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17774) · [Before (L17613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17613)

```diff
-           uK: 0,
+           jN: 0,
```

#### 2301. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17631` → after: `L17792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17792) · [Before (L17631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17631)

```diff
-           uK: 0,
+           jN: 0,
```

#### 2302. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17651` → after: `L17812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17812) · [Before (L17651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17651)

```diff
-           uK: 0,
+           jN: 0,
```

#### 2303. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17710` → after: `L17871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17871) · [Before (L17710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17710)

```diff
-         ...Object.fromEntries(CU.v.map((UU => [(0, vU.ic)(UU), {
+         ...Object.fromEntries(ps.v.map((ss => [(0, us.Dc)(ss), {
```

#### 2304. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17830` → after: `L17991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17991) · [Before (L17830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17830)

```diff
-         ...Object.fromEntries(qU.j.map((UU => [UU, cU]))),
+         ...Object.fromEntries(Os.l.map((ss => [ss, Hs]))),
```

#### 2305. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17835` → after: `L17996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R17996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L17996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L17996) · [Before (L17835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17835)

```diff
-           uK: 0,
+           jN: 0,
```

#### 2306. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17844` → after: `L18005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18005) · [Before (L17844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17844)

```diff
-           uK: 0,
+           jN: 0,
```

#### 2307. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17870` → after: `L18031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18031) · [Before (L17870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17870)

```diff
-           uK: .05,
+           jN: .05,
```

#### 2308. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17886` → after: `L18047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18047) · [Before (L17886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17886)

```diff
-         this.bloxd = UU, this.eId = uU, this.XW = void 0, this.type = void 0, this.spawnTime = void 0, this.distToPlayerInterval = void 0, this.autoRemoveTimeout = void 0, this.XW = UU.XW, this.type = (0, tU.d)(FU).item, this.spawnTime = Date.now()
+         this.bloxd = ss, this.eId = ds, this.lq = void 0, this.type = void 0, this.spawnTime = void 0, this.distToPlayerInterval = void 0, this.autoRemoveTimeout = void 0, this.lq = ss.lq, this.type = (0, fs.g)(xs).item, this.spawnTime = Date.now()
```

#### 2309. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17890` → after: `L18051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18051) · [Before (L17890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17890)

```diff
-         this.XW.Gy.deleteEntity(this.eId)
+         this.lq.uH.deleteEntity(this.eId)
```

#### 2310. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17897` → after: `L18058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18058) · [Before (L17897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17897)

```diff
-           XW: uU
+           lq: ds
```

#### 2311. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17899` → after: `L18060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18060) · [Before (L17899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17899)

```diff
-           Gy: FU
+           uH: xs
```

#### 2312. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17904` → after: `L18065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18065) · [Before (L17904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17904)

```diff
-         FU.add([UU.x, UU.y, UU.z], aU, gU, null, null, !1, !1, this.eId), FU.cV(this.eId, FU.names.smoothToServerPos);
+         xs.add([ss.x, ss.y, ss.z], Bs, Gs, null, null, !1, !1, this.eId), xs.R_(this.eId, xs.names.smoothToServerPos);
```

#### 2313. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17907-L17910` → after: `L18068-L18071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18068-L18071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18068-L18071) · [Before (L17907-L17910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17907-L17910)

```diff
-         } = (0, tU.d)(UU.type);
-         if (null !== pU && tU.c.includes(this.type)) {
-           if (pU === uU.FY) return;
-           const UU = uU.tb[uU.pY][pU];
+         } = (0, fs.g)(ss.type);
+         if (null !== Ys && fs.e.includes(this.type)) {
+           if (Ys === ds.B5) return;
+           const ss = ds.sV[ds.I5][Ys];
```

#### 2314. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17913` → after: `L18074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18074) · [Before (L17913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17913)

```diff
-         FU.cV(this.eId, "doOnFirstTick", {
+         xs.R_(this.eId, "doOnFirstTick", {
```

#### 2315. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17915` → after: `L18076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18076) · [Before (L17915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17915)

```diff
-             FU.cV(this.eId, "hidingMeshManager", {
+             xs.R_(this.eId, "hidingMeshManager", {
```

#### 2316. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17917` → after: `L18078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18078) · [Before (L17917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17917)

```diff
-                 FU.cV(this.eId, FU.names.mesh, {
+                 xs.R_(this.eId, xs.names.mesh, {
```

#### 2317. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17919` → after: `L18080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18080) · [Before (L17919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17919)

```diff
-                   tAU: !1
+                   AEs: !1
```

#### 2318. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17923` → after: `L18084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18084) · [Before (L17923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17923)

```diff
-                 FU.JV(this.eId, FU.names.mesh)
+                 xs.S_(this.eId, xs.names.mesh)
```

#### 2319. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17934` → after: `L18095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18095) · [Before (L17934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17934)

```diff
-           XW: tU
+           lq: fs
```

#### 2320. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17936-L17937` → after: `L18097-L18098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18097-L18098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18097-L18098) · [Before (L17936-L17937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17936-L17937)

```diff
-           Gy: aU
-         } = tU, xU = tU.pY, qU = this.getSpawnPos(xU), CU = {
+           uH: Bs
+         } = fs, Ls = fs.I5, Os = this.getSpawnPos(Ls), ps = {
```

#### 2321. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17943` → after: `L18104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18104) · [Before (L17943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17943)

```diff
-               } = zU[this.type], NU = aU.mC(this.eId), qU = this.bloxd.getClosestSolidBlock(NU), [CU, vU, iU] = NU;
+               } = vs[this.type], rs = Bs.JR(this.eId), Os = this.bloxd.getClosestSolidBlock(rs), [ps, us, gs] = rs;
```

#### 2322. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17947-L17950` → after: `L18108-L18111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18108-L18111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18108-L18111) · [Before (L17947-L17950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17947-L17950)

```diff
-                 return void(0, oU.sendColyMessage)(WU.Vg, {
-                   ud: this.eId,
-                   Fd: NU,
-                   gd: UU
+                 return void(0, Ns.sendColyMessage)(Ks.Xg, {
+                   HB: this.eId,
+                   vB: rs,
+                   UB: ss
```

#### 2323. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17953` → after: `L18114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18114) · [Before (L17953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17953)

```diff
-               const sU = null !== (UU = nU.type) && void 0 !== UU ? UU : LU.Boom;
+               const es = null !== (ss = Xs.type) && void 0 !== ss ? ss : Vs.Boom;
```

#### 2324. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17955` → after: `L18116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18116) · [Before (L17955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17955)

```diff
-               const GU = aU.mC(xU),
+               const Rs = Bs.JR(Ls),
```

#### 2325. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17960` → after: `L18121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18121) · [Before (L17960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17960)

```diff
-               gU().Zp(GU, PU) < hU + 1 && dU.d.play((0, AU.f)("cannonFire"), null !== (yU = null !== (cU = nU.volume) && void 0 !== cU ? cU : zU[this.type].volume) && void 0 !== yU ? yU : 1, PU, hU, EU).rate(.8 + .2 * Math.random());
+               Gs().FX(Rs, Ss) < bs + 1 && Es.b.play((0, qs.e)("cannonFire"), null !== (cs = null !== (Hs = Xs.volume) && void 0 !== Hs ? Hs : vs[this.type].volume) && void 0 !== cs ? cs : 1, Ss, bs, Ws).rate(.8 + .2 * Math.random());
```

#### 2326. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17964` → after: `L18125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18125) · [Before (L17964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17964)

```diff
-                 if (gU().set(eU, 0, 0, 0), NU && !KU.n.includes(FU) && "Mesh" !== FU) return {
+                 if (Gs().set(Fs, 0, 0, 0), rs && !ws.l.includes(xs) && "Mesh" !== xs) return {
```

#### 2327. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17968` → after: `L18129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18129) · [Before (L17968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17968)

```diff
-                 const dU = UU.bloxd.isClient ? [...UU.Gy.mC(uU)] : UU.room.api.mC(uU);
+                 const Es = ss.bloxd.isClient ? [...ss.uH.JR(ds)] : ss.room.api.JR(ds);
```

#### 2328. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17974` → after: `L18135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18135) · [Before (L17974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17974)

```diff
-                   const aU = UU.Gy.I6(uU);
+                   const Bs = ss.uH.Uss(ds);
```

#### 2329. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17976` → after: `L18137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18137) · [Before (L17976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17976)

```diff
-                   aU && (gU = aU.ZW.vec[1] / 2);
+                   Bs && (Gs = Bs.Uq.vec[1] / 2);
```

#### 2330. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17983` → after: `L18144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18144) · [Before (L17983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17983)

```diff
-                   return tU >= nU ? pU : gU + (tU - FU) / (nU - FU) * (pU - gU)
+                   return fs >= Xs ? Ys : Gs + (fs - xs) / (Xs - xs) * (Ys - Gs)
```

#### 2331. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L17993-L17997` → after: `L18154-L18158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18154-L18158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18154-L18158) · [Before (L17993-L17997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L17993-L17997)

```diff
-               }(this.XW, xU, "Player", sU, null !== (uU = null === (FU = nU.knockbackFactor) || void 0 === FU ? void 0 : FU.terrain) && void 0 !== uU ? uU : 1, 2 * nU.power, PU, nU.ignoreProjectiles);
-               gU().scale(SU, SU, 1 / pU.e.clientTicksPerSecond), aU.I6(tU.pY).applyImpulse([SU[0], SU[1], SU[2]]), (0, oU.sendColyMessage)(WU.Vg, {
-                 ud: this.eId,
-                 Fd: NU,
-                 gd: SU
+               }(this.lq, Ls, "Player", es, null !== (ds = null === (xs = Xs.knockbackFactor) || void 0 === xs ? void 0 : xs.terrain) && void 0 !== ds ? ds : 1, 2 * Xs.power, Ss, Xs.ignoreProjectiles);
+               Gs().scale(Ts, Ts, 1 / Ys.e.clientTicksPerSecond), Bs.Uss(fs.I5).applyImpulse([Ts[0], Ts[1], Ts[2]]), (0, Ns.sendColyMessage)(Ks.Xg, {
+                 HB: this.eId,
+                 vB: rs,
+                 UB: Ts
```

#### 2332. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18003` → after: `L18164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18164) · [Before (L18003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18003)

```diff
-           aU.cV(this.eId, "doOnFirstTick", {
+           Bs.R_(this.eId, "doOnFirstTick", {
```

#### 2333. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18012-L18017` → after: `L18173-L18178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18173-L18178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18173-L18178) · [Before (L18012-L18017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18012-L18017)

```diff
-         this.eId = aU.add(qU, iU, sU, null, null, !0, !1).toString(), (0, oU.sendColyMessage)(WU.Wg, {
-             ud: this.eId,
-             GA: this.type,
-             PA: UU,
-             bp: this.XW.camera.cUU
-           }), dU.d.play((0, AU.f)("bow"), .6 * (null !== (uU = zU[this.type].volume) && void 0 !== uU ? uU : 1)).rate(.6 + .2 * Math.random()), aU.cV(this.eId, "doOnFirstTick", {
+         this.eId = Bs.add(Os, gs, es, null, null, !0, !1).toString(), (0, Ns.sendColyMessage)(Ks._g, {
+             HB: this.eId,
+             Rr: this.type,
+             Sr: ss,
+             pB: this.lq.camera.vjs
+           }), Es.b.play((0, qs.e)("bow"), .6 * (null !== (ds = vs[this.type].volume) && void 0 !== ds ? ds : 1)).rate(.6 + .2 * Math.random()), Bs.R_(this.eId, "doOnFirstTick", {
```

#### 2334. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18019` → after: `L18180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18180) · [Before (L18019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18019)

```diff
-               aU.cV(this.eId, "hidingMeshManager", {
+               Bs.R_(this.eId, "hidingMeshManager", {
```

#### 2335. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18021` → after: `L18182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18182) · [Before (L18021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18021)

```diff
-                   aU.cV(this.eId, aU.names.mesh, {
+                   Bs.R_(this.eId, Bs.names.mesh, {
```

#### 2336. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18023` → after: `L18184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18184) · [Before (L18023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18023)

```diff
-                     tAU: !0
+                     AEs: !0
```

#### 2337. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18027` → after: `L18188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18188) · [Before (L18027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18027)

```diff
-                   aU.JV(this.eId, aU.names.mesh)
+                   Bs.S_(this.eId, Bs.names.mesh)
```

#### 2338. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18035-L18036` → after: `L18196-L18197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18196-L18197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18196-L18197) · [Before (L18035-L18036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18035-L18036)

```diff
-             gU().sqrDist(aU.mC(this.eId), aU.mC(xU)) > 1e4 && ((0, oU.sendColyMessage)(WU._g, {
-               ud: this.eId
+             Gs().sqrDist(Bs.JR(this.eId), Bs.JR(Ls)) > 1e4 && ((0, Ns.sendColyMessage)(Ks.ch, {
+               HB: this.eId
```

#### 2339. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18039-L18040` → after: `L18200-L18201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18200-L18201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18200-L18201) · [Before (L18039-L18040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18039-L18040)

```diff
-             (0, oU.sendColyMessage)(WU._g, {
-               ud: this.eId
+             (0, Ns.sendColyMessage)(Ks.ch, {
+               HB: this.eId
```

#### 2340. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18042` → after: `L18203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18203) · [Before (L18042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18042)

```diff
-           }), null !== (FU = zU[this.type].autoRemoveAfterTime) && void 0 !== FU ? FU : 6e4, this.eId), aU.cV(this.eId, "collideTerrain", {
+           }), null !== (xs = vs[this.type].autoRemoveAfterTime) && void 0 !== xs ? xs : 6e4, this.eId), Bs.R_(this.eId, "collideTerrain", {
```

#### 2341. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18045` → after: `L18206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18206) · [Before (L18045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18045)

```diff
-               (0, NU.KAU)(aU.getState(this.eId, "physics"), aU.sUU(this.eId)), aU.PAU(this.eId, aU.sUU(this.eId));
+               (0, rs.nEs)(Bs.getState(this.eId, "physics"), Bs.gjs(this.eId)), Bs.Gqs(this.eId, Bs.gjs(this.eId));
```

#### 2342. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18047-L18048` → after: `L18208-L18209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18208-L18209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18208-L18209) · [Before (L18047-L18048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18047-L18048)

```diff
-                 tU = aU.I6(this.eId);
-               gU().length(tU.Re) > .1 && FU && ((0, nU.d)(this.XW, this.eId), !aU.ZtU(this.eId, "collideTerrain")) || (null === (UU = (uU = CU[this.type]).onHitTerrain) || void 0 === UU || UU.call(uU), FU && vU())
+                 fs = Bs.Uss(this.eId);
+               Gs().length(fs.RL) > .1 && xs && ((0, Xs.g)(this.lq, this.eId), !Bs.tfs(this.eId, "collideTerrain")) || (null === (ss = (ds = ps[this.type]).onHitTerrain) || void 0 === ss || ss.call(ds), xs && us())
```

#### 2343. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18050` → after: `L18211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18211) · [Before (L18050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18050)

```diff
-           }), aU.cV(this.eId, "collideEntitiesProjectile", {
+           }), Bs.R_(this.eId, "collideEntitiesProjectile", {
```

#### 2344. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18057-L18058` → after: `L18218-L18219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18218-L18219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18218-L18219) · [Before (L18057-L18058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18057-L18058)

```diff
-             const AU = UU.Gy.I6(uU),
-               oU = gU().copy(AU.Re, tU),
+             const qs = ss.uH.Uss(ds),
+               Ns = Gs().copy(qs.RL, fs),
```

#### 2345. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18060-L18061` → after: `L18221-L18222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18221-L18222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18221-L18222) · [Before (L18060-L18061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18060-L18061)

```diff
-             gU().normalize(oU, oU), gU().scale(oU, oU, WU.speed * NU), AU.gravityMultiplier = (null !== (aU = WU.gravityMult) && void 0 !== aU ? aU : 1) * dU, AU.YA = .02, AU.uK = (null !== (pU = WU.uK) && void 0 !== pU ? pU : .1) * AU.YA, AU.fluidDrag = null !== (nU = WU.fluidDr … [truncated]
-           }(this.XW, this.eId, this.type, this.XW.camera.cUU)
+             Gs().normalize(Ns, Ns), Gs().scale(Ns, Ns, Ks.speed * rs), qs.gravityMultiplier = (null !== (Bs = Ks.gravityMult) && void 0 !== Bs ? Bs : 1) * Es, qs.BX = .02, qs.jN = (null !== (Ys = Ks.jN) && void 0 !== Ys ? Ys : .1) * qs.BX, qs.fluidDrag = null !== (Xs = Ks.fluidDr … [truncated]
+           }(this.lq, this.eId, this.type, this.lq.camera.vjs)
```

#### 2346. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18065` → after: `L18226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18226) · [Before (L18065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18065)

```diff
-         if ("torso" === zU[this.type].spawnOffset) uU = gU().clone(this.XW.Gy.mC(UU)), uU[1] += pU.e.Eb / 2;
+         if ("torso" === vs[this.type].spawnOffset) ds = Gs().clone(this.lq.uH.JR(ss)), ds[1] += Ys.e.gV / 2;
```

#### 2347. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18072-L18073` → after: `L18233-L18234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18233-L18234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18233-L18234) · [Before (L18072-L18073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18072-L18073)

```diff
-           width: null !== (UU = null !== (uU = null === (FU = zU[this.type]) || void 0 === FU ? void 0 : FU.collisionWidth) && void 0 !== uU ? uU : null === (tU = zU[this.type]) || void 0 === tU ? void 0 : tU.collisionHeight) && void 0 !== UU ? UU : .1,
-           height: null !== (aU = null !== (gU = null === (pU = zU[this.type]) || void 0 === pU ? void 0 : pU.collisionHeight) && void 0 !== gU ? gU : null === (nU = zU[this.type]) || void 0 === nU ? void 0 : nU.collisionWidth) && void 0 !== aU ? aU : .1
+           width: null !== (ss = null !== (ds = null === (xs = vs[this.type]) || void 0 === xs ? void 0 : xs.collisionWidth) && void 0 !== ds ? ds : null === (fs = vs[this.type]) || void 0 === fs ? void 0 : fs.collisionHeight) && void 0 !== ss ? ss : .1,
+           height: null !== (Bs = null !== (Gs = null === (Ys = vs[this.type]) || void 0 === Ys ? void 0 : Ys.collisionHeight) && void 0 !== Gs ? Gs : null === (Xs = vs[this.type]) || void 0 === Xs ? void 0 : Xs.collisionWidth) && void 0 !== Bs ? Bs : .1
```

#### 2348. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18078` → after: `L18239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18239) · [Before (L18078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18078)

```diff
-   40920: (UU, uU, FU) => {
+   40812: (ss, ds, xs) => {
```

#### 2349. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18082-L18083` → after: `L18242-L18244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18242-L18244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18242-L18244) · [Before (L18082-L18083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18082-L18083)

```diff
-       f: () => aU,
-       g: () => nU
+       g: () => Ys,
+       k: () => Bs,
+       l: () => Xs
```

#### 2350. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18085` → after: `L18246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18246) · [Before (L18085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18085)

```diff
-     var tU = FU(2841);
+     var fs = xs(2807);
```

#### 2351. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18089-L18090` → after: `L18250-L18251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18250-L18251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18250-L18251) · [Before (L18089-L18090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18089-L18090)

```diff
-       const aU = (0, tU.i)();
-       return null !== (uU = null === (FU = aU.tb[aU.pY][UU]) || void 0 === FU ? void 0 : FU.canAttack) && void 0 !== uU && uU || pU(UU)
+       const Bs = (0, fs.e)();
+       return null !== (ds = null === (xs = Bs.sV[Bs.I5][ss]) || void 0 === xs ? void 0 : xs.canAttack) && void 0 !== ds && ds || Ys(ss)
```

#### 2352. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18095-L18096` → after: `L18256-L18257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18256-L18257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18256-L18257) · [Before (L18095-L18096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18095-L18096)

```diff
-       const aU = (0, tU.i)();
-       return null !== (uU = null === (FU = aU.tb[aU.pY][UU]) || void 0 === FU ? void 0 : FU.interactionPrompt) && void 0 !== uU ? uU : null
+       const Bs = (0, fs.e)();
+       return null !== (ds = null === (xs = Bs.sV[Bs.I5][ss]) || void 0 === xs ? void 0 : xs.interactionPrompt) && void 0 !== ds ? ds : null
```

#### 2353. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18102-L18103` → after: `L18263-L18264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18263-L18264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18263-L18264) · [Before (L18102-L18103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18102-L18103)

```diff
-       const aU = (0, tU.i)();
-       return null !== (uU = null === (FU = aU.tb[aU.pY][UU]) || void 0 === FU ? void 0 : FU.interactable) && void 0 !== uU && uU
+       const Bs = (0, fs.e)();
+       return null !== (ds = null === (xs = Bs.sV[Bs.I5][ss]) || void 0 === xs ? void 0 : xs.interactable) && void 0 !== ds && ds
```

#### 2354. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18109-L18110` → after: `L18270-L18271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18270-L18271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18270-L18271) · [Before (L18109-L18110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18109-L18110)

```diff
-           const UU = (0, tU.i)(),
-             uU = UU.tb[UU.pY];
+           const ss = (0, fs.e)(),
+             ds = ss.sV[ss.I5];
```

#### 2355. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18117` → after: `L18278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18278) · [Before (L18117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18117)

```diff
-       const gU = null !== UU && void 0 !== UU ? UU : tU.k.localPlayerPickActionHelper;
+       const Gs = null !== ss && void 0 !== ss ? ss : fs.g.localPlayerPickActionHelper;
```

#### 2356. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18119-L18121` → after: `L18280-L18282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18280-L18282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18280-L18282) · [Before (L18119-L18121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18119-L18121)

```diff
-       const nU = (0, tU.i)(),
-         NU = null !== (FU = gU.getPickEntityResult(null !== (aU = null !== uU && void 0 !== uU ? uU : nU.rtU) && void 0 !== aU ? aU : nU.camera.YUU())) && void 0 !== FU ? FU : null;
-       return pU(NU) ? NU : null
+       const Xs = (0, fs.e)(),
+         rs = null !== (xs = Gs.getPickEntityResult(null !== (Bs = null !== ds && void 0 !== ds ? ds : Xs.sJs) && void 0 !== Bs ? Bs : Xs.camera.Gds())) && void 0 !== xs ? xs : null;
+       return Ys(rs) ? rs : null
```

#### 2357. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18124` → after: `L18285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18285) · [Before (L18124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18124)

```diff
-   40461: (UU, uU, FU) => {
+   40334: (ss, ds, xs) => {
```

#### 2358. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18126` → after: `L18287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18287) · [Before (L18126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18126)

```diff
-       d: () => AU
+       c: () => qs
```

#### 2359. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18128-L18130` → after: `L18289-L18291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18289-L18291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18289-L18291) · [Before (L18128-L18130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18128-L18130)

```diff
-     var tU = FU(3436),
-       aU = FU(40453),
-       gU = FU(40463);
+     var fs = xs(3409),
+       Bs = xs(40330),
+       Gs = xs(40337);
```

#### 2360. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18134` → after: `L18295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18295) · [Before (L18134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18134)

```diff
-         this.XW = UU, this.now = uU, this.animations = new Map, this.warned = new Set
+         this.lq = ss, this.now = ds, this.animations = new Map, this.warned = new Set
```

#### 2361. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18143` → after: `L18304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18304) · [Before (L18143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18143)

```diff
-         "clip" === (null === oU || void 0 === oU ? void 0 : oU.kind) && (null === AU || void 0 === AU || null === (WU = AU.getRigController()) || void 0 === WU || WU.stopClip(oU.SU));
+         "clip" === (null === Ns || void 0 === Ns ? void 0 : Ns.kind) && (null === qs || void 0 === qs || null === (Ks = qs.getRigController()) || void 0 === Ks || Ks.stopClip(Ns.iJ));
```

#### 2362. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18145-L18146` → after: `L18306-L18307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18306-L18307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18306-L18307) · [Before (L18145-L18146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18145-L18146)

```diff
-           zU: tU,
-           JU: Math.max(gU, 0),
+           VJ: fs,
+           FJ: Math.max(Gs, 0),
```

#### 2363. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18154` → after: `L18315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18315) · [Before (L18154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18154)

```diff
-         if (null === AU || void 0 === AU || AU.stopAnimation(uU), null === NU || uU !== aU.d.Custom) return void this.forget(UU, uU);
+         if (null === qs || void 0 === qs || qs.stopAnimation(ds), null === rs || ds !== Bs.f.Custom) return void this.forget(ss, ds);
```

#### 2364. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18157-L18158` → after: `L18318-L18319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18318-L18319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18318-L18319) · [Before (L18157-L18158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18157-L18158)

```diff
-           SU: NU,
-           ZU: Math.max(dU, 0),
+           iJ: rs,
+           OJ: Math.max(Es, 0),
```

#### 2365. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18162` → after: `L18323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18323) · [Before (L18162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18162)

```diff
-         const LU = null !== (nU = null === AU || void 0 === AU ? void 0 : AU.getRigController()) && void 0 !== nU ? nU : null;
+         const Vs = null !== (Xs = null === qs || void 0 === qs ? void 0 : qs.getRigController()) && void 0 !== Xs ? Xs : null;
```

#### 2366. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18173-L18174` → after: `L18334-L18335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18334-L18335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18334-L18335) · [Before (L18173-L18174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18173-L18174)

```diff
-             JU: nU,
-             zU: NU,
+             FJ: Xs,
+             VJ: rs,
```

#### 2367. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18176` → after: `L18337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18337) · [Before (L18176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18176)

```diff
-           } = pU, AU = (0, gU.c)(FU, NU, tU - dU, nU);
+           } = Ys, qs = (0, Gs.d)(xs, rs, fs - Es, Xs);
```

#### 2368. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18182` → after: `L18343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18343) · [Before (L18182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18182)

```diff
-         const tU = null === (FU = this.animations.get(UU)) || void 0 === FU ? void 0 : FU.get(aU.d.Custom);
+         const fs = null === (xs = this.animations.get(ss)) || void 0 === xs ? void 0 : xs.get(Bs.f.Custom);
```

#### 2369. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18187` → after: `L18348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18348) · [Before (L18187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18187)

```diff
-         return [...null !== (uU = null === (FU = this.animations.get(UU)) || void 0 === FU ? void 0 : FU.keys()) && void 0 !== uU ? uU : []]
+         return [...null !== (ds = null === (xs = this.animations.get(ss)) || void 0 === xs ? void 0 : xs.keys()) && void 0 !== ds ? ds : []]
```

#### 2370. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18191` → after: `L18352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18352) · [Before (L18191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18191)

```diff
-         for (const [tU, aU] of null !== (FU = this.animations.get(UU)) && void 0 !== FU ? FU : []) {
+         for (const [fs, Bs] of null !== (xs = this.animations.get(ss)) && void 0 !== xs ? xs : []) {
```

#### 2371. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18195` → after: `L18356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18356) · [Before (L18195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18195)

```diff
-             JU: aU.JU
+             FJ: Bs.FJ
```

#### 2372. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18197-L18198` → after: `L18358-L18359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18358-L18359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18358-L18359) · [Before (L18197-L18198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18197-L18198)

```diff
-             SU: aU.SU,
-             JU: aU.JU
+             iJ: Bs.iJ,
+             FJ: Bs.FJ
```

#### 2373. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18211` → after: `L18372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18372) · [Before (L18211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18211)

```diff
-             if (null === tU || void 0 === tU || tU.stopAnimation(uU), "clip" === aU.kind) null === tU || void 0 === tU || null === (UU = tU.getRigController()) || void 0 === UU || UU.stopClip(aU.SU)
+             if (null === fs || void 0 === fs || fs.stopAnimation(ds), "clip" === Bs.kind) null === fs || void 0 === fs || null === (ss = fs.getRigController()) || void 0 === ss || ss.stopClip(Bs.iJ)
```

#### 2374. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18218` → after: `L18379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18379) · [Before (L18218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18218)

```diff
-         return null !== (uU = this.XW.Gy.getState(UU, "animator")) && void 0 !== uU ? uU : null
+         return null !== (ds = this.lq.uH.getState(ss, "animator")) && void 0 !== ds ? ds : null
```

#### 2375. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18230-L18233` → after: `L18391-L18394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18391-L18394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18391-L18394) · [Before (L18230-L18233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18230-L18233)

```diff
-           SU: FU,
-           zU: tU,
-           JU: aU,
-           ZU: gU,
+           iJ: xs,
+           VJ: fs,
+           FJ: Bs,
+           OJ: Gs,
```

#### 2376. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18236` → after: `L18397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18397) · [Before (L18236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18236)

```diff
-         "noClip" === NU ? this.warnOnce(`${FU}|${dU}`, `Can't play "${FU}": ${dU} has no clip by that name`) : "ambiguous" === NU && this.warnOnce(`${FU}|${dU}`, `Can't play "${FU}" on ${dU}: several clips are called that, so give its full name`)
+         "noClip" === rs ? this.warnOnce(`${xs}|${Es}`, `Can't play "${xs}": ${Es} has no clip by that name`) : "ambiguous" === rs && this.warnOnce(`${xs}|${Es}`, `Can't play "${xs}" on ${Es}: several clips are called that, so give its full name`)
```

#### 2377. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18247` → after: `L18408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18408) · [Before (L18247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18247)

```diff
-         this.now = uU, this.animations = void 0, this.attachments = new Map, this.attachmentGenerations = new Map, this.nextAttachmentGeneration = 0, this.meshRevisions = new Map, this.nextMeshRevision = 0, this.particleSystemUpdates = new Map, this.effects = new Map, this.floati … [truncated]
+         this.now = ds, this.animations = void 0, this.attachments = new Map, this.attachmentGenerations = new Map, this.nextAttachmentGeneration = 0, this.meshRevisions = new Map, this.nextMeshRevision = 0, this.particleSystemUpdates = new Map, this.effects = new Map, this.floati … [truncated]
```

#### 2378. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18250` → after: `L18411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18411) · [Before (L18250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18250)

```diff
-         oU(this.attachments, UU).set(uU.rg, uU), this.bumpMeshRevision(UU)
+         Ns(this.attachments, ss).set(ds.Gx, ds), this.bumpMeshRevision(ss)
```

#### 2379. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18257` → after: `L18418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18418) · [Before (L18257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18257)

```diff
-         return [...null !== (uU = null === (FU = this.attachments.get(UU)) || void 0 === FU ? void 0 : FU.values()) && void 0 !== uU ? uU : []]
+         return [...null !== (ds = null === (xs = this.attachments.get(ss)) || void 0 === xs ? void 0 : xs.values()) && void 0 !== ds ? ds : []]
```

#### 2380. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18306` → after: `L18467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18467) · [Before (L18306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18306)

```diff
-         return null !== (uU = this.effects.get(UU)) && void 0 !== uU ? uU : nU
+         return null !== (ds = this.effects.get(ss)) && void 0 !== ds ? ds : Xs
```

#### 2381. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18314` → after: `L18475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18475) · [Before (L18314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18314)

```diff
-           Yg: uU ? FU : null
+           wd: ds ? xs : null
```

#### 2382. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18321` → after: `L18482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18482) · [Before (L18321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18321)

```diff
-         uU ? this.tt.add(UU) : this.tt.delete(UU)
+         ds ? this.Ls.add(ss) : this.Ls.delete(ss)
```

#### 2383. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18324` → after: `L18485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18485) · [Before (L18324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18324)

```diff
-         return this.tt.has(UU)
+         return this.Ls.has(ss)
```

#### 2384. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18331` → after: `L18492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18492) · [Before (L18331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18331)

```diff
-         return null !== (uU = this.healthFracs.get(UU)) && void 0 !== uU ? uU : null
+         return null !== (ds = this.healthFracs.get(ss)) && void 0 !== ds ? ds : null
```

#### 2385. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18334` → after: `L18495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18495) · [Before (L18334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18334)

```diff
-         this.animations.remove(UU), this.attachments.delete(UU), this.attachmentGenerations.delete(UU), this.particleSystemUpdates.delete(UU), this.meshRevisions.delete(UU), this.effects.delete(UU), this.floating.delete(UU), this.tt.delete(UU), this.healthFracs.delete(UU)
+         this.animations.remove(ss), this.attachments.delete(ss), this.attachmentGenerations.delete(ss), this.particleSystemUpdates.delete(ss), this.meshRevisions.delete(ss), this.effects.delete(ss), this.floating.delete(ss), this.Ls.delete(ss), this.healthFracs.delete(ss)
```

#### 2386. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18337` → after: `L18498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18498) · [Before (L18337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18337)

```diff
-         this.animations.clear(), this.attachments.clear(), this.attachmentGenerations.clear(), this.particleSystemUpdates.clear(), this.meshRevisions.clear(), this.effects.clear(), this.floating.clear(), this.tt.clear(), this.healthFracs.clear()
+         this.animations.clear(), this.attachments.clear(), this.attachmentGenerations.clear(), this.particleSystemUpdates.clear(), this.meshRevisions.clear(), this.effects.clear(), this.floating.clear(), this.Ls.clear(), this.healthFracs.clear()
```

#### 2387. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18350-L18353` → after: `L18511-L18514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18511-L18514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18511-L18514) · [Before (L18350-L18353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18350-L18353)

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

#### 2388. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18356-L18358` → after: `L18517-L18519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18517-L18519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18517-L18519) · [Before (L18356-L18358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18356-L18358)

```diff
-               Ig: FU,
-               kg: tU,
-               Bg: aU
+               Yx: xs,
+               Xx: fs,
+               Ex: Bs
```

#### 2389. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18362` → after: `L18523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18523) · [Before (L18362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18362)

```diff
-           bJ: JSON.parse(JSON.stringify(null !== (uU = this.particleSystemUpdates.get(UU)) && void 0 !== uU ? uU : {})),
+           pU: JSON.parse(JSON.stringify(null !== (ds = this.particleSystemUpdates.get(ss)) && void 0 !== ds ? ds : {})),
```

#### 2390. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18364-L18366` → after: `L18525-L18527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18525-L18527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18525-L18527) · [Before (L18364-L18366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18364-L18366)

```diff
-           floating: null !== (FU = this.floating.get(UU)) && void 0 !== FU ? FU : null,
-           tt: this.tt.has(UU),
-           pu: this.getHealthFrac(UU)
+           floating: null !== (xs = this.floating.get(ss)) && void 0 !== xs ? xs : null,
+           Ls: this.Ls.has(ss),
+           lJ: this.getHealthFrac(ss)
```

#### 2391. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18370` → after: `L18531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18531) · [Before (L18370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18370)

```diff
-         return this.animations.retainedTypes(UU).length > 0 || this.attachments.has(UU) || this.attachmentGenerations.has(UU) || this.particleSystemUpdates.has(UU) || this.effects.has(UU) || this.floating.has(UU) || this.tt.has(UU) || this.healthFracs.has(UU)
+         return this.animations.retainedTypes(ss).length > 0 || this.attachments.has(ss) || this.attachmentGenerations.has(ss) || this.particleSystemUpdates.has(ss) || this.effects.has(ss) || this.floating.has(ss) || this.Ls.has(ss) || this.healthFracs.has(ss)
```

#### 2392. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18390` → after: `L18551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18551) · [Before (L18390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18390)

```diff
-   41442: (UU, uU, FU) => {
+   41338: (ss, ds, xs) => {
```

#### 2393. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18396-L18401` → after: `L18558-L18562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18558-L18562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18558-L18562) · [Before (L18396-L18401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18396-L18401)

```diff
-       n: () => yu,
-       p: () => eu,
-       t: () => iu,
-       x: () => qu,
-       B: () => zu,
-       F: () => su
+       m: () => Fj,
+       q: () => gj,
+       u: () => Oj,
+       v: () => vj,
+       x: () => ej
```

#### 2394. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18403-L18430` → after: `L18564-L18591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18564-L18591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18564-L18591) · [Before (L18403-L18430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18403-L18430)

```diff
-     var tU = FU(40512),
-       aU = FU(40392),
-       gU = FU(2823),
-       pU = FU(39668),
-       nU = FU(41445),
-       NU = FU(41454),
-       dU = FU(40377),
-       AU = FU(40461),
-       oU = FU(41057),
-       WU = FU(40980),
-       KU = FU(708),
-       xU = FU(177),
-       LU = FU(41480),
-       eU = FU(3516),
-       bU = FU(4089),
-       qU = FU(3532),
- ... (12 more removed lines; see GitHub link above)
+     var fs = xs(40387),
+       Bs = xs(40271),
+       Gs = xs(2793),
+       Ys = xs(39501),
+       Xs = xs(41340),
+       rs = xs(41347),
+       Es = xs(40248),
+       qs = xs(40334),
+       Ns = xs(40971),
+       Ks = xs(40880),
+       ws = xs(726),
+       Ls = xs(724),
+       Vs = xs(41381),
+       Fs = xs(3499),
+       is = xs(4029),
+       Os = xs(3513),
+ ... (12 more added lines; see GitHub link above)
```

#### 2395. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18432-L18438` → after: `L18593-L18599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18593-L18599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18593-L18599) · [Before (L18432-L18438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18432-L18438)

```diff
-       ZU = FU(2430);
-     var jU = FU(25),
-       QU = FU(5144),
-       rU = FU(721),
-       IU = FU(5147),
-       kU = FU(40501),
-       BU = FU(5196);
+       ys = xs(2396);
+     var Zs = xs(19),
+       Cs = xs(5046),
+       As = xs(744),
+       zs = xs(5051),
+       as = xs(40375),
+       ls = xs(5090);
```

#### 2396. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18440-L18462` → after: `L18601-L18623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18601-L18623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18601-L18623) · [Before (L18440-L18462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18440-L18462)

```diff
-     var XU = FU(2841),
-       RU = FU(40379),
-       fU = FU(40925),
-       lU = FU(41460),
-       OU = FU(40488),
-       TU = FU(41462),
-       HU = FU(41471),
-       mU = FU(40646),
-       wU = FU(40652),
-       YU = FU(41355),
-       VU = FU(41168),
-       DU = FU(40637),
-       Uu = FU(40551),
-       uu = FU(40604),
-       Fu = FU(40484),
-       tu = FU(41486),
- ... (7 more removed lines; see GitHub link above)
+     var ms = xs(2807),
+       Is = xs(40256),
+       Qs = xs(40814),
+       ks = xs(41356),
+       Ps = xs(40354),
+       ns = xs(41363),
+       Ms = xs(41372),
+       ts = xs(40517),
+       hs = xs(40522),
+       Ds = xs(41253),
+       sj = xs(41086),
+       jj = xs(40505),
+       dj = xs(40422),
+       xj = xs(40469),
+       fj = xs(40346),
+       Jj = xs(41388),
+ ... (7 more added lines; see GitHub link above)
```

#### 2397. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18465` → after: `L18626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18626) · [Before (L18465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18465)

```diff
-         this.XW = UU, this.vehicleEId = null, this.previousHeading = 0
+         this.lq = ss, this.vehicleEId = null, this.previousHeading = 0
```

#### 2398. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18470` → after: `L18631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18631) · [Before (L18470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18470)

```diff
-       IUU() {
+       ljs() {
```

#### 2399. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18473` → after: `L18634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18634) · [Before (L18473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18473)

```diff
-           Gy: aU,
+           uH: Bs,
```

#### 2400. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18475` → after: `L18636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18636) · [Before (L18475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18475)

```diff
-           pY: pU,
+           I5: Ys,
```

#### 2401. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18477-L18479` → after: `L18638-L18640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18638-L18640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18638-L18640) · [Before (L18477-L18479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18477-L18479)

```diff
-         } = this.XW, NU = null === (UU = aU.LaU(pU)) || void 0 === UU ? void 0 : UU.ridingVehicleEId, dU = NU && (null === (uU = aU.DaU(pU)) || void 0 === uU ? void 0 : uU.Qx) === NU, AU = (null === (FU = aU.DaU(gU.vUU)) || void 0 === FU ? void 0 : FU.Qx) === pU;
-         if (!dU || !AU || null !== gU.rUU || null !== (tU = nU.client) && void 0 !== tU && tU.isReplayMode()) return this.reset(), 0;
-         const oU = (0, Au.getCaughtUpMeshRotation)(this.XW, NU);
+         } = this.lq, rs = null === (ss = Bs.vJs(Ys)) || void 0 === ss ? void 0 : ss.ridingVehicleEId, Es = rs && (null === (ds = Bs.wBs(Ys)) || void 0 === ds ? void 0 : ds.SK) === rs, qs = (null === (xs = Bs.wBs(Gs.pjs)) || void 0 === xs ? void 0 : xs.SK) === Ys;
+         if (!Es || !qs || null !== Gs.ajs || null !== (fs = Xs.client) && void 0 !== fs && fs.isReplayMode()) return this.reset(), 0;
+         const Ns = (0, qj.getCaughtUpMeshRotation)(this.lq, rs);
```

#### 2402. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18482` → after: `L18643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18643) · [Before (L18482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18482)

```diff
-           KU = this.vehicleEId === NU ? hU.c.computeShortestRotation(this.previousHeading, WU) : 0;
+           ws = this.vehicleEId === rs ? bs.e.computeShortestRotation(this.previousHeading, Ks) : 0;
```

#### 2403. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18486-L18488` → after: `L18647-L18649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18647-L18649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18647-L18649) · [Before (L18486-L18488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18486-L18488)

```diff
-     var Wu = FU(40920),
-       Ku = FU(41419),
-       xu = FU(6208);
+     var Kj = xs(40812),
+       wj = xs(41320),
+       Lj = xs(6126);
```

#### 2404. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18491-L18492` → after: `L18652-L18653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18652-L18653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18652-L18653) · [Before (L18491-L18492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18491-L18492)

```diff
-       Ku.g.setPlayerRigCheck((UU => KU.n.includes(UU) && Ju(UU))), (0, uu.g)(), await QU.e.requiredAssetsAreGenerated();
-       const uU = QU.e.getGenerationFailure();
+       wj.f.setPlayerRigCheck((ss => ws.l.includes(ss) && Uj(ss))), (0, xj.n)(), await Cs.c.requiredAssetsAreGenerated();
+       const ds = Cs.c.getGenerationFailure();
```

#### 2405. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18494` → after: `L18655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18655) · [Before (L18494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18494)

```diff
-       const FU = UU.Io.vY();
+       const xs = ss.CE.x_();
```

#### 2406. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18496-L18498` → after: `L18657-L18659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18657-L18659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18657-L18659) · [Before (L18496-L18498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18496-L18498)

```diff
-       const aU = await Promise.all(KU.n.map((UU => {
-           const uU = tU.then((() => (0, xu.q)(`lifeform ${UU}`)));
-           return tU = uU, uU.then((() => qu(UU, FU))).then((UU => (jU.h.ao("matchmakeAndPlayStepCompleted", {
+       const Bs = await Promise.all(ws.l.map((ss => {
+           const ds = fs.then((() => (0, Lj.t)(`lifeform ${ss}`)));
+           return fs = ds, ds.then((() => Oj(ss, xs))).then((ss => (Zs.k.EE("matchmakeAndPlayStepCompleted", {
```

#### 2407. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18500` → after: `L18661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18661) · [Before (L18500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18500)

```diff
-             totalSubSteps: KU.n.length
+             totalSubSteps: ws.l.length
```

#### 2408. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18504-L18505` → after: `L18665-L18666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18665-L18666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18665-L18666) · [Before (L18504-L18505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18504-L18505)

```diff
-       for (let gU = 0; gU < KU.n.length; gU++) {
-         pU[KU.n[gU]] = aU[gU]
+       for (let Gs = 0; Gs < ws.l.length; Gs++) {
+         Ys[ws.l[Gs]] = Bs[Gs]
```

#### 2409. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18507` → after: `L18668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18668) · [Before (L18507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18507)

```diff
-       return Lu = pU, await (0, xu.q)("local player"),
+       return Vj = Ys, await (0, Lj.t)("local player"),
```

#### 2410. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18511-L18512` → after: `L18672-L18673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18672-L18673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18672-L18673) · [Before (L18511-L18512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18511-L18512)

```diff
-               Gy: FU,
-               pY: tU
+               uH: xs,
+               I5: fs
```

#### 2411. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18514-L18517` → after: `L18675-L18678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18675-L18678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18675-L18678) · [Before (L18514-L18517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18514-L18517)

```diff
-           iu(uU, UU, tU), (0, OU.u)(UU, tU), FU.cV(tU, FU.names.movementInputs), FU.cV(tU, FU.names.movement), FU.cV(tU, FU.names.updateServerOfMovement), FU.cV(tU, FU.names.playerCameraAdjustment), FU.cV(tU, FU.names.crouchingHandler), FU.cV(tU, "stepSoundOnWalk"), FU.cV(tU, "wa … [truncated]
-           const aU = FU.I6(tU);
-           aU.alwaysApplyHorizFriction = !0, aU.uK = 0;
-           const pU = FU.DaU(UU.camera.vUU),
+           gj(ds, ss, fs), (0, Ps.u)(ss, fs), xs.R_(fs, xs.names.movementInputs), xs.R_(fs, xs.names.movement), xs.R_(fs, xs.names.updateServerOfMovement), xs.R_(fs, xs.names.playerCameraAdjustment), xs.R_(fs, xs.names.crouchingHandler), xs.R_(fs, "stepSoundOnWalk"), xs.R_(fs, "wa … [truncated]
+           const Bs = xs.Uss(fs);
+           Bs.alwaysApplyHorizFriction = !0, Bs.jN = 0;
+           const Ys = xs.wBs(ss.camera.pjs),
```

#### 2412. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18519` → after: `L18680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18680) · [Before (L18519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18519)

```diff
-           UU.camera.IUU = () => nU.IUU(), pU.ggU = (uU, aU, gU) => {
+           ss.camera.ljs = () => Xs.ljs(), Ys.pBs = (ds, Bs, Gs) => {
```

#### 2413. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18521-L18523` → after: `L18682-L18684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18682-L18684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18682-L18684) · [Before (L18521-L18523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18521-L18523)

```diff
-             const pU = FU.LaU(tU).ridingVehicleEId;
-             if (pU && !FU.ZtU(tU, FU.names.Wy)) {
-               const gU = FU.LaU(tU).meshOffset,
+             const Ys = xs.vJs(fs).ridingVehicleEId;
+             if (Ys && !xs.tfs(fs, xs.names.iH)) {
+               const Gs = xs.vJs(fs).meshOffset,
```

#### 2414. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18530` → after: `L18691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18691) · [Before (L18530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18530)

```diff
-             (0, oU.tickMovementInputsPrePhysics)(UU, uU), FU.ZtU(tU, FU.names.Wy) || (0, WU.tickMovementPrePhysics)(UU, uU)
+             (0, Ns.tickMovementInputsPrePhysics)(ss, ds), xs.tfs(fs, xs.names.iH) || (0, Ks.tickMovementPrePhysics)(ss, ds)
```

#### 2415. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18534` → after: `L18695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18695) · [Before (L18534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18534)

```diff
-           } = (0, au.b)(uU);
+           } = (0, Bj.c)(ds);
```

#### 2416. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18536` → after: `L18697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18697) · [Before (L18536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18536)

```diff
-             nU.reset(), SU().set(aU.Re, 0, 0, 0), SU().set(aU.l_, 0, 0, 0), SU().set(aU.T_, 0, 0, 0), UU.bloxd.takeHeldPlayerBodySize(tU), FU.hAU(tU, FU.names.movement), FU.hAU(tU, FU.names.moveState);
+             Xs.reset(), Ts().set(Bs.RL, 0, 0, 0), Ts().set(Bs.Fss, 0, 0, 0), Ts().set(Bs.Oss, 0, 0, 0), ss.bloxd.takeHeldPlayerBodySize(fs), xs.Yqs(fs, xs.names.movement), xs.Yqs(fs, xs.names.moveState);
```

#### 2417. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18540-L18541` → after: `L18701-L18702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18701-L18702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18701-L18702) · [Before (L18540-L18541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18540-L18541)

```diff
-                   rY: uU,
-                   sgU: aU,
+                   Y_: ds,
+                   zBs: Bs,
```

#### 2418. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18548-L18550` → after: `L18709-L18711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18709-L18711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18709-L18711) · [Before (L18548-L18550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18548-L18550)

```diff
-               if (FU.hAU(tU, UU, {
-                   rY: uU,
-                   sgU: aU,
+               if (xs.Yqs(fs, ss, {
+                   Y_: ds,
+                   zBs: Bs,
```

#### 2419. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18553-L18555` → after: `L18714-L18716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18714-L18716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18714-L18716) · [Before (L18553-L18555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18553-L18555)

```diff
-                 }), FU.hAU(tU, "animator", {
-                   rY: uU,
-                   sgU: aU,
+                 }), xs.Yqs(fs, "animator", {
+                   Y_: ds,
+                   zBs: Bs,
```

#### 2420. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18557` → after: `L18718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18718) · [Before (L18557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18557)

```diff
-                 }), FU.ZtU(tU, "rigAnimation")) {
+                 }), xs.tfs(fs, "rigAnimation")) {
```

#### 2421. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18561` → after: `L18722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18722) · [Before (L18561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18561)

```diff
-                 FU.hAU(tU, "rigAnimation", {
+                 xs.Yqs(fs, "rigAnimation", {
```

#### 2422. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18563` → after: `L18724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18724) · [Before (L18563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18563)

```diff
-                   rY: uU
+                   Y_: ds
```

#### 2423. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18567-L18568` → after: `L18728-L18729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18728-L18729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18728-L18729) · [Before (L18567-L18568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18567-L18568)

```diff
-             FU.hAU(tU, FU.names.meshAttachments)
-           })), FU.cV(tU, FU.names.cameraShake), FU.cV(tU, "forcedCameraTransition"),
+             xs.Yqs(fs, xs.names.meshAttachments)
+           })), xs.R_(fs, xs.names.cameraShake), xs.R_(fs, "forcedCameraTransition"),
```

#### 2424. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18570-L18572` → after: `L18731-L18733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18731-L18733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18731-L18733) · [Before (L18570-L18572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18570-L18572)

```diff
-               const uU = UU.pY;
-               ZU.d.subscribe("useInventory", (FU => {
-                 if (!0 === FU && !UU.Gy.CaU(uU)) {
+               const ds = ss.I5;
+               ys.c.subscribe("useInventory", (xs => {
+                 if (!0 === xs && !ss.uH.ZJs(ds)) {
```

#### 2425. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18574-L18575` → after: `L18735-L18736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18735-L18736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18735-L18736) · [Before (L18574-L18575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18574-L18575)

```diff
-                     const tU = UU.Gy.baU(uU);
-                     jU.h.ao("updatedInventory", tU.getItems())
+                     const fs = ss.uH.TJs(ds);
+                     Zs.k.EE("updatedInventory", fs.getItems())
```

#### 2426. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18577` → after: `L18738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18738) · [Before (L18577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18577)

```diff
-                   UU.Gy.cV(uU, UU.Gy.names.inventory, {
+                   ss.uH.R_(ds, ss.uH.names.inventory, {
```

#### 2427. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18580-L18585` → after: `L18741-L18746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18741-L18746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18741-L18746) · [Before (L18580-L18585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18580-L18585)

```diff
-                   }), UU.Gy.qaU(UU.pY).inCreative = UU.xG.creative, jU.h.ao("playerInventoryComponentChanged")
-                 }!1 === FU && UU.Gy.CaU(uU) && (UU.Gy.JV(uU, UU.Gy.names.inventory), jU.h.ao("playerInventoryComponentChanged"))
-               })), ZU.d.subscribe("creative", (FU => {
-                 UU.Gy.ZtU(uU, "inventory") && (UU.Gy.qaU(UU.pY).inCreative = FU)
-               })), jU.h.subscribe("leaveGame", (() => {
-                 UU.Gy.CaU(uU) && UU.Gy.JV(uU, UU.Gy.names.inventory)
+                   }), ss.uH.yJs(ss.I5).inCreative = ss.oR.creative, Zs.k.EE("playerInventoryComponentChanged")
+                 }!1 === xs && ss.uH.ZJs(ds) && (ss.uH.S_(ds, ss.uH.names.inventory), Zs.k.EE("playerInventoryComponentChanged"))
+               })), ys.c.subscribe("creative", (xs => {
+                 ss.uH.tfs(ds, "inventory") && (ss.uH.yJs(ss.I5).inCreative = xs)
+               })), Zs.k.subscribe("leaveGame", (() => {
+                 ss.uH.ZJs(ds) && ss.uH.S_(ds, ss.uH.names.inventory)
```

#### 2428. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18593` → after: `L18754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18754) · [Before (L18593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18593)

```diff
-               Gy: tU
+               uH: fs
```

#### 2429. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18595` → after: `L18756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18756) · [Before (L18595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18595)

```diff
-           ZU.d.subscribe("numClosestPlayersVisible", (FU => {
+           ys.c.subscribe("numClosestPlayersVisible", (xs => {
```

#### 2430. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18598-L18599` → after: `L18759-L18760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18759-L18760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18759-L18760) · [Before (L18598-L18599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18598-L18599)

```diff
-               const uU = UU.Gy.oV("genericLifeformState");
-               for (const UU of uU) UU.meshEnabledCombinator.removeBoolean("closestVisibleX"), tU.getState(UU.GV, tU.names.Xo).enabledCombinator.removeBoolean("closestVisibleX")
+               const ds = ss.uH.F_("genericLifeformState");
+               for (const ss of ds) ss.meshEnabledCombinator.removeBoolean("closestVisibleX"), fs.getState(ss.e_, fs.names.lE).enabledCombinator.removeBoolean("closestVisibleX")
```

#### 2431. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18610` → after: `L18771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18771) · [Before (L18610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18610)

```diff
-             const nU = tU.mC(UU.pY);
+             const Xs = fs.JR(ss.I5);
```

#### 2432. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18612` → after: `L18773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18773) · [Before (L18612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18612)

```diff
-             const NU = tU.oV("genericLifeformState");
+             const rs = fs.F_("genericLifeformState");
```

#### 2433. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18614` → after: `L18775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18775) · [Before (L18614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18614)

```diff
-             FU.length = NU.length, FU.sort(((UU, uU) => SU().Zp(tU.mC(UU.GV), nU) - SU().Zp(tU.mC(uU.GV), nU)));
+             xs.length = rs.length, xs.sort(((ss, ds) => Ts().FX(fs.JR(ss.e_), Xs) - Ts().FX(fs.JR(ds.e_), Xs)));
```

#### 2434. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18616` → after: `L18777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18777) · [Before (L18616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18616)

```diff
-             for (const aU of FU) aU.GV !== UU.pY && (dU < uU ? (aU.meshEnabledCombinator.setBooleanType("closestVisibleX", !0), tU.getState(aU.GV, tU.names.Xo).enabledCombinator.setBooleanType("closestVisibleX", !0), dU++) : (aU.meshEnabledCombinator.setBooleanType("closestVisibl … [truncated]
+             for (const Bs of xs) Bs.e_ !== ss.I5 && (Es < ds ? (Bs.meshEnabledCombinator.setBooleanType("closestVisibleX", !0), fs.getState(Bs.e_, fs.names.lE).enabledCombinator.setBooleanType("closestVisibleX", !0), Es++) : (Bs.meshEnabledCombinator.setBooleanType("closestVisibl … [truncated]
```

#### 2435. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18618-L18620` → after: `L18779-L18781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18779-L18781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18779-L18781) · [Before (L18618-L18620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18618-L18620)

```diff
-           UU.on("Bo", (function(uU) {
-             const FU = tU.mC(UU.pY),
-               nU = SU().Zp(FU, aU);
+           ss.on("zE", (function(ds) {
+             const xs = fs.JR(ss.I5),
+               Xs = Ts().FX(xs, Bs);
```

#### 2436. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18649-L18650` → after: `L18810-L18811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18810-L18811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18810-L18811) · [Before (L18649-L18650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18649-L18650)

```diff
-       const pU = (0, au.b)(UU),
-         nU = null !== (FU = pU.meshMetadata.lifeformTypeForModelOverride) && void 0 !== FU ? FU : UU,
+       const Ys = (0, Bj.c)(ss),
+         Xs = null !== (xs = Ys.meshMetadata.lifeformTypeForModelOverride) && void 0 !== xs ? xs : ss,
```

#### 2437. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18654-L18655` → after: `L18815-L18816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18815-L18816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18815-L18816) · [Before (L18654-L18655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18654-L18655)

```diff
-         for (const UU of LU.c) NU.push(eU.g[UU][(0, bU.e)(UU)].atlasIdx);
-         dU = qU.d
+         for (const ss of Vs.c) rs.push(Fs.f[ss][(0, is.b)(ss)].atlasIdx);
+         Es = Os.h
```

#### 2438. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18658-L18659` → after: `L18819-L18820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18819-L18820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18819-L18820) · [Before (L18658-L18659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18658-L18659)

```diff
-           FU = (0, CU.c)(uU, "default");
-         for (NU.push(FU.atlasIdx1), NU.push(FU.atlasIdx2), NU.push(FU.atlasIdx3); dU * dU < vU.r[uU].length;) dU *= 2
+           xs = (0, ps.d)(ds, "default");
+         for (rs.push(xs.atlasIdx1), rs.push(xs.atlasIdx2), rs.push(xs.atlasIdx3); Es * Es < us.o[ds].length;) Es *= 2
```

#### 2439. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18669` → after: `L18830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18830) · [Before (L18669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18669)

```diff
-         } = (0, au.b)(UU), tU = (0, zU.e)() || !1, aU = null !== (uU = FU.lifeformTypeForModelOverride) && void 0 !== uU ? uU : UU, gU = tU ? QU.e.getModel(`${aU}_Model`, IU.g.LIFEFORM) : null, pU = gU && !gU.notFound;
+         } = (0, Bj.c)(ss), fs = (0, vs.e)() || !1, Bs = null !== (ds = xs.lifeformTypeForModelOverride) && void 0 !== ds ? ds : ss, Gs = fs ? Cs.c.getModel(`${Bs}_Model`, zs.g.LIFEFORM) : null, Ys = Gs && !Gs.notFound;
```

#### 2440. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18673-L18675` → after: `L18834-L18836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18834-L18836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18834-L18836) · [Before (L18673-L18675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18673-L18675)

```diff
-           nU = QU.e.getTexture("Player_Atlas", UU).url
-         } else nU = QU.e.getTexture(`${UU}_Atlas`, IU.j.LIFEFORM_ATLAS).url;
-         let NU = pU ? gU.url : (0, OU.o)(aU, `${aU}_Model.glb`);
+           Xs = Cs.c.getTexture("Player_Atlas", ss).url
+         } else Xs = Cs.c.getTexture(`${ss}_Atlas`, zs.j.LIFEFORM_ATLAS).url;
+         let rs = Ys ? Gs.url : (0, Ps.o)(Bs, `${Bs}_Model.glb`);
```

#### 2441. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18681` → after: `L18842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18842) · [Before (L18681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18681)

```diff
-               tU = (0, OU.o)(UU, `${UU}${MU}`)
+               fs = (0, Ps.o)(ss, `${ss}${os}`)
```

#### 2442. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18686` → after: `L18847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18847) · [Before (L18686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18686)

```diff
-             if (!aU) return console.error(`Pre-reconstructed GLB for ${UU} is no longer base64-inlined - cannot verify its build hash. Falling back to runtime reconstruction.`), null;
+             if (!Bs) return console.error(`Pre-reconstructed GLB for ${ss} is no longer base64-inlined - cannot verify its build hash. Falling back to runtime reconstruction.`), null;
```

#### 2443. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18688` → after: `L18849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18849) · [Before (L18688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18688)

```diff
-             if (!gU) return console.error(`GLB for ${UU} is no longer base64-inlined - cannot verify the pre-reconstructed build hash. Falling back to runtime reconstruction.`), null;
+             if (!Gs) return console.error(`GLB for ${ss} is no longer base64-inlined - cannot verify the pre-reconstructed build hash. Falling back to runtime reconstruction.`), null;
```

#### 2444. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18690-L18691` → after: `L18851-L18852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18851-L18852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18851-L18852) · [Before (L18690-L18691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18690-L18691)

```diff
-               nU = (0, kU.n)(FU, gU.base64);
-             if ((0, kU.z)(pU) !== nU) return console.error(`Stale pre-reconstructed model for ${UU} - re-run \`npm run buildMeshes\`. Falling back to runtime reconstruction.`), null;
+               Xs = (0, as.m)(xs, Gs.base64);
+             if ((0, as.G)(Ys) !== Xs) return console.error(`Stale pre-reconstructed model for ${ss} - re-run \`npm run buildMeshes\`. Falling back to runtime reconstruction.`), null;
```

#### 2445. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18700` → after: `L18861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18861) · [Before (L18700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18700)

```diff
-       await (0, xu.q)(`lifeform ${UU} materials`);
+       await (0, Lj.t)(`lifeform ${ss} materials`);
```

#### 2446. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18711` → after: `L18872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18872) · [Before (L18711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18711)

```diff
-       if (!(0, rU.Q)(pU.getArmourMetadata)) {
+       if (!(0, As.P)(Ys.getArmourMetadata)) {
```

#### 2447. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18718` → after: `L18879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18879) · [Before (L18718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18718)

```diff
-           return (0, Uu.d)({
+           return (0, dj.e)({
```

#### 2448. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18720` → after: `L18881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18881) · [Before (L18720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18720)

```diff
-             de: FU,
+             Dw: xs,
```

#### 2449. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18722` → after: `L18883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18883) · [Before (L18722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18722)

```diff
-               transparencyMode: gu.c.MATERIAL_OPAQUE,
+               transparencyMode: Gj.b.MATERIAL_OPAQUE,
```

#### 2450. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18727` → after: `L18888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18888) · [Before (L18727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18727)

```diff
-                 samplingMode: nu.j.nearest,
+                 samplingMode: Xj.i.nearest,
```

#### 2451. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18737` → after: `L18898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18898) · [Before (L18737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18737)

```diff
-               (0, Nu.t)(UU, YU.e, {
+               (0, rj.w)(ss, Ds.d, {
```

#### 2452. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18739` → after: `L18900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18900) · [Before (L18739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18739)

```diff
-               }), (0, wU.c)(UU, (0, XU.i)().Io), (0, DU.d)(UU), (0, Nu.t)(UU, VU.d), (0, Nu.N)(UU)
+               }), (0, hs.d)(ss, (0, ms.e)().CE), (0, jj.d)(ss), (0, rj.w)(ss, sj.c), (0, rj.O)(ss)
```

#### 2453. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18743` → after: `L18904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18904) · [Before (L18743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18743)

```diff
-         }(`${UU}ArmourMaterial`, FU, uU), EU = FU.textureOffsets, yU = FU.isArmourVisibleByDefault
+         }(`${ss}ArmourMaterial`, xs, ds), Ws = xs.textureOffsets, cs = xs.isArmourVisibleByDefault
```

#### 2454. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18747` → after: `L18908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18908) · [Before (L18747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18747)

```diff
-         const aU = await (0, uu.d)(FU, tU, {}).catch((UU => (console.error(`Failed to parse pre-reconstructed model for ${uU} - falling back to runtime reconstruction.`, UU, ...null !== UU && void 0 !== UU && UU.innerError ? [UU.innerError] : []), null)));
+         const Bs = await (0, xj.f)(xs, fs, {}).catch((ss => (console.error(`Failed to parse pre-reconstructed model for ${ds} - falling back to runtime reconstruction.`, ss, ...null !== ss && void 0 !== ss && ss.innerError ? [ss.innerError] : []), null)));
```

#### 2455. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18749-L18751` → after: `L18910-L18912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18910-L18912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18910-L18912) · [Before (L18749-L18751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18749-L18751)

```diff
-         await (0, xu.q)(`lifeform ${UU} model`), aU.addAllToScene();
-         const gU = (0, tu.j)(aU, tU);
-         if (!gU) return aU.dispose(), console.error(`Corrupt pre-reconstructed model for ${uU} (no __root__) - falling back to runtime reconstruction.`), null;
+         await (0, Lj.t)(`lifeform ${ss} model`), Bs.addAllToScene();
+         const Gs = (0, Jj.g)(Bs, fs);
+         if (!Gs) return Bs.dispose(), console.error(`Corrupt pre-reconstructed model for ${ds} (no __root__) - falling back to runtime reconstruction.`), null;
```

#### 2456. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18755` → after: `L18916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18916) · [Before (L18755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18755)

```diff
-         const FU = await (0, uu.d)("", uU, {
+         const xs = await (0, xj.f)("", ds, {
```

#### 2457. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18758` → after: `L18919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18919) · [Before (L18758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18758)

```diff
-         await (0, xu.q)(`lifeform ${UU} model`), JU = cU ? tu.h.reconstructModel(FU, cU.reconstructionSchema, uU, oU) : {
+         await (0, Lj.t)(`lifeform ${ss} model`), Us = Hs ? Jj.d.reconstructModel(xs, Hs.reconstructionSchema, ds, Ns) : {
```

#### 2458. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18763-L18764` → after: `L18924-L18925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18924-L18925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18924-L18925) · [Before (L18763-L18764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18763-L18764)

```diff
-       await (0, xu.q)(`lifeform ${UU} meshes`);
-       const SU = (0, XU.i)(),
+       await (0, Lj.t)(`lifeform ${ss} meshes`);
+       const Ts = (0, ms.e)(),
```

#### 2459. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18766` → after: `L18927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18927) · [Before (L18766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18766)

```diff
-           Io: ZU
+           CE: ys
```

#### 2460. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18768-L18769` → after: `L18929-L18930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18929-L18930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18929-L18930) · [Before (L18768-L18769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18768-L18769)

```diff
-         jU = ZU.ZY,
-         RU = gU || !ZU.iL;
+         Zs = ys.B_,
+         Is = Gs || !ys.Ew;
```

#### 2461. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18772-L18773` → after: `L18933-L18934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18933-L18934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18933-L18934) · [Before (L18772-L18773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18772-L18773)

```diff
-         const UU = (0, OU.i)(aU) ? hU : null !== (fU = null !== KU && void 0 !== KU && KU.includes(aU.name) ? PU : null) && void 0 !== fU ? fU : GU;
-         UU && RU && (gU ? uU.npU(aU, !1) : ZU.tV(aU)), (0, kU.s)(aU) || (0, kU.y)(aU, 1 / 512), aU.fY(), aU.material = UU, aU.sideOrientation = gu.c.CounterClockWiseSideOrientation, (0, pu.f)(aU) ? null !== xU && void 0 !== xU && xU.includes(aU.name) && (aU.noSunShadowVertices =  … [truncated]
+         const ss = (0, Ps.h)(Bs) ? bs : null !== (Qs = null !== ws && void 0 !== ws && ws.includes(Bs.name) ? Ss : null) && void 0 !== Qs ? Qs : Rs;
+         ss && Is && (Gs ? ds.SGs(Bs, !1) : ys.L_(Bs)), (0, as.v)(Bs) || (0, as.E)(Bs, 1 / 512), Bs.r_(), Bs.material = ss, Bs.sideOrientation = Gj.b.CounterClockWiseSideOrientation, (0, Yj.h)(Bs) ? null !== Ls && void 0 !== Ls && Ls.includes(Bs.name) && (Bs.noSunShadowVertices =  … [truncated]
```

#### 2462. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18776` → after: `L18937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18937) · [Before (L18776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18776)

```diff
-         ((0, pu.f)(aU) ? !aU.material : !aU.vY().meshes.includes(aU)) && 0 === aU.getChildMeshes().length && aU.QG(!1)
+         ((0, Yj.h)(Bs) ? !Bs.material : !Bs.x_().meshes.includes(Bs)) && 0 === Bs.getChildMeshes().length && Bs.dW(!1)
```

#### 2463. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18782` → after: `L18943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18943) · [Before (L18782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18782)

```diff
-           "ArmLeftMesh" === LU.name && LU.translate(aU.tL.LeftReadOnly, UU), "ArmRightMesh" === LU.name && LU.translate(aU.tL.RightReadOnly, UU), "HeadMesh" === LU.name && LU.translate(aU.tL.DownReadOnly, UU), "LegLeftMesh" === LU.name && LU.translate(aU.tL.UpReadOnly, UU), "LegR … [truncated]
+           "ArmLeftMesh" === Vs.name && Vs.translate(Bs.kK.LeftReadOnly, ss), "ArmRightMesh" === Vs.name && Vs.translate(Bs.kK.RightReadOnly, ss), "HeadMesh" === Vs.name && Vs.translate(Bs.kK.DownReadOnly, ss), "LegLeftMesh" === Vs.name && Vs.translate(Bs.kK.UpReadOnly, ss), "LegR … [truncated]
```

#### 2464. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18789` → after: `L18950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18950) · [Before (L18789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18789)

```diff
-         for (const aU of HU) aU.material && ZU.tV(aU);
+         for (const Bs of Ms) Bs.material && ys.L_(Bs);
```

#### 2465. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18798-L18800` → after: `L18959-L18961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18959-L18961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18959-L18961) · [Before (L18798-L18800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18798-L18800)

```diff
-           } = uU.nD();
-           if (aU.tL.DistanceSquared(UU.minimum, UU.maximum)) {
-             (0, kU.s)(uU) || (0, kU.y)(uU, 1 / 128), uU.name = "Cape", uU.Qo = uU.Qo.scale(.12), uU.oe = !1, lU = uU;
+           } = ds.A_();
+           if (Bs.kK.DistanceSquared(ss.minimum, ss.maximum)) {
+             (0, as.v)(ds) || (0, as.E)(ds, 1 / 128), ds.name = "Cape", ds.yE = ds.yE.scale(.12), ds.jL = !1, ks = ds;
```

#### 2466. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18807` → after: `L18968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18968) · [Before (L18807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18807)

```diff
-           de: uU,
+           Dw: ds,
```

#### 2467. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18813` → after: `L18974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18974) · [Before (L18813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18813)

```diff
-           meshGroupsWithDifferentAtlases: Object.fromEntries(Object.entries(null !== (tU = pU.meshMetadata.meshGroupsWithDifferentAtlases) && void 0 !== tU ? tU : {}).map((uU => {
+           meshGroupsWithDifferentAtlases: Object.fromEntries(Object.entries(null !== (fs = Ys.meshMetadata.meshGroupsWithDifferentAtlases) && void 0 !== fs ? fs : {}).map((ds => {
```

#### 2468. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18816` → after: `L18977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18977) · [Before (L18816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18816)

```diff
-               numTexturesInAtlas: "default" === tU.numTexturesInAtlas ? "Player" === nU ? dU : vU.r[UU].length : tU.numTexturesInAtlas
+               numTexturesInAtlas: "default" === fs.numTexturesInAtlas ? "Player" === Xs ? Es : us.o[ss].length : fs.numTexturesInAtlas
```

#### 2469. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18820` → after: `L18981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R18981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L18981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L18981) · [Before (L18820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18820)

```diff
-         du = gU ? `${UU}Preview` : UU;
+         Ej = Gs ? `${ss}Preview` : ss;
```

#### 2470. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18846` → after: `L19007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19007) · [Before (L18846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18846)

```diff
-       }), jU.setPickableForType(du, !gU), jU.setCullableForType(du, !gU), (0, Fu.n)(TU), {
+       }), Zs.setPickableForType(Ej, !Gs), Zs.setCullableForType(Ej, !Gs), (0, fj.r)(ns), {
```

#### 2471. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18854-L18856` → after: `L19015-L19017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19015-L19017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19015-L19017) · [Before (L18854-L18856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18854-L18856)

```diff
-       return (0, Uu.d)({
-         name: `${UU}SpriteSheet${gU?"":"WithVisibleBackFaces"}`,
-         de: uU,
+       return (0, dj.e)({
+         name: `${ss}SpriteSheet${Gs?"":"WithVisibleBackFaces"}`,
+         Dw: ds,
```

#### 2472. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18864` → after: `L19025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19025) · [Before (L18864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18864)

```diff
-             samplingMode: nu.j.nearest
+             samplingMode: Xj.i.nearest
```

#### 2473. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18875` → after: `L19036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19036) · [Before (L18875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18875)

```diff
-           (0, HU.b)(UU, tU, tU, aU), (0, Nu.t)(UU, mU.b), (0, wU.c)(UU, (0, XU.i)().Io), (0, DU.d)(UU), (0, Nu.N)(UU)
+           (0, Ms.d)(ss, fs, fs, Bs), (0, rj.w)(ss, ts.d), (0, hs.d)(ss, (0, ms.e)().CE), (0, jj.d)(ss), (0, rj.O)(ss)
```

#### 2474. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18885-L18887` → after: `L19046-L19048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19046-L19048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19046-L19048) · [Before (L18885-L18887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18885-L18887)

```diff
-       const gU = (0, XU.i)().Io.ZY,
-         pU = aU ? `${UU}Preview` : UU;
-       if (!gU.hasType(pU)) throw new Error(`Thin instance manager not set up for ${UU}`);
+       const Gs = (0, ms.e)().CE.B_,
+         Ys = Bs ? `${ss}Preview` : ss;
+       if (!Gs.hasType(Ys)) throw new Error(`Thin instance manager not set up for ${ss}`);
```

#### 2475. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18889` → after: `L19050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19050) · [Before (L18889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18889)

```diff
-       FU && gU.QG(nU, !0);
+       xs && Gs.dW(Xs, !0);
```

#### 2476. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18893` → after: `L19054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19054) · [Before (L18893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18893)

```diff
-       return gU.setGroupEnabled(nU, "armour", NU), NU && gU.setGroup(nU, "armour", "aArmourTint", 1, 1, 1, 0), Lu[UU].meshApi.updateMeshOverlayColour(nU, new tU.d(0, 0, 0, 0)), Lu[UU].meshApi.updateMeshLightLevels(nU, du.b), gU.getScale(nU).scaleInPlace(uU), gU.setDirty(nU, 0), n … [truncated]
+       return Gs.setGroupEnabled(Xs, "armour", rs), rs && Gs.setGroup(Xs, "armour", "aArmourTint", 1, 1, 1, 0), Vj[ss].meshApi.updateMeshOverlayColour(Xs, new fs.b(0, 0, 0, 0)), Vj[ss].meshApi.updateMeshLightLevels(Xs, Ej.e), Gs.getScale(Xs).scaleInPlace(ds), Gs.setDirty(Xs, 0), X … [truncated]
```

#### 2477. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18899` → after: `L19060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19060) · [Before (L18899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18899)

```diff
-         Gy: iU
+         uH: gs
```

#### 2478. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18902` → after: `L19063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19063) · [Before (L18902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18902)

```diff
-       } = (0, au.b)(UU), cU = uU.Io.ZY, zU = vu(UU), JU = cU.rgU(zU, 0);
+       } = (0, Bj.c)(ss), Hs = ds.CE.B_, vs = uj(ss), Us = Hs.dGs(vs, 0);
```

#### 2479. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18904` → after: `L19065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19065) · [Before (L18904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18904)

```diff
-       "humanoidMesh" === yU.type ? (QU = sU.l, rU = sU.i) : (QU = sU.d, rU = sU.c), iU.cV(FU, iU.names.moveState), iU.cV(FU, "genericLifeformState"), iU.cV(FU, "genericLifeform", {
+       "humanoidMesh" === cs.type ? (Cs = es.r, As = es.n) : (Cs = es.k, As = es.g), gs.R_(xs, gs.names.moveState), gs.R_(xs, "genericLifeformState"), gs.R_(xs, "genericLifeform", {
```

#### 2480. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18906-L18908` → after: `L19067-L19069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19067-L19069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19067-L19069) · [Before (L18906-L18908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18906-L18908)

```diff
-           rY: zU,
-           sgU: JU
-         }), iU.cV(FU, "Fy"), iU.cV(FU, "meshRotation", {
+           Y_: vs,
+           zBs: Us
+         }), gs.R_(xs, "YH"), gs.R_(xs, "meshRotation", {
```

#### 2481. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18914` → after: `L19075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19075) · [Before (L18914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18914)

```diff
-           modelYRotationOffset: null !== (aU = yU.modelYRotationOffset) && void 0 !== aU ? aU : 0
+           modelYRotationOffset: null !== (Bs = cs.modelYRotationOffset) && void 0 !== Bs ? Bs : 0
```

#### 2482. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18917` → after: `L19078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19078) · [Before (L18917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18917)

```diff
-           const FU = UU.Gy.raU(uU),
+           const xs = ss.uH.sBs(ds),
```

#### 2483. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18919` → after: `L19080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19080) · [Before (L18919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18919)

```diff
-             aU = UU.xG.showPlayersInUnloadedChunks || !1;
+             Bs = ss.oR.showPlayersInUnloadedChunks || !1;
```

#### 2484. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18923` → after: `L19084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19084) · [Before (L18923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18923)

```diff
-           UU.Gy.cV(uU, "inLoadedChunk", {
+           ss.uH.R_(ds, "inLoadedChunk", {
```

#### 2485. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18925` → after: `L19086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19086) · [Before (L18925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18925)

```diff
-               gU = aU, pU || (tU.setBooleanType("inLoadedChunk", aU), uU !== UU.pY && (FU.isLifeformMeshEnabled = aU))
+               Gs = Bs, Ys || (fs.setBooleanType("inLoadedChunk", Bs), ds !== ss.I5 && (xs.isLifeformMeshEnabled = Bs))
```

#### 2486. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18928-L18929` → after: `L19089-L19090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19089-L19090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19089-L19090) · [Before (L18928-L18929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18928-L18929)

```diff
-           const nU = ZU.d.subscribe("showPlayersInUnloadedChunks", (aU => {
-               pU = aU, pU ? (tU.setBooleanType("inLoadedChunk", !0), FU.isLifeformMeshEnabled = !0) : (tU.setBooleanType("inLoadedChunk", gU), uU !== UU.pY && (FU.isLifeformMeshEnabled = gU))
+           const Xs = ys.c.subscribe("showPlayersInUnloadedChunks", (Bs => {
+               Ys = Bs, Ys ? (fs.setBooleanType("inLoadedChunk", !0), xs.isLifeformMeshEnabled = !0) : (fs.setBooleanType("inLoadedChunk", Gs), ds !== ss.I5 && (xs.isLifeformMeshEnabled = Gs))
```

#### 2487. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18931-L18932` → after: `L19092-L19093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19092-L19093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19092-L19093) · [Before (L18931-L18932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18931-L18932)

```diff
-             NU = jU.h.subscribe(`lifeformDisposed|${uU}`, (() => {
-               nU(), jU.h.unsubscribe(NU)
+             rs = Zs.k.subscribe(`lifeformDisposed|${ds}`, (() => {
+               Xs(), Zs.k.unsubscribe(rs)
```

#### 2488. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18934-L18936` → after: `L19095-L19097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19095-L19097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19095-L19097) · [Before (L18934-L18936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18934-L18936)

```diff
-         }(uU, FU), iU.cV(FU, "updateWalkingState", {
-           rY: zU,
-           sgU: JU,
+         }(ds, xs), gs.R_(xs, "updateWalkingState", {
+           Y_: vs,
+           zBs: Us,
```

#### 2489. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18938-L18947` → after: `L19099-L19108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19099-L19108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19099-L19108) · [Before (L18938-L18947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18938-L18947)

```diff
-         }), iU.cV(FU, iU.names[yU.type], {
-           rY: zU,
-           sgU: JU,
-           heldItemPositionParams: null !== (gU = yU.heldItemPositionParams) && void 0 !== gU ? gU : {},
-           maxWalkingAngleOverride: null !== (oU = yU.walkingLegSwingAngle) && void 0 !== oU ? oU : null
-         }), iU.cV(FU, "animator", {
-           rY: zU,
-           sgU: JU,
-           modelLifeformType: null !== (WU = yU.lifeformTypeForModelOverride) && void 0 !== WU ? WU : UU
-         }), Ku.g.hasAnimation(UU) && iU.cV(FU, "rigAnimation", {
+         }), gs.R_(xs, gs.names[cs.type], {
+           Y_: vs,
+           zBs: Us,
+           heldItemPositionParams: null !== (Gs = cs.heldItemPositionParams) && void 0 !== Gs ? Gs : {},
+           maxWalkingAngleOverride: null !== (Ns = cs.walkingLegSwingAngle) && void 0 !== Ns ? Ns : null
+         }), gs.R_(xs, "animator", {
+           Y_: vs,
+           zBs: Us,
+           modelLifeformType: null !== (Ks = cs.lifeformTypeForModelOverride) && void 0 !== Ks ? Ks : ss
+         }), wj.f.hasAnimation(ss) && gs.R_(xs, "rigAnimation", {
```

#### 2490. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18949` → after: `L19110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19110) · [Before (L18949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18949)

```diff
-           rY: zU
+           Y_: vs
```

#### 2491. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18953-L18954` → after: `L19114-L19115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19114-L19115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19114-L19115) · [Before (L18953-L18954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18953-L18954)

```diff
-             Gy: tU
-           } = uU, aU = (0, au.b)(UU), gU = tU.raU(FU), NU = tU.getState(FU, tU.names.Xo);
+             uH: fs
+           } = ds, Bs = (0, Bj.c)(ss), Gs = fs.sBs(xs), rs = fs.getState(xs, fs.names.lE);
```

#### 2492. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18957` → after: `L19118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19118) · [Before (L18957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18957)

```diff
-               gU.meshEnabledCombinator.setBooleanType(UU, uU), tU.getState(FU, tU.names.Xo).enabledCombinator.setBooleanType(UU, uU)
+               Gs.meshEnabledCombinator.setBooleanType(ss, ds), fs.getState(xs, fs.names.lE).enabledCombinator.setBooleanType(ss, ds)
```

#### 2493. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18960` → after: `L19121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19121) · [Before (L18960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18960)

```diff
-               const gU = tU.getState((0, pU.d)(FU), aU.meshMetadata.type);
+               const Gs = fs.getState((0, Ys.c)(xs), Bs.meshMetadata.type);
```

#### 2494. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18962` → after: `L19123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19123) · [Before (L18962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18962)

```diff
-                 uU.Io.ZY.setVisibility(gU.rY, UU)
+                 ds.CE.B_.setVisibility(Gs.Y_, ss)
```

#### 2495. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18964` → after: `L19125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19125) · [Before (L18964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18964)

```diff
-               const nU = (0, XU.e)().getFollowingEntities(FU);
+               const Xs = (0, ms.d)().getFollowingEntities(xs);
```

#### 2496. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18966` → after: `L19127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19127) · [Before (L18966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18966)

```diff
-                 const aU = tU.daU(FU);
+                 const Bs = fs.RJs(xs);
```

#### 2497. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18969` → after: `L19130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19130) · [Before (L18969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18969)

```diff
-                     rY: FU
+                     Y_: xs
```

#### 2498. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18972-L18973` → after: `L19133-L19134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19133-L19134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19133-L19134) · [Before (L18972-L18973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18972-L18973)

```diff
-                     uU.Io.ZY.QG(FU, UU)
-                   } else aU.mesh.name !== EU.d.SKYBOX && (aU.mesh.isVisible = UU)
+                     ds.CE.B_.dW(xs, ss)
+                   } else Bs.mesh.name !== Ws.c.SKYBOX && (Bs.mesh.isVisible = ss)
```

#### 2499. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18976` → after: `L19137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19137) · [Before (L18976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18976)

```diff
-               tU.getState(FU, tU.names.Xo).enabledCombinator.setBooleanType("visible", UU)
+               fs.getState(xs, fs.names.lE).enabledCombinator.setBooleanType("visible", ss)
```

#### 2500. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18979-L18980` → after: `L19140-L19141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19140-L19141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19140-L19141) · [Before (L18979-L18980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18979-L18980)

```diff
-               const gU = (0, nU.b)("meshScaling", tU),
-                 NU = uU.Gy.getState((0, pU.d)(FU), aU.meshMetadata.type);
+               const Gs = (0, Xs.e)("meshScaling", fs),
+                 rs = ds.uH.getState((0, Ys.c)(xs), Bs.meshMetadata.type);
```

#### 2501. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18982` → after: `L19143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19143) · [Before (L18982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18982)

```diff
-               const dU = (0, XU.i)().Io.ZY,
+               const Es = (0, ms.e)().CE.B_,
```

#### 2502. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18984` → after: `L19145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19145) · [Before (L18984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18984)

```diff
-                   rY: AU
+                   Y_: qs
```

#### 2503. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18987` → after: `L19148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19148) · [Before (L18987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18987)

```diff
-               const oU = uU.Gy.getState((0, pU.d)(FU), "animator"),
+               const Ns = ds.uH.getState((0, Ys.c)(xs), "animator"),
```

#### 2504. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18989` → after: `L19150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19150) · [Before (L18989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18989)

```diff
-                 xU = WU ? KU.q : dU.getNodeNames(AU);
+                 Ls = Ks ? ws.m : Es.getNodeNames(qs);
```

#### 2505. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18994` → after: `L19155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19155) · [Before (L18994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18994)

```diff
-                   FU = null !== (LU = gU[UU]) && void 0 !== LU ? LU : [1, 1, 1];
+                   xs = null !== (Vs = Gs[ss]) && void 0 !== Vs ? Vs : [1, 1, 1];
```

#### 2506. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L18998-L19001` → after: `L19159-L19162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19159-L19162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19159-L19162) · [Before (L18998-L19001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L18998-L19001)

```diff
-             WU = uU.tb[uU.pY][FU];
-           WU && (dU("notDead", (0, nU.b)("_isAlive", WU._isAlive)), dU("canSeeSetting", (0, nU.b)("canSee", WU.canSee)), AU(!WU._invisibleEffect), oU(WU.meshScaling));
-           const xU = jU.h.subscribe(`otherEntitySettingsClientifiedEId|${FU}|_isAlive`, (UU => {
-               dU("notDead", (0, nU.b)("_isAlive", UU))
+             Ks = ds.sV[ds.I5][xs];
+           Ks && (Es("notDead", (0, Xs.e)("_isAlive", Ks._isAlive)), Es("canSeeSetting", (0, Xs.e)("canSee", Ks.canSee)), qs(!Ks._invisibleEffect), Ns(Ks.meshScaling));
+           const Ls = Zs.k.subscribe(`otherEntitySettingsClientifiedEId|${xs}|_isAlive`, (ss => {
+               Es("notDead", (0, Xs.e)("_isAlive", ss))
```

#### 2507. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19003-L19004` → after: `L19164-L19165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19164-L19165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19164-L19165) · [Before (L19003-L19004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19003-L19004)

```diff
-             LU = jU.h.subscribe(`otherEntitySettingsClientifiedEId|${FU}|canSee`, (UU => {
-               dU("canSeeSetting", (0, nU.b)("canSee", UU))
+             Vs = Zs.k.subscribe(`otherEntitySettingsClientifiedEId|${xs}|canSee`, (ss => {
+               Es("canSeeSetting", (0, Xs.e)("canSee", ss))
```

#### 2508. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19006` → after: `L19167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19167) · [Before (L19006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19006)

```diff
-             eU = jU.h.subscribe(`otherEntitySettingsClientifiedEId|${FU}|_invisibleEffect`, (UU => {
+             Fs = Zs.k.subscribe(`otherEntitySettingsClientifiedEId|${xs}|_invisibleEffect`, (ss => {
```

#### 2509. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19009` → after: `L19170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19170) · [Before (L19009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19009)

```diff
-             bU = jU.h.subscribe(`otherEntitySettingsClientifiedEId|${FU}|meshScaling`, (UU => {
+             is = Zs.k.subscribe(`otherEntitySettingsClientifiedEId|${xs}|meshScaling`, (ss => {
```

#### 2510. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19013` → after: `L19174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19174) · [Before (L19013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19013)

```diff
-           if (FU === uU.pY) {
+           if (xs === ds.I5) {
```

#### 2511. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19017-L19019` → after: `L19178-L19180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19178-L19180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19178-L19180) · [Before (L19017-L19019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19017-L19019)

```diff
-             qU = jU.h.subscribe(`otherEntitySettingsClientifiedEId|${uU.pY}|_isAlive`, (FU => {
-               const tU = uU.Gy.I6(uU.pY);
-               if ((0, nU.b)("_isAlive", FU)) {
+             Os = Zs.k.subscribe(`otherEntitySettingsClientifiedEId|${ds.I5}|_isAlive`, (xs => {
+               const fs = ds.uH.Uss(ds.I5);
+               if ((0, Xs.e)("_isAlive", xs)) {
```

#### 2512. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19022` → after: `L19183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19183) · [Before (L19022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19022)

```diff
-               } else UU.gravityMultiplier = tU.gravityMultiplier, tU.gravityMultiplier = 0, tU.Re[0] = 0, tU.Re[1] = 0, tU.Re[2] = 0, tU.l_[0] = 0, tU.l_[1] = 0, tU.l_[2] = 0, tU.T_[0] = 0, tU.T_[1] = 0, tU.T_[2] = 0
+               } else ss.gravityMultiplier = fs.gravityMultiplier, fs.gravityMultiplier = 0, fs.RL[0] = 0, fs.RL[1] = 0, fs.RL[2] = 0, fs.Fss[0] = 0, fs.Fss[1] = 0, fs.Fss[2] = 0, fs.Oss[0] = 0, fs.Oss[1] = 0, fs.Oss[2] = 0
```

#### 2513. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19025-L19026` → after: `L19186-L19187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19186-L19187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19186-L19187) · [Before (L19025-L19026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19025-L19026)

```diff
-           const CU = jU.h.subscribe(`lifeformDisposed|${FU}`, (() => {
-             jU.h.unsubscribe(xU), jU.h.unsubscribe(LU), jU.h.unsubscribe(eU), jU.h.unsubscribe(bU), jU.h.unsubscribe(qU), jU.h.unsubscribe(CU)
+           const ps = Zs.k.subscribe(`lifeformDisposed|${xs}`, (() => {
+             Zs.k.unsubscribe(Ls), Zs.k.unsubscribe(Vs), Zs.k.unsubscribe(Fs), Zs.k.unsubscribe(is), Zs.k.unsubscribe(Os), Zs.k.unsubscribe(ps)
```

#### 2514. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19028-L19029` → after: `L19189-L19190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19189-L19190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19189-L19190) · [Before (L19028-L19029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19028-L19029)

```diff
-         }(UU, uU, FU), iU.cV(FU, iU.names.mesh, {
-           FAU: "humanoidMesh" === yU.type ? UU => {
+         }(ss, ds, xs), gs.R_(xs, gs.names.mesh, {
+           CEs: "humanoidMesh" === cs.type ? ss => {
```

#### 2515. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19031` → after: `L19192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19192) · [Before (L19031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19031)

```diff
-             const aU = iU.LaU(FU),
+             const Bs = gs.vJs(xs),
```

#### 2516. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19035` → after: `L19196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19196) · [Before (L19035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19035)

```diff
-               pU = null !== (tU = aU.ridingVehicleEId) && void 0 !== tU ? tU : null;
+               Ys = null !== (fs = Bs.ridingVehicleEId) && void 0 !== fs ? fs : null;
```

#### 2517. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19038-L19039` → after: `L19199-L19200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19199-L19200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19199-L19200) · [Before (L19038-L19039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19038-L19039)

```diff
-               const tU = uU.bloxd.getEntityHeading(null !== pU && void 0 !== pU ? pU : FU, !0);
-               SU().ye(UU, gU, SU().ZERO, tU)
+               const fs = ds.bloxd.getEntityHeading(null !== Ys && void 0 !== Ys ? Ys : xs, !0);
+               Ts().NL(ss, Gs, Ts().ZERO, fs)
```

#### 2518. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19041` → after: `L19202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19202) · [Before (L19041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19041)

```diff
-             null !== pU && (0, lU.d)(uU, pU, UU)
+             null !== Ys && (0, ks.c)(ds, Ys, ss)
```

#### 2519. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19043-L19044` → after: `L19204-L19205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19204-L19205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19204-L19205) · [Before (L19043-L19044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19043-L19044)

```diff
-           rY: zU,
-           sgU: JU,
+           Y_: vs,
+           zBs: Us,
```

#### 2520. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19046-L19050` → after: `L19207-L19211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19207-L19211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19207-L19211) · [Before (L19046-L19050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19046-L19050)

```diff
-           oe: !1,
-           aAU: !1
-         }), iU.cV(FU, iU.names.cape);
-       const IU = (0, AU.d)(uU).getFloating((0, pU.d)(FU));
-       iU.cV(FU, "floating", IU ? {
+           jL: !1,
+           zEs: !1
+         }), gs.R_(xs, gs.names.cape);
+       const zs = (0, qs.c)(ds).getFloating((0, Ys.c)(xs));
+       gs.R_(xs, "floating", zs ? {
```

#### 2521. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19052` → after: `L19213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19213) · [Before (L19052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19052)

```diff
-         Yg: IU.Yg
+         wd: zs.wd
```

#### 2522. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19054-L19056` → after: `L19215-L19217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19215-L19217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19215-L19217) · [Before (L19054-L19056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19054-L19056)

```diff
-       const kU = iU.raU(FU).meshEnabledCombinator.getTotalBooleanVal();
-       if (cU.QG(zU, kU), cU.setEntityId(zU, FU), cU.setPickable(zU, (0, Wu.f)(FU)), Ju(UU)) {
-         iU.cV(FU, iU.names.meshAttachments);
+       const as = gs.sBs(xs).meshEnabledCombinator.getTotalBooleanVal();
+       if (Hs.dW(vs, as), Hs.setEntityId(vs, xs), Hs.setPickable(vs, (0, Kj.k)(xs)), Uj(ss)) {
+         gs.R_(xs, gs.names.meshAttachments);
```

#### 2523. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19059` → after: `L19220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19220) · [Before (L19059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19059)

```diff
-           for (const uU of KU.c) {
+           for (const ds of ws.d) {
```

#### 2524. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19064` → after: `L19225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19225) · [Before (L19064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19064)

```diff
-       if ((0, dU.g)(uU, (0, pU.d)(FU)), "Player" === UU) {
+       if ((0, Es.h)(ds, (0, Ys.c)(xs)), "Player" === ss) {
```

#### 2525. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19067` → after: `L19228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19228) · [Before (L19067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19067)

```diff
-           const uU = (0, pU.d)(FU),
+           const ds = (0, Ys.c)(xs),
```

#### 2526. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19069` → after: `L19230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19230) · [Before (L19069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19069)

```diff
-           for (const UU of GU.r) NU.e[FU][UU] && tU.updatePlayerCosmetic(uU, zU, UU, NU.e[FU][UU])
+           for (const ss of Rs.v) rs.e[xs][ss] && fs.updatePlayerCosmetic(ds, vs, ss, rs.e[xs][ss])
```

#### 2527. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19071-L19072` → after: `L19232-L19233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19232-L19233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19232-L19233) · [Before (L19071-L19072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19071-L19072)

```diff
-         FU === uU.pY || null !== (BU = (0, XU.e)().client) && void 0 !== BU && BU.isReplayMode() || (iU.cV(FU, "proximityHide"), jU.h.ao(`otherPlayerTeleported|${FU}`, {
-           pos: uU.Gy.mC(FU)
+         xs === ds.I5 || null !== (ls = (0, ms.d)().client) && void 0 !== ls && ls.isReplayMode() || (gs.R_(xs, "proximityHide"), Zs.k.EE(`otherPlayerTeleported|${xs}`, {
+           pos: ds.uH.JR(xs)
```

#### 2528. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19075-L19076` → after: `L19236-L19237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19236-L19237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19236-L19237) · [Before (L19075-L19076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19075-L19076)

```diff
-       iU.getState(FU, iU.names.Xo).size = PU.d, iU.cV(FU, "proximityFade", {
-         serverOpacity: null !== (xU = null === (LU = uU.tb[uU.pY][FU]) || void 0 === LU ? void 0 : LU.opacity) && void 0 !== xU ? xU : 1
+       gs.getState(xs, gs.names.lE).size = Ss.e, gs.R_(xs, "proximityFade", {
+         serverOpacity: null !== (Ls = null === (Vs = ds.sV[ds.I5][xs]) || void 0 === Vs ? void 0 : Vs.opacity) && void 0 !== Ls ? Ls : 1
```

#### 2529. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19079-L19080` → after: `L19240-L19241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19240-L19241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19240-L19241) · [Before (L19079-L19080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19079-L19080)

```diff
-       FU === uU.pY && (MU = uU.FY, jU.h.subscribe("initInfoReceived", (() => {
-         MU = uU.FY
+       xs === ds.I5 && (os = ds.B5, Zs.k.subscribe("initInfoReceived", (() => {
+         os = ds.B5
```

#### 2530. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19082-L19084` → after: `L19243-L19245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19243-L19245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19243-L19245) · [Before (L19082-L19084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19082-L19084)

```diff
-       const RU = (0, XU.e)().fUU(FU);
-       Pu[(0, pU.d)(FU)] = RU, VU(uU, FU, UU, RU);
-       const fU = jU.h.subscribe("otherEntitySettings|opacity", (UU => {
+       const Is = (0, ms.d)().hjs(xs);
+       Sj[(0, Ys.c)(xs)] = Is, sj(ds, xs, ss, Is);
+       const Qs = Zs.k.subscribe("otherEntitySettings|opacity", (ss => {
```

#### 2531. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19090-L19091` → after: `L19251-L19252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19251-L19252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19251-L19252) · [Before (L19090-L19091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19090-L19091)

```diff
-           const gU = uU.Gy.RaU(FU);
-           gU && (gU.serverOpacity = (0, nU.b)("opacity", aU))
+           const Gs = ds.uH.BBs(xs);
+           Gs && (Gs.serverOpacity = (0, Xs.e)("opacity", Bs))
```

#### 2532. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19093` → after: `L19254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19254) · [Before (L19093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19093)

```diff
-         OU = jU.h.subscribe(`otherEntitySettingsClientifiedEId|${FU}|_invincible`, (UU => {
+         Ps = Zs.k.subscribe(`otherEntitySettingsClientifiedEId|${xs}|_invincible`, (ss => {
```

#### 2533. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19098` → after: `L19259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19259) · [Before (L19098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19098)

```diff
-         !UU && iU.ZtU(FU, "flashingMeshOverlay") && iU.JV(FU, "flashingMeshOverlay"), UU && !iU.ZtU(FU, "flashingMeshOverlay") && iU.cV(FU, "flashingMeshOverlay")
+         !ss && gs.tfs(xs, "flashingMeshOverlay") && gs.S_(xs, "flashingMeshOverlay"), ss && !gs.tfs(xs, "flashingMeshOverlay") && gs.R_(xs, "flashingMeshOverlay")
```

#### 2534. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19100-L19101` → after: `L19261-L19262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19261-L19262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19261-L19262) · [Before (L19100-L19101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19100-L19101)

```diff
-       TU(null === (eU = uU.tb[uU.pY][FU]) || void 0 === eU ? void 0 : eU._invincible);
-       const HU = jU.h.subscribe(`otherEntitySettingsClientifiedEId|${FU}|zIndex`, (UU => {
+       ns(null === (Fs = ds.sV[ds.I5][xs]) || void 0 === Fs ? void 0 : Fs._invincible);
+       const Ms = Zs.k.subscribe(`otherEntitySettingsClientifiedEId|${xs}|zIndex`, (ss => {
```

#### 2535. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19104-L19105` → after: `L19265-L19266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19265-L19266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19265-L19266) · [Before (L19104-L19105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19104-L19105)

```diff
-       cU.setRenderingGroupId(zU, null !== (bU = null === (qU = uU.tb[uU.pY][FU]) || void 0 === qU ? void 0 : qU.zIndex) && void 0 !== bU ? bU : 0);
-       const mU = jU.h.subscribe(`otherEntitySettingsClientifiedEId|${FU}|overlayColour`, (UU => {
+       Hs.setRenderingGroupId(vs, null !== (is = null === (Os = ds.sV[ds.I5][xs]) || void 0 === Os ? void 0 : Os.zIndex) && void 0 !== is ? is : 0);
+       const ts = Zs.k.subscribe(`otherEntitySettingsClientifiedEId|${xs}|overlayColour`, (ss => {
```

#### 2536. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19112-L19113` → after: `L19273-L19274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19273-L19274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19273-L19274) · [Before (L19112-L19113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19112-L19113)

```diff
-           const uU = (0, hU.T)(UU);
-           aU = new tU.d(uU[0] / 255, uU[1] / 255, uU[2] / 255, .5)
+           const ds = (0, bs.ab)(ss);
+           Bs = new fs.b(ds[0] / 255, ds[1] / 255, ds[2] / 255, .5)
```

#### 2537. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19115` → after: `L19276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19276) · [Before (L19115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19115)

```diff
-         uU.Gy.JaU(FU).overlayColourOverride = aU
+         ds.uH.nJs(xs).overlayColourOverride = Bs
```

#### 2538. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19117-L19119` → after: `L19278-L19280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19278-L19280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19278-L19280) · [Before (L19117-L19119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19117-L19119)

```diff
-       wU(null !== (CU = null === (vU = uU.tb[uU.pY][FU]) || void 0 === vU ? void 0 : vU.overlayColour) && void 0 !== CU ? CU : null);
-       const YU = jU.h.subscribe(`entityScale|${FU}`, (tU => {
-         Pu[(0, pU.d)(FU)] = tU, VU(uU, FU, UU, tU)
+       hs(null !== (ps = null === (us = ds.sV[ds.I5][xs]) || void 0 === us ? void 0 : us.overlayColour) && void 0 !== ps ? ps : null);
+       const Ds = Zs.k.subscribe(`entityScale|${xs}`, (fs => {
+         Sj[(0, Ys.c)(xs)] = fs, sj(ds, xs, ss, fs)
```

#### 2539. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19124-L19125` → after: `L19285-L19286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19285-L19286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19285-L19286) · [Before (L19124-L19125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19124-L19125)

```diff
-         const gU = (0, au.b)(FU),
-           nU = UU.Gy.getState((0, pU.d)(uU), gU.meshMetadata.type);
+         const Gs = (0, Bj.c)(xs),
+           Xs = ss.uH.getState((0, Ys.c)(ds), Gs.meshMetadata.type);
```

#### 2540. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19128` → after: `L19289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19289) · [Before (L19128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19128)

```diff
-           rY: NU
+           Y_: rs
```

#### 2541. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19133` → after: `L19294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19294) · [Before (L19133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19133)

```diff
-         } = (0, PU.g)(tU, FU), AU = UU.Io.ZY, oU = (0, pU.d)(uU);
+         } = (0, Ss.i)(fs, xs), qs = ss.CE.B_, Ns = (0, Ys.c)(ds);
```

#### 2542. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19136` → after: `L19297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19297) · [Before (L19136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19136)

```diff
-           const UU = AU.rgU(NU, 0).scale;
+           const ss = qs.dGs(rs, 0).scale;
```

#### 2543. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19139-L19141` → after: `L19300-L19302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19300-L19302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19300-L19302) · [Before (L19139-L19141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19139-L19141)

```diff
-         const KU = tU * (null !== (aU = gU.modelScale) && void 0 !== aU ? aU : 1);
-         UU.Gy.getState(oU, "animator").setNodeOwnScale(0, WU[0] * KU, WU[1] * KU, WU[2] * KU);
-         const xU = UU.Gy.getState(oU, UU.Gy.names.Xo);
+         const ws = fs * (null !== (Bs = Gs.modelScale) && void 0 !== Bs ? Bs : 1);
+         ss.uH.getState(Ns, "animator").setNodeOwnScale(0, Ks[0] * ws, Ks[1] * ws, Ks[2] * ws);
+         const Ls = ss.uH.getState(Ns, ss.uH.names.lE);
```

#### 2544. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19144-L19145` → after: `L19305-L19306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19305-L19306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19305-L19306) · [Before (L19144-L19145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19144-L19145)

```diff
-       const DU = jU.h.subscribe(`lifeformDisposed|${FU}`, (() => {
-         jU.h.unsubscribe(fU), jU.h.unsubscribe(OU), jU.h.unsubscribe(HU), jU.h.unsubscribe(mU), jU.h.unsubscribe(YU), jU.h.unsubscribe(DU), FU !== uU.pY && delete Gu[FU]
+       const jj = Zs.k.subscribe(`lifeformDisposed|${xs}`, (() => {
+         Zs.k.unsubscribe(Qs), Zs.k.unsubscribe(Ps), Zs.k.unsubscribe(Ms), Zs.k.unsubscribe(ts), Zs.k.unsubscribe(Ds), Zs.k.unsubscribe(jj), xs !== ds.I5 && delete Rj[xs]
```

#### 2545. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19147` → after: `L19308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19308) · [Before (L19147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19147)

```diff
-       jU.h.ao(`lifeformSetupFinished|${FU}`)
+       Zs.k.EE(`lifeformSetupFinished|${xs}`)
```

#### 2546. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19153-L19155` → after: `L19314-L19316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19314-L19316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19314-L19316) · [Before (L19153-L19155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19153-L19155)

```diff
-         PU: FU,
-         hU: tU,
-         EU: aU
+         Oj: xs,
+         pj: fs,
+         uj: Bs
```

#### 2547. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19157` → after: `L19318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19318) · [Before (L19157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19157)

```diff
-       const gU = (0, pU.d)(FU);
+       const Gs = (0, Ys.c)(xs);
```

#### 2548. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19165` → after: `L19326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19326) · [Before (L19165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19165)

```diff
-       const nU = (0, XU.i)().Gy.MaU(gU);
+       const Xs = (0, ms.e)().uH.fBs(Gs);
```

#### 2549. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19167-L19169` → after: `L19328-L19330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19328-L19330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19328-L19330) · [Before (L19167-L19169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19167-L19169)

```diff
-       const dU = null !== (uU = nU.rY) && void 0 !== uU ? uU : null;
-       null !== dU && Lu ? Lu.Player.meshApi.updatePlayerCosmetic(gU, nU.rY, tU, aU) : console.error(`Error: ${gU} not ready for updateIngamePlayerCustomisation, ${null!==dU} ${!!Lu}`)
-     }(0, gU.onGameReset)(NU.i);
+       const Es = null !== (ds = Xs.Y_) && void 0 !== ds ? ds : null;
+       null !== Es && Vj ? Vj.Player.meshApi.updatePlayerCosmetic(Gs, Xs.Y_, fs, Bs) : console.error(`Error: ${Gs} not ready for updateIngamePlayerCustomisation, ${null!==Es} ${!!Vj}`)
+     }(0, Gs.onGameReset)(rs.h);
```

#### 2550. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19175` → after: `L19336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19336) · [Before (L19175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19175)

```diff
-       return null !== (uU = Gu[(0, pU.d)(UU)]) && void 0 !== uU ? uU : {}
+       return null !== (ds = Rj[(0, Ys.c)(ss)]) && void 0 !== ds ? ds : {}
```

#### 2551. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19180` → after: `L19341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19341) · [Before (L19180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19180)

```diff
-       return null !== (uU = Pu[(0, pU.d)(UU)]) && void 0 !== uU ? uU : 1
+       return null !== (ds = Sj[(0, Ys.c)(ss)]) && void 0 !== ds ? ds : 1
```

#### 2552. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19185` → after: `L19346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19346) · [Before (L19185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19185)

```diff
-       return null !== (uU = null === (FU = Gu[(0, pU.d)(UU)]) || void 0 === FU || null === (tU = FU.Helmet) || void 0 === tU ? void 0 : tU.itemName) && void 0 !== uU ? uU : null
+       return null !== (ds = null === (xs = Rj[(0, Ys.c)(ss)]) || void 0 === xs || null === (fs = xs.Helmet) || void 0 === fs ? void 0 : fs.itemName) && void 0 !== ds ? ds : null
```

#### 2553. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19191-L19192` → after: `L19352-L19353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19352-L19353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19352-L19353) · [Before (L19191-L19192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19191-L19192)

```diff
-       const gU = (0, XU.i)(),
-         nU = (0, pU.d)(UU);
+       const Gs = (0, ms.e)(),
+         Xs = (0, Ys.c)(ss);
```

#### 2554. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19200-L19202` → after: `L19361-L19363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19361-L19363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19361-L19363) · [Before (L19200-L19202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19200-L19202)

```diff
-       const NU = gU.Gy.MaU(nU);
-       if (null === (null !== (aU = null === NU || void 0 === NU ? void 0 : NU.rY) && void 0 !== aU ? aU : null) || !Lu) return;
-       const dU = (0, XU.e)().getLifeformType(nU),
+       const rs = Gs.uH.fBs(Xs);
+       if (null === (null !== (Bs = null === rs || void 0 === rs ? void 0 : rs.Y_) && void 0 !== Bs ? Bs : null) || !Vj) return;
+       const Es = (0, ms.d)().getLifeformType(Xs),
```

#### 2555. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19204-L19205` → after: `L19365-L19366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19365-L19366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19365-L19366) · [Before (L19204-L19205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19204-L19205)

```diff
-       if (!(AU instanceof TU.d)) return;
-       const oU = FU ? yU.n[FU] : void 0;
+       if (!(qs instanceof ns.e)) return;
+       const Ns = xs ? cs.l[xs] : void 0;
```

#### 2556. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19210` → after: `L19371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19371) · [Before (L19210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19210)

```diff
-           aU = FU ? (0, cU.e)(FU) : null;
+           Bs = xs ? (0, Hs.g)(xs) : null;
```

#### 2557. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19216` → after: `L19377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19377) · [Before (L19216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19216)

```diff
-       return "Player" === UU || "Player" === (0, au.b)(UU).meshMetadata.lifeformTypeForModelOverride
+       return "Player" === ss || "Player" === (0, Bj.c)(ss).meshMetadata.lifeformTypeForModelOverride
```

#### 2558. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19219-L19221` → after: `L19380-L19382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19380-L19382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19380-L19382) · [Before (L19219-L19221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19219-L19221)

```diff
-         pY: UU
-       } = (0, XU.i)();
-       for (const uU of KU.c) zu(UU, uU, null, null);
+         I5: ss
+       } = (0, ms.e)();
+       for (const ds of ws.d) vj(ss, ds, null, null);
```

#### 2559. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19225` → after: `L19386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19386) · [Before (L19225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19225)

```diff
-   41464: (UU, uU, FU) => {
+   41368: (ss, ds, xs) => {
```

#### 2560. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19227` → after: `L19388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19388) · [Before (L19227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19227)

```diff
-       e: () => dU
+       b: () => Es
```

#### 2561. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19229-L19233` → after: `L19390-L19394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19390-L19394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19390-L19394) · [Before (L19229-L19233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19229-L19233)

```diff
-     var tU = FU(40512),
-       aU = FU(2841),
-       gU = FU(40816),
-       pU = FU(40392),
-       nU = FU(41471);
+     var fs = xs(40387),
+       Bs = xs(2807),
+       Gs = xs(40699),
+       Ys = xs(40271),
+       Xs = xs(41372);
```

#### 2562. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19247` → after: `L19408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19408) · [Before (L19247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19247)

```diff
-           if (void 0 !== FU[NU.name]) NU.VV("aAtlasIdx1", 1), NU.VV("aArmourTint", 4), NU.VV("aEnchantmentColour", 3), NU.VV("aEnchantmentSpeed", 1), NU.pD.aAtlasIdx1 = 0, NU.pD.aArmourTint = new tU.d(1, 1, 1, 0), NU.pD.aEnchantmentColour = new tU.Color3(0, 0, 0), NU.pD.aEnchantm … [truncated]
+           if (void 0 !== xs[rs.name]) rs.T_("aAtlasIdx1", 1), rs.T_("aArmourTint", 4), rs.T_("aEnchantmentColour", 3), rs.T_("aEnchantmentSpeed", 1), rs.y_.aAtlasIdx1 = 0, rs.y_.aArmourTint = new fs.b(1, 1, 1, 0), rs.y_.aEnchantmentColour = new fs.Color3(0, 0, 0), rs.y_.aEnchantm … [truncated]
```

#### 2563. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19249-L19251` → after: `L19410-L19412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19410-L19412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19410-L19412) · [Before (L19249-L19251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19249-L19251)

```diff
-             const UU = (0, nU.h)(aU.length);
-             for (let uU = 1; uU <= UU; uU++) NU.VV((0, nU.e)(uU), 4);
-             for (let uU = 1; uU <= UU; uU++) NU.pD[(0, nU.e)(uU)] = pU.Vector4.FromArray(aU, 4 * (uU - 1))
+             const ss = (0, Xs.k)(Bs.length);
+             for (let ds = 1; ds <= ss; ds++) rs.T_((0, Xs.e)(ds), 4);
+             for (let ds = 1; ds <= ss; ds++) rs.y_[(0, Xs.e)(ds)] = Ys.Vector4.FromArray(Bs, 4 * (ds - 1))
```

#### 2564. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19253` → after: `L19414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19414) · [Before (L19253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19253)

```diff
-           NU.VV("aOpacity", 1), NU.pD.aOpacity = 1, NU.VV("aLightLevels", 4), NU.pD.aLightLevels = (0, gU.m)()
+           rs.T_("aOpacity", 1), rs.y_.aOpacity = 1, rs.T_("aLightLevels", 4), rs.y_.aLightLevels = (0, Gs.q)()
```

#### 2565. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19257` → after: `L19418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19418) · [Before (L19257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19257)

```diff
-         const FU = (0, aU.i)().Io.ZY;
+         const xs = (0, Bs.e)().CE.B_;
```

#### 2566. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19262` → after: `L19423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19423) · [Before (L19262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19262)

```diff
-         (0, aU.i)().Io.ZY.setGroupEnabled(UU, uU, FU)
+         (0, Bs.e)().CE.B_.setGroupEnabled(ss, ds, xs)
```

#### 2567. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19265-L19266` → after: `L19426-L19427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19426-L19427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19426-L19427) · [Before (L19265-L19266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19265-L19266)

```diff
-         const FU = (0, aU.i)().Io.ZY;
-         FU.set(UU, "aOpacity", uU), FU.dD(UU, "aOpacity", uU)
+         const xs = (0, Bs.e)().CE.B_;
+         xs.set(ss, "aOpacity", ds), xs.l_(ss, "aOpacity", ds)
```

#### 2568. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19269-L19270` → after: `L19430-L19431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19430-L19431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19430-L19431) · [Before (L19269-L19270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19269-L19270)

```diff
-         const FU = (0, aU.i)().Io.ZY;
-         FU.set(UU, "aLightLevels", uU), FU.dD(UU, "aLightLevels", uU)
+         const xs = (0, Bs.e)().CE.B_;
+         xs.set(ss, "aLightLevels", ds), xs.l_(ss, "aLightLevels", ds)
```

#### 2569. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19273` → after: `L19434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19434) · [Before (L19273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19273)

```diff
-         const FU = (0, aU.i)().Io.ZY;
+         const xs = (0, Bs.e)().CE.B_;
```

#### 2570. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19279-L19280` → after: `L19440-L19441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19440-L19441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19440-L19441) · [Before (L19279-L19280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19279-L19280)

```diff
-           } = (0, nU.f)(Number(tU));
-           this.playerAtlasVec4s[UU][aU - 1][gU] = uU[tU], FU.setGroup(UU, "notArmour", `aAtlasIdx${aU}`, this.playerAtlasVec4s[UU][aU - 1])
+           } = (0, Xs.g)(Number(fs));
+           this.playerAtlasVec4s[ss][Bs - 1][Gs] = ds[fs], xs.setGroup(ss, "notArmour", `aAtlasIdx${Bs}`, this.playerAtlasVec4s[ss][Bs - 1])
```

#### 2571. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19285` → after: `L19446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19446) · [Before (L19285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19285)

```diff
-   41462: (UU, uU, FU) => {
+   41363: (ss, ds, xs) => {
```

#### 2572. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19287` → after: `L19448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19448) · [Before (L19287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19287)

```diff
-       d: () => bU
+       e: () => is
```

#### 2573. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19289` → after: `L19450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19450) · [Before (L19289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19289)

```diff
-     var tU = FU(402),
+     var fs = xs(467),
```

#### 2574. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19291-L19301` → after: `L19452-L19462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19452-L19462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19452-L19462) · [Before (L19291-L19301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19291-L19301)

```diff
-       gU = FU(5185),
-       pU = FU(41191),
-       nU = FU(3516),
-       NU = FU(41464),
-       dU = FU(2841),
-       AU = FU(384),
-       oU = FU(41480),
-       WU = FU(4089),
-       KU = FU(40379),
-       xU = FU(40925),
-       LU = FU(41183);
+       Gs = xs(5075),
+       Ys = xs(41102),
+       Xs = xs(3499),
+       rs = xs(41368),
+       Es = xs(2807),
+       qs = xs(456),
+       Ns = xs(41381),
+       Ks = xs(4029),
+       ws = xs(40256),
+       Ls = xs(40814),
+       Vs = xs(41100);
```

#### 2575. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19303` → after: `L19464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19464) · [Before (L19303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19303)

```diff
-     class bU extends NU.e {
+     class is extends rs.b {
```

#### 2576. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19310-L19313` → after: `L19471-L19474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19471-L19474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19471-L19474) · [Before (L19310-L19313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19310-L19313)

```diff
-         tU ??= (0, WU.e)(FU);
-         const gU = (0, nU.i)(FU, tU);
-         if (!gU) return void console.error(`Error: ${tU} not a valid cosmetic of type ${FU}`);
-         const pU = (0, dU.i)();
+         fs ??= (0, Ks.b)(xs);
+         const Gs = (0, Xs.l)(xs, fs);
+         if (!Gs) return void console.error(`Error: ${fs} not a valid cosmetic of type ${xs}`);
+         const Ys = (0, Es.e)();
```

#### 2577. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19318` → after: `L19479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19479) · [Before (L19318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19318)

```diff
-           const UU = null !== (LU = gU.atlasIdx) && void 0 !== LU ? LU : (0, nU.i)(FU, `${FU}_none`).atlasIdx;
+           const ss = null !== (Vs = Gs.atlasIdx) && void 0 !== Vs ? Vs : (0, Xs.l)(xs, `${xs}_none`).atlasIdx;
```

#### 2578. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19325` → after: `L19486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19486) · [Before (L19325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19325)

```diff
-             Gy: uU
+             uH: ds
```

#### 2579. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19338-L19340` → after: `L19499-L19501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19499-L19501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19499-L19501) · [Before (L19338-L19340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19338-L19340)

```diff
-         const NU = (0, dU.i)(),
-           oU = NU.Gy.MaU(UU);
-         if (!oU) return void console.error(`Error: ${UU} not ready for updatePlayerArmour, ${oU}`);
+         const rs = (0, Es.e)(),
+           Ns = rs.uH.fBs(ss);
+         if (!Ns) return void console.error(`Error: ${ss} not ready for updatePlayerArmour, ${Ns}`);
```

#### 2580. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19342` → after: `L19503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19503) · [Before (L19342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19342)

```diff
-           KU = NU.Io.ZY,
+           ws = rs.CE.B_,
```

#### 2581. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19344` → after: `L19505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19505) · [Before (L19344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19344)

```diff
-             rY: xU
+             Y_: Ls
```

#### 2582. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19353` → after: `L19514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19514) · [Before (L19353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19353)

```diff
-             const nU = null !== (eU = pU.o[aU]) && void 0 !== eU ? eU : pU.o.None;
+             const Xs = null !== (Fs = Ys.n[Bs]) && void 0 !== Fs ? Fs : Ys.n.None;
```

#### 2583. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19355` → after: `L19516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19516) · [Before (L19355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19355)

```diff
-             const NU = null !== (bU = AU.kb[aU]) && void 0 !== bU ? bU : AU.kb.None;
+             const rs = null !== (is = qs.Ib[Bs]) && void 0 !== is ? is : qs.Ib.None;
```

#### 2584. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19362` → after: `L19523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19523) · [Before (L19362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19362)

```diff
-         const FU = (0, dU.i)(),
+         const xs = (0, Es.e)(),
```

#### 2585. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19364` → after: `L19525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19525) · [Before (L19364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19364)

```diff
-             Gy: tU
+             uH: fs
```

#### 2586. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19366-L19368` → after: `L19527-L19529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19527-L19529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19527-L19529) · [Before (L19366-L19368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19366-L19368)

```diff
-           gU = UU === FU.pY ? tU.sUU(UU).XUU : tU.mC(UU),
-           pU = UU === FU.pY ? aU().ZERO : FU.aK,
-           nU = FU.Io.ZY;
+           Gs = ss === xs.I5 ? fs.gjs(ss).Pjs : fs.JR(ss),
+           Ys = ss === xs.I5 ? Bs().ZERO : xs.fN,
+           Xs = xs.CE.B_;
```

#### 2587. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19373` → after: `L19534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19534) · [Before (L19373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19373)

```diff
-           gU = UU.rgU(uU, 0);
+           Gs = ss.dGs(ds, 0);
```

#### 2588. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19401` → after: `L19562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19562) · [Before (L19401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19401)

```diff
-   41491: (UU, uU, FU) => {
+   41393: (ss, ds, xs) => {
```

#### 2589. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19403` → after: `L19564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19564) · [Before (L19403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19403)

```diff
-       b: () => pu
+       c: () => Gj
```

#### 2590. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19405-L19412` → after: `L19566-L19573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19566-L19573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19566-L19573) · [Before (L19405-L19412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19405-L19412)

```diff
-     var tU = FU(41780),
-       aU = FU(41784),
-       gU = FU(39668),
-       pU = FU(41442),
-       nU = FU(41497),
-       NU = FU(25),
-       dU = FU(40488),
-       AU = FU(40920);
+     var fs = xs(41714),
+       Bs = xs(41722),
+       Gs = xs(39501),
+       Ys = xs(41338),
+       Xs = xs(41401),
+       rs = xs(19),
+       Es = xs(40354),
+       qs = xs(40812);
```

#### 2591. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19415` → after: `L19576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19576) · [Before (L19415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19415)

```diff
-         this.bloxd = UU, this.eId = uU, this.lifeformType = void 0, this.XW = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.multilineTextBoxSub = void 0, this.lifeformType = FU, this.XW = UU.XW
+         this.bloxd = ss, this.eId = ds, this.lifeformType = void 0, this.lq = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.multilineTextBoxSub = void 0, this.lifeformType = xs, this.lq = ss.lq
```

#### 2592. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19419` → after: `L19580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19580) · [Before (L19419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19419)

```diff
-         !this.bloxd.getEntityName(this.eId) && uU.defaultName && this.bloxd.setEntityName(this.eId, uU.defaultName), this.XW.Gy.add([UU.x, UU.y, UU.z], uU.physicsBodyDimensions.width, uU.physicsBodyDimensions.height, null, null, !1, !0, this.eId), this.XW.Gy.cV(this.eId, this.XW. … [truncated]
+         !this.bloxd.getEntityName(this.eId) && ds.defaultName && this.bloxd.setEntityName(this.eId, ds.defaultName), this.lq.uH.add([ss.x, ss.y, ss.z], ds.physicsBodyDimensions.width, ds.physicsBodyDimensions.height, null, null, !1, !0, this.eId), this.lq.uH.R_(this.eId, this.lq. … [truncated]
```

#### 2593. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19422-L19425` → after: `L19583-L19586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19583-L19586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19583-L19586) · [Before (L19422-L19425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19422-L19425)

```diff
-           const FU = this.XW.Io.ZY,
-             tU = null !== (UU = null === (uU = this.XW.Gy.daU(this.eId)) || void 0 === uU ? void 0 : uU.rY) && void 0 !== UU ? UU : null,
-             aU = (0, AU.f)(this.eId);
-           null === tU && console.error(`Error: ${this.eId} not ready for pickability change to ${aU}`), FU.setPickable(tU, aU)
+           const xs = this.lq.CE.B_,
+             fs = null !== (ss = null === (ds = this.lq.uH.RJs(this.eId)) || void 0 === ds ? void 0 : ds.Y_) && void 0 !== ss ? ss : null,
+             Bs = (0, qs.k)(this.eId);
+           null === fs && console.error(`Error: ${this.eId} not ready for pickability change to ${Bs}`), xs.setPickable(fs, Bs)
```

#### 2594. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19427` → after: `L19588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19588) · [Before (L19427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19427)

```diff
-         this.canAttackSub = NU.h.subscribe(`otherEntitySettings|${this.eId}|canAttack`, FU), this.interactableSub = NU.h.subscribe(`otherEntitySettings|${this.eId}|interactable`, FU), this.multilineTextBoxSub = (0, dU.u)(this.XW, this.eId), (0, pU.t)(this.lifeformType, this.XW, t … [truncated]
+         this.canAttackSub = rs.k.subscribe(`otherEntitySettings|${this.eId}|canAttack`, xs), this.interactableSub = rs.k.subscribe(`otherEntitySettings|${this.eId}|interactable`, xs), this.multilineTextBoxSub = (0, Es.u)(this.lq, this.eId), (0, Ys.q)(this.lifeformType, this.lq, t … [truncated]
```

#### 2595. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19430` → after: `L19591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19591) · [Before (L19430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19430)

```diff
-         const FU = this.XW.Gy.LaU(this.eId);
+         const xs = this.lq.uH.vJs(this.eId);
```

#### 2596. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19434-L19435` → after: `L19595-L19596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19595-L19596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19595-L19596) · [Before (L19434-L19435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19434-L19435)

```diff
-             if ("yRotation" === UU ? FU.heading = uU : void 0 !== FU[UU] && (FU[UU] = uU), "armSwinging" === UU && uU) {
-               const UU = this.XW.Gy.MaU(this.eId);
+             if ("yRotation" === ss ? xs.heading = ds : void 0 !== xs[ss] && (xs[ss] = ds), "armSwinging" === ss && ds) {
+               const ss = this.lq.uH.fBs(this.eId);
```

#### 2597. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19437` → after: `L19598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19598) · [Before (L19437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19437)

```diff
-             } else if ("xRotation" === UU || "yRotation" === UU || "zRotation" === UU)(0, dU.v)(this.XW, this.eId, UU, uU);
+             } else if ("xRotation" === ss || "yRotation" === ss || "zRotation" === ss)(0, Es.w)(this.lq, this.eId, ss, ds);
```

#### 2598. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19440-L19441` → after: `L19601-L19602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19601-L19602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19601-L19602) · [Before (L19440-L19441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19440-L19441)

```diff
-               const UU = this.XW.Gy.IaU(this.eId);
-               UU.networkedHeldItemName = uU, (0, nU.updateHeldItemState)(this.XW, UU)
+               const ss = this.lq.uH.jBs(this.eId);
+               ss.networkedHeldItemName = ds, (0, Xs.updateHeldItemState)(this.lq, ss)
```

#### 2599. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19443-L19444` → after: `L19604-L19605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19604-L19605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19604-L19605) · [Before (L19443-L19444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19443-L19444)

```diff
-               const UU = this.XW.Gy.IaU(this.eId);
-               UU.networkedHeldItemEnchantmentTier = uU, (0, nU.updateHeldItemState)(this.XW, UU)
+               const ss = this.lq.uH.jBs(this.eId);
+               ss.networkedHeldItemEnchantmentTier = ds, (0, Xs.updateHeldItemState)(this.lq, ss)
```

#### 2600. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19450` → after: `L19611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19611) · [Before (L19450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19450)

```diff
-         this.XW.Gy.deleteEntity(this.eId), NU.h.ao(`lifeformDisposed|${(0,gU.d)(this.eId)}`), "Player" === this.lifeformType && NU.h.ao("playerNamesUpdated"), NU.h.unsubscribe(this.canAttackSub), NU.h.unsubscribe(this.interactableSub), NU.h.unsubscribe(this.multilineTextBoxSub)
+         this.lq.uH.deleteEntity(this.eId), rs.k.EE(`lifeformDisposed|${(0,Gs.c)(this.eId)}`), "Player" === this.lifeformType && rs.k.EE("playerNamesUpdated"), rs.k.unsubscribe(this.canAttackSub), rs.k.unsubscribe(this.interactableSub), rs.k.unsubscribe(this.multilineTextBoxSub)
```

#### 2601. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19453-L19455` → after: `L19614-L19616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19614-L19616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19614-L19616) · [Before (L19453-L19455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19453-L19455)

```diff
-         this.bloxd.setEntityName(this.eId, UU), this.bloxd.setEntityName((0, gU.d)(this.eId), UU);
-         const uU = this.XW.Gy;
-         if (uU.BaU(this.eId)) NU.h.ao(`entityNameChanged|${this.eId}`);
+         this.bloxd.setEntityName(this.eId, ss), this.bloxd.setEntityName((0, Gs.c)(this.eId), ss);
+         const ds = this.lq.uH;
+         if (ds.xBs(this.eId)) rs.k.EE(`entityNameChanged|${this.eId}`);
```

#### 2602. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19458` → after: `L19619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19619) · [Before (L19458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19458)

```diff
-           uU.cV(this.eId, uU.names.entityName, {
+           ds.R_(this.eId, ds.names.entityName, {
```

#### 2603. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19462` → after: `L19623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19623) · [Before (L19462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19462)

```diff
-         "Player" === this.lifeformType && NU.h.ao("playerNamesUpdated")
+         "Player" === this.lifeformType && rs.k.EE("playerNamesUpdated")
```

#### 2604. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19465-L19471` → after: `L19626-L19632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19626-L19632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19626-L19632) · [Before (L19465-L19471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19465-L19471)

```diff
-     var WU, KU, xU = FU(41462),
-       LU = FU(717),
-       eU = FU(40868),
-       bU = FU(2841),
-       qU = FU(2823),
-       CU = FU(2944),
-       vU = FU(41410);
+     var Ks, ws, Ls = xs(41363),
+       Vs = xs(735),
+       Fs = xs(40764),
+       is = xs(2807),
+       Os = xs(2793),
+       ps = xs(2912),
+       us = xs(41315);
```

#### 2605. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19480-L19481` → after: `L19641-L19642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19641-L19642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19641-L19642) · [Before (L19480-L19481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19480-L19481)

```diff
-           (0, vU.setRigAiState)(this.XW, this.eId, null !== (FU = LU.n[uU]) && void 0 !== FU ? FU : null)
-         } else "armSwinging" === UU && uU && !this.XW.Gy.MaU(this.eId) && (0, vU.playRigAction)(this.XW, this.eId, eU.n)
+           (0, us.setRigAiState)(this.lq, this.eId, null !== (xs = Vs.m[ds]) && void 0 !== xs ? xs : null)
+         } else "armSwinging" === ss && ds && !this.lq.uH.fBs(this.eId) && (0, us.playRigAction)(this.lq, this.eId, Fs.n)
```

#### 2606. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19485` → after: `L19646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19646) · [Before (L19485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19485)

```diff
-         return this.XW.Gy.getState(this.eId, UU.meshMetadata.type).rY
+         return this.lq.uH.getState(this.eId, ss.meshMetadata.type).Y_
```

#### 2607. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19488` → after: `L19649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19649) · [Before (L19488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19488)

```diff
-         pU.e[this.mobType].meshApi.updateVariation(this.getThinObjectId(), this.mobType, UU)
+         Ys.b[this.mobType].meshApi.updateVariation(this.getThinObjectId(), this.mobType, ss)
```

#### 2608. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19491` → after: `L19652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19652) · [Before (L19491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19491)

```diff
-     const sU = [153, 0, 1, 8, 94, 195, 211, "h", 5, 6, 100, 255, "length", "f", 2, 202, 226, 4, "undefined", 24, 63, "fromCodePoint", 7, 12, "push", 51, 163, 3, "b", 57, "a", "c", "e", null, 10, 50, "i", "j", 91, 8191, 88, 13, 14, 228, 148, 235, 174, !0, 164, 32, 157, 145, 76, "d … [truncated]
+     const es = [2, 0, 1, 209, "c", "a", 9, 52, "e", "f", "d", 8, 255, "length", 3, 4, "undefined", void 0, 237, 63, 6, "fromCodePoint", 7, 12, "push", 46, 30, 144, 193, 219, 138, 91, 101, 221, 8191, 88, 13, 14, 60, 160, "g", 5, 100, "b", "h", 86, 174, 236, 195, 244, 150, 141, "i" … [truncated]
```

#### 2609. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19494-L19497` → after: `L19655-L19658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19655-L19658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19655-L19658) · [Before (L19494-L19497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19494-L19497)

```diff
-       return UU[sU[12]] = sU[2], typeof WU[UU[sU[1]]] === sU[18] ? WU[UU[sU[1]]] = function(...UU) {
-         for (EU(UU[sU[12]] = sU[2], UU[-sU[5]] = 'E1r)7N["$Z%p(+}XWC~lURsqkz9/La4GJyFQj5o=M^I?g!xwt>*,v:|d#{36]2.c@PmT&bSVu_nO;8`0<DiYBKHfhAe', UU[sU[0]] = "" + (UU[sU[1]] || ""), UU[sU[4]] = UU[sU[0]].length, UU[sU[10]] = [], UU[sU[8]] = sU[1], UU[sU[9]] = sU[1], UU[sU[7]] = -sU … [truncated]
-           if (UU[sU[6]] = UU[-sU[5]].indexOf(UU[sU[0]][UU[sU[3]]]), UU[sU[6]] !== -sU[2])
-             if (UU[sU[7]] < sU[1]) UU[sU[7]] = UU[sU[6]];
+       return ss[es[13]] = es[2], typeof Ks[ss[es[1]]] === es[16] ? Ks[ss[es[1]]] = function(...ss) {
+         for (Ws(ss[es[13]] = es[2], ss[es[5]] = 'D8x]v_H)yt|3GdCj"=R~egkrIB*l7Q5:1pAT!Eb<sX%S+m$cfa4(NUh{/WuJM0q6}VK[`;&Z.Piw2zLFno,^>O9@#?Y', ss[es[0]] = "" + (ss[es[1]] || ""), ss[es[4]] = ss[es[0]].length, ss[es[10]] = [], ss[es[8]] = es[1], ss[es[9]] = es[1], ss[-es[7]] = -es … [truncated]
+           if (ss[es[6]] = ss[es[5]].indexOf(ss[es[0]][ss[-es[3]]]), ss[es[6]] !== -es[2])
+             if (ss[-es[7]] < es[1]) ss[-es[7]] = ss[es[6]];
```
