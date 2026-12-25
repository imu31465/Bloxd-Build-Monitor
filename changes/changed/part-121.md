# Changed — Bundle Modifications Report (Part 121 / 134)

- **Updated at**: `2026-12-26T05:07 JST`
- **Part**: `121 / 134` (**430** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 120](part-120.md) · [Part 122 →](part-122.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (4rici8.5a649d89 → bh5xp.f7492d1c · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1424 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 1025. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9856` → after: `L9815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9815) · [Before (L9856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9856)

```diff
-           ii.recordPlayerKilled(null !== (Ui = GS(Wi)) && void 0 !== Ui ? Ui : WG, null !== (ei = GS(mi)) && void 0 !== ei ? ei : WG, "number" === typeof Gi ? Gi : 0, "string" === typeof li ? li : "")
+           tt.recordPlayerKilled(null !== (Bt = Dx(Nt)) && void 0 !== Bt ? Bt : SY, null !== (kt = Dx(gt)) && void 0 !== kt ? kt : SY, "number" === typeof Yt ? Yt : 0, "string" === typeof Lt ? Lt : "")
```

#### 1026. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9858-L9860` → after: `L9817-L9819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9817-L9819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9817-L9819) · [Before (L9858-L9860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9858-L9860)

```diff
-         Ui = (0, XG.l)(mm.Dc.CustomKillfeed, (ui => {
-           const Ui = (0, ZG.l)(ui);
-           if (!(0, ZG.e)(Ui) || !(0, ZG.e)(Ui.killer) || !(0, ZG.e)(Ui.victim)) return;
+         Bt = (0, MY.h)(gg.Pc.CustomKillfeed, (rt => {
+           const Bt = (0, UY.f)(rt);
+           if (!(0, UY.c)(Bt) || !(0, UY.c)(Bt.killer) || !(0, UY.c)(Bt.victim)) return;
```

#### 1027. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9866` → after: `L9825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9825) · [Before (L9866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9866)

```diff
-           ii.recordKillfeed(IS(ei), IS(Ri), "string" === typeof Wi ? Wi : null)
+           tt.recordKillfeed(dx(kt), dx(St), "string" === typeof Nt ? Nt : null)
```

#### 1028. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9879` → after: `L9838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9838) · [Before (L9879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9879)

```diff
-         } = ae.c.get("clientEscMenuOptions"), Ri = `${Ui}:${ei}`;
+         } = qk.e.get("clientEscMenuOptions"), St = `${Bt}:${kt}`;
```

#### 1029. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9882` → after: `L9841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9841) · [Before (L9882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9882)

```diff
-       return Ui(), (0, Gi.k)("appManagerUpdated|clientEscMenuOptions", Ui)
+       return Bt(), (0, Yt.j)("appManagerUpdated|clientEscMenuOptions", Bt)
```

#### 1030. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9898` → after: `L9857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9857) · [Before (L9898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9898)

```diff
-         return ii.isStopped ? Ui : ui(...arguments)
+         return tt.isStopped ? Bt : rt(...arguments)
```

#### 1031. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9910` → after: `L9869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9869) · [Before (L9910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9910)

```diff
-       return Ui.e(91).then((() => Ui(65278)))
+       return Bt.e(91).then((() => Bt(65166)))
```

#### 1032. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9926` → after: `L9885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9885) · [Before (L9926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9926)

```diff
-         } = ii, Wi = () => ii.memory().buffer, li = () => ui.isStopped ? null : ui.rings.cmd, Gi = zS(ui, ((ii, ui) => Ri.S_(ii, ui)), 0), Ii = () => Ri.N_();
+         } = tt, Nt = () => tt.memory().buffer, Lt = () => rt.isStopped ? null : rt.rings.cmd, Yt = Kx(rt, ((tt, rt) => St.M_(tt, rt)), 0), Dt = () => St.F_();
```

#### 1033. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9930-L9934` → after: `L9889-L9893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9889-L9893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9889-L9893) · [Before (L9930-L9934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9930-L9934)

```diff
-             j_: zS(ui, (ii => Ri.j_(ii)), -1),
-             S_: Gi,
-             N_: Ii,
-             r_: zS(ui, (ii => {
-               Ri.r_(ii)
+             b_: Kx(rt, (tt => St.b_(tt)), -1),
+             M_: Yt,
+             F_: Dt,
+             P_: Kx(rt, (tt => {
+               St.P_(tt)
```

#### 1034. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9938` → after: `L9897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9897) · [Before (L9938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9938)

```diff
-           load: async () => (vi = await Ui.e(92).then((() => Ui(65293))), vi.loadReplayModule()),
+           load: async () => (dt = await Bt.e(92).then((() => Bt(65176))), dt.loadReplayModule()),
```

#### 1035. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9952` → after: `L9911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9911) · [Before (L9952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9952)

```diff
-           return null !== (ii = null === (ui = Si) || void 0 === ui ? void 0 : ui.recorderMemoryBytes()) && void 0 !== ii ? ii : 0
+           return null !== (tt = null === (rt = xt) || void 0 === rt ? void 0 : rt.recorderMemoryBytes()) && void 0 !== tt ? tt : 0
```

#### 1036. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9956-L9959` → after: `L9915-L9918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9915-L9918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9915-L9918) · [Before (L9956-L9959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9956-L9959)

```diff
-             P_: zS(ui, (ii => Ri.P_(ii)), 0),
-             Q_: zS(ui, (ii => Ri.Q_(ii)), 0),
-             S_: Gi,
-             N_: Ii
+             i_: Kx(rt, (tt => St.i_(tt)), 0),
+             f_: Kx(rt, (tt => St.f_(tt)), 0),
+             M_: Yt,
+             F_: Dt
```

#### 1037. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9969` → after: `L9928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9928) · [Before (L9969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9969)

```diff
-               console.warn(`${lS} the recorder module didn't prefetch, so a save loads it:`, ii)
+               console.warn(`${Yx} the recorder module didn't prefetch, so a save loads it:`, tt)
```

#### 1038. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9983` → after: `L9942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9942) · [Before (L9983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9983)

```diff
-           loadsAhead: () => !DS(ii.options) && (0, pl.e)(),
+           loadsAhead: () => !Mx(tt.options) && (0, IL.b)(),
```

#### 1039. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9985` → after: `L9944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9944) · [Before (L9985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9985)

```diff
-             (0, Al.M)({
+             (0, zL.L)({
```

#### 1040. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10006-L10008` → after: `L9965-L9967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9965-L9967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9965-L9967) · [Before (L10006-L10008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10006-L10008)

```diff
-             J3: zS(ui, (ii => Ri.J3(ii)), 0),
-             q_: zS(ui, (() => {
-               Ri.q_()
+             o4: Kx(rt, (tt => St.o4(tt)), 0),
+             h_: Kx(rt, (() => {
+               St.h_()
```

#### 1041. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10010-L10011` → after: `L9969-L9970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9969-L9970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9969-L9970) · [Before (L10010-L10011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10010-L10011)

```diff
-             VD: zS(ui, (() => Ri.VD()), 0),
-             E_: zS(ui, (() => Ri.E_()), 0)
+             eU: Kx(rt, (() => St.eU()), 0),
+             m_: Kx(rt, (() => St.m_()), 0)
```

#### 1042. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10024` → after: `L9983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9983) · [Before (L10024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10024)

```diff
-             console.warn(`${lS} the recorded game's replay hooks:`, ii)
+             console.warn(`${Yx} the recorded game's replay hooks:`, tt)
```

#### 1043. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10030-L10032` → after: `L9989-L9991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9989-L9991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9989-L9991) · [Before (L10030-L10032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10030-L10032)

```diff
-             const ui = (0, Ll.c)(Qi.recorder.current, this.recorder.busy, Pi()),
-               Ui = null !== (ii = null === ui || void 0 === ui ? void 0 : ui.recState) && void 0 !== ii ? ii : null;
-             Ui !== Zi && (Zi = Ui, (0, Bl.S)())
+             const rt = (0, GL.f)(Wt.recorder.current, this.recorder.busy, nt()),
+               Bt = null !== (tt = null === rt || void 0 === rt ? void 0 : rt.recState) && void 0 !== tt ? tt : null;
+             Bt !== Mt && (Mt = Bt, (0, vL.$)())
```

#### 1044. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10043` → after: `L10002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10002) · [Before (L10043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10043)

```diff
-               null === (ii = (0, Ll.j)()) || void 0 === ii || ii.recorderChanged(), Xi()
+               null === (tt = (0, GL.i)()) || void 0 === tt || tt.recorderChanged(), it()
```

#### 1045. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10047` → after: `L10006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10006) · [Before (L10047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10047)

```diff
-               null === (ii = (0, Ll.j)()) || void 0 === ii || ii.viewerChanged()
+               null === (tt = (0, GL.i)()) || void 0 === tt || tt.viewerChanged()
```

#### 1046. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10052` → after: `L10011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10011) · [Before (L10052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10052)

```diff
-                 const Ri = mm.Mb[ui.key];
+                 const St = gg.Sb[rt.key];
```

#### 1047. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10054-L10055` → after: `L10013-L10014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10013-L10014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10013-L10014) · [Before (L10054-L10055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10054-L10055)

```diff
-                 let Wi = null !== (Ui = ui.value) && void 0 !== Ui ? Ui : JSON.parse(JSON.stringify(null !== (ei = uS.b[Ri]) && void 0 !== ei ? ei : null));
-                 if (null !== ui.value && ui.key < mm.mc.Environment && "string" === typeof Wi) try {
+                 let Nt = null !== (Bt = rt.value) && void 0 !== Bt ? Bt : JSON.parse(JSON.stringify(null !== (kt = Bx.b[St]) && void 0 !== kt ? kt : null));
+                 if (null !== rt.value && rt.key < gg.uc.Environment && "string" === typeof Nt) try {
```

#### 1048. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10058` → after: `L10017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10017) · [Before (L10058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10058)

```diff
-                   return void console.warn(`${eS} a replay's ${Ri} isn't JSON`, mi)
+                   return void console.warn(`${Sx} a replay's ${St} isn't JSON`, gt)
```

#### 1049. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10067` → after: `L10026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10026) · [Before (L10067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10067)

```diff
-               this.entityHooks.opened((0, mi.Lb)(ui)), ii.replayShaderPack(ui)
+               this.entityHooks.opened((0, gt.Ab)(rt)), tt.replayShaderPack(rt)
```

#### 1050. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10071` → after: `L10030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10030) · [Before (L10071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10071)

```diff
-               return null !== (ii = null === (Ui = ui.lastHeader) || void 0 === Ui ? void 0 : Ui.renderPending) && void 0 !== ii ? ii : 0
+               return null !== (tt = null === (Bt = rt.lastHeader) || void 0 === Bt ? void 0 : Bt.renderPending) && void 0 !== tt ? tt : 0
```

#### 1051. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10073` → after: `L10032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10032) · [Before (L10073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10073)

```diff
-             viewerOpen: wl.e,
+             viewerOpen: HL.c,
```

#### 1052. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10075` → after: `L10034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10034) · [Before (L10075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10075)

```diff
-               (0, Ml.k)(ii)
+               (0, lL.i)(tt)
```

#### 1053. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10079` → after: `L10038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10038) · [Before (L10079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10079)

```diff
-         this.runtime = Qi, ei.replay = Qi.sink, (0, Ll.w)(Qi, {
+         this.runtime = Wt, kt.replay = Wt.sink, (0, GL.x)(Wt, {
```

#### 1054. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10092-L10093` → after: `L10051-L10052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10051-L10052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10051-L10052) · [Before (L10092-L10093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10092-L10093)

```diff
-         this.freecam = zi, (0, Ll.s)(zi), this.recordedOptions = function(ii, ui) {
-           const Ui = mm.Mb,
+         this.freecam = ft, (0, GL.u)(ft), this.recordedOptions = function(tt, rt) {
+           const Bt = gg.Sb,
```

#### 1055. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10105` → after: `L10064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10064) · [Before (L10105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10105)

```diff
-         }(Qi.recorder, ii.options), this.stops = [(0, Ym.r)((ii => {
+         }(Wt.recorder, tt.options), this.stops = [(0, fg.l)((tt => {
```

#### 1056. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10112` → after: `L10071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10071) · [Before (L10112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10112)

```diff
-         })), (0, Ym.C)(((ii, ui) => {
+         })), (0, fg.y)(((tt, rt) => {
```

#### 1057. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10131` → after: `L10090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10090) · [Before (L10131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10131)

```diff
-         }, vS(Qi.recorder), (0, QG.f)((ii => {
+         }, xx(Wt.recorder), (0, iY.g)((tt => {
```

#### 1058. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10137` → after: `L10096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10096) · [Before (L10137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10137)

```diff
-           Ui && (null === (ei = (0, Ll.j)()) || void 0 === ei || ei.keyDown(ui))
+           Bt && (null === (kt = (0, GL.i)()) || void 0 === kt || kt.keyDown(rt))
```

#### 1059. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10141` → after: `L10100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10100) · [Before (L10141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10141)

```diff
-           return !0 === (null === ii || void 0 === ii ? void 0 : ii.isOpen) ? ii : null
+           return !0 === (null === tt || void 0 === tt ? void 0 : tt.isOpen) ? tt : null
```

#### 1060. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10143` → after: `L10102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10102) · [Before (L10143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10143)

```diff
-         (0, bl.h)({
+         (0, oL.e)({
```

#### 1061. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10147` → after: `L10106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10106) · [Before (L10147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10147)

```diff
-             return null !== (ii = null === (ui = Oi()) || void 0 === ui ? void 0 : ui.id) && void 0 !== ii ? ii : null
+             return null !== (tt = null === (rt = Qt()) || void 0 === rt ? void 0 : rt.id) && void 0 !== tt ? tt : null
```

#### 1062. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10152` → after: `L10111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10111) · [Before (L10152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10152)

```diff
-             return null !== (ii = null === (ui = Oi()) || void 0 === ui ? void 0 : ui.saveRefusal) && void 0 !== ii ? ii : null
+             return null !== (tt = null === (rt = Qt()) || void 0 === rt ? void 0 : rt.saveRefusal) && void 0 !== tt ? tt : null
```

#### 1063. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10156` → after: `L10115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10115) · [Before (L10156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10156)

```diff
-             return null !== (ii = null === (ui = Oi()) || void 0 === ui ? void 0 : ui.save()) && void 0 !== ii ? ii : Promise.resolve(null)
+             return null !== (tt = null === (rt = Qt()) || void 0 === rt ? void 0 : rt.save()) && void 0 !== tt ? tt : Promise.resolve(null)
```

#### 1064. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10160` → after: `L10119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10119) · [Before (L10160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10160)

```diff
-             return null !== (ii = null === (ui = Qi.currentViewer) || void 0 === ui ? void 0 : ui.fileHandle) && void 0 !== ii ? ii : null
+             return null !== (tt = null === (rt = Wt.currentViewer) || void 0 === rt ? void 0 : rt.fileHandle) && void 0 !== tt ? tt : null
```

#### 1065. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10170` → after: `L10129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10129) · [Before (L10170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10170)

```diff
-           if (ii.phase === Qi.W.Activated) {
+           if (tt.phase === Wt.O.Activated) {
```

#### 1066. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10174` → after: `L10133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10133) · [Before (L10174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10174)

```diff
-               lobbyType: (0, Hi.q)(ui.lobbyName),
+               lobbyType: (0, Ft.o)(rt.lobbyName),
```

#### 1067. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10178` → after: `L10137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10137) · [Before (L10178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10178)

```diff
-           } else ii.phase !== Qi.W.Left && ii.phase !== Qi.W.Closed || ii.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
+           } else tt.phase !== Wt.O.Left && tt.phase !== Wt.O.Closed || tt.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
```

#### 1068. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10184` → after: `L10143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10143) · [Before (L10184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10184)

```diff
-           this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, Ll.p)() === this.runtime && (0, Ll.w)(null), (0, Ll.l)() === this.freecam && (0, Ll.s)(null), (0, bl.h)(YS), null !== this.bench && window.wasmReplayBench === this.bench && (w … [truncated]
+           this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, GL.o)() === this.runtime && (0, GL.x)(null), (0, GL.l)() === this.freecam && (0, GL.u)(null), (0, oL.e)(Zx), null !== this.bench && window.wasmReplayBench === this.bench && (w … [truncated]
```

#### 1069. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10198` → after: `L10157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10157) · [Before (L10198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10198)

```diff
-             return ui.inPlayback || (0, Ym.N)().leaveGame(null), ui
+             return rt.inPlayback || (0, fg.G)().leaveGame(null), rt
```

#### 1070. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10201` → after: `L10160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10160) · [Before (L10201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10201)

```diff
-           throw console.warn(`${lS} the replay viewer didn't load`, Wi), new Error(Jl.c.viewerLoadFailed.text)
+           throw console.warn(`${Yx} the replay viewer didn't load`, Nt), new Error(eL.c.viewerLoadFailed.text)
```

#### 1071. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10204` → after: `L10163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10163) · [Before (L10204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10204)

```diff
-         await Ri.open(ii, ui), (0, Al.O)(performance.now() - ei)
+         await St.open(tt, rt), (0, zL.P)(performance.now() - kt)
```

#### 1072. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10207-L10212` → after: `L10166-L10171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10166-L10171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10166-L10171) · [Before (L10207-L10212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10207-L10212)

```diff
-     var tS = Ui(41629),
-       TS = Ui(41715),
-       qS = Ui(44184),
-       hS = Ui(44262),
-       gS = Ui(3395),
-       rS = Ui(44208);
+     var hx = Bt(41685),
+       Ox = Bt(41770),
+       jx = Bt(44257),
+       Px = Bt(44337),
+       cx = Bt(3304),
+       bx = Bt(44277);
```

#### 1073. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10220` → after: `L10179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10179) · [Before (L10220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10220)

```diff
-         super(`sky image decode abandoned, unsettled after ${qS.e} ms`), this.name = "SkyDecodeAbandoned"
+         super(`sky image decode abandoned, unsettled after ${jx.e} ms`), this.name = "SkyDecodeAbandoned"
```

#### 1074. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10252` → after: `L10211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10211) · [Before (L10252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10252)

```diff
-               Ri = null !== (Wi = this.running) && void 0 !== Wi ? Wi : this.started()
+               St = null !== (Nt = this.running) && void 0 !== Nt ? Nt : this.started()
```

#### 1075. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10282` → after: `L10241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10241) · [Before (L10282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10282)

```diff
-           const ui = null !== ii && void 0 !== ii ? ii : {},
+           const rt = null !== tt && void 0 !== tt ? tt : {},
```

#### 1076. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10302` → after: `L10261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10261) · [Before (L10302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10302)

```diff
-           for (const ei of Ui) ei.reject(null !== ii && void 0 !== ii ? ii : new Error("the R8 texels worker stopped"));
+           for (const kt of Bt) kt.reject(null !== tt && void 0 !== tt ? tt : new Error("the R8 texels worker stopped"));
```

#### 1077. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10322` → after: `L10281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10281) · [Before (L10322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10322)

```diff
-       !ES.has(Ui) && ES.size < 4 && (ES.add(Ui), console.warn(`skyTexels: ${ii} didn't decode to R8 texels; the stars load as bitmaps`, ui))
+       !sx.has(Bt) && sx.size < 4 && (sx.add(Bt), console.warn(`skyTexels: ${tt} didn't decode to R8 texels; the stars load as bitmaps`, rt))
```

#### 1078. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10327` → after: `L10286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10286) · [Before (L10327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10327)

```diff
-         this.host = ii, this.sets = new Map, this.table = [], this.generation = 0, this.JD = !1
+         this.host = tt, this.sets = new Map, this.table = [], this.generation = 0, this.nM = !1
```

#### 1079. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10331` → after: `L10290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10290) · [Before (L10331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10331)

```diff
-           if (ii.byteLength !== Qi.Td) return null;
+           if (tt.byteLength !== Wt.zd) return null;
```

#### 1080. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10338` → after: `L10297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10297) · [Before (L10338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10338)

```diff
-         ui && !this.JD && (ui.release !== Qi.Vd && this.release(ui.release), ui.want !== Qi.Vd && this.want(ui.want))
+         rt && !this.nM && (rt.release !== Wt.Dd && this.release(rt.release), rt.want !== Wt.Dd && this.want(rt.want))
```

#### 1081. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10341` → after: `L10300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10300) · [Before (L10341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10341)

```diff
-         if (!this.JD) {
+         if (!this.nM) {
```

#### 1082. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10347-L10348` → after: `L10306-L10307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10306-L10307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10306-L10307) · [Before (L10347-L10348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10347-L10348)

```diff
-         if (this.JD) return;
-         this.JD = !0, this.generation++, this.table = [];
+         if (this.nM) return;
+         this.nM = !0, this.generation++, this.table = [];
```

#### 1083. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10354` → after: `L10313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10313) · [Before (L10354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10354)

```diff
-             this.host.bJ(ii)
+             this.host.nG(tt)
```

#### 1084. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10371` → after: `L10330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10330) · [Before (L10371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10371)

```diff
-         if (!Ui || 1 !== Ui.urls.length && Ui.urls.length !== mm.yc.CubeFaces) return this.host.sendReady(oS(ii)), void this.host.onLoadFailed(ii, "", new Error(`no image set ${ii}`));
+         if (!Bt || 1 !== Bt.urls.length && Bt.urls.length !== gg.Kc.CubeFaces) return this.host.sendReady(Ax(tt)), void this.host.onLoadFailed(tt, "", new Error(`no image set ${tt}`));
```

#### 1085. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10389` → after: `L10348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10348) · [Before (L10389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10389)

```diff
-           if (!Gi || !Ui.wanted) return this.JD ? void this.releaseAfterDispose(li.map(KS)) : (this.releaseAll(li.map(KS)), void(Gi && this.sets.delete(ii)));
+           if (!Yt || !Bt.wanted) return this.nM ? void this.releaseAfterDispose(Lt.map(ux)) : (this.releaseAll(Lt.map(ux)), void(Yt && this.sets.delete(tt)));
```

#### 1086. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10396` → after: `L10355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10355) · [Before (L10396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10396)

```diff
-         const [Ri] = ei, Wi = [Ri.width, Ri.height], mi = ei.every((ii => ii.width === Wi[0] && ii.height === Wi[1])), li = ui.urls.length === mm.yc.CubeFaces;
+         const [St] = kt, Nt = [St.width, St.height], gt = kt.every((tt => tt.width === Nt[0] && tt.height === Nt[1])), Lt = rt.urls.length === gg.Kc.CubeFaces;
```

#### 1087. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10399-L10400` → after: `L10358-L10359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10358-L10359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10358-L10359) · [Before (L10399-L10400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10399-L10400)

```diff
-           const Ui = ei.map((ii => `${ii.width}x${ii.height}`));
-           return void this.host.onLoadFailed(ii, ui.urls[0], new Error(`set ${ii}'s images can't make its texture: ${Ui.join(", ")}`))
+           const Bt = kt.map((tt => `${tt.width}x${tt.height}`));
+           return void this.host.onLoadFailed(tt, rt.urls[0], new Error(`set ${tt}'s images can't make its texture: ${Bt.join(", ")}`))
```

#### 1088. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10416` → after: `L10375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10375) · [Before (L10416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10416)

```diff
-         for (const ui of ii) this.host.bJ(ui)
+         for (const rt of tt) this.host.nG(rt)
```

#### 1089. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10420` → after: `L10379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10379) · [Before (L10420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10420)

```diff
-           this.host.bJ(ui)
+           this.host.nG(rt)
```

#### 1090. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10430` → after: `L10389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10389) · [Before (L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10430)

```diff
-       const ei = new Uint8Array(mm.yc.SkyImagesReadyBytes),
+       const kt = new Uint8Array(gg.Kc.SkyImagesReadyBytes),
```

#### 1091. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10432` → after: `L10391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10391) · [Before (L10432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10432)

```diff
-       return Ri.setUint16(0, ii, !0), Ri.setUint16(2, ui.length, !0), Ri.setUint16(4, Ui[0], !0), Ri.setUint16(6, Ui[1], !0), ui.slice(0, mm.yc.CubeFaces).forEach(((ii, ui) => {
+       return St.setUint16(0, tt, !0), St.setUint16(2, rt.length, !0), St.setUint16(4, Bt[0], !0), St.setUint16(6, Bt[1], !0), rt.slice(0, gg.Kc.CubeFaces).forEach(((tt, rt) => {
```

#### 1092. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10438` → after: `L10397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10397) · [Before (L10438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10438)

```diff
-       const ui = new Uint8Array(mm.yc.SkyImagesReadyBytes),
+       const rt = new Uint8Array(gg.Kc.SkyImagesReadyBytes),
```

#### 1093. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10440` → after: `L10399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10399) · [Before (L10440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10440)

```diff
-       return Ui.setUint16(0, ii, !0), Ui.setUint16(2, mm.yc.Failed, !0), ui
+       return Bt.setUint16(0, tt, !0), Bt.setUint16(2, gg.Kc.Failed, !0), rt
```

#### 1094. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10466` → after: `L10425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10425) · [Before (L10466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10466)

```diff
-               ei = Ui && (null !== (li = this.olderByKey.get(ii)) && void 0 !== li ? li : 0) >= 1;
+               kt = Bt && (null !== (Lt = this.olderByKey.get(tt)) && void 0 !== Lt ? Lt : 0) >= 1;
```

#### 1095. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10510` → after: `L10469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10469) · [Before (L10510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10510)

```diff
-         const ei = (null !== (Ui = this.olderByKey.get(ii)) && void 0 !== Ui ? Ui : 0) + ui;
+         const kt = (null !== (Bt = this.olderByKey.get(tt)) && void 0 !== Bt ? Bt : 0) + rt;
```

#### 1096. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10544` → after: `L10503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10503) · [Before (L10544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10544)

```diff
-         throw new qS.g("fetch", ii, {
+         throw new jx.f("fetch", tt, {
```

#### 1097. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10568` → after: `L10527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10527) · [Before (L10568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10568)

```diff
-         throw new qS.g("decode", ii, {
+         throw new jx.f("decode", tt, {
```

#### 1098. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10572` → after: `L10531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10531) · [Before (L10572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10572)

```diff
-       const mi = Ri.byteLength <= Wi.width * Wi.height * 4 ? Ri : null;
+       const gt = St.byteLength <= Nt.width * Nt.height * 4 ? St : null;
```

#### 1099. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10574` → after: `L10533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10533) · [Before (L10574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10574)

```diff
-         id: (0, qS.x)(Wi, null !== mi && void 0 !== mi ? mi : new Uint8Array(0), aS(mi, ii, ei), ii),
+         id: (0, jx.x)(Nt, null !== gt && void 0 !== gt ? gt : new Uint8Array(0), lx(gt, tt, kt), tt),
```

#### 1100. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10582` → after: `L10541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10541) · [Before (L10582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10582)

```diff
-       return () => FS.request(ei, (async () => AS(null !== ii && void 0 !== ii ? ii : await (0, gS.I)(ui), Ui)), {
+       return () => qx.request(kt, (async () => ox(null !== tt && void 0 !== tt ? tt : await (0, cx.I)(rt), Bt)), {
```

#### 1101. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10610-L10612` → after: `L10569-L10571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10569-L10571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10569-L10571) · [Before (L10610-L10612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10610-L10612)

```diff
-     var MS = Ui(3057),
-       bS = Ui(38881),
-       JS = (Ui(983), Ui(6343));
+     var ex = Bt(3013),
+       Hx = Bt(38941),
+       vx = (Bt(978), Bt(6178));
```

#### 1102. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10618-L10619` → after: `L10577-L10578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10577-L10578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10577-L10578) · [Before (L10618-L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10618-L10619)

```diff
-     const pS = MS.d.length,
-       LS = new Set([...MS.d, "earth"]);
+     const Rx = ex.h.length,
+       Ex = new Set([...ex.h, "earth"]);
```

#### 1103. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10628` → after: `L10587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10587) · [Before (L10628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10628)

```diff
-               kind: mm.yc.KindCustom,
+               kind: gg.Kc.KindCustom,
```

#### 1104. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10639` → after: `L10598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10598) · [Before (L10639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10639)

```diff
-             kind: mm.yc.KindEarth,
+             kind: gg.Kc.KindEarth,
```

#### 1105. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10644` → after: `L10603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10603) · [Before (L10644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10644)

```diff
-       MS.d.forEach(((ui, Ui) => {
+       ex.h.forEach(((rt, Bt) => {
```

#### 1106. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10646` → after: `L10605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10605) · [Before (L10646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10646)

```diff
-         ei(Ui, null !== (Ri = iP(ii[ui])) && void 0 !== Ri ? Ri : bS.i[ui])
+         kt(Bt, null !== (St = rn(tt[rt])) && void 0 !== St ? St : Hx.l[rt])
```

#### 1107. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10657` → after: `L10616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10616) · [Before (L10657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10657)

```diff
-         ui.length > 255 ? li.push(`Ignoring texture pack skybox ${Di}, whose name is over 255 bytes`) : mi.length === mm.yc.MaxAdded ? li.push(`Ignoring texture pack skybox ${Di}, past the ${mm.yc.MaxAdded} skies a pack can add`) : (mi.push(ui), ei(mm.yc.AddedId, ii))
+         rt.length > 255 ? Lt.push(`Ignoring texture pack skybox ${Ut}, whose name is over 255 bytes`) : gt.length === gg.Kc.MaxAdded ? Lt.push(`Ignoring texture pack skybox ${Ut}, past the ${gg.Kc.MaxAdded} skies a pack can add`) : (gt.push(rt), kt(gg.Kc.AddedId, tt))
```

#### 1108. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10661` → after: `L10620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10620) · [Before (L10661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10661)

```diff
-         urls: bS.c.map((ii => bS.d + ii)),
+         urls: Hx.f.map((tt => Hx.h + tt)),
```

#### 1109. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10665` → after: `L10624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10624) · [Before (L10665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10665)

```diff
-         urls: [bS.e],
+         urls: [Hx.k],
```

#### 1110. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10671` → after: `L10630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10630) · [Before (L10671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10671)

```diff
-       const Ii = mm.yc.SkyTableHeaderBytes + Ui.length * mm.yc.SkyTableEntryBytes,
+       const Dt = gg.Kc.SkyTableHeaderBytes + Bt.length * gg.Kc.SkyTableEntryBytes,
```

#### 1111. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10675` → after: `L10634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10634) · [Before (L10675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10675)

```diff
-         const Ui = mm.yc.SkyTableHeaderBytes + ui * mm.yc.SkyTableEntryBytes;
+         const Bt = gg.Kc.SkyTableHeaderBytes + rt * gg.Kc.SkyTableEntryBytes;
```

#### 1112. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10695` → after: `L10654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10654) · [Before (L10695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10695)

```diff
-             "number" === typeof Gi && Number.isFinite(Gi) && (ui.setFloat32(Ui + mm.G.CameraOffsetAt + 4 * Wi, Gi, !0), Ri |= li)
+             "number" === typeof Yt && Number.isFinite(Yt) && (rt.setFloat32(Bt + gg.I.CameraOffsetAt + 4 * Nt, Yt, !0), St |= Lt)
```

#### 1113. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10701` → after: `L10660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10660) · [Before (L10701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10701)

```diff
-           ui.setUint32(Ui + mm.G.PresentAt, Ri, !0), ui.setUint8(Ui + mm.G.FlagsAt, Wi)
+           rt.setUint32(Bt + gg.I.PresentAt, St, !0), rt.setUint8(Bt + gg.I.FlagsAt, Nt)
```

#### 1114. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10720` → after: `L10679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10679) · [Before (L10720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10720)

```diff
-       })) ? ii : null
+       })) ? tt : null
```

#### 1115. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10723-L10730` → after: `L10682-L10689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10682-L10689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10682-L10689) · [Before (L10723-L10730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10723-L10730)

```diff
-         ["inclination", mm.G.Inclination],
-         ["turbidity", mm.G.Turbidity],
-         ["luminance", mm.G.Luminance],
-         ["rayleigh", mm.G.Rayleigh],
-         ["mieCoefficient", mm.G.MieCoefficient],
-         ["mieDirectionalG", mm.G.MieDirectionalG],
-         ["distance", mm.G.Distance],
-         ["azimuth", mm.G.Azimuth]
+         ["inclination", gg.I.Inclination],
+         ["turbidity", gg.I.Turbidity],
+         ["luminance", gg.I.Luminance],
+         ["rayleigh", gg.I.Rayleigh],
+         ["mieCoefficient", gg.I.MieCoefficient],
+         ["mieDirectionalG", gg.I.MieDirectionalG],
+         ["distance", gg.I.Distance],
+         ["azimuth", gg.I.Azimuth]
```

#### 1116. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10733-L10735` → after: `L10692-L10694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10692-L10694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10692-L10694) · [Before (L10733-L10735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10733-L10735)

```diff
-         ["sunPosition", mm.G.SunPosition, mm.G.SunPositionAt],
-         ["up", mm.G.Up, mm.G.UpAt],
-         ["vertexTint", mm.G.VertexTint, mm.G.VertexTintAt]
+         ["sunPosition", gg.I.SunPosition, gg.I.SunPositionAt],
+         ["up", gg.I.Up, gg.I.UpAt],
+         ["vertexTint", gg.I.VertexTint, gg.I.VertexTintAt]
```

#### 1117. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10738-L10740` → after: `L10697-L10699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10697-L10699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10697-L10699) · [Before (L10738-L10740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10738-L10740)

```diff
-         ["xCameraOffset", mm.G.CameraOffsetX],
-         ["yCameraOffset", mm.G.CameraOffsetY],
-         ["zCameraOffset", mm.G.CameraOffsetZ]
+         ["xCameraOffset", gg.I.CameraOffsetX],
+         ["yCameraOffset", gg.I.CameraOffsetY],
+         ["zCameraOffset", gg.I.CameraOffsetZ]
```

#### 1118. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10743-L10745` → after: `L10702-L10704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10702-L10704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10702-L10704) · [Before (L10743-L10745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10743-L10745)

```diff
-         ["useSunPosition", mm.G.UseSunPosition],
-         ["dithering", mm.G.Dithering],
-         ["infiniteDistance", mm.G.InfiniteDistance]
+         ["useSunPosition", gg.I.UseSunPosition],
+         ["dithering", gg.I.Dithering],
+         ["infiniteDistance", gg.I.InfiniteDistance]
```

#### 1119. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10775` → after: `L10734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10734) · [Before (L10775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10775)

```diff
-                       return "string" !== typeof ii ? null : null !== (ui = null === (Ui = GP.exec(ii)) || void 0 === Ui || null === (ei = Ui.groups) || void 0 === ei ? void 0 : ei.base64) && void 0 !== ui ? ui : null
+                       return "string" !== typeof tt ? null : null !== (rt = null === (Bt = Dn.exec(tt)) || void 0 === Bt || null === (kt = Bt.groups) || void 0 === kt ? void 0 : kt.base64) && void 0 !== rt ? rt : null
```

#### 1120. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10779` → after: `L10738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10738) · [Before (L10779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10779)

```diff
-                 }(ei) || (Ui(`Ignoring texture pack skybox ${ui}, whose faces are not all data URLs`, null), !1)
+                 }(kt) || (Bt(`Ignoring texture pack skybox ${rt}, whose faces are not all data URLs`, null), !1)
```

#### 1121. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10792` → after: `L10751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10751) · [Before (L10792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10792)

```diff
-         this.host = ii, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.JD = !1, this.wait = null !== (ui = ii.wait) && void 0 !== ui ? ui : (ii, ui) => {
+         this.host = tt, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.nM = !1, this.wait = null !== (rt = tt.wait) && void 0 !== rt ? rt : (tt, rt) => {
```

#### 1122. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10795-L10796` → after: `L10754-L10755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10754-L10755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10754-L10755) · [Before (L10795-L10796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10795-L10796)

```diff
-           loadImage: null !== (Ui = ii.loadImage) && void 0 !== Ui ? Ui : xS,
-           bJ: null !== (ei = ii.bJ) && void 0 !== ei ? ei : qS.G,
+           loadImage: null !== (Bt = tt.loadImage) && void 0 !== Bt ? Bt : zx,
+           nG: null !== (kt = tt.nG) && void 0 !== kt ? kt : jx.E,
```

#### 1123. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10799` → after: `L10758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10758) · [Before (L10799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10799)

```diff
-               kind: mm.yc.SkyImagesReady,
+               kind: gg.Kc.SkyImagesReady,
```

#### 1124. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10804` → after: `L10763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10763) · [Before (L10804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10804)

```diff
-             ii.warn(`sky image set ${ui} (${Ui}) didn't load: the last sky stays`, ei)
+             tt.warn(`sky image set ${rt} (${Bt}) didn't load: the last sky stays`, kt)
```

#### 1125. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10810` → after: `L10769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10769) · [Before (L10810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10810)

```diff
-         this.wait(hS.e, (() => {
+         this.wait(Px.d, (() => {
```

#### 1126. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10813` → after: `L10772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10772) · [Before (L10813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10813)

```diff
-           this.write(null !== ii && void 0 !== ii ? ii : {})
+           this.write(null !== tt && void 0 !== tt ? tt : {})
```

#### 1127. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10826` → after: `L10785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10785) · [Before (L10826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10826)

```diff
-         this.JD = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
+         this.nM = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
```

#### 1128. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10829` → after: `L10788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10788) · [Before (L10829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10829)

```diff
-         if (this.JD) return;
+         if (this.nM) return;
```

#### 1129. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10837-L10838` → after: `L10796-L10797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10796-L10797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10796-L10797) · [Before (L10837-L10838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10837-L10838)

```diff
-           this.written = ui, this.loader.reset(ui.sets), this.queue = this.queue.filter((ii => ii.kind !== mm.yc.SkyImagesReady)), this.queue.push({
-             kind: mm.yc.SkyTable,
+           this.written = rt, this.loader.reset(rt.sets), this.queue = this.queue.filter((tt => tt.kind !== gg.Kc.SkyImagesReady)), this.queue.push({
+             kind: gg.Kc.SkyTable,
```

#### 1130. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10845` → after: `L10804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10804) · [Before (L10845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10845)

```diff
-     var IP = Ui(3952);
+     var dn = Bt(3828);
```

#### 1131. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10856` → after: `L10815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10815) · [Before (L10856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10856)

```diff
-       return 1e3 / (SP(ii) ? ii : 60)
+       return 1e3 / (nn(tt) ? tt : 60)
```

#### 1132. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10896` → after: `L10855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10855) · [Before (L10896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10896)

```diff
-       if (Wi && Ui > 60 && vP(ui, 60)) return null === Ri ? DP.unclear : DP[null !== (li = ZP(Ri, mi)) && void 0 !== li ? li : XP(Ri, mi)];
+       if (Nt && Bt > 60 && xn(rt, 60)) return null === St ? Mn.unclear : Mn[null !== (Lt = Wn(St, gt)) && void 0 !== Lt ? Lt : fn(St, gt)];
```

#### 1133. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10900` → after: `L10859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10859) · [Before (L10900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10900)

```diff
-       const Ii = Wi ? null : null !== Ui && void 0 !== Ui ? Ui : ei;
+       const Dt = Nt ? null : null !== Bt && void 0 !== Bt ? Bt : kt;
```

#### 1134. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10903-L10904` → after: `L10862-L10863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10862-L10863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10862-L10863) · [Before (L10903-L10904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10903-L10904)

```diff
-     var zP = Ui(1612),
-       YP = Ui(1673);
+     var Zn = Bt(1595),
+       Xn = Bt(1664);
```

#### 1135. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10921` → after: `L10880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10880) · [Before (L10921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10921)

```diff
-         this.supported && (this.worst = zP.thisPageLoadSampled ? new YP.h(ii, (ii => {
+         this.supported && (this.worst = Zn.thisPageLoadSampled ? new Xn.g(tt, (tt => {
```

#### 1136. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10955` → after: `L10914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10914) · [Before (L10955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10955)

```diff
-           return Ri < 5e3 ? dP : {
+           return St < 5e3 ? Qn : {
```

#### 1137. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10970` → after: `L10929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10929) · [Before (L10970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10970)

```diff
-         const ii = "inGame" === ae.c.get("gameState");
+         const tt = "inGame" === qk.e.get("gameState");
```

#### 1138. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10977` → after: `L10936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10936) · [Before (L10977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10977)

```diff
-             this.totals.count++, this.totals.durationMs += Ui.duration, this.totals.scriptMs += (0, YP.r)(Ui), null === (ui = this.worst) || void 0 === ui || ui.onEntry(Ui), Ui.startTime + Ui.duration > this.blockingFromMs && (this.blockingMs += Ui.blockingDuration)
+             this.totals.count++, this.totals.durationMs += Bt.duration, this.totals.scriptMs += (0, Xn.o)(Bt), null === (rt = this.worst) || void 0 === rt || rt.onEntry(Bt), Bt.startTime + Bt.duration > this.blockingFromMs && (this.blockingMs += Bt.blockingDuration)
```

#### 1139. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10984` → after: `L10943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10943) · [Before (L10984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10984)

```diff
-     var OP = Ui(2438);
+     var hn = Bt(2404);
```

#### 1140. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10998-L10999` → after: `L10957-L10958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10957-L10958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10957-L10958) · [Before (L10998-L10999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10998-L10999)

```diff
-             return OP.d.indexOf(ii[ii.length - 1]) % 4 === 0
-           }(ii) && !(0, hG.j)(), this.probedVisit && null === this.stopWorker) this.startWorker();
+             return hn.c.indexOf(tt[tt.length - 1]) % 4 === 0
+           }(tt) && !(0, OY.g)(), this.probedVisit && null === this.stopWorker) this.startWorker();
```

#### 1141. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11094` → after: `L11053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11053) · [Before (L11094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11094)

```diff
-         ei = Ui.length >= 20 ? Ui : ii;
+         kt = Bt.length >= 20 ? Bt : tt;
```

#### 1142. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11171` → after: `L11130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11130) · [Before (L11171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11171)

```diff
-     var jP = Ui(1198);
+     var Fn = Bt(1187);
```

#### 1143. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11250-L11251` → after: `L11209-L11210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11209-L11210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11209-L11210) · [Before (L11250-L11251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11250-L11251)

```diff
-             gpuPassMs: null !== (ei = null === vi || void 0 === vi ? void 0 : vi.passMs) && void 0 !== ei ? ei : null,
-             gpuSubmitToDoneMs: null !== (Ri = null === vi || void 0 === vi ? void 0 : vi.submitToDoneMs) && void 0 !== Ri ? Ri : null
+             gpuPassMs: null !== (kt = null === dt || void 0 === dt ? void 0 : dt.passMs) && void 0 !== kt ? kt : null,
+             gpuSubmitToDoneMs: null !== (St = null === dt || void 0 === dt ? void 0 : dt.submitToDoneMs) && void 0 !== St ? St : null
```

#### 1144. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11271` → after: `L11230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11230) · [Before (L11271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11271)

```diff
-         } = this, mi = null === Ui ? null : Ui + .5 * (null !== ei && void 0 !== ei ? ei : 0);
+         } = this, gt = null === Bt ? null : Bt + .5 * (null !== kt && void 0 !== kt ? kt : 0);
```

#### 1145. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11283` → after: `L11242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11242) · [Before (L11283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11283)

```diff
-       Gi.h.dS("refreshRateChange", ii)
+       Yt.g.Fx("refreshRateChange", tt)
```

#### 1146. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11307` → after: `L11266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11266) · [Before (L11307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11307)

```diff
-         if (this.limiterTelemetry.onFrameStart(ii, -1 !== this.prevRenderTickBeginMs && ui <= 400 ? ui : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
+         if (this.limiterTelemetry.onFrameStart(tt, -1 !== this.prevRenderTickBeginMs && rt <= 400 ? rt : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
```

#### 1147. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11323` → after: `L11282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11282) · [Before (L11323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11323)

```diff
-         this.isSampling() && this.limiterTelemetry.EY(ii)
+         this.isSampling() && this.limiterTelemetry.lK(tt)
```

#### 1148. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11354` → after: `L11313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11313) · [Before (L11354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11354)

```diff
-           }(ii, Wi ? 1e3 / Ri : ei) >= .9 ? Ri : Ui
+           }(tt, Nt ? 1e3 / St : kt) >= .9 ? St : Bt
```

#### 1149. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11364` → after: `L11323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11323) · [Before (L11364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11364)

```diff
-         null !== Ui && this.refreshRateVoteCounts.set(Ui, (null !== (Wi = this.refreshRateVoteCounts.get(Ui)) && void 0 !== Wi ? Wi : 0) + 1);
+         null !== Bt && this.refreshRateVoteCounts.set(Bt, (null !== (Nt = this.refreshRateVoteCounts.get(Bt)) && void 0 !== Nt ? Nt : 0) + 1);
```

#### 1150. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11372` → after: `L11331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11331) · [Before (L11372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11372)

```diff
-         const Gi = this.limiterTelemetry.snapshotAndReset(null !== (ii = this.latchedRefreshHz) && void 0 !== ii ? ii : this.provisionalRefreshHz(), Ui);
+         const Yt = this.limiterTelemetry.snapshotAndReset(null !== (tt = this.latchedRefreshHz) && void 0 !== tt ? tt : this.provisionalRefreshHz(), Bt);
```

#### 1151. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11420-L11421` → after: `L11379-L11380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11379-L11380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11379-L11380) · [Before (L11420-L11421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11420-L11421)

```diff
-     var yP = Ui(6099),
-       KP = Ui(6116);
+     var un = Bt(5947),
+       Jn = Bt(5973);
```

#### 1152. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11424-L11425` → after: `L11383-L11384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11383-L11384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11383-L11384) · [Before (L11424-L11425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11424-L11425)

```diff
-         this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, XG.l)(Nm.I, (ii => {
-           this.onReply((0, ZG.h)(Nm.I, ii), performance.now())
+         this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, MY.h)(sg.P, (tt => {
+           this.onReply((0, UY.e)(sg.P, tt), performance.now())
```

#### 1153. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11429` → after: `L11388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11388) · [Before (L11429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11429)

```diff
-         null === this.id ? this.id = ii : ii !== this.id && (this.id = ii, this.sentMs = document.hidden ? null : ui)
+         null === this.id ? this.id = tt : tt !== this.id && (this.id = tt, this.sentMs = document.hidden ? null : rt)
```

#### 1154. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11435` → after: `L11394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11394) · [Before (L11435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11435)

```diff
-         ii === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(ui - this.sentMs), (0, Im.l)(this.roundTripMs, ui), this.sentMs = null)
+         tt === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(rt - this.sentMs), (0, Dg.o)(this.roundTripMs, rt), this.sentMs = null)
```

#### 1155. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11445` → after: `L11404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11404) · [Before (L11445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11445)

```diff
-     var oP = Ui(39210);
+     var qn = Bt(39274);
```

#### 1156. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11455` → after: `L11414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11414) · [Before (L11455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11455)

```diff
-         return this.sampled = ii, this.timed = ui, this.frameUs = Ui, this.primed = !0, !(!li || Ri > oP.i || Wi > oP.i) && (ei && mi <= Wi * oP.h && (this.windowTimed += Wi, this.windowUs += mi), ei && Ri > 0)
+         return this.sampled = tt, this.timed = rt, this.frameUs = Bt, this.primed = !0, !(!Lt || St > qn.k || Nt > qn.k) && (kt && gt <= Nt * qn.g && (this.windowTimed += Nt, this.windowUs += gt), kt && St > 0)
```

#### 1157. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11508` → after: `L11467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11467) · [Before (L11508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11508)

```diff
-           ui = ii >= 60 ? this.held / ii : null;
+           rt = tt >= 60 ? this.held / tt : null;
```

#### 1158. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11517-L11519` → after: `L11476-L11478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11476-L11478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11476-L11478) · [Before (L11517-L11519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11517-L11519)

```diff
-         const ei = ii.headerWord(mm._.Pacing),
-           Ri = ii.headerWord(mm._.PacingLagUs),
-           Wi = (ei >>> mm.tb.LagsShift) - (this.word >>> mm.tb.LagsShift) & mm.tb.CountMask,
+         const kt = tt.headerWord(gg.Z.Pacing),
+           St = tt.headerWord(gg.Z.PacingLagUs),
+           Nt = (kt >>> gg.xb.LagsShift) - (this.word >>> gg.xb.LagsShift) & gg.xb.CountMask,
```

#### 1159. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11528` → after: `L11487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11487) · [Before (L11528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11528)

```diff
-         return 0 !== (this.word & mm.tb.Defaulted)
+         return 0 !== (this.word & gg.xb.Defaulted)
```

#### 1160. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11540` → after: `L11499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11499) · [Before (L11540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11540)

```diff
-     var bP = Ui(54322);
+     var Gn = Bt(54172);
```

#### 1161. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11552` → after: `L11511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11511) · [Before (L11552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11552)

```diff
-           OS: 0,
+           Vx: 0,
```

#### 1162. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11557` → after: `L11516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11516) · [Before (L11557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11557)

```diff
-           OS: 0,
+           Vx: 0,
```

#### 1163. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11569-L11570` → after: `L11528-L11529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11528-L11529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11528-L11529) · [Before (L11569-L11570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11569-L11570)

```diff
-           li = (0, bP.d)(Ui.OS, ei.OS),
-           Gi = (0, bP.d)(Ui.replaced, ei.replaced),
+           Lt = (0, Gn.b)(Bt.Vx, kt.Vx),
+           Yt = (0, Gn.b)(Bt.replaced, kt.replaced),
```

#### 1164. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11573-L11574` → after: `L11532-L11533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11532-L11533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11532-L11533) · [Before (L11573-L11574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11573-L11574)

```diff
-           busyness: Math.min(1, (0, bP.d)(Ui.workerMs, ei.workerMs) / Ri),
-           tasksPerMin: mi((0, bP.d)(Ui.results, ei.results)),
+           busyness: Math.min(1, (0, Gn.b)(Bt.workerMs, kt.workerMs) / St),
+           tasksPerMin: gt((0, Gn.b)(Bt.results, kt.results)),
```

#### 1165. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11580` → after: `L11539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11539) · [Before (L11580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11580)

```diff
-     var BP = Ui(44120);
+     var tU = Bt(44190);
```

#### 1166. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11584` → after: `L11543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11543) · [Before (L11584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11584)

```diff
-         this.tracker = ii, this.stalled = ui, this.lastBlockingLinkRead = Ui, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new BP.d
+         this.tracker = tt, this.stalled = rt, this.lastBlockingLinkRead = Bt, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new tU.e
```

#### 1167. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11624` → after: `L11583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11583) · [Before (L11624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11624)

```diff
-     var LP = Ui(54330);
+     var BU = Bt(54180);
```

#### 1168. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11631` → after: `L11590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11590) · [Before (L11631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11631)

```diff
-           for (; this.steps.length > 0 && (ii.timeRemaining() >= 4 || !Ui && ui) && (this.runStep(), Ui = !0, (0, eR.c)()););
+           for (; this.steps.length > 0 && (tt.timeRemaining() >= 4 || !Bt && rt) && (this.runStep(), Bt = !0, (0, kS.b)()););
```

#### 1169. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11661` → after: `L11620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11620) · [Before (L11661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11661)

```diff
-             Ui = (0, eR.f)((ui => {
+             Bt = (0, kS.c)((rt => {
```

#### 1170. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11674-L11678` → after: `L11633-L11637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11633-L11637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11633-L11637) · [Before (L11674-L11678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11674-L11678)

```diff
-     var iD = Ui(66),
-       uD = Ui(1347),
-       UD = Ui(2280),
-       eD = Ui(42307),
-       RD = Ui(44098);
+     var SU = Bt(56),
+       NU = Bt(1326),
+       gU = Bt(2231),
+       LU = Bt(42386),
+       YU = Bt(44170);
```

#### 1171. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11681` → after: `L11640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11640) · [Before (L11681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11681)

```diff
-       lD = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((ii => iD.j[ii]))),
+       xU = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((tt => SU.i[tt]))),
```

#### 1172. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11687` → after: `L11646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11646) · [Before (L11687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11687)

```diff
-           if ((0, UD.n)(ii)) return;
+           if ((0, gU.k)(tt)) return;
```

#### 1173. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11758` → after: `L11717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11717) · [Before (L11758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11758)

```diff
-             value: `${ei.value}:${ei.worstVerdict}`
+             value: `${kt.value}:${kt.worstVerdict}`
```

#### 1174. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11785` → after: `L11744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11744) · [Before (L11785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11785)

```diff
-         const ei = null !== (Ui = this.page.get(ii)) && void 0 !== Ui ? Ui : {
+         const kt = null !== (Bt = this.page.get(tt)) && void 0 !== Bt ? Bt : {
```

#### 1175. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11800` → after: `L11759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11759) · [Before (L11800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11800)

```diff
-           value: `${ii}:${Ri}`,
+           value: `${tt}:${St}`,
```

#### 1176. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11809` → after: `L11768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11768) · [Before (L11809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11809)

```diff
-         let ii = (0, RD.D)(),
+         let tt = (0, YU.B)(),
```

#### 1177. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11811-L11812` → after: `L11770-L11771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11770-L11771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11770-L11771) · [Before (L11811-L11812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11811-L11812)

```diff
-         const Ui = (0, RD.L)(((Ui, ei) => {
-           ii = Ui, ii ? this.opened("open_lock", performance.now()) : ((0, RD.i)() && document.hasFocus() && (this.press = {
+         const Bt = (0, YU.F)(((Bt, kt) => {
+           tt = Bt, tt ? this.opened("open_lock", performance.now()) : ((0, YU.k)() && document.hasFocus() && (this.press = {
```

#### 1178. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11817-L11818` → after: `L11776-L11777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11776-L11777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11776-L11777) · [Before (L11817-L11818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11817-L11818)

```diff
-         let ei = ae.c.get("menuStack");
-         const Ri = Gi.h.subscribe("appManagerUpdated|menuStack", (Ui => {
+         let kt = qk.e.get("menuStack");
+         const St = Yt.g.subscribe("appManagerUpdated|menuStack", (Bt => {
```

#### 1179. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11820-L11821` → after: `L11779-L11780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11779-L11780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11779-L11780) · [Before (L11820-L11821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11820-L11821)

```diff
-             const Ui = (0, uD.M)(ui);
-             return null === Ui || ii.includes(Ui) ? null : "dialog" === Ui.kind ? "open_dialog" : "page" === Ui.kind && Ui.page === jU.r.SHOP ? "open_shop" : "open_menu"
+             const Bt = (0, NU.P)(rt);
+             return null === Bt || tt.includes(Bt) ? null : "dialog" === Bt.kind ? "open_dialog" : "page" === Bt.kind && Bt.page === bB.j.SHOP ? "open_shop" : "open_menu"
```

#### 1180. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11823` → after: `L11782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11782) · [Before (L11823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11823)

```diff
-           ei = Ui, null !== Ri && (!ii || (0, RD.D)() ? this.opened(Ri, performance.now()) : ui = Ri)
+           kt = Bt, null !== St && (!tt || (0, YU.B)() ? this.opened(St, performance.now()) : rt = St)
```

#### 1181. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11826` → after: `L11785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11785) · [Before (L11826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11826)

```diff
-           Ui(), Gi.h.unsubscribe(Ri)
+           Bt(), Yt.g.unsubscribe(St)
```

#### 1182. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11830-L11833` → after: `L11789-L11792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11789-L11792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11789-L11792) · [Before (L11830-L11833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11830-L11833)

```diff
-     var vD = Ui(2190),
-       SD = Ui(1017),
-       PD = Ui(8113),
-       DD = Ui(44294);
+     var MU = Bt(2127),
+       iU = Bt(1003),
+       WU = Bt(8083),
+       fU = Bt(44358);
```

#### 1183. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11848` → after: `L11807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11807) · [Before (L11848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11848)

```diff
-           Ri = ei ? DD.e : this.deps.hideCauses.causeAt(this.hiddenAtMs);
+           St = kt ? fU.f : this.deps.hideCauses.causeAt(this.hiddenAtMs);
```

#### 1184. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11885` → after: `L11844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11844) · [Before (L11885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11885)

```diff
-         null !== Ui && ("skipped" === ui ? Ui.frameSkipped = !0 : (0, PD.d)(ui) && Ui.coreRenderUs < 0 && (Ui.coreRenderUs = ii.headerWord(mm._.RenderUs)))
+         null !== Bt && ("skipped" === rt ? Bt.frameSkipped = !0 : (0, WU.d)(rt) && Bt.coreRenderUs < 0 && (Bt.coreRenderUs = tt.headerWord(gg.Z.RenderUs)))
```

#### 1185. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11942-L11959` → after: `L11901-L11918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11901-L11918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11901-L11918) · [Before (L11942-L11959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11942-L11959)

```diff
-     var zD = Ui(39216),
-       YD = Ui(44107);
-     var dD = Ui(6351),
-       sD = Ui(3948),
-       OD = Ui(817),
-       tD = Ui(903),
-       TD = Ui(962),
-       qD = Ui(966),
-       hD = Ui(7141),
-       gD = Ui(7122),
-       rD = Ui(785),
-       kD = Ui(6179),
-       jD = Ui(7562),
-       nD = Ui(42198),
-       VD = Ui(6107),
-       HD = Ui(42009),
- ... (2 more removed lines; see GitHub link above)
+     var QU = Bt(39279),
+       wU = Bt(44181);
+     var hU = Bt(6182),
+       OU = Bt(3820),
+       jU = Bt(846),
+       PU = Bt(921),
+       cU = Bt(967),
+       bU = Bt(969),
+       mU = Bt(6963),
+       yU = Bt(6934),
+       FU = Bt(811),
+       pU = Bt(6040),
+       aU = Bt(7460),
+       sU = Bt(42281),
+       CU = Bt(5964),
+       VU = Bt(42084),
+ ... (2 more added lines; see GitHub link above)
```

#### 1186. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11990` → after: `L11949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11949) · [Before (L11990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11990)

```diff
-         this.update = ii, this.data = {}, this.fields = (KD ??= (0, sD.d)(), KD), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, hD.e)({
+         this.update = tt, this.data = {}, this.fields = (qU ??= (0, OU.e)(), qU), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, mU.b)({
```

#### 1187. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12025-L12027` → after: `L11984-L11986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11984-L11986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11984-L11986) · [Before (L12025-L12027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12025-L12027)

```diff
-       if ((0, OD.Tb)(ii)) si = (0, yP.c)(ii);
-       else if ((0, yP.h)(ii)) si = Xi[ii];
-       else if ((0, hD.f)(ii)) si = Ui[ii];
+       if ((0, jU.Sb)(tt)) Xt = (0, un.e)(tt);
+       else if ((0, un.k)(tt)) Xt = it[tt];
+       else if ((0, mU.c)(tt)) Xt = Bt[tt];
```

#### 1188. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12032` → after: `L11991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11991) · [Before (L12032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12032)

```diff
-         case "Pm":
+         case "Wg":
```

#### 1189. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12035-L12036` → after: `L11994-L11995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11994-L11995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11994-L11995) · [Before (L12035-L12036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12035-L12036)

```diff
-         case "zm":
-           si = (0, JS.v)((0, YD.f)().n);
+         case "Qg":
+           Xt = (0, vx.B)((0, wU.h)().n);
```

#### 1190. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12038` → after: `L11997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11997) · [Before (L12038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12038)

```diff
-         case "Ym":
+         case "hg":
```

#### 1191. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12041` → after: `L12000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12000) · [Before (L12041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12041)

```diff
-         case "dm":
+         case "Og":
```

#### 1192. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12044` → after: `L12003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12003) · [Before (L12044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12044)

```diff
-         case "sm":
+         case "jg":
```

#### 1193. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12047` → after: `L12006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12006) · [Before (L12047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12047)

```diff
-         case "Om":
+         case "Pg":
```

#### 1194. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12050` → after: `L12009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12009) · [Before (L12050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12050)

```diff
-         case "tm":
+         case "cg":
```

#### 1195. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12053` → after: `L12012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12012) · [Before (L12053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12053)

```diff
-         case "Tm":
+         case "bg":
```

#### 1196. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12056` → after: `L12015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12015) · [Before (L12056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12056)

```diff
-         case "qm":
+         case "mg":
```

#### 1197. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12059` → after: `L12018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12018) · [Before (L12059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12059)

```diff
-         case "hm":
+         case "yg":
```

#### 1198. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12062` → after: `L12021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12021) · [Before (L12062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12062)

```diff
-         case "gm":
+         case "Fg":
```

#### 1199. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12065` → after: `L12024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12024) · [Before (L12065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12065)

```diff
-         case "rm":
+         case "pg":
```

#### 1200. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12068` → after: `L12027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12027) · [Before (L12068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12068)

```diff
-         case "km":
+         case "ag":
```

#### 1201. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12071` → after: `L12030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12030) · [Before (L12071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12071)

```diff
-         case "ym":
+         case "qg":
```

#### 1202. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12074` → after: `L12033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12033) · [Before (L12074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12074)

```diff
-         case "Km":
+         case "zg":
```

#### 1203. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12077` → after: `L12036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12036) · [Before (L12077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12077)

```diff
-         case "jm":
+         case "sg":
```

#### 1204. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12080` → after: `L12039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12039) · [Before (L12080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12080)

```diff
-         case "nm":
+         case "Cg":
```

#### 1205. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12083` → after: `L12042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12042) · [Before (L12083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12083)

```diff
-         case "Vm":
+         case "Vg":
```

#### 1206. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12086` → after: `L12045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12045) · [Before (L12086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12086)

```diff
-         case "Hm":
+         case "Tg":
```

#### 1207. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12089` → after: `L12048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12048) · [Before (L12089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12089)

```diff
-         case "Em":
+         case "ug":
```

#### 1208. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12092` → after: `L12051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12051) · [Before (L12092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12092)

```diff
-         case "fm":
+         case "Jg":
```

#### 1209. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12095` → after: `L12054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12054) · [Before (L12095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12095)

```diff
-         case "Nm":
+         case "Ag":
```

#### 1210. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12098` → after: `L12057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12057) · [Before (L12098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12098)

```diff
-         case "om":
+         case "lg":
```

#### 1211. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12101` → after: `L12060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12060) · [Before (L12101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12101)

```diff
-         case "Fm":
+         case "og":
```

#### 1212. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12104` → after: `L12063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12063) · [Before (L12104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12104)

```diff
-         case "xm":
+         case "Hg":
```

#### 1213. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12107` → after: `L12066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12066) · [Before (L12107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12107)

```diff
-         case "am":
+         case "vg":
```

#### 1214. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12110` → after: `L12069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12069) · [Before (L12110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12110)

```diff
-         case "Am":
+         case "Ig":
```

#### 1215. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12113-L12114` → after: `L12072-L12073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12072-L12073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12072-L12073) · [Before (L12113-L12114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12113-L12114)

```diff
-         case "el":
-           si = (0, IP.i)(Di);
+         case "DL":
+           Xt = (0, dn.g)(Ut);
```

#### 1216. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12116` → after: `L12075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12075) · [Before (L12116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12116)

```diff
-         case "Qm":
+         case "Xg":
```

#### 1217. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12119-L12131` → after: `L12078-L12090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12078-L12090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12078-L12090) · [Before (L12119-L12131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12119-L12131)

```diff
-         case "Mm":
-         case "bm":
-         case "Jm":
-         case "wm":
-         case "Bm":
-         case "pm":
-         case "Lm":
-         case "Cm":
-         case "il":
-         case "ul":
-         case "Ul":
-         case "Il":
-         case "vl":
+         case "Gg":
+         case "Rg":
+         case "Eg":
+         case "tL":
+         case "rL":
+         case "BL":
+         case "kL":
+         case "NL":
+         case "gL":
+         case "LL":
+         case "YL":
+         case "ML":
+         case "iL":
```

#### 1218. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12134` → after: `L12093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12093) · [Before (L12134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12134)

```diff
-         case "Rl":
+         case "dL":
```

#### 1219. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12137` → after: `L12096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12096) · [Before (L12137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12137)

```diff
-         case "Wl":
+         case "xL":
```

#### 1220. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12140` → after: `L12099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12099) · [Before (L12140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12140)

```diff
-         case "ml":
+         case "nL":
```

#### 1221. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12143` → after: `L12102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12102) · [Before (L12143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12143)

```diff
-         case "Gl":
+         case "UL":
```

#### 1222. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12146` → after: `L12105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12105) · [Before (L12146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12146)

```diff
-         case "Sl":
+         case "WL":
```

#### 1223. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12149` → after: `L12108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12108) · [Before (L12149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12149)

```diff
-         case "jl":
+         case "sL":
```

#### 1224. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12152` → after: `L12111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12111) · [Before (L12152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12152)

```diff
-         case "nl":
+         case "CL":
```

#### 1225. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12155-L12156` → after: `L12114-L12115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12114-L12115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12114-L12115) · [Before (L12155-L12156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12155-L12156)

```diff
-         case "Vl":
-           si = HD.b[Gi.backend];
+         case "VL":
+           Xt = VU.c[Yt.backend];
```

#### 1226. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12158-L12159` → after: `L12117-L12118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12117-L12118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12117-L12118) · [Before (L12158-L12159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12158-L12159)

```diff
-         case "Hl":
-           si = (0, rD.d)();
+         case "TL":
+           Xt = (0, FU.b)();
```

#### 1227. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12161` → after: `L12120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12120) · [Before (L12161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12161)

```diff
-         case "El":
+         case "uL":
```

#### 1228. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12164` → after: `L12123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12123) · [Before (L12164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12164)

```diff
-         case "fl":
+         case "JL":
```

#### 1229. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12167-L12168` → after: `L12126-L12127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12126-L12127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12126-L12127) · [Before (L12167-L12168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12167-L12168)

```diff
-         case "Nl":
-           si = null !== (ei = ae.c.get("gameEntrySource")) && void 0 !== ei ? ei : tD.j;
+         case "AL":
+           Xt = null !== (kt = qk.e.get("gameEntrySource")) && void 0 !== kt ? kt : PU.h;
```

#### 1230. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12170-L12171` → after: `L12129-L12130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12129-L12130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12129-L12130) · [Before (L12170-L12171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12170-L12171)

```diff
-         case "yl":
-           si = null !== (Ri = Ii.frameLimiter) && void 0 !== Ri ? Ri : tD.j;
+         case "qL":
+           Xt = null !== (St = Dt.frameLimiter) && void 0 !== St ? St : PU.h;
```

#### 1231. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12173-L12174` → after: `L12132-L12133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12132-L12133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12132-L12133) · [Before (L12173-L12174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12173-L12174)

```diff
-         case "Kl":
-           si = (0, TD.h)();
+         case "zL":
+           Xt = (0, cU.g)();
```

#### 1232. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12176-L12177` → after: `L12135-L12136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12135-L12136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12135-L12136) · [Before (L12176-L12177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12176-L12177)

```diff
-         case "cl":
-           si = null !== (Wi = (0, qD.e)()) && void 0 !== Wi ? Wi : tD.j;
+         case "lL":
+           Xt = null !== (Nt = (0, bU.c)()) && void 0 !== Nt ? Nt : PU.h;
```

#### 1233. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12179-L12180` → after: `L12138-L12139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12138-L12139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12138-L12139) · [Before (L12179-L12180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12179-L12180)

```diff
-         case "ol":
-           si = (0, TD.d)(di.width, di.height);
+         case "oL":
+           Xt = (0, cU.c)(Zt.width, Zt.height);
```

#### 1234. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12182-L12183` → after: `L12141-L12142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12141-L12142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12141-L12142) · [Before (L12182-L12183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12182-L12183)

```diff
-         case "Fl":
-           si = (0, sD.g)(-(new Date).getTimezoneOffset());
+         case "eL":
+           Xt = (0, OU.f)(-(new Date).getTimezoneOffset());
```

#### 1235. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12185-L12186` → after: `L12144-L12145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12144-L12145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12144-L12145) · [Before (L12185-L12186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12185-L12186)

```diff
-         case "Bl":
-           si = null !== (mi = Gi.fallbackReason) && void 0 !== mi ? mi : tD.j;
+         case "rY":
+           Xt = null !== (gt = Yt.fallbackReason) && void 0 !== gt ? gt : PU.h;
```

#### 1236. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12188` → after: `L12147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12147) · [Before (L12188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12188)

```diff
-         case "Cl":
+         case "SY":
```

#### 1237. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12191` → after: `L12150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12150) · [Before (L12191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12191)

```diff
-         case "iG":
+         case "NY":
```

#### 1238. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12194-L12195` → after: `L12153-L12154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12153-L12154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12153-L12154) · [Before (L12194-L12195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12194-L12195)

```diff
-         case "al":
-           si = (0, kD.d)();
+         case "vL":
+           Xt = (0, pU.c)();
```

#### 1239. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12197-L12198` → after: `L12156-L12157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12156-L12157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12156-L12157) · [Before (L12197-L12198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12197-L12198)

```diff
-         case "Al":
-           si = (0, jD.h)().replayState;
+         case "IL":
+           Xt = (0, aU.f)().replayState;
```

#### 1240. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12200-L12201` → after: `L12159-L12160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12159-L12160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12159-L12160) · [Before (L12200-L12201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12200-L12201)

```diff
-         case "Ml":
-           si = (0, jD.h)().replaySelection;
+         case "GL":
+           Xt = (0, aU.f)().replaySelection;
```

#### 1241. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12203` → after: `L12162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12162) · [Before (L12203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12203)

```diff
-         case "bl":
+         case "RL":
```

#### 1242. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12206` → after: `L12165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12165) · [Before (L12206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12206)

```diff
-         case "Jl":
+         case "EL":
```

#### 1243. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12209` → after: `L12168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12168) · [Before (L12209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12209)

```diff
-         case "wl": {
+         case "tY": {
```

#### 1244. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12214` → after: `L12173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12173) · [Before (L12214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12214)

```diff
-         case "uG":
+         case "gY":
```

#### 1245. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12217-L12218` → after: `L12176-L12177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12176-L12177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12176-L12177) · [Before (L12217-L12218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12217-L12218)

```diff
-         case "UG":
-           si = (0, ED.k)(Gi.shaderPackReach());
+         case "LY":
+           Xt = (0, TU.i)(Yt.shaderPackReach());
```

#### 1246. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12220-L12221` → after: `L12179-L12180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12179-L12180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12179-L12180) · [Before (L12220-L12221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12220-L12221)

```diff
-         case "eG":
-           si = (0, VD.b)();
+         case "YY":
+           Xt = (0, CU.c)();
```

#### 1247. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12223-L12224` → after: `L12182-L12183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12182-L12183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12182-L12183) · [Before (L12223-L12224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12223-L12224)

```diff
-         case "WG":
-           si = SD.D;
+         case "DY":
+           Xt = iU.C;
```

#### 1248. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12226-L12227` → after: `L12185-L12186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12185-L12186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12185-L12186) · [Before (L12226-L12227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12226-L12227)

```diff
-         case "PG":
-           si = (0, yP.i)();
+         case "WY":
+           Xt = (0, un.l)();
```

#### 1249. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12229-L12230` → after: `L12188-L12189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12188-L12189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12188-L12189) · [Before (L12229-L12230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12229-L12230)

```diff
-         case "DG":
-           si = gD.e;
+         case "fY":
+           Xt = yU.b;
```

#### 1250. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12232` → after: `L12191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12191) · [Before (L12232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12232)

```diff
-         case "ZG":
+         case "KY":
```

#### 1251. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12235` → after: `L12194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12194) · [Before (L12235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12235)

```diff
-         case "XG":
+         case "ZY":
```

#### 1252. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12238-L12240` → after: `L12197-L12199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12197-L12199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12197-L12199) · [Before (L12238-L12240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12238-L12240)

```diff
-         case "xl": {
-           const ii = Gi.iJ();
-           si = null === ii ? tD.j : String(ii);
+         case "HL": {
+           const tt = Yt.lH();
+           Xt = null === tt ? PU.h : String(tt);
```

#### 1253. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12243-L12245` → after: `L12202-L12204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12202-L12204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12202-L12204) · [Before (L12243-L12245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12243-L12245)

```diff
-         case "pl":
-         case "Ll":
-           si = tD.j;
+         case "BY":
+         case "kY":
+           Xt = PU.h;
```

#### 1254. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12248` → after: `L12207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12207) · [Before (L12248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12248)

```diff
-           throw new Error(`Unhandled field name: ${ii}`)
+           throw new Error(`Unhandled field name: ${tt}`)
```

#### 1255. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12250` → after: `L12209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12209) · [Before (L12250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12250)

```diff
-       if (void 0 === si) throw new Error(`Metric ${ii} has no value`);
+       if (void 0 === Xt) throw new Error(`Metric ${tt} has no value`);
```

#### 1256. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12262` → after: `L12221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12221) · [Before (L12262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12262)

```diff
-         }), (ii => this.shell.RJ(ii))), this.showFrames = void 0, this.opens = void 0, this.pollFirstFlush = () => {
+         }), (tt => this.shell.IH(tt))), this.showFrames = void 0, this.opens = void 0, this.pollFirstFlush = () => {
```

#### 1257. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12281` → after: `L12240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12240) · [Before (L12281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12281)

```diff
-               menuOpen: vD.q,
+               menuOpen: MU.s,
```

#### 1258. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12307` → after: `L12266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12266) · [Before (L12307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12307)

```diff
-             report: Al.Q
+             report: zL.T
```

#### 1259. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12312` → after: `L12271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12271) · [Before (L12312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12312)

```diff
-         }(ii, this.tracker.limiterTelemetry), this.worldgen = new wP(ii.readWorldgenCounts), (0, zD.g)(ii.backend, ii.canvas, ii.adapterVendor), this.tracker.start((() => !ii.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.ad … [truncated]
+         }(tt, this.tracker.limiterTelemetry), this.worldgen = new En(tt.readWorldgenCounts), (0, QU.l)(tt.backend, tt.canvas, tt.adapterVendor), this.tracker.start((() => !tt.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.ad … [truncated]
```

#### 1260. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12318-L12319` → after: `L12277-L12278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12277-L12278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12277-L12278) · [Before (L12318-L12319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12318-L12319)

```diff
-           } = (0, YD.f)();
-           return `${ii.backend}, quality steps aim at up to ${dD.e.target.maxFps} fps, pixel n ${ui}, msaa ${Ui}`
+           } = (0, wU.h)();
+           return `${tt.backend}, quality steps aim at up to ${hU.d.target.maxFps} fps, pixel n ${rt}, msaa ${Bt}`
```

#### 1261. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12322` → after: `L12281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12281) · [Before (L12322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12322)

```diff
-         }, (0, dR.q)("frame") && Ui.e(44).then((() => Ui(65313))).then((ii => {
+         }, (0, ZS.p)("frame") && Bt.e(44).then((() => Bt(65201))).then((tt => {
```

#### 1262. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12338` → after: `L12297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12297) · [Before (L12338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12338)

```diff
-         this.ping.onFrame(ii.headerWord(mm._.PingSent), ui), this.sendsStartMs = ui, this.sendsEndMs = Ui
+         this.ping.onFrame(tt.headerWord(gg.Z.PingSent), rt), this.sendsStartMs = rt, this.sendsEndMs = Bt
```

#### 1263. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12342` → after: `L12301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12301) · [Before (L12342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12342)

```diff
-         this.ping.onFrame(ii.headerWord(mm._.PingSent), Ui);
+         this.ping.onFrame(tt.headerWord(gg.Z.PingSent), Bt);
```

#### 1264. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12345` → after: `L12304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12304) · [Before (L12345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12345)

```diff
-         const li = ii.headerWord(mm._.TickUs) / 1e3 + (0, Ym.R)();
+         const Lt = tt.headerWord(gg.Z.TickUs) / 1e3 + (0, fg.J)();
```

#### 1265. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12347` → after: `L12306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12306) · [Before (L12347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12347)

```diff
-         (mi.EY(li), this.showFrames.frameRan(ii, ei), null === (Ri = this.frameDebug) || void 0 === Ri || Ri.wasmFrame(ii, ui, Ui, ei, mi.isSampling(), li), null !== this.game) && (null === (Gi = this.frameDebug) || void 0 === Gi || Gi.inGame());
+         (gt.lK(Lt), this.showFrames.frameRan(tt, kt), null === (St = this.frameDebug) || void 0 === St || St.wasmFrame(tt, rt, Bt, kt, gt.isSampling(), Lt), null !== this.game) && (null === (Yt = this.frameDebug) || void 0 === Yt || Yt.inGame());
```

#### 1266. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12353` → after: `L12312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12312) · [Before (L12353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12353)

```diff
-         this.gpu.onFrame(ii.headerWord(mm._.GpuSampled), ii.headerWord(mm._.GpuTimed), ii.headerWord(mm._.GpuFrameUs), mi.isSampling()) && mi.onGpuSampleStarted(), mi.onFrameCpu(vi + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(ui)
+         this.gpu.onFrame(tt.headerWord(gg.Z.GpuSampled), tt.headerWord(gg.Z.GpuTimed), tt.headerWord(gg.Z.GpuFrameUs), gt.isSampling()) && gt.onGpuSampleStarted(), gt.onFrameCpu(dt + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(rt)
```

#### 1267. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12391` → after: `L12350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12350) · [Before (L12391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12391)

```diff
-         if (!(ui < KP.b)) {
+         if (!(rt < Jn.e)) {
```

#### 1268. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12394` → after: `L12353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12353) · [Before (L12394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12394)

```diff
-             this.firstSpanFps ??= Ui, this.initialFps = this.firstSpanFps, this.fpsOverTime = Ui, (0, Im.h)({
+             this.firstSpanFps ??= Bt, this.initialFps = this.firstSpanFps, this.fpsOverTime = Bt, (0, Dg.l)({
```

#### 1269. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12415` → after: `L12374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12374) · [Before (L12415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12415)

```diff
-           Gi = li ? Wi : function(ii) {
+           Yt = Lt ? Nt : function(tt) {
```

#### 1270. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12425` → after: `L12384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12384) · [Before (L12425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12425)

```diff
-           vi = (0, LP.l)();
+           dt = (0, BU.o)();
```

#### 1271. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12435` → after: `L12394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12394) · [Before (L12435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12435)

```diff
-           zi = (0, yP.q)((0, yP.o)(Qi), this.unsentPage),
+           ft = (0, un.u)((0, un.q)(Wt), this.unsentPage),
```

#### 1272. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12459-L12462` → after: `L12418-L12421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12418-L12421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12418-L12421) · [Before (L12459-L12462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12459-L12462)

```diff
-           const ui = (0, rU.d)((0, mW.j)(ii)),
-             Ui = new Uint8Array(Yi.Od.BYTES + ui.length);
-           return new DataView(Ui.buffer).setUint16(0, mW.e.AnalyticsUpdate, !0), Ui.set(ui, Yi.Od.BYTES), Ui
-         }(di.data), !0), () => (ti = null !== Oi && this.send(si, zi, Oi), !0), () => (ti && (0, yP.k)(di.data, "wasm", Qi), !0)]), document.hidden && this.sending.drain()
+           const rt = (0, PB.d)((0, gN.i)(tt)),
+             Bt = new Uint8Array(Kt.de.BYTES + rt.length);
+           return new DataView(Bt.buffer).setUint16(0, gN.e.AnalyticsUpdate, !0), Bt.set(rt, Kt.de.BYTES), Bt
+         }(Zt.data), !0), () => (wt = null !== Qt && this.send(Xt, ft, Qt), !0), () => (wt && (0, un.p)(Zt.data, "wasm", Wt), !0)]), document.hidden && this.sending.drain()
```

#### 1273. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12466-L12467` → after: `L12425-L12426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12425-L12426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12425-L12426) · [Before (L12466-L12467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12466-L12467)

```diff
-           return (0, RW.d)(), ii(Yi.m.Send, ui, Ui)
-         }(this.shell.writeCmd, Qi.Qd, Ui) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, IP.e), !0) : (this.unsentPage = ui, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped" … [truncated]
+           return (0, SN.c)(), tt(Kt.o.Send, rt, Bt)
+         }(this.shell.writeCmd, Wt.yd, Bt) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, dn.f), !0) : (this.unsentPage = rt, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped" … [truncated]
```

#### 1274. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12470-L12476` → after: `L12429-L12435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12429-L12435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12429-L12435) · [Before (L12470-L12476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12470-L12476)

```diff
-     var xD = Ui(1859),
-       aD = Ui(1891),
-       AD = Ui(1208),
-       MD = Ui(829),
-       bD = Ui(42334),
-       JD = Ui(7912);
-     const wD = new Set(["forward", "backward", "left", "right"].flatMap((ii => iD.j[ii]))),
+     var eU = Bt(1825),
+       HU = Bt(1857),
+       vU = Bt(1203),
+       IU = Bt(855),
+       GU = Bt(42423),
+       RU = Bt(7870);
+     const EU = new Set(["forward", "backward", "left", "right"].flatMap((tt => SU.i[tt]))),
```

#### 1275. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12490` → after: `L12449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12449) · [Before (L12490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12490)

```diff
-         !this.reported && null !== ei && this.deps.inTouchLayout() && (this.held.add(ei), this.keys.add(`${ii||"none"}/${ui}`), this.since ??= Ui)
+         !this.reported && null !== kt && this.deps.inTouchLayout() && (this.held.add(kt), this.keys.add(`${tt||"none"}/${rt}`), this.since ??= Bt)
```

#### 1276. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12519` → after: `L12478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12478) · [Before (L12519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12519)

```diff
-       if ("" !== ii) return wD.has(ii) ? ii : null;
+       if ("" !== tt) return EU.has(tt) ? tt : null;
```

#### 1277. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12521` → after: `L12480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12480) · [Before (L12521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12521)

```diff
-       return BD.has(Ui) ? Ui : null
+       return tM.has(Bt) ? Bt : null
```

#### 1278. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12532` → after: `L12491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12491) · [Before (L12532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12532)

```diff
-         ...(0, AD.e)(),
+         ...(0, vU.c)(),
```

#### 1279. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12537` → after: `L12496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12496) · [Before (L12537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12537)

```diff
-         active_device: ae.c.get("activeInputDevice"),
+         active_device: qk.e.get("activeInputDevice"),
```

#### 1280. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12543-L12545` → after: `L12502-L12504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12502-L12504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12502-L12504) · [Before (L12543-L12545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12543-L12545)

```diff
-         Hl: (0, rD.d)(),
-         android: String((0, aD.d)(navigator.userAgent, navigator.platform)),
-         android_webview: String((0, aD.f)(navigator.userAgent))
+         TL: (0, FU.b)(),
+         android: String((0, HU.e)(navigator.userAgent, navigator.platform)),
+         android_webview: String((0, HU.l)(navigator.userAgent))
```

#### 1281. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12554` → after: `L12513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12513) · [Before (L12554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12554)

```diff
-           return Math.hypot(Yi.v.localVel(ui, 0, 0), Yi.v.localVel(ui, 0, 2))
+           return Math.hypot(Kt.u.localVel(rt, 0, 0), Kt.u.localVel(rt, 0, 2))
```

#### 1282. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12556-L12558` → after: `L12515-L12517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12515-L12517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12515-L12517) · [Before (L12556-L12558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12556-L12558)

```diff
-         inTouchLayout: () => ae.c.get("isTouchScreen") && "inGame" === ae.c.get("gameState") && !(0, vD.q)(),
-         joystickPushed: bD.e,
-         padActive: xD.l,
+         inTouchLayout: () => qk.e.get("isTouchScreen") && "inGame" === qk.e.get("gameState") && !(0, MU.s)(),
+         joystickPushed: GU.f,
+         padActive: eU.j,
```

#### 1283. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12566` → after: `L12525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12525) · [Before (L12566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12566)

```diff
-           ii.repeat || (0, JD.c)(ii.target) || (ui.keyDown(ii.code, ii.key, performance.now()), ui.timing && 0 === Ui && (Ui = window.setInterval((() => {
+           tt.repeat || (0, RU.d)(tt.target) || (rt.keyDown(tt.code, tt.key, performance.now()), rt.timing && 0 === Bt && (Bt = window.setInterval((() => {
```

#### 1284. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12592-L12594` → after: `L12551-L12553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12551-L12553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12551-L12553) · [Before (L12592-L12594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12592-L12594)

```diff
-     var UZ = Ui(10036);
-     const eZ = (0, Re.q)("Noticeboard"),
-       RZ = (0, Re.q)("Standing Noticeboard|meta|rot4|lrud");
+     var gM = Bt(10023);
+     const LM = (0, kk.o)("Noticeboard"),
+       YM = (0, kk.o)("Standing Noticeboard|meta|rot4|lrud");
```

#### 1285. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12600` → after: `L12559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12559) · [Before (L12600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12600)

```diff
-     for (let yZ = eZ; yZ <= RZ; yZ++) mZ[yZ - eZ] = (0, UZ.l)(Re.n[yZ].meta.metaStr);
+     for (let AM = LM; AM <= YM; AM++) dM[AM - LM] = (0, gM.l)(kk.k[AM].meta.metaStr);
```

#### 1286. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12612` → after: `L12571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12571) · [Before (L12612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12612)

```diff
-       const [Ri, , Wi] = UZ.r[ii][vZ];
+       const [St, , Nt] = gM.q[tt][MM];
```

#### 1287. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12624-L12625` → after: `L12583-L12584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12583-L12584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12583-L12584) · [Before (L12624-L12625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12624-L12625)

```diff
-       const [li, Gi, Ii] = UZ.r[Ri][Ui], vi = [ui[0] + li, ui[1] + Gi, ui[2] + Ii], Si = ii(vi[0], vi[1], vi[2]), Pi = null === (Wi = Re.n[Si]) || void 0 === Wi ? void 0 : Wi.meta;
-       return (null === Pi || void 0 === Pi ? void 0 : Pi.rootId) === ei && Pi.rot === Ri && mZ[Si - eZ] & 1 << (1 ^ Ui) ? vi : null
+       const [Lt, Yt, Dt] = gM.q[St][Bt], dt = [rt[0] + Lt, rt[1] + Yt, rt[2] + Dt], xt = tt(dt[0], dt[1], dt[2]), nt = null === (Nt = kk.k[xt]) || void 0 === Nt ? void 0 : Nt.meta;
+       return (null === nt || void 0 === nt ? void 0 : nt.rootId) === kt && nt.rot === St && dM[xt - LM] & 1 << (1 ^ Bt) ? dt : null
```

#### 1288. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12634` → after: `L12593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12593) · [Before (L12634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12634)

```diff
-       } = Re.n[Ri].meta, li = (ui, Ui) => {
+       } = kk.k[St].meta, Lt = (rt, Bt) => {
```

#### 1289. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12642` → after: `L12601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12601) · [Before (L12642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12642)

```diff
-       }, Gi = li(li([ui, Ui, ei], IZ).end, SZ).end, Ii = li(Gi, vZ).cells, [vi, , Si] = UZ.r[mi][vZ];
+       }, Yt = Lt(Lt([rt, Bt, kt], UM).end, iM).end, Dt = Lt(Yt, MM).cells, [dt, , xt] = gM.q[gt][MM];
```

#### 1290. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12644` → after: `L12603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12603) · [Before (L12644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12644)

```diff
-       ii: for (; Pi < lZ; Pi++)
+       tt: for (; nt < xM; nt++)
```

#### 1291. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12664` → after: `L12623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12623) · [Before (L12664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12664)

```diff
-           const [Wi, , mi] = UZ.r[Ui][vZ], li = [];
+           const [Nt, , gt] = gM.q[Bt][MM], Lt = [];
```

#### 1292. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12679` → after: `L12638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12638) · [Before (L12679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12679)

```diff
-       } = Re.n[Wi].meta, Gi = [
+       } = kk.k[Nt].meta, Yt = [
```

#### 1293. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12708` → after: `L12667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12667) · [Before (L12708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12708)

```diff
-           Si = vi ? null !== (ei = vi.textCell) && void 0 !== ei ? ei : vi.rect.anchor : Ui,
+           xt = dt ? null !== (kt = dt.textCell) && void 0 !== kt ? kt : dt.rect.anchor : Bt,
```

#### 1294. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12716-L12717` → after: `L12675-L12676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12675-L12676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12675-L12676) · [Before (L12716-L12717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12716-L12717)

```diff
-           text: null !== (Ri = null === Pi || void 0 === Pi || null === (Wi = Pi.persisted) || void 0 === Wi || null === (mi = Wi.shared) || void 0 === mi ? void 0 : mi.text) && void 0 !== Ri ? Ri : "",
-           textSize: null !== (li = null === Pi || void 0 === Pi || null === (Gi = Pi.persisted) || void 0 === Gi || null === (Ii = Gi.shared) || void 0 === Ii ? void 0 : Ii.textSize) && void 0 !== li ? li : null
+           text: null !== (St = null === nt || void 0 === nt || null === (Nt = nt.persisted) || void 0 === Nt || null === (gt = Nt.shared) || void 0 === gt ? void 0 : gt.text) && void 0 !== St ? St : "",
+           textSize: null !== (Lt = null === nt || void 0 === nt || null === (Yt = nt.persisted) || void 0 === Yt || null === (Dt = Yt.shared) || void 0 === Dt ? void 0 : Dt.textSize) && void 0 !== Lt ? Lt : null
```

#### 1295. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12719-L12721` → after: `L12678-L12680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12678-L12680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12678-L12680) · [Before (L12719-L12721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12719-L12721)

```diff
-       }(((ii, Ui, ei) => ui.ov(ii, Ui, ei)), ((ui, Ui, Ri) => {
-         const Wi = `${ui},${Ui},${Ri}`;
-         return ei.has(Wi) || ei.set(Wi, (0, wR.e)(ii, ui, Ui, Ri)), ei.get(Wi)
+       }(((tt, Bt, kt) => rt.Id(tt, Bt, kt)), ((rt, Bt, St) => {
+         const Nt = `${rt},${Bt},${St}`;
+         return kt.has(Nt) || kt.set(Nt, (0, vS.d)(tt, rt, Bt, St)), kt.get(Nt)
```

#### 1296. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12726-L12727` → after: `L12685-L12686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12685-L12686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12685-L12686) · [Before (L12726-L12727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12726-L12727)

```diff
-       if (ii === kl.e) return 0;
-       const ui = (0, Hl.c)(ii);
+       if (tt === cL.c) return 0;
+       const rt = (0, FL.b)(tt);
```

#### 1297. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12729` → after: `L12688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12688) · [Before (L12729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12729)

```diff
-       const Ui = (0, Hl.c)(ii.split("|")[0]);
+       const Bt = (0, FL.b)(tt.split("|")[0]);
```

#### 1298. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12731` → after: `L12690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12690) · [Before (L12731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12731)

```diff
-       throw new Error(`Invalid block name. You sent ${ii}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
+       throw new Error(`Invalid block name. You sent ${tt}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
```

#### 1299. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12735-L12736` → after: `L12694-L12695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12694-L12695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12694-L12695) · [Before (L12735-L12736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12735-L12736)

```diff
-       const ui = null !== ii && 0 !== (Yi.v.playerFlags(ii.api.apiView, 0) & Yi.yd.CursorAim);
-       ui !== (0, RD.w)() && (0, RD.R)(ui, null !== ii)
+       const rt = null !== tt && 0 !== (Kt.u.playerFlags(tt.api.apiView, 0) & Kt.Hd.CursorAim);
+       rt !== (0, YU.w)() && (0, YU.L)(rt, null !== tt)
```

#### 1300. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12740` → after: `L12699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12699) · [Before (L12740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12740)

```diff
-       return (0, fm.e)(Nm.D, ii)
+       return (0, ag.d)(sg.H, tt)
```

#### 1301. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12742` → after: `L12701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12701) · [Before (L12742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12742)

```diff
-     var qZ = Ui(44311);
+     var bM = Bt(44362);
```

#### 1302. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12748` → after: `L12707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12707) · [Before (L12748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12748)

```diff
-         const ui = (0, mi.Lb)(ii);
+         const rt = (0, gt.Ab)(tt);
```

#### 1303. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12753` → after: `L12712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12712) · [Before (L12753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12753)

```diff
-           if ("function" !== typeof Ui) throw new Error(`${ui}'s client code has no default-exported factory`);
+           if ("function" !== typeof Bt) throw new Error(`${rt}'s client code has no default-exported factory`);
```

#### 1304. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12760` → after: `L12719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12719) · [Before (L12760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12760)

```diff
-         const ui = (0, mi.Lb)(ii);
+         const rt = (0, gt.Ab)(tt);
```

#### 1305. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12763` → after: `L12722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12722) · [Before (L12763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12763)

```diff
-         if (!Ui) throw new Error(`${ui}'s client code started before it loaded`);
+         if (!Bt) throw new Error(`${rt}'s client code started before it loaded`);
```

#### 1306. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12766` → after: `L12725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12725) · [Before (L12766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12766)

```diff
-     }((ii => Ui(54337)(`./${ii}/${ii}Client`)));
+     }((tt => Bt(54182)(`./${tt}/${tt}Client`)));
```

#### 1307. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12770` → after: `L12729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12729) · [Before (L12770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12770)

```diff
-       gZ ??= Promise.all([Ui.e(132), Ui.e(36)]).then((() => Ui(65243))).then((ii => {
+       yM ??= Promise.all([Bt.e(132), Bt.e(36)]).then((() => Bt(65127))).then((tt => {
```

#### 1308. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12778` → after: `L12737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12737) · [Before (L12778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12778)

```diff
-       ii.load(new MR(Ql, new dl, void 0, Pl.g))
+       tt.load(new oS(iL, new KL, void 0, xL.f))
```

#### 1309. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12803-L12804` → after: `L12762-L12763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12762-L12763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12762-L12763) · [Before (L12803-L12804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12803-L12804)

```diff
-         return ii.crash(al.B, Di), null
-       }(0, vi.g)(xl(Ui, mi));
+         return tt.crash(qL.H, Ut), null
+       }(0, dt.f)(AL(Bt, gt));
```

#### 1310. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12816` → after: `L12775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12775) · [Before (L12816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12816)

```diff
-       (0, Ym.F)();
+       (0, fg.z)();
```

#### 1311. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12835-L12836` → after: `L12794-L12795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12794-L12795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12794-L12795) · [Before (L12835-L12836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12835-L12836)

```diff
-           HZ(Wi.m), HZ(gl), HZ((() => {
-             Ri.h.closeDialog()
+           VM(Nt.h), VM(jL), VM((() => {
+             St.g.closeDialog()
```

#### 1312. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12847` → after: `L12806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12806) · [Before (L12847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12847)

```diff
-         screenBandY: Ii.l,
+         screenBandY: Dt.i,
```

#### 1313. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12861-L12863` → after: `L12820-L12822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12820-L12822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12820-L12822) · [Before (L12861-L12863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12861-L12863)

```diff
-           NZ.set(ii, (0, Gi.k)("userContextUpdated", ui))
-         }(Pi), nZ || (nZ = !0, (0, Gi.k)("appManagerUpdated|menuStack", (ii => {
-           0 === ii.length && (0, Si.u)().includes(Si.f) && (0, Si.y)(Si.f)
+           JM.set(tt, (0, Yt.j)("userContextUpdated", rt))
+         }(nt), sM || (sM = !0, (0, Yt.j)("appManagerUpdated|menuStack", (tt => {
+           0 === tt.length && (0, xt.v)().includes(xt.h) && (0, xt.z)(xt.h)
```

#### 1314. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12877` → after: `L12836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12836) · [Before (L12877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12877)

```diff
-   39216: (ii, ui, Ui) => {
+   39279: (tt, rt, Bt) => {
```

#### 1315. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12881` → after: `L12839-L12840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12839-L12840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12839-L12840) · [Before (L12881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12881)

```diff
-       g: () => Wi
+       h: () => Dt,
+       l: () => Nt
```

#### 1316. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12883-L12884` → after: `L12842-L12843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12842-L12843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12842-L12843) · [Before (L12883-L12884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12883-L12884)

```diff
-     var ei = Ui(121),
-       Ri = Ui(806);
+     var kt = Bt(112),
+       St = Bt(824);
```

#### 1317. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12893` → after: `L12852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12852) · [Before (L12893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12893)

```diff
-         "webgl" === ii && Ui && (0, Ri.A)(Ui);
+         "webgl" === tt && Bt && (0, St.C)(Bt);
```

#### 1318. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12898` → after: `L12857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12857) · [Before (L12898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12898)

```diff
-           return (0, ei.seedGpuVendor)(ii), (0, Ri.E)(ii, ui), {
+           return (0, kt.seedGpuVendor)(tt), (0, St.F)(tt, rt), {
```

#### 1319. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12903` → after: `L12862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12862) · [Before (L12903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12903)

```diff
-         Ui && (0, Ri.E)(String(Ui.getParameter(Ui.VENDOR)), String(Ui.getParameter(Ui.RENDERER)))
+         Bt && (0, St.F)(String(Bt.getParameter(Bt.VENDOR)), String(Bt.getParameter(Bt.RENDERER)))
```

#### 1320. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12932` → after: `L12891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12891) · [Before (L12932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12932)

```diff
-   54297: (ii, ui, Ui) => {
+   54154: (tt, rt, Bt) => {
```

#### 1321. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12934-L12935` → after: `L12893-L12894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12893-L12894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12893-L12894) · [Before (L12934-L12935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12934-L12935)

```diff
-       d: () => Pi,
-       e: () => li
+       e: () => nt,
+       i: () => Lt
```

#### 1322. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12937-L12940` → after: `L12896-L12899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12896-L12899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12896-L12899) · [Before (L12937-L12940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12937-L12940)

```diff
-     var ei = Ui(10024),
-       Ri = Ui(10003),
-       Wi = Ui(171),
-       mi = Ui(6528);
+     var kt = Bt(10017),
+       St = Bt(9997),
+       Nt = Bt(155),
+       gt = Bt(6363);
```

#### 1323. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16069` → after: `L16028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16028) · [Before (L16069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16069)

```diff
-           [`${ii}|meta|rot2`]: {
+           [`${tt}|meta|rot2`]: {
```

#### 1324. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16071` → after: `L16030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16030) · [Before (L16071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16071)

```diff
-               block: `${ii}|meta|rot2`,
+               block: `${tt}|meta|rot2`,
```

#### 1325. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16097` → after: `L16056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16056) · [Before (L16097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16097)

```diff
-           [`${ii}|meta|rot3`]: {
+           [`${tt}|meta|rot3`]: {
```

#### 1326. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16099` → after: `L16058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16058) · [Before (L16099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16099)

```diff
-               block: `${ii}|meta|rot3`,
+               block: `${tt}|meta|rot3`,
```

#### 1327. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16125` → after: `L16084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16084) · [Before (L16125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16125)

```diff
-           [`${ii}|meta|rot4`]: {
+           [`${tt}|meta|rot4`]: {
```

#### 1328. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16127` → after: `L16086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16086) · [Before (L16127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16127)

```diff
-               block: `${ii}|meta|rot4`,
+               block: `${tt}|meta|rot4`,
```

#### 1329. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16176-L16178` → after: `L16135-L16137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16135-L16137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16135-L16137) · [Before (L16176-L16178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16176-L16178)

```diff
-           const Ri = 1 === Ui ? "" : `|meta|rot${Ui}`;
-           ui[`${ei.d[0].block}${Ri}`] = {
-             positions: ei.d.map((ui => {
+           const St = 1 === Bt ? "" : `|meta|rot${Bt}`;
+           rt[`${kt.b[0].block}${St}`] = {
+             positions: kt.b.map((rt => {
```

#### 1330. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16185` → after: `L16144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16144) · [Before (L16185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16185)

```diff
-                 block: `${ei}${Ri}`,
+                 block: `${kt}${St}`,
```

#### 1331. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16197-L16198` → after: `L16156-L16157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16156-L16157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16156-L16157) · [Before (L16197-L16198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16197-L16198)

```diff
-           const Ui = (0, ei.qc)(ui),
-             Ri = ei.p[ui - 1],
+           const Bt = (0, kt.Vb)(rt),
+             St = kt.o[rt - 1],
```

#### 1332. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16205` → after: `L16164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16164) · [Before (L16205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16205)

```diff
-           for (const ii of ei.f)
+           for (const tt of kt.h)
```

#### 1333. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16211` → after: `L16170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16170) · [Before (L16211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16211)

```diff
-               } = ei.i[ii];
+               } = kt.k[tt];
```

#### 1334. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16213` → after: `L16172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16172) · [Before (L16213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16213)

```diff
-                 block: (0, ei.pc)(ii, ui),
+                 block: (0, kt.Sb)(tt, rt),
```

#### 1335. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16319` → after: `L16278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16278) · [Before (L16319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16319)

```diff
-         for (const ui in Ri.n) {
+         for (const rt in St.k) {
```

#### 1336. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16323` → after: `L16282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16282) · [Before (L16323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16323)

```diff
-           } = Ri.n[ui];
+           } = St.k[rt];
```

#### 1337. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16327` → after: `L16286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16286) · [Before (L16327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16327)

```diff
-                 const ei = (0, mi.j)(ui, Ri, Ui);
+                 const kt = (0, gt.o)(rt, St, Bt);
```

#### 1338. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16335` → after: `L16294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16294) · [Before (L16335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16335)

```diff
-                     block: (0, mi.j)(`_${ui} Top`, Ri, Ui),
+                     block: (0, gt.o)(`_${rt} Top`, St, Bt),
```

#### 1339. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16367` → after: `L16326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16326) · [Before (L16367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16367)

```diff
-         [`${ii} Banner`]: {
+         [`${tt} Banner`]: {
```

#### 1340. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16369` → after: `L16328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16328) · [Before (L16369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16369)

```diff
-             block: `${ii} Banner`,
+             block: `${tt} Banner`,
```

#### 1341. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16374` → after: `L16333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16333) · [Before (L16374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16374)

```diff
-             block: `_${ii} Banner Flag|meta|rot1|bot`,
+             block: `_${tt} Banner Flag|meta|rot1|bot`,
```

#### 1342. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16380` → after: `L16339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16339) · [Before (L16380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16380)

```diff
-         [`${ii} Banner|meta|rot2|bot`]: {
+         [`${tt} Banner|meta|rot2|bot`]: {
```

#### 1343. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16382` → after: `L16341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16341) · [Before (L16382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16382)

```diff
-             block: `${ii} Banner|meta|rot2|bot`,
+             block: `${tt} Banner|meta|rot2|bot`,
```

#### 1344. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16387` → after: `L16346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16346) · [Before (L16387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16387)

```diff
-             block: `_${ii} Banner Flag|meta|rot2|bot`,
+             block: `_${tt} Banner Flag|meta|rot2|bot`,
```

#### 1345. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16393` → after: `L16352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16352) · [Before (L16393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16393)

```diff
-         [`${ii} Banner|meta|rot3|bot`]: {
+         [`${tt} Banner|meta|rot3|bot`]: {
```

#### 1346. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16395` → after: `L16354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16354) · [Before (L16395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16395)

```diff
-             block: `${ii} Banner|meta|rot3|bot`,
+             block: `${tt} Banner|meta|rot3|bot`,
```

#### 1347. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16400` → after: `L16359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16359) · [Before (L16400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16400)

```diff
-             block: `_${ii} Banner Flag|meta|rot3|bot`,
+             block: `_${tt} Banner Flag|meta|rot3|bot`,
```

#### 1348. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16406` → after: `L16365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16365) · [Before (L16406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16406)

```diff
-         [`${ii} Banner|meta|rot4|bot`]: {
+         [`${tt} Banner|meta|rot4|bot`]: {
```

#### 1349. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16408` → after: `L16367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16367) · [Before (L16408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16408)

```diff
-             block: `${ii} Banner|meta|rot4|bot`,
+             block: `${tt} Banner|meta|rot4|bot`,
```

#### 1350. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16413` → after: `L16372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16372) · [Before (L16413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16413)

```diff
-             block: `_${ii} Banner Flag|meta|rot4|bot`,
+             block: `_${tt} Banner Flag|meta|rot4|bot`,
```

#### 1351. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16419` → after: `L16378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16378) · [Before (L16419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16419)

```diff
-         [`${ii} Banner|meta|rot1|side`]: {
+         [`${tt} Banner|meta|rot1|side`]: {
```

#### 1352. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16421` → after: `L16380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16380) · [Before (L16421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16421)

```diff
-             block: `${ii} Banner|meta|rot1|side`,
+             block: `${tt} Banner|meta|rot1|side`,
```

#### 1353. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16426` → after: `L16385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16385) · [Before (L16426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16426)

```diff
-             block: `_${ii} Banner Flag|meta|rot1|side`,
+             block: `_${tt} Banner Flag|meta|rot1|side`,
```

#### 1354. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16432` → after: `L16391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16391) · [Before (L16432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16432)

```diff
-         [`${ii} Banner|meta|rot2|side`]: {
+         [`${tt} Banner|meta|rot2|side`]: {
```

#### 1355. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16434` → after: `L16393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16393) · [Before (L16434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16434)

```diff
-             block: `${ii} Banner|meta|rot2|side`,
+             block: `${tt} Banner|meta|rot2|side`,
```

#### 1356. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16439` → after: `L16398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16398) · [Before (L16439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16439)

```diff
-             block: `_${ii} Banner Flag|meta|rot2|side`,
+             block: `_${tt} Banner Flag|meta|rot2|side`,
```

#### 1357. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16445` → after: `L16404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16404) · [Before (L16445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16445)

```diff
-         [`${ii} Banner|meta|rot3|side`]: {
+         [`${tt} Banner|meta|rot3|side`]: {
```

#### 1358. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16447` → after: `L16406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16406) · [Before (L16447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16447)

```diff
-             block: `${ii} Banner|meta|rot3|side`,
+             block: `${tt} Banner|meta|rot3|side`,
```

#### 1359. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16452` → after: `L16411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16411) · [Before (L16452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16452)

```diff
-             block: `_${ii} Banner Flag|meta|rot3|side`,
+             block: `_${tt} Banner Flag|meta|rot3|side`,
```

#### 1360. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16458` → after: `L16417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16417) · [Before (L16458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16458)

```diff
-         [`${ii} Banner|meta|rot4|side`]: {
+         [`${tt} Banner|meta|rot4|side`]: {
```

#### 1361. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16460` → after: `L16419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16419) · [Before (L16460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16460)

```diff
-             block: `${ii} Banner|meta|rot4|side`,
+             block: `${tt} Banner|meta|rot4|side`,
```

#### 1362. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16465` → after: `L16424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16424) · [Before (L16465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16465)

```diff
-             block: `_${ii} Banner Flag|meta|rot4|side`,
+             block: `_${tt} Banner Flag|meta|rot4|side`,
```

#### 1363. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16471` → after: `L16430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16430) · [Before (L16471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16471)

```diff
-         [`${ii} Banner|meta|rot1|top`]: {
+         [`${tt} Banner|meta|rot1|top`]: {
```

#### 1364. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16473` → after: `L16432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16432) · [Before (L16473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16473)

```diff
-             block: `${ii} Banner|meta|rot1|top`,
+             block: `${tt} Banner|meta|rot1|top`,
```

#### 1365. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16478` → after: `L16437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16437) · [Before (L16478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16478)

```diff
-             block: `_${ii} Banner Flag`,
+             block: `_${tt} Banner Flag`,
```

#### 1366. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16484` → after: `L16443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16443) · [Before (L16484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16484)

```diff
-         [`${ii} Banner|meta|rot2|top`]: {
+         [`${tt} Banner|meta|rot2|top`]: {
```

#### 1367. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16486` → after: `L16445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16445) · [Before (L16486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16486)

```diff
-             block: `${ii} Banner|meta|rot2|top`,
+             block: `${tt} Banner|meta|rot2|top`,
```

#### 1368. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16491` → after: `L16450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16450) · [Before (L16491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16491)

```diff
-             block: `_${ii} Banner Flag|meta|rot2|top`,
+             block: `_${tt} Banner Flag|meta|rot2|top`,
```

#### 1369. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16497` → after: `L16456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16456) · [Before (L16497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16497)

```diff
-         [`${ii} Banner|meta|rot3|top`]: {
+         [`${tt} Banner|meta|rot3|top`]: {
```

#### 1370. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16499` → after: `L16458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16458) · [Before (L16499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16499)

```diff
-             block: `${ii} Banner|meta|rot3|top`,
+             block: `${tt} Banner|meta|rot3|top`,
```

#### 1371. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16504` → after: `L16463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16463) · [Before (L16504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16504)

```diff
-             block: `_${ii} Banner Flag|meta|rot3|top`,
+             block: `_${tt} Banner Flag|meta|rot3|top`,
```

#### 1372. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16510` → after: `L16469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16469) · [Before (L16510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16510)

```diff
-         [`${ii} Banner|meta|rot4|top`]: {
+         [`${tt} Banner|meta|rot4|top`]: {
```

#### 1373. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16512` → after: `L16471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16471) · [Before (L16512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16512)

```diff
-             block: `${ii} Banner|meta|rot4|top`,
+             block: `${tt} Banner|meta|rot4|top`,
```

#### 1374. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16517` → after: `L16476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16476) · [Before (L16517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16517)

```diff
-             block: `_${ii} Banner Flag|meta|rot4|top`,
+             block: `_${tt} Banner Flag|meta|rot4|top`,
```

#### 1375. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16527` → after: `L16486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16486) · [Before (L16527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16527)

```diff
-       const ui = (0, Wi.Sb)(ii);
+       const rt = (0, Nt.Jb)(tt);
```

#### 1376. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16536` → after: `L16495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16495) · [Before (L16536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16536)

```diff
-             block: `_${ui} Top Left`,
+             block: `_${rt} Top Left`,
```

#### 1377. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16541` → after: `L16500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16500) · [Before (L16541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16541)

```diff
-             block: `_${ui} Top Right`,
+             block: `_${rt} Top Right`,
```

#### 1378. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16546` → after: `L16505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16505) · [Before (L16546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16546)

```diff
-             block: `_${ui} Bottom Right`,
+             block: `_${rt} Bottom Right`,
```

#### 1379. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16552` → after: `L16511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16511) · [Before (L16552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16552)

```diff
-         [`${ui}|meta|rot2`]: {
+         [`${rt}|meta|rot2`]: {
```

#### 1380. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16554` → after: `L16513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16513) · [Before (L16554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16554)

```diff
-             block: `${ui}|meta|rot2`,
+             block: `${rt}|meta|rot2`,
```

#### 1381. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16559` → after: `L16518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16518) · [Before (L16559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16559)

```diff
-             block: `_${ui} Top Left|meta|rot2`,
+             block: `_${rt} Top Left|meta|rot2`,
```

#### 1382. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16564` → after: `L16523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16523) · [Before (L16564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16564)

```diff
-             block: `_${ui} Top Right|meta|rot2`,
+             block: `_${rt} Top Right|meta|rot2`,
```

#### 1383. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16569` → after: `L16528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16528) · [Before (L16569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16569)

```diff
-             block: `_${ui} Bottom Right|meta|rot2`,
+             block: `_${rt} Bottom Right|meta|rot2`,
```

#### 1384. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16575` → after: `L16534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16534) · [Before (L16575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16575)

```diff
-         [`${ui}|meta|rot3`]: {
+         [`${rt}|meta|rot3`]: {
```

#### 1385. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16577` → after: `L16536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16536) · [Before (L16577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16577)

```diff
-             block: `${ui}|meta|rot3`,
+             block: `${rt}|meta|rot3`,
```

#### 1386. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16582` → after: `L16541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16541) · [Before (L16582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16582)

```diff
-             block: `_${ui} Top Left|meta|rot3`,
+             block: `_${rt} Top Left|meta|rot3`,
```

#### 1387. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16587` → after: `L16546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16546) · [Before (L16587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16587)

```diff
-             block: `_${ui} Top Right|meta|rot3`,
+             block: `_${rt} Top Right|meta|rot3`,
```

#### 1388. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16592` → after: `L16551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16551) · [Before (L16592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16592)

```diff
-             block: `_${ui} Bottom Right|meta|rot3`,
+             block: `_${rt} Bottom Right|meta|rot3`,
```

#### 1389. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16598` → after: `L16557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16557) · [Before (L16598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16598)

```diff
-         [`${ui}|meta|rot4`]: {
+         [`${rt}|meta|rot4`]: {
```

#### 1390. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16600` → after: `L16559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16559) · [Before (L16600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16600)

```diff
-             block: `${ui}|meta|rot4`,
+             block: `${rt}|meta|rot4`,
```

#### 1391. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16605` → after: `L16564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16564) · [Before (L16605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16605)

```diff
-             block: `_${ui} Top Left|meta|rot4`,
+             block: `_${rt} Top Left|meta|rot4`,
```

#### 1392. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16610` → after: `L16569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16569) · [Before (L16610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16610)

```diff
-             block: `_${ui} Top Right|meta|rot4`,
+             block: `_${rt} Top Right|meta|rot4`,
```

#### 1393. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16615` → after: `L16574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16574) · [Before (L16615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16615)

```diff
-             block: `_${ui} Bottom Right|meta|rot4`,
+             block: `_${rt} Bottom Right|meta|rot4`,
```

#### 1394. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16625-L16626` → after: `L16584-L16585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16584-L16585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16584-L16585) · [Before (L16625-L16626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16625-L16626)

```diff
-       const ui = `_${ii} Back`,
-         Ui = `_${ii} Dish`;
+       const rt = `_${tt} Back`,
+         Bt = `_${tt} Dish`;
```

#### 1395. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16646` → after: `L16605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16605) · [Before (L16646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16646)

```diff
-         [`${ii}|meta|rot2`]: {
+         [`${tt}|meta|rot2`]: {
```

#### 1396. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16648` → after: `L16607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16607) · [Before (L16648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16648)

```diff
-             block: `${ii}|meta|rot2`,
+             block: `${tt}|meta|rot2`,
```

#### 1397. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16653` → after: `L16612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16612) · [Before (L16653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16653)

```diff
-             block: `${ui}|meta|rot2`,
+             block: `${rt}|meta|rot2`,
```

#### 1398. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16658` → after: `L16617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16617) · [Before (L16658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16658)

```diff
-             block: `${Ui}|meta|rot2`,
+             block: `${Bt}|meta|rot2`,
```

#### 1399. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16664` → after: `L16623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16623) · [Before (L16664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16664)

```diff
-         [`${ii}|meta|rot3`]: {
+         [`${tt}|meta|rot3`]: {
```

#### 1400. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16666` → after: `L16625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16625) · [Before (L16666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16666)

```diff
-             block: `${ii}|meta|rot3`,
+             block: `${tt}|meta|rot3`,
```

#### 1401. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16671` → after: `L16630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16630) · [Before (L16671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16671)

```diff
-             block: `${ui}|meta|rot3`,
+             block: `${rt}|meta|rot3`,
```

#### 1402. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16676` → after: `L16635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16635) · [Before (L16676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16676)

```diff
-             block: `${Ui}|meta|rot3`,
+             block: `${Bt}|meta|rot3`,
```

#### 1403. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16682` → after: `L16641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16641) · [Before (L16682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16682)

```diff
-         [`${ii}|meta|rot4`]: {
+         [`${tt}|meta|rot4`]: {
```

#### 1404. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16684` → after: `L16643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16643) · [Before (L16684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16684)

```diff
-             block: `${ii}|meta|rot4`,
+             block: `${tt}|meta|rot4`,
```

#### 1405. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16689` → after: `L16648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16648) · [Before (L16689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16689)

```diff
-             block: `${ui}|meta|rot4`,
+             block: `${rt}|meta|rot4`,
```

#### 1406. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16694` → after: `L16653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16653) · [Before (L16694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16694)

```diff
-             block: `${Ui}|meta|rot4`,
+             block: `${Bt}|meta|rot4`,
```

#### 1407. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16704` → after: `L16663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16663) · [Before (L16704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16704)

```diff
-       const ui = `Small ${ii} Pod`;
+       const rt = `Small ${tt} Pod`;
```

#### 1408. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16713` → after: `L16672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16672) · [Before (L16713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16713)

```diff
-             block: `_Small ${ii} Pod Mid`,
+             block: `_Small ${tt} Pod Mid`,
```

#### 1409. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16718` → after: `L16677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16677) · [Before (L16718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16718)

```diff
-             block: `_Small ${ii} Pod Top`,
+             block: `_Small ${tt} Pod Top`,
```

#### 1410. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16728-L16729` → after: `L16687-L16688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16687-L16688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16687-L16688) · [Before (L16728-L16729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16728-L16729)

```diff
-         if (ii.id = Ri.n[ii.block].id, Di === ii.block && (0 !== ii.x || 0 !== ii.y || 0 !== ii.z)) throw new Error(`Multiblock "${Di}" has main block "${ii.block}" at non-origin position (${ii.x}, ${ii.y}, ${ii.z}) - if you need to do something like this, you'll need to rethink  … [truncated]
-       li[Ri.n[Di].id] = li[Di]
+         if (tt.id = St.k[tt.block].id, Ut === tt.block && (0 !== tt.x || 0 !== tt.y || 0 !== tt.z)) throw new Error(`Multiblock "${Ut}" has main block "${tt.block}" at non-origin position (${tt.x}, ${tt.y}, ${tt.z}) - if you need to do something like this, you'll need to rethink  … [truncated]
+       Lt[St.k[Ut].id] = Lt[Ut]
```

#### 1411. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16746` → after: `L16705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16705) · [Before (L16746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16746)

```diff
-         Pi[ii] = Wi, Pi[Ri.n[ii].id] = Wi
+         nt[tt] = Nt, nt[St.k[tt].id] = Nt
```

#### 1412. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16749` → after: `L16708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16708) · [Before (L16749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16749)

```diff
-   44001: (ii, ui, Ui) => {
+   44066: (tt, rt, Bt) => {
```

#### 1413. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16760` → after: `L16719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16719) · [Before (L16760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16760)

```diff
-   38881: (ii, ui, Ui) => {
+   38941: (tt, rt, Bt) => {
```

#### 1414. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16763-L16766` → after: `L16722-L16725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16722-L16725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16722-L16725) · [Before (L16763-L16766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16763-L16766)

```diff
-       c: () => li,
-       d: () => mi,
-       e: () => Ri,
-       i: () => ei
+       f: () => Lt,
+       h: () => gt,
+       k: () => St,
+       l: () => kt
```

#### 1415. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16860` → after: `L16819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16819) · [Before (L16860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16860)

```diff
-   45332: (ii, ui, Ui) => {
+   45343: (tt, rt, Bt) => {
```

#### 1416. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16865-L16866` → after: `L16824-L16825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16824-L16825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16824-L16825) · [Before (L16865-L16866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16865-L16866)

```diff
-       j: () => mi,
-       l: () => Ii
+       l: () => gt,
+       m: () => Dt
```

#### 1417. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16877-L16879` → after: `L16836-L16838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16836-L16838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16836-L16838) · [Before (L16877-L16879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16877-L16879)

```diff
-       return 0 === ii.length || ii.length > ei || Ui.length > Ri ? (console.error(`Not sending game message ${JSON.stringify(ii.slice(0,ei))}: its type must be 1-${ei} characters and its data's JSON at most ${Ri} (${Ui.length})`), null) : {
-         mI: ii,
-         lI: Ui
+       return 0 === tt.length || tt.length > kt || Bt.length > St ? (console.error(`Not sending game message ${JSON.stringify(tt.slice(0,kt))}: its type must be 1-${kt} characters and its data's JSON at most ${St} (${Bt.length})`), null) : {
+         YD: tt,
+         DD: Bt
```

#### 1418. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16883` → after: `L16842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16842) · [Before (L16883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16883)

```diff
-   43987: (ii, ui, Ui) => {
+   44054: (tt, rt, Bt) => {
```

#### 1419. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16885-L16886` → after: `L16844-L16845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16844-L16845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16844-L16845) · [Before (L16885-L16886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16885-L16886)

```diff
-       c: () => Wi,
-       f: () => li
+       b: () => Nt,
+       c: () => Lt
```

#### 1420. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16888-L16890` → after: `L16847-L16849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16847-L16849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16847-L16849) · [Before (L16888-L16890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16888-L16890)

```diff
-     var ei = Ui(171),
-       Ri = Ui(10086);
-     const Wi = new Set(Ri.f),
+     var kt = Bt(155),
+       St = Bt(10072);
+     const Nt = new Set(St.m),
```

#### 1421. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16897` → after: `L16856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16856) · [Before (L16897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16897)

```diff
-       return void 0 === Ri && (Ri = `${ii}${(0,ei.p)(ui)}`, Ui.set(ii, Ri)), Ri
+       return void 0 === St && (St = `${tt}${(0,kt.o)(rt)}`, Bt.set(tt, St)), St
```

#### 1422. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16900` → after: `L16859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16859) · [Before (L16900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16900)

```diff
-   54304: (ii, ui, Ui) => {
+   54158: (tt, rt, Bt) => {
```

#### 1423. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16902` → after: `L16861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16861) · [Before (L16902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16902)

```diff
-       e: () => ei
+       d: () => kt
```

#### 1424. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16905` → after: `L16864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16864) · [Before (L16905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16905)

```diff
-       uv: 1,
+       gd: 1,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (4rici8.5a649d89 → bh5xp.f7492d1c)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e)

#### 1. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L4)

```diff
-   43952: (ii, ui, Ui) => {
+   44007: (tt, rt, Bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L14)

```diff
-       if (ui.at !== ii.length) throw new Error(`msgpack: ${ii.length-ui.at} bytes after the value`);
+       if (rt.at !== tt.length) throw new Error(`msgpack: ${tt.length-rt.at} bytes after the value`);
```

#### 3. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L92) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L92)

```diff
-             throw new Error(`msgpack: unknown byte 0x${ii.toString(16)} at ${this.at-1}`)
+             throw new Error(`msgpack: unknown byte 0x${tt.toString(16)} at ${this.at-1}`)
```

#### 4. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L97)

```diff
-         if (ui + ii > this.bytes.length) throw new Error(`msgpack: ${ii} bytes past the end at ${ui}`);
+         if (rt + tt > this.bytes.length) throw new Error(`msgpack: ${tt} bytes past the end at ${rt}`);
```

#### 5. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L169)

```diff
-           throw new Error(`msgpack: ext type ${ui} of ${ii} bytes`)
+           throw new Error(`msgpack: ext type ${rt} of ${tt} bytes`)
```

#### 6. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L210` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L210) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L210)

```diff
-               if (Object.getPrototypeOf(ii) !== Object.prototype && null !== Object.getPrototypeOf(ii)) throw new Error(`msgpack: can't encode a ${null!==(Ui=null===(ei=ii.constructor)||void 0===ei?void 0:ei.name)&&void 0!==Ui?Ui:"object"}`);
+               if (Object.getPrototypeOf(tt) !== Object.prototype && null !== Object.getPrototypeOf(tt)) throw new Error(`msgpack: can't encode a ${null!==(Bt=null===(kt=tt.constructor)||void 0===kt?void 0:kt.name)&&void 0!==Bt?Bt:"object"}`);
```

#### 7. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L255` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L255) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L255)

```diff
-   55508: (ii, ui, Ui) => {
+   55376: (tt, rt, Bt) => {
```

#### 8. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L261-L262` → after: `L261-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L261-L262) · [Before (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L261-L262)

```diff
-     var ei = Ui(433),
-       Ri = Ui(1495),
+     var kt = Bt(459),
+       St = Bt(1487),
```

#### 9. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L264-L268` → after: `L264-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L264-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L264-L268) · [Before (L264-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L264-L268)

```diff
-       mi = Ui(43952),
-       li = Ui(8120),
-       Gi = Ui(41921),
-       Ii = Ui(44137);
-     const vi = Uint8Array.of(13, ...(0, mi.d)(ei.e));
+       gt = Bt(44007),
+       Lt = Bt(8087),
+       Yt = Bt(41982),
+       Dt = Bt(44203);
+     const dt = Uint8Array.of(13, ...(0, gt.d)(kt.f));
```

#### 10. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L290)

```diff
-       } = Ui, li = () => (0, Ii.j)(ui.endpoint, ui.roomName, ui.joinOptions, Ui), {
+       } = Bt, Lt = () => (0, Dt.h)(rt.endpoint, rt.roomName, rt.joinOptions, Bt), {
```

#### 11. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L292-L293` → after: `L292-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L292-L293) · [Before (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L292-L293)

```diff
-       } = Ui, vi = Gi ? null !== (ei = await Gi.take(mi)) && void 0 !== ei ? ei : await Gi.reserveInstead(li, mi) : await li();
-       return (0, Ri.n)(mi), null === (Wi = ii.seatTaken) || void 0 === Wi || Wi.call(ii, vi), Qi(ii, ui.endpoint, vi, Ui, !1)
+       } = Bt, dt = Yt ? null !== (kt = await Yt.take(gt)) && void 0 !== kt ? kt : await Yt.reserveInstead(Lt, gt) : await Lt();
+       return (0, St.s)(gt), null === (Nt = tt.seatTaken) || void 0 === Nt || Nt.call(tt, dt), Wt(tt, rt.endpoint, dt, Bt, !1)
```

#### 12. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L297-L298` → after: `L297-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L297-L298) · [Before (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L297-L298)

```diff
-       const mi = await (0, Ii.f)(ui, Ui, ei, Wi);
-       return (0, Ri.n)(Wi.signal), Qi(ii, ui, mi, Wi, !0)
+       const gt = await (0, Dt.e)(rt, Bt, kt, Nt);
+       return (0, St.s)(Nt.signal), Wt(tt, rt, gt, Nt, !0)
```

#### 13. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L302)

```diff
-       const ei = (0, Ii.l)(ii, ui);
+       const kt = (0, Dt.k)(tt, rt);
```

#### 14. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L309) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L309)

```diff
-       return (null !== (ei = ii.setTimer) && void 0 !== ei ? ei : (ii, ui) => {
+       return (null !== (kt = tt.setTimer) && void 0 !== kt ? kt : (tt, rt) => {
```

#### 15. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L329` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L329) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L329)

```diff
-         di = !0, null === (ui = Qi) || void 0 === ui || ui.reject(new Gi.d("the room socket closed before the resume", "closed", ii.code))
+         Zt = !0, null === (rt = Wt) || void 0 === rt || rt.reject(new Yt.b("the room socket closed before the resume", "closed", tt.code))
```

#### 16. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L334-L336` → after: `L334-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L334-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L334-L336) · [Before (L334-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L334-L336)

```diff
-           if (ii === (mi ? li.W.Resumed : li.W.Activated)) Yi = !0, null === (Ui = Qi) || void 0 === Ui || Ui.resolve();
-           else if (!mi || ii !== li.W.ResumeRefused && ii !== li.W.Activated)
-             if (ii === li.W.Error) {
+           if (tt === (gt ? Lt.O.Resumed : Lt.O.Activated)) Kt = !0, null === (Bt = Wt) || void 0 === Bt || Bt.resolve();
+           else if (!gt || tt !== Lt.O.ResumeRefused && tt !== Lt.O.Activated)
+             if (tt === Lt.O.Error) {
```

#### 17. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L338` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L338) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L338)

```diff
-               null === (ei = Qi) || void 0 === ei || ei.reject(new Gi.d(`the room refused the join (code ${ui})`, "roomError", ui))
+               null === (kt = Wt) || void 0 === kt || kt.reject(new Yt.b(`the room refused the join (code ${rt})`, "roomError", rt))
```

#### 18. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L341) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L341)

```diff
-               null === (Ri = Qi) || void 0 === Ri || Ri.reject(new Gi.d("the room socket closed before the join", "closed", ui, null, Pi))
+               null === (St = Wt) || void 0 === St || St.reject(new Yt.b("the room socket closed before the join", "closed", rt, null, nt))
```

#### 19. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L345` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L345) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L345)

```diff
-             null === (Wi = Qi) || void 0 === Wi || Wi.reject(new Gi.r("the core refused the resume: it held no game"))
+             null === (Nt = Wt) || void 0 === Nt || Nt.reject(new Yt.o("the core refused the resume: it held no game"))
```

#### 20. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L352) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L352)

```diff
-       if (null === Ti) throw ti(), new Gi.d("the core could not take the room socket", "attach");
+       if (null === ht) throw wt(), new Yt.b("the core could not take the room socket", "attach");
```

#### 21. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L357` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L357) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L357)

```diff
-         null === (ui = ii.flushNet) || void 0 === ui || ui.call(ii), null === (Ui = Qi) || void 0 === Ui || Ui.reject(new Wi.g(Pi ? "socket" : "socket_unopened"))
+         null === (rt = tt.flushNet) || void 0 === rt || rt.call(tt), null === (Bt = Wt) || void 0 === Bt || Bt.reject(new Nt.f(nt ? "socket" : "socket_unopened"))
```

#### 22. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L367-L368` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L367-L368) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L367-L368)

```diff
-         if (ri = !0, ti(), mi && (Si.removeEventListener("close", si), !Yi && !(null !== Ii && void 0 !== Ii && Ii.aborted && (0, Ri.f)(Ii) instanceof Gi.t))) return void(di || ii.closeSocket(Ti));
-         Yi && ii.leaveRoom(Ti) || ii.sendRaw(Ti, Gi.m) ? Xi(ei, (() => {
+         if (Pt = !0, wt(), gt && (xt.removeEventListener("close", Xt), !Kt && !(null !== Dt && void 0 !== Dt && Dt.aborted && (0, St.g)(Dt) instanceof Yt.p))) return void(Zt || tt.closeSocket(ht));
+         Kt && tt.leaveRoom(ht) || tt.sendRaw(ht, Yt.k) ? it(kt, (() => {
```

#### 23. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L370` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L370) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L370)

```diff
-         }), Gi.f) : ii.closeSocket(Ti)
+         }), Yt.e) : tt.closeSocket(ht)
```

#### 24. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L377) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L377)

```diff
-             Ui((0, Ri.f)(Ii))
+             Bt((0, St.g)(Dt))
```

#### 25. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L410` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L410) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L410)

```diff
-         const Ri = Zi(ii, await (0, Ii.f)(ii, ui, Ui, ei), ei);
+         const St = Mt(tt, await (0, Dt.e)(tt, rt, Bt, kt), kt);
```

#### 26. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L414` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L414) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L414)

```diff
-           }), Gi.f);
+           }), Yt.e);
```

#### 27. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L416` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L416) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L416)

```diff
-             Ri.send(Gi.m)
+             St.send(Yt.k)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (4rici8.5a649d89 → bh5xp.f7492d1c)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933)

#### 1. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L4)

```diff
-   39037: (ii, ui, Ui) => {
+   39098: (tt, rt, Bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L9)

```diff
-       if (!ui.ok) throw new Error(`Fetching ${ii} failed: HTTP ${ui.status}`);
+       if (!rt.ok) throw new Error(`Fetching ${tt} failed: HTTP ${rt.status}`);
```

#### 3. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L17)

```diff
-   44004: (ii, ui, Ui) => {
+   44073: (tt, rt, Bt) => {
```
