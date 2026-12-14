# Changed — Bundle Modifications Report (Part 131 / 144)

- **Updated at**: `2026-12-15T07:40 JST`
- **Part**: `131 / 144` (**415** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 130](part-130.md) · [Part 132 →](part-132.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (wzxp2c.0107583b → v5qzeo.0542a4bb · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1111 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 425. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4626-L4627` → after: `L4585-L4586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4585-L4586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4585-L4586) · [Before (L4626-L4627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4626-L4627)

```diff
-         if (pp === Cp.Zc)(0, pT.b)();
-         else if (pp !== Cp._c) {
+         if (YY === FY.pd)(0, Sl.e)();
+         else if (YY !== FY.td) {
```

#### 426. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4630-L4631` → after: `L4589-L4590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4589-L4590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4589-L4590) · [Before (L4630-L4631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4630-L4631)

```diff
-             return (0, pT.b)(), (0, Cp.jg)(pp, op, gp)
-           }(op, 0, pp) || this.deps.onError(new Error(`Sync op ${pp}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
+             return (0, Sl.e)(), (0, FY.xg)(YY, QY, bY)
+           }(QY, 0, YY) || this.deps.onError(new Error(`Sync op ${YY}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
```

#### 427. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4633` → after: `L4592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4592) · [Before (L4633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4633)

```diff
-         return this.stopped || this.refresh(), pp !== Cp._c
+         return this.stopped || this.refresh(), YY !== FY.td
```

#### 428. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4640` → after: `L4599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4599) · [Before (L4640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4640)

```diff
-       MT = 1.2 * Mg.e.Pb,
+       hH = 1.2 * hb.f.nf,
```

#### 429. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4648` → after: `L4607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4607) · [Before (L4648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4648)

```diff
-       return op || (WT.size >= 64 && WT.clear(), op = nT.encode(`{"emitRate":${pp}}`), WT.set(pp, op)), op
+       return QY || (zH.size >= 64 && zH.clear(), QY = wH.encode(`{"emitRate":${YY}}`), zH.set(YY, QY)), QY
```

#### 430. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4652` → after: `L4611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4611) · [Before (L4652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4652)

```diff
-       return Number.isFinite(pp) && pp > 0 ? pp : 0
+       return Number.isFinite(YY) && YY > 0 ? YY : 0
```

#### 431. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4668` → after: `L4627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4627) · [Before (L4668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4668)

```diff
-       return pp.length > Cp.sd.MaxOpts ? (gp(new Error(`${op}'s particle opts are over ${Cp.sd.MaxOpts} bytes of JSON`)), null) : pp
+       return YY.length > FY.Nd.MaxOpts ? (bY(new Error(`${QY}'s particle opts are over ${FY.Nd.MaxOpts} bytes of JSON`)), null) : YY
```

#### 432. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4693-L4694` → after: `L4652-L4653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4652-L4653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4652-L4653) · [Before (L4693-L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4693-L4694)

```diff
-           Tp = null !== (gp = op.half) && void 0 !== gp ? gp : LT;
-         if (!Zp || this.live >= Cp.sd.MaxLiveKeys || this.nextKey > Cp.sd.MaxKey || !wT(op.pos, Tp)) return uT;
+           HY = null !== (bY = QY.half) && void 0 !== bY ? bY : jH;
+         if (!lY || this.live >= FY.Nd.MaxLiveKeys || this.nextKey > FY.Nd.MaxKey || !OH(QY.pos, HY)) return EH;
```

#### 433. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4708-L4710` → after: `L4667-L4669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4667-L4669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4667-L4669) · [Before (L4708-L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4708-L4710)

```diff
-               gravity: null !== (op = pp.gravity) && void 0 !== op ? op : LT,
-               dir1: null !== (gp = pp.dir1) && void 0 !== gp ? gp : JT,
-               dir2: null !== (Zp = pp.dir2) && void 0 !== Zp ? Zp : JT,
+               gravity: null !== (QY = YY.gravity) && void 0 !== QY ? QY : jH,
+               dir1: null !== (bY = YY.dir1) && void 0 !== bY ? bY : rH,
+               dir2: null !== (lY = YY.dir2) && void 0 !== lY ? lY : rH,
```

#### 434. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4716-L4717` → after: `L4675-L4676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4675-L4676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4675-L4676) · [Before (L4716-L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4716-L4717)

```diff
-           Dp = pp.isLocal ? Cp.sd.Local : 0;
-         return Op && (0, Cp.df)(Zp, 0, zp, 0, Cp.sd.PresetNone, Dp, XT, mT, Op) ? (this.nextKey++, this.live++, this.started = !0, new xT(this, this.session, zp, pp, Tp)) : uT
+           BY = YY.isLocal ? FY.Nd.Local : 0;
+         return qY && (0, FY.yf)(lY, 0, vY, 0, FY.Nd.PresetNone, BY, dH, gH, qY) ? (this.nextKey++, this.live++, this.started = !0, new NH(this, this.session, vY, YY, HY)) : EH
```

#### 435. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4729` → after: `L4688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4688) · [Before (L4729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4729)

```diff
-         Tp && (0, Cp.$e)(op, 0, 0, Cp.sd.PresetNone, Cp.sd.HasBox, 0, XT, mT, Tp)
+         HY && (0, FY.tf)(QY, 0, 0, FY.Nd.PresetNone, FY.Nd.HasBox, 0, dH, gH, HY)
```

#### 436. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4733-L4734` → after: `L4692-L4693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4692-L4693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4692-L4693) · [Before (L4733-L4734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4733-L4734)

```diff
-           Tp = Math.min(Math.floor(gp), Cp.sd.MaxBurst);
-         if (!Zp || !Object.hasOwn(Cp.$b, pp) || !(Tp > 0)) return;
+           HY = Math.min(Math.floor(bY), FY.Nd.MaxBurst);
+         if (!lY || !Object.hasOwn(FY.fc, YY) || !(HY > 0)) return;
```

#### 437. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4737` → after: `L4696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4696) · [Before (L4737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4737)

```diff
-         Number.isFinite(XT[0] + XT[1] + XT[2]) && (0, Cp.$e)(Zp, 0, 0, Cp.$b[pp], Cp.sd.HasBox, Tp, XT, mT, kT)
+         Number.isFinite(dH[0] + dH[1] + dH[2]) && (0, FY.tf)(lY, 0, 0, FY.fc[YY], FY.Nd.HasBox, HY, dH, gH, cH)
```

#### 438. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4742` → after: `L4701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4701) · [Before (L4742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4742)

```diff
-         return this.started = !1, this.nextKey = 1, this.live = 0, !pp || (0, Cp.ef)(pp, 0)
+         return this.started = !1, this.nextKey = 1, this.live = 0, !YY || (0, FY.zf)(YY, 0)
```

#### 439. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4752` → after: `L4711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4711) · [Before (L4752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4752)

```diff
-         gp && (0, Cp.ff)(gp, 0, op) && this.live--
+         bY && (0, FY.Df)(bY, 0, QY) && this.live--
```

#### 440. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4769` → after: `L4728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4728) · [Before (L4769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4769)

```diff
-           wT(pp, this.half) && (0, Cp.gf)(gp, 0, this.key, Cp.sd.HasBox, XT, mT, kT)
+           OH(YY, this.half) && (0, FY.Gf)(bY, 0, this.key, FY.Nd.HasBox, dH, gH, cH)
```

#### 441. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4775` → after: `L4734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4734) · [Before (L4775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4775)

```diff
-         op && gp !== this.rate && (0, Cp.gf)(op, 0, this.key, 0, LT, LT, cT(gp)) && (this.rate = gp, this.emitted ||= gp > 0)
+         QY && bY !== this.rate && (0, FY.Gf)(QY, 0, this.key, 0, jH, jH, iH(bY)) && (this.rate = bY, this.emitted ||= bY > 0)
```

#### 442. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4779-L4780` → after: `L4738-L4739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4738-L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4738-L4739) · [Before (L4779-L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4779-L4780)

```diff
-           gp = Math.min(Math.floor(pp), Cp.sd.MaxBurst);
-         op && gp > 0 && (0, Cp.$e)(op, 0, this.key, Cp.sd.PresetNone, 0, gp, LT, LT, kT) && (this.emitted = !0)
+           bY = Math.min(Math.floor(YY), FY.Nd.MaxBurst);
+         QY && bY > 0 && (0, FY.tf)(QY, 0, this.key, FY.Nd.PresetNone, 0, bY, jH, jH, cH) && (this.emitted = !0)
```

#### 443. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4784` → after: `L4743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4743) · [Before (L4784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4784)

```diff
-           Tp = Math.min(Math.floor(gp), Cp.sd.MaxPoints, Math.floor(op.length / 4));
+           HY = Math.min(Math.floor(bY), FY.Nd.MaxPoints, Math.floor(QY.length / 4));
```

#### 444. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4786-L4787` → after: `L4745-L4746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4745-L4746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4745-L4746) · [Before (L4786-L4787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4786-L4787)

```diff
-         const zp = new Uint8Array(op.buffer, op.byteOffset, Tp * Cp.sd.PointBytes);
-         (0, Cp.af)(Zp, 0, this.key, Tp, pp, zp) && (this.emitted = !0)
+         const vY = new Uint8Array(QY.buffer, QY.byteOffset, HY * FY.Nd.PointBytes);
+         (0, FY.xf)(lY, 0, this.key, HY, YY, vY) && (this.emitted = !0)
```

#### 445. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4796` → after: `L4755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4755) · [Before (L4796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4796)

```diff
-         (0, Cp.gf)(gp, 0, this.key, 0, LT, LT, Zp)
+         (0, FY.Gf)(bY, 0, this.key, 0, jH, jH, lY)
```

#### 446. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4800` → after: `L4759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4759) · [Before (L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4800)

```diff
-         this.stopped = !0, pp && (this.emitted ? (this.rate > 0 && (0, Cp.gf)(pp, 0, this.key, 0, LT, LT, cT(0)), setTimeout((() => {
+         this.stopped = !0, YY && (this.emitted ? (this.rate > 0 && (0, FY.Gf)(YY, 0, this.key, 0, jH, jH, iH(0)), setTimeout((() => {
```

#### 447. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4814` → after: `L4773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4773) · [Before (L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4814)

```diff
-     const QT = EZ.v,
+     const IH = sl.s,
```

#### 448. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4825` → after: `L4784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4784) · [Before (L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4825)

```diff
-         if (pp !== Cp.Sc && !Sp(Zp[zp])) {
+         if (YY !== FY.gd && !LY(lY[vY])) {
```

#### 449. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4840` → after: `L4799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4799) · [Before (L4840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4840)

```diff
-       return pp.length >= op ? pp : new Int32Array(Math.max(op, 2 * pp.length))
+       return YY.length >= QY ? YY : new Int32Array(Math.max(QY, 2 * YY.length))
```

#### 450. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4852-L4854` → after: `L4811-L4813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4811-L4813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4811-L4813) · [Before (L4852-L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4852-L4854)

```diff
-         for (let pp = 0; pp + Cp.Mb.BYTES <= Dp;) {
-           const op = Cp.Mb.len(ap, pp);
-           Zp(Cp.Mb.serverId(ap, pp), fT(ap, pp, op)), pp += Cp.Mb.BYTES + (0, jp.Fe)(op)
+         for (let YY = 0; YY + FY.Vb.BYTES <= BY;) {
+           const QY = FY.Vb.len(VY, YY);
+           lY(FY.Vb.serverId(VY, YY), XH(VY, YY, QY)), YY += FY.Vb.BYTES + (0, CY.Be)(QY)
```

#### 451. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4862` → after: `L4821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4821) · [Before (L4862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4862)

```diff
-       const Op = Cp.Mb.kind(pp, op),
+       const qY = FY.Vb.kind(YY, QY),
```

#### 452. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4865-L4869` → after: `L4824-L4828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4824-L4828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4824-L4828) · [Before (L4865-L4869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4865-L4869)

```diff
-       const ap = Cp.Mb.variation(pp, op),
-         Bp = Cp.Mb.pose(pp, op),
-         Ip = Cp.Mb.meta(pp, op),
-         lp = Cp.Mb.mesh(pp, op),
-         bp = 0 !== (Cp.Mb.flags(pp, op) & Cp.Lb.HasOpts),
+       const VY = FY.Vb.variation(YY, QY),
+         yY = FY.Vb.pose(YY, QY),
+         pY = FY.Vb.meta(YY, QY),
+         ZY = FY.Vb.mesh(YY, QY),
+         fY = 0 !== (FY.Vb.flags(YY, QY) & FY.Sb.HasOpts),
```

#### 453. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4873-L4877` → after: `L4832-L4836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4832-L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4832-L4836) · [Before (L4873-L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4873-L4877)

```diff
-         variation: ap === Cp.Xc ? void 0 : null !== (Zp = null !== (Tp = null === jp || void 0 === jp ? void 0 : jp[ap]) && void 0 !== Tp ? Tp : null === jp || void 0 === jp ? void 0 : jp[0]) && void 0 !== Zp ? Zp : "default",
-         pose: Bp === Cp.kc ? void 0 : null !== (zp = Cp.Ab[Bp]) && void 0 !== zp ? zp : Cp.Ab[0],
-         metaInfo: Ip === Cp.kc ? void 0 : Cp.Jc[Ip],
-         meshKind: lp === Cp.kc ? void 0 : Cp.Ic[lp],
-         meshOpts: bp ? ET.decode(new Uint8Array(pp.buffer, pp.byteOffset + op + Cp.Mb.BYTES, gp)) : void 0
+         variation: VY === FY.od ? void 0 : null !== (lY = null !== (HY = null === CY || void 0 === CY ? void 0 : CY[VY]) && void 0 !== HY ? HY : null === CY || void 0 === CY ? void 0 : CY[0]) && void 0 !== lY ? lY : "default",
+         pose: yY === FY.pc ? void 0 : null !== (vY = FY.Gb[yY]) && void 0 !== vY ? vY : FY.Gb[0],
+         metaInfo: pY === FY.pc ? void 0 : FY.Xc[pY],
+         meshKind: ZY === FY.pc ? void 0 : FY.Tc[ZY],
+         meshOpts: fY ? sH.decode(new Uint8Array(YY.buffer, YY.byteOffset + QY + FY.Vb.BYTES, bY)) : void 0
```

#### 454. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4890` → after: `L4849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4849) · [Before (L4890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4890)

```diff
-         this.wanted = op ? this.wanted | pp : this.wanted & ~pp;
+         this.wanted = QY ? this.wanted | YY : this.wanted & ~YY;
```

#### 455. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4894` → after: `L4853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4853) · [Before (L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4894)

```diff
-         null !== Zp ? (0, Cp.ng)(Zp, 0, gp ? 1 : 0) ? (this.held = gp, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
+         null !== lY ? (0, FY.Dg)(lY, 0, bY ? 1 : 0) ? (this.held = bY, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
```

#### 456. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4903` → after: `L4862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4862) · [Before (L4903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4903)

```diff
-         return this.complete || this.fill(), null !== (op = this.entries.get("string" === typeof pp ? pp : String(pp))) && void 0 !== op ? op : null
+         return this.complete || this.fill(), null !== (QY = this.entries.get("string" === typeof YY ? YY : String(YY))) && void 0 !== QY ? QY : null
```

#### 457. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4962` → after: `L4921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4921) · [Before (L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4962)

```diff
-     var gz = gp(7419);
+     var kH = bY(7463);
```

#### 458. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4965-L4966` → after: `L4924-L4925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4924-L4925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4924-L4925) · [Before (L4965-L4966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4965-L4966)

```diff
-       if ("message" !== pp.type || pp.dD !== gz.yc.NewClientOptions || pp.payloadKind !== jp.Cc.Msgpack) return null;
-       const op = (0, Rg.e)(pp.payload);
+       if ("message" !== YY.type || YY.vB !== kH.gc.NewClientOptions || YY.payloadKind !== CY.mc.Msgpack) return null;
+       const QY = (0, Gb.b)(YY.payload);
```

#### 459. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4970-L4971` → after: `L4929-L4930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4929-L4930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4929-L4930) · [Before (L4970-L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4970-L4971)

```diff
-     var Tz = gp(812),
-       zz = gp(41537);
+     var Qv = bY(769),
+       bv = bY(41744);
```

#### 460. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4976-L4978` → after: `L4935-L4937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4935-L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4935-L4937) · [Before (L4976-L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4976-L4978)

```diff
-         case Cp.Rd.ToggleMenu: {
-           const pp = Cp.I[op];
-           Zp.b.toggleDialog("inventory", null !== pp && void 0 !== pp ? pp : null);
+         case FY.ne.ToggleMenu: {
+           const YY = FY.M[QY];
+           lY.c.toggleDialog("inventory", null !== YY && void 0 !== YY ? YY : null);
```

#### 461. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4981-L4982` → after: `L4940-L4941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4940-L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4940-L4941) · [Before (L4981-L4982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4981-L4982)

```diff
-         case Cp.Rd.EditBoard:
-           Dp.e.Zl("EditBoard", {
+         case FY.ne.EditBoard:
+           BY.n.Rp("EditBoard", {
```

#### 462. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4986-L4988` → after: `L4945-L4947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4945-L4947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4945-L4947) · [Before (L4986-L4988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4986-L4988)

```diff
-         case Cp.Rd.EditCodeBlock:
-         case Cp.Rd.ViewCodeBlock:
-           Dp.e.Zl("EditCodeBlock", {
+         case FY.ne.EditCodeBlock:
+         case FY.ne.ViewCodeBlock:
+           BY.n.Rp("EditCodeBlock", {
```

#### 463. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4990` → after: `L4949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4949) · [Before (L4990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4990)

```diff
-             canChangePos: pp === Cp.Rd.EditCodeBlock,
+             canChangePos: YY === FY.ne.EditCodeBlock,
```

#### 464. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4994-L4995` → after: `L4953-L4954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4953-L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4953-L4954) · [Before (L4994-L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4994-L4995)

```diff
-         case Cp.Rd.EditCustomLobbyBlock:
-           Dp.e.Zl("EditCustomLobbyBlock", {
+         case FY.ne.EditCustomLobbyBlock:
+           BY.n.Rp("EditCustomLobbyBlock", {
```

#### 465. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4999-L5000` → after: `L4958-L4959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4958-L4959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4958-L4959) · [Before (L4999-L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4999-L5000)

```diff
-         case Cp.Rd.OpenIronChest:
-           Dp.e.Zl("OpenIronChest", {
+         case FY.ne.OpenIronChest:
+           BY.n.Rp("OpenIronChest", {
```

#### 466. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5004-L5005` → after: `L4963-L4964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4963-L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4963-L4964) · [Before (L5004-L5005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5004-L5005)

```diff
-         case Cp.Rd.EditNameTag:
-           Dp.e.Zl("EditNameTag", null !== (Bp = null === (Ip = zp.held()) || void 0 === Ip || null === (lp = Ip.attributes.customAttributes) || void 0 === lp ? void 0 : lp.text) && void 0 !== Bp ? Bp : "");
+         case FY.ne.EditNameTag:
+           BY.n.Rp("EditNameTag", null !== (yY = null === (pY = vY.held()) || void 0 === pY || null === (ZY = pY.attributes.customAttributes) || void 0 === ZY ? void 0 : ZY.text) && void 0 !== yY ? yY : "");
```

#### 467. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5007-L5008` → after: `L4966-L4967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4966-L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4966-L4967) · [Before (L5007-L5008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5007-L5008)

```diff
-         case Cp.Rd.EditBook: {
-           var bp, jp, ip;
+         case FY.ne.EditBook: {
+           var fY, CY, xY;
```

#### 468. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5010-L5012` → after: `L4969-L4971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4969-L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4969-L4971) · [Before (L5010-L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5010-L5012)

```diff
-           Dp.e.Zl("EditBook", {
-             pages: (0, Tz.R)(null === pp || void 0 === pp || null === (jp = pp.customAttributes) || void 0 === jp ? void 0 : jp.pages),
-             title: null !== (ip = null === pp || void 0 === pp ? void 0 : pp.customDisplayName) && void 0 !== ip ? ip : "Title",
+           BY.n.Rp("EditBook", {
+             pages: (0, Qv.O)(null === YY || void 0 === YY || null === (CY = YY.customAttributes) || void 0 === CY ? void 0 : CY.pages),
+             title: null !== (xY = null === YY || void 0 === YY ? void 0 : YY.customDisplayName) && void 0 !== xY ? xY : "Title",
```

#### 469. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5017` → after: `L4976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4976) · [Before (L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5017)

```diff
-         case Cp.Rd.CantChangeBlock:
+         case FY.ne.CantChangeBlock:
```

#### 470. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5021-L5022` → after: `L4980-L4981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4980-L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4980-L4981) · [Before (L5021-L5022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5021-L5022)

```diff
-               Tp = pp ? gp : Zp;
-             (op.getClientOption("canChange") || Tp || "You cannot modify this block" !== gp) && Dp.e.Zl("showBottomMessage", {
+               HY = YY ? bY : lY;
+             (QY.getClientOption("canChange") || HY || "You cannot modify this block" !== bY) && BY.n.Rp("showBottomMessage", {
```

#### 471. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5028-L5029` → after: `L4987-L4988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4987-L4988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4987-L4988) · [Before (L5028-L5029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5028-L5029)

```diff
-         case Cp.Rd.MiddleBarStart:
-           Dp.e.Zl("middleScreenBarInitiate", {
+         case FY.ne.MiddleBarStart:
+           BY.n.Rp("middleScreenBarInitiate", {
```

#### 472. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5031` → after: `L4990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4990) · [Before (L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5031)

```diff
-             Io: 1 === gp[0],
+             vQ: 1 === bY[0],
```

#### 473. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5035-L5036` → after: `L4994-L4995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4994-L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4994-L4995) · [Before (L5035-L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5035-L5036)

```diff
-         case Cp.Rd.MiddleBarStop:
-           Dp.e.Zl("middleScreenBarRemove");
+         case FY.ne.MiddleBarStop:
+           BY.n.Rp("middleScreenBarRemove");
```

#### 474. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5038-L5040` → after: `L4997-L4999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4997-L4999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4997-L4999) · [Before (L5038-L5040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5038-L5040)

```diff
-         case Cp.Rd.Hitmarker:
-           Dp.e.Zl("localGunHitmarker", {
-             Yp: 1 === op
+         case FY.ne.Hitmarker:
+           BY.n.Rp("localGunHitmarker", {
+             UY: 1 === QY
```

#### 475. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5043-L5044` → after: `L5002-L5003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5002-L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5002-L5003) · [Before (L5043-L5044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5043-L5044)

```diff
-         case Cp.Rd.ShotsLeft:
-           Dp.e.Zl("localPlayerNewShotsLeft", Tp);
+         case FY.ne.ShotsLeft:
+           BY.n.Rp("localPlayerNewShotsLeft", HY);
```

#### 476. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5046-L5047` → after: `L5005-L5006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5005-L5006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5005-L5006) · [Before (L5046-L5047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5046-L5047)

```diff
-         case Cp.Rd.AimingOverlay:
-           Dp.e.Zl("aimingOverlay", 3 === (3 & op) ? "sniper" : "none");
+         case FY.ne.AimingOverlay:
+           BY.n.Rp("aimingOverlay", 3 === (3 & QY) ? "sniper" : "none");
```

#### 477. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5049-L5050` → after: `L5008-L5009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5008-L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5008-L5009) · [Before (L5049-L5050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5049-L5050)

```diff
-         case Cp.Rd.BottomMessage:
-           Dp.e.Zl("showBottomMessage", JSON.parse(ap()));
+         case FY.ne.BottomMessage:
+           BY.n.Rp("showBottomMessage", JSON.parse(VY()));
```

#### 478. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5052-L5053` → after: `L5011-L5012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5011-L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5011-L5012) · [Before (L5052-L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5052-L5053)

```diff
-         case Cp.Rd.Crosshair:
-           zp.inaccuracy = (0, Fg.c)(Tp), (0, zz.b)().crosshairAccuracy(zp.inaccuracy);
+         case FY.ne.Crosshair:
+           vY.inaccuracy = (0, Ab.d)(HY), (0, bv.b)().crosshairAccuracy(vY.inaccuracy);
```

#### 479. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5055` → after: `L5014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5014) · [Before (L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5055)

```diff
-         case Cp.Rd.ChargeStage:
+         case FY.ne.ChargeStage:
```

#### 480. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5057-L5058` → after: `L5016-L5017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5016-L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5016-L5017) · [Before (L5057-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5057-L5058)

```diff
-         case Cp.Rd.EmoteWheelClose:
-           Dp.e.Zl("requestEmoteWheelClose");
+         case FY.ne.EmoteWheelClose:
+           BY.n.Rp("requestEmoteWheelClose");
```

#### 481. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5060-L5061` → after: `L5019-L5020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5019-L5020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5019-L5020) · [Before (L5060-L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5060-L5061)

```diff
-         case Cp.Rd.BlockMined:
-           Dp.e.Zl("localBlockMined");
+         case FY.ne.BlockMined:
+           BY.n.Rp("localBlockMined");
```

#### 482. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5064` → after: `L5023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5023) · [Before (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5064)

```diff
-           throw new qp.d(`UiEvent of no kind: what ${pp}`)
+           throw new oY.b(`UiEvent of no kind: what ${YY}`)
```

#### 483. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5067-L5072` → after: `L5026-L5031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5026-L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5026-L5031) · [Before (L5067-L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5067-L5072)

```diff
-     var Dz = gp(44212),
-       az = gp(38223),
-       Bz = gp(2652),
-       Iz = gp(41605),
-       lz = gp(38252),
-       bz = gp(7407);
+     var Hv = bY(44491),
+       vv = bY(38385),
+       qv = bY(2579),
+       Bv = bY(41818),
+       Vv = bY(38412),
+       yv = bY(7443);
```

#### 484. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5097` → after: `L5056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5056) · [Before (L5097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5097)

```diff
-       const zp = () => (gp = (0, Bz.r)(gp, op()), gp);
+       const vY = () => (bY = (0, qv.l)(bY, QY()), bY);
```

#### 485. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5105` → after: `L5064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5064) · [Before (L5105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5105)

```diff
-           return null !== Zp && Op.push((0, Bz.t)((pp => {
+           return null !== lY && qY.push((0, qv.n)((YY => {
```

#### 486. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5128` → after: `L5087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5087) · [Before (L5128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5128)

```diff
-         attributes: (0, Dz.e)("Gun" === (0, lz.itemTypeOf)(op) ? {
+         attributes: (0, Hv.c)("Gun" === (0, Vv.itemTypeOf)(QY) ? {
```

#### 487. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5150` → after: `L5109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5109) · [Before (L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5150)

```diff
-             displayName: null !== (Zp = Ip.attributes.customDisplayName) && void 0 !== Zp ? Zp : op.getDisplayName(lp),
+             displayName: null !== (lY = pY.attributes.customDisplayName) && void 0 !== lY ? lY : QY.getDisplayName(ZY),
```

#### 488. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5152` → after: `L5111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5111) · [Before (L5152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5152)

```diff
-             clipSize: null !== (Tp = null !== (zp = null === (Op = Ip.attributes.customAttributes) || void 0 === Op || null === (Dp = Op.gunStats) || void 0 === Dp ? void 0 : Dp.clipSize) && void 0 !== zp ? zp : null === (ap = op.getGunStats(lp)) || void 0 === ap ? void 0 : ap.cl … [truncated]
+             clipSize: null !== (HY = null !== (vY = null === (qY = pY.attributes.customAttributes) || void 0 === qY || null === (BY = qY.gunStats) || void 0 === BY ? void 0 : BY.clipSize) && void 0 !== vY ? vY : null === (VY = QY.getGunStats(ZY)) || void 0 === VY ? void 0 : VY.cl … [truncated]
```

#### 489. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5181` → after: `L5140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5140) · [Before (L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5181)

```diff
-               const ap = pp.craftingView(gp.station, Dp, null !== (zp = null === (Op = gp.recipe) || void 0 === Op ? void 0 : Op.YD) && void 0 !== zp ? zp : 0);
+               const VY = YY.craftingView(bY.station, BY, null !== (vY = null === (qY = bY.recipe) || void 0 === qY ? void 0 : qY.cB) && void 0 !== vY ? vY : 0);
```

#### 490. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5187` → after: `L5146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5146) · [Before (L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5187)

```diff
-                 let Zp = Cp.ib.BYTES;
+                 let lY = FY.mb.BYTES;
```

#### 491. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5189-L5190` → after: `L5148-L5149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5148-L5149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5148-L5149) · [Before (L5189-L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5189-L5190)

```diff
-                 for (let Ip = Cp.ib.recipes(pp, 0); Ip > 0; Ip--) {
-                   const gp = Cp.db.flags(pp, Zp),
+                 for (let pY = FY.mb.recipes(YY, 0); pY > 0; pY--) {
+                   const bY = FY.hb.flags(YY, lY),
```

#### 492. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5192-L5193` → after: `L5151-L5152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5151-L5152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5151-L5152) · [Before (L5192-L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5192-L5193)

```diff
-                       name: op.nameOfId(Cp.db.item(pp, Zp)),
-                       YD: Cp.db.recipe(pp, Zp),
+                       name: QY.nameOfId(FY.hb.item(YY, lY)),
+                       cB: FY.hb.recipe(YY, lY),
```

#### 493. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5195-L5197` → after: `L5154-L5156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5154-L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5154-L5156) · [Before (L5195-L5197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5195-L5197)

```diff
-                       produces: Cp.db.produces(pp, Zp),
-                       haveIngredients: 0 !== (gp & Cp.bb.HaveIngredients),
-                       listed: 0 !== (gp & Cp.bb.Listed)
+                       produces: FY.hb.produces(YY, lY),
+                       haveIngredients: 0 !== (bY & FY.db.HaveIngredients),
+                       listed: 0 !== (bY & FY.db.Listed)
```

#### 494. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5199-L5201` → after: `L5158-L5160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5158-L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5158-L5160) · [Before (L5199-L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5199-L5201)

```diff
-                   let Op = Cp.db.requires(pp, Zp);
-                   for (Zp += Cp.db.BYTES; Op > 0; Op--) {
-                     const gp = Cp.gb.items(pp, Zp);
+                   let qY = FY.hb.requires(YY, lY);
+                   for (lY += FY.hb.BYTES; qY > 0; qY--) {
+                     const bY = FY.ib.items(YY, lY);
```

#### 495. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5203-L5205` → after: `L5162-L5164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5162-L5164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5162-L5164) · [Before (L5203-L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5203-L5205)

```diff
-                       items: Fz(pp, Zp + Cp.gb.BYTES, gp, op),
-                       amt: Cp.gb.amount(pp, Zp)
-                     }), Zp += Cp.gb.BYTES + 2 * gp
+                       items: Av(YY, lY + FY.ib.BYTES, bY, QY),
+                       amt: FY.ib.amount(YY, lY)
+                     }), lY += FY.ib.BYTES + 2 * bY
```

#### 496. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5209-L5210` → after: `L5168-L5169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5168-L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5168-L5169) · [Before (L5209-L5210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5209-L5210)

```diff
-                 const zp = Cp.ib.flags(pp, 0);
-                 if (null === gp.recipe || 0 === (zp & Cp.hb.Detail)) return {
+                 const vY = FY.mb.flags(YY, 0);
+                 if (null === bY.recipe || 0 === (vY & FY.lb.Detail)) return {
```

#### 497. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5217-L5222` → after: `L5176-L5181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5176-L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5176-L5181) · [Before (L5217-L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5217-L5222)

```diff
-                 for (let Ip = Cp.ib.ingredients(pp, 0); Ip > 0; Ip--) {
-                   const gp = Cp.Z.item(pp, Zp),
-                     Tp = Cp.Z.from(pp, Zp),
-                     zp = Cp.Z.amount(pp, Zp);
-                   Zp += Cp.Z.BYTES;
-                   const ap = Tp === Cp.G ? null : Fz(pp, Zp, Tp, op);
+                 for (let pY = FY.mb.ingredients(YY, 0); pY > 0; pY--) {
+                   const bY = FY.cb.item(YY, lY),
+                     HY = FY.cb.from(YY, lY),
+                     vY = FY.cb.amount(YY, lY);
+                   lY += FY.cb.BYTES;
+                   const VY = HY === FY.I ? null : Av(YY, lY, HY, QY);
```

#### 498. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5229` → after: `L5188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5188) · [Before (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5229)

```diff
-                   YD: Bp
+                   cB: yY
```

#### 499. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5236-L5238` → after: `L5195-L5197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5195-L5197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5195-L5197) · [Before (L5236-L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5236-L5238)

```diff
-                     YD: Bp,
-                     craftAllTimes: Cp.ib.craftAllTimes(pp, 0),
-                     roomForOne: 0 !== (zp & Cp.hb.RoomForOne),
+                     cB: yY,
+                     craftAllTimes: FY.mb.craftAllTimes(YY, 0),
+                     roomForOne: 0 !== (vY & FY.lb.RoomForOne),
```

#### 500. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5261` → after: `L5220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5220) · [Before (L5261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5261)

```diff
-             for (let op = 0; op < Cp.hd; op++) Zp.push(rz(pp.slot(op)));
+             for (let QY = 0; QY < FY.Ad; QY++) lY.push(Fv(YY.slot(QY)));
```

#### 501. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5271-L5272` → after: `L5230-L5231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5230-L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5230-L5231) · [Before (L5271-L5272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5271-L5272)

```diff
-             if (gp > Cp.hd) {
-               for (let op = Cp.hd; op < gp; op++) Dp.push(rz(pp.slot(op)));
+             if (bY > FY.Ad) {
+               for (let QY = FY.Ad; QY < bY; QY++) BY.push(Fv(YY.slot(QY)));
```

#### 502. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5275-L5276` → after: `L5234-L5235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5234-L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5234-L5235) · [Before (L5275-L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5275-L5276)

```diff
-                 pos: [...pp.Fg],
-                 numSlots: gp - Cp.hd,
+                 pos: [...YY.Cb],
+                 numSlots: bY - FY.Ad,
```

#### 503. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5288` → after: `L5247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5247) · [Before (L5288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5288)

```diff
-           }), (0, Bz.j)("creative")),
+           }), (0, qv.g)("creative")),
```

#### 504. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5314` → after: `L5273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5273) · [Before (L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5314)

```diff
-             return (0, bz.z)((() => {
+             return (0, yv.x)((() => {
```

#### 505. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5321-L5328` → after: `L5280-L5287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5280-L5287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5280-L5287) · [Before (L5321-L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5321-L5328)

```diff
-           hotbarSlotRequested: (0, Bz.b)("setSelectedInventorySlotI"),
-           hotbarScrolled: (0, Bz.b)("ScrollInventorySlot"),
-           numberKeyPressed: (0, Bz.b)("numkeyPressed"),
-           inventoryDropRequested: (0, Bz.b)("DropInvenItem"),
-           chestToggled: (0, Bz.b)("chestToggleFromServer"),
-           chestRefreshed: (0, Bz.b)("chestRefreshedFromServer", Rz),
-           inventorySynced: (0, Bz.b)("syncedInvenFromServer", Rz),
-           enchantingTableOpened: (0, Bz.b)("enchantingTable", (pp => {
+           hotbarSlotRequested: (0, qv.c)("setSelectedInventorySlotI"),
+           hotbarScrolled: (0, qv.c)("ScrollInventorySlot"),
+           numberKeyPressed: (0, qv.c)("numkeyPressed"),
+           inventoryDropRequested: (0, qv.c)("DropInvenItem"),
+           chestToggled: (0, qv.c)("chestToggleFromServer"),
+           chestRefreshed: (0, qv.c)("chestRefreshedFromServer", Gv),
+           inventorySynced: (0, qv.c)("syncedInvenFromServer", Gv),
+           enchantingTableOpened: (0, qv.c)("enchantingTable", (YY => {
```

#### 506. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5331` → after: `L5290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5290) · [Before (L5331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5331)

```diff
-               SO: Zp
+               yq: lY
```

#### 507. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5376` → after: `L5335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5335) · [Before (L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5376)

```diff
-             pp.closeChest(), pp.flush(Zp), Dp.e.Zl("chestClosedByPlayer")
+             YY.closeChest(), YY.flush(lY), BY.n.Rp("chestClosedByPlayer")
```

#### 508. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5384` → after: `L5343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5343) · [Before (L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5384)

```diff
-               YD: Zp,
+               cB: lY,
```

#### 509. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5414` → after: `L5373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5373) · [Before (L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5414)

```diff
-               if (!Tp || !op.getClientOption("canCraft") || !(0, az.n)(Zp) || (0, az.j)(Tp.attributes)) return Sz;
+               if (!HY || !QY.getClientOption("canCraft") || !(0, vv.p)(lY) || (0, vv.m)(HY.attributes)) return Dv;
```

#### 510. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5418` → after: `L5377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5377) · [Before (L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5418)

```diff
-               for (let Dp = 0; Dp < Iz.e; Dp++) {
+               for (let BY = 0; BY < Bv.g; BY++) {
```

#### 511. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5461` → after: `L5420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5420) · [Before (L5461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5461)

```diff
-           Gw: 0,
+           bJ: 0,
```

#### 512. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5464` → after: `L5423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5423) · [Before (L5464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5464)

```diff
-           aj: [0, 0, 0]
+           pC: [0, 0, 0]
```

#### 513. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5480-L5481` → after: `L5439-L5440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5439-L5440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5439-L5440) · [Before (L5480-L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5480-L5481)

```diff
-         if (this.refreshTarget(), this.isBreaking = 0 !== (Cp.u.playerFlags(pp, 0) & Cp.td.Breaking) && Cp.u.breakingProgress(pp, 0) >= 0, this.isBreaking)
-           for (let op = 0; op < 3; op++) this.breaking[op] = Cp.u.breakingPos(pp, 0, op)
+         if (this.refreshTarget(), this.isBreaking = 0 !== (FY.v.playerFlags(YY, 0) & FY.Od.Breaking) && FY.v.breakingProgress(YY, 0) >= 0, this.isBreaking)
+           for (let QY = 0; QY < 3; QY++) this.breaking[QY] = FY.v.breakingPos(YY, 0, QY)
```

#### 514. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5485-L5486` → after: `L5444-L5445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5444-L5445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5444-L5445) · [Before (L5485-L5486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5485-L5486)

```diff
-           op = Cp.u.targetBlockId(pp, 0);
-         if (this.hasTarget = op !== Cp.Tc, this.hasTarget) {
+           QY = FY.v.targetBlockId(YY, 0);
+         if (this.hasTarget = QY !== FY.kd, this.hasTarget) {
```

#### 515. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5488-L5489` → after: `L5447-L5448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5447-L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5447-L5448) · [Before (L5488-L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5488-L5489)

```diff
-           gp.Gw = op;
-           for (let op = 0; op < 3; op++) gp.position[op] = Cp.u.targetBlock(pp, 0, op), gp.normal[op] = Cp.u.targetNormal(pp, 0, op), gp.aj[op] = Cp.u.targetAdjacent(pp, 0, op)
+           bY.bJ = QY;
+           for (let QY = 0; QY < 3; QY++) bY.position[QY] = FY.v.targetBlock(YY, 0, QY), bY.normal[QY] = FY.v.targetNormal(YY, 0, QY), bY.pC[QY] = FY.v.targetAdjacent(YY, 0, QY)
```

#### 516. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5497-L5500` → after: `L5456-L5459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5456-L5459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5456-L5459) · [Before (L5497-L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5497-L5500)

```diff
-     var yz = gp(42932),
-       sz = gp(42912),
-       Jz = gp(41118),
-       Lz = gp(37691);
+     var mv = bY(43182),
+       Pv = bY(43171),
+       rv = bY(41328),
+       jv = bY(37895);
```

#### 517. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5505` → after: `L5464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5464) · [Before (L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5505)

```diff
-         this.game = new Lz.e, this.client = new Lz.e, this.held = 0, this.movesFly = null
+         this.game = new jv.c, this.client = new jv.c, this.held = 0, this.movesFly = null
```

#### 518. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5519` → after: `L5478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5478) · [Before (L5519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5519)

```diff
-         this.game = new Lz.e, this.movesFly = null
+         this.game = new jv.c, this.movesFly = null
```

#### 519. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5525` → after: `L5484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5484) · [Before (L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5525)

```diff
-         return (this.game._getTotalBooleanVal() ? kz : 0) | (this.client._getTotalBooleanVal() ? Mz : 0)
+         return (this.game._getTotalBooleanVal() ? cv : 0) | (this.client._getTotalBooleanVal() ? hv : 0)
```

#### 520. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5533-L5534` → after: `L5492-L5493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5492-L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5492-L5493) · [Before (L5533-L5534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5533-L5534)

```diff
-         let Zp = Cp.Pb.Keep;
-         return null !== gp && (Zp = gp ? Cp.Pb.On : Cp.Pb.Off), !(!pp || !(0, Cp.se)(pp, 0, Zp, op, gp ? 1 : 0)) && (this.held = op, this.movesFly = null, !0)
+         let lY = FY.Wb.Keep;
+         return null !== bY && (lY = bY ? FY.Wb.On : FY.Wb.Off), !(!YY || !(0, FY.Le)(YY, 0, lY, QY, bY ? 1 : 0)) && (this.held = QY, this.movesFly = null, !0)
```

#### 521. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5537` → after: `L5496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5496) · [Before (L5537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5537)

```diff
-     var Xz = gp(43097);
+     var dv = bY(43343);
```

#### 522. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5550` → after: `L5509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5509) · [Before (L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5550)

```diff
-           op = Cp.u.viewProj;
+           QY = FY.v.viewProj;
```

#### 523. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5558` → after: `L5517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5517) · [Before (L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5558)

```diff
-         for (let gp = 0; gp < 3; gp++) op[gp] = Cp.u.eye(pp, 0, gp);
+         for (let bY = 0; bY < 3; bY++) QY[bY] = FY.v.eye(YY, 0, bY);
```

#### 524. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5563` → after: `L5522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5522) · [Before (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5563)

```diff
-           op = Cp.u.viewProj,
+           QY = FY.v.viewProj,
```

#### 525. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5574` → after: `L5533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5533) · [Before (L5574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5574)

```diff
-         return Cp.u.heading(this.api.apiView, 0)
+         return FY.v.heading(this.api.apiView, 0)
```

#### 526. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5577` → after: `L5536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5536) · [Before (L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5577)

```diff
-         return Cp.u.pitch(this.api.apiView, 0)
+         return FY.v.pitch(this.api.apiView, 0)
```

#### 527. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5580` → after: `L5539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5539) · [Before (L5580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5580)

```diff
-         return Cp.u.tanHalfFovX(this.api.apiView, 0)
+         return FY.v.tanHalfFovX(this.api.apiView, 0)
```

#### 528. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5583` → after: `L5542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5542) · [Before (L5583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5583)

```diff
-         return Cp.u.tanHalfFovY(this.api.apiView, 0)
+         return FY.v.tanHalfFovY(this.api.apiView, 0)
```

#### 529. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5606-L5608` → after: `L5565-L5567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5565-L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5565-L5567) · [Before (L5606-L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5606-L5608)

```diff
-           ap = Cp.u.viewProj,
-           Bp = Op > 0 ? gp / Op : 0,
-           Ip = Op > 0 ? -Zp / Op : 0,
+           VY = FY.v.viewProj,
+           yY = qY > 0 ? bY / qY : 0,
+           pY = qY > 0 ? -lY / qY : 0,
```

#### 530. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5637-L5640` → after: `L5596-L5599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5596-L5599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5596-L5599) · [Before (L5637-L5640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5637-L5640)

```diff
-           Zp = pp[0] - Cp.u.origin(gp, 0, 0),
-           Tp = pp[1] - Cp.u.origin(gp, 0, 1),
-           zp = pp[2] - Cp.u.origin(gp, 0, 2),
-           Op = Cp.u.viewProj;
+           lY = YY[0] - FY.v.origin(bY, 0, 0),
+           HY = YY[1] - FY.v.origin(bY, 0, 1),
+           vY = YY[2] - FY.v.origin(bY, 0, 2),
+           qY = FY.v.viewProj;
```

#### 531. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5644` → after: `L5603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5603) · [Before (L5644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5644)

```diff
-         return (0, ap.f)(pp, op, this.screenBandPct.x, this.screenBandPct.y)
+         return (0, VY.d)(YY, QY, this.screenBandPct.x, this.screenBandPct.y)
```

#### 532. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5647` → after: `L5606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5606) · [Before (L5647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5647)

```diff
-     var Wz = gp(7435);
+     var zv = bY(7479);
```

#### 533. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5649` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5608) · [Before (L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5649)

```diff
-       Gz = new Uint8Array(Cp.N * Cp.M);
+       uv = new Uint8Array(FY.P * FY.O);
```

#### 534. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5662-L5663` → after: `L5621-L5622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5621-L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5621-L5622) · [Before (L5662-L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5662-L5663)

```diff
-         const op = new Uint8Array(Cp.N),
-           gp = new Uint8Array(Cp.N);
+         const QY = new Uint8Array(FY.P),
+           bY = new Uint8Array(FY.P);
```

#### 535. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5671` → after: `L5630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5630) · [Before (L5671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5671)

```diff
-           if (Zp === Cp.N) break;
+           if (lY === FY.P) break;
```

#### 536. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5675` → after: `L5634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5634) · [Before (L5675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5675)

```diff
-           } = cz.encodeInto(zp, Gz.subarray(Tp, Tp + Cp.M));
+           } = iv.encodeInto(vY, uv.subarray(HY, HY + FY.O));
```

#### 537. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5677-L5678` → after: `L5636-L5637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5636-L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5636-L5637) · [Before (L5677-L5678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5677-L5678)

```diff
-           const ap = Wz.i[Op];
-           op[Zp] = "number" === typeof ap ? ap : 0, gp[Zp] = Dp, Zp++, Tp += Dp
+           const VY = zv.h[qY];
+           QY[lY] = "number" === typeof VY ? VY : 0, bY[lY] = BY, lY++, HY += BY
```

#### 538. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5680` → after: `L5639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5639) · [Before (L5680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5680)

```diff
-         this.held = (0, Cp.$d)(pp, 0, Zp, op, gp, Gz.subarray(0, Tp))
+         this.held = (0, FY.ue)(YY, 0, lY, QY, bY, uv.subarray(0, HY))
```

#### 539. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5686-L5687` → after: `L5645-L5646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5645-L5646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5645-L5646) · [Before (L5686-L5687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5686-L5687)

```diff
-       return Zp.length <= Cp.M && function(pp, op, gp, Zp) {
-         return (0, pT.b)(), (0, Cp.hf)(pp, op, gp, Zp)
+       return lY.length <= FY.O && function(YY, QY, bY, lY) {
+         return (0, Sl.e)(), (0, FY.If)(YY, QY, bY, lY)
```

#### 540. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5702-L5704` → after: `L5661-L5663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5661-L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5661-L5663) · [Before (L5702-L5704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5702-L5704)

```diff
-         off: Cp.xd.Off,
-         key: Cp.xd.Key,
-         touch: Cp.xd.Touch
+         off: FY.Pd.Off,
+         key: FY.Pd.Key,
+         touch: FY.Pd.Touch
```

#### 541. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5709` → after: `L5668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5668) · [Before (L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5709)

```diff
-         this.options = pp, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tic … [truncated]
+         this.options = YY, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tic … [truncated]
```

#### 542. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5712` → after: `L5671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5671) · [Before (L5712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5712)

```diff
-         }, this.api = pp.api, this.tables = pp.tables, this.onError = null !== (op = pp.onError) && void 0 !== op ? op : pp => {
+         }, this.api = YY.api, this.tables = YY.tables, this.onError = null !== (QY = YY.onError) && void 0 !== QY ? QY : YY => {
```

#### 543. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5765` → after: `L5724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5724) · [Before (L5765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5765)

```diff
-             this.bl(op), null === (gp = pp.reportCameraFault) || void 0 === gp || gp.call(pp, op)
+             this.HZ(QY), null === (bY = YY.reportCameraFault) || void 0 === bY || bY.call(YY, QY)
```

#### 544. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5773` → after: `L5732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5732) · [Before (L5773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5773)

```diff
-         return this.itemSources ??= vz(this.items, this.tables, (() => this.localPlayerAlive()), this.bl), this.itemSources
+         return this.itemSources ??= ev(this.items, this.tables, (() => this.localPlayerAlive()), this.HZ), this.itemSources
```

#### 545. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5789` → after: `L5748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5748) · [Before (L5789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5789)

```diff
-         return null !== op && (gp = op, Zp = 0, Tp = pp[0], zp = pp[1], Op = pp[2], (0, pT.b)(), (0, Cp.he)(gp, Zp, Tp, zp, Op));
+         return null !== QY && (bY = QY, lY = 0, HY = YY[0], vY = YY[1], qY = YY[2], (0, Sl.e)(), (0, FY.Ce)(bY, lY, HY, vY, qY));
```

#### 546. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5797` → after: `L5756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5756) · [Before (L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5797)

```diff
-         return null === op ? (this.pendingZoom = pp, !1) : (this.pendingZoom = null, (0, Cp.ig)(op, 0, pp, 1))
+         return null === QY ? (this.pendingZoom = YY, !1) : (this.pendingZoom = null, (0, FY.wg)(QY, 0, YY, 1))
```

#### 547. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5801` → after: `L5760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5760) · [Before (L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5801)

```diff
-         return null !== op && (0, Cp.dg)(op, 0, pp ? 1 : 0)
+         return null !== QY && (0, FY.ug)(QY, 0, YY ? 1 : 0)
```

#### 548. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5805` → after: `L5764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5764) · [Before (L5805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5805)

```diff
-         return null !== pp && (op = pp, gp = 0, (0, pT.b)(), (0, Cp.yf)(op, gp));
+         return null !== YY && (QY = YY, bY = 0, (0, Sl.e)(), (0, FY.Vf)(QY, bY));
```

#### 549. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5817` → after: `L5776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5776) · [Before (L5817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5817)

```diff
-         return null !== Op && (0, Cp.Ye)(Op, 0, pp, op, gp, Zp, Tp, zp)
+         return null !== qY && (0, FY.rf)(qY, 0, YY, QY, bY, lY, HY, vY)
```

#### 550. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5821` → after: `L5780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5780) · [Before (L5821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5821)

```diff
-         return null !== op && (0, Cp.kg)(op, 0, null !== pp && void 0 !== pp ? pp : 1 / 0)
+         return null !== QY && (0, FY.Bg)(QY, 0, null !== YY && void 0 !== YY ? YY : 1 / 0)
```

#### 551. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5826` → after: `L5785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5785) · [Before (L5826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5826)

```diff
-         return null !== Zp && oT(Zp, gp ? jp.Hd : 0, pp, (0, Rg.i)(op))
+         return null !== lY && Jl(lY, bY ? CY.yd : 0, YY, (0, Gb.d)(QY))
```

#### 552. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5847` → after: `L5806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5806) · [Before (L5847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5847)

```diff
-         this.overflowGen = Cp.u.eventOverflowGen(gp, 0), this.resyncOwed = 0 !== Cp.u.eventOverflowMask(gp, 0), pp.setGameHost(this), pp.setEventWalker((pp => {
+         this.overflowGen = FY.v.eventOverflowGen(bY, 0), this.resyncOwed = 0 !== FY.v.eventOverflowMask(bY, 0), YY.setGameHost(this), YY.setEventWalker((YY => {
```

#### 553. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5855` → after: `L5814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5814) · [Before (L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5855)

```diff
-         return "off" === this.promptWatch || this.stopped() ? null : tz(Cp.u.promptEntity(this.api.apiView, 0))
+         return "off" === this.promptWatch || this.stopped() ? null : Mv(FY.v.promptEntity(this.api.apiView, 0))
```

#### 554. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5858` → after: `L5817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5817) · [Before (L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5858)

```diff
-         return "touch" !== this.promptWatch || this.stopped() ? Cp.rc.None : Cp.u.interactLabel(this.api.apiView, 0)
+         return "touch" !== this.promptWatch || this.stopped() ? FY.xc.None : FY.v.interactLabel(this.api.apiView, 0)
```

#### 555. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5861` → after: `L5820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5820) · [Before (L5861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5861)

```diff
-         return "touch" !== this.promptWatch || this.stopped() ? 0 : Cp.u.interactIcon(this.api.apiView, 0)
+         return "touch" !== this.promptWatch || this.stopped() ? 0 : FY.v.interactIcon(this.api.apiView, 0)
```

#### 556. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5871` → after: `L5830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5830) · [Before (L5871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5871)

```diff
-         "connection" === pp.type ? pp.phase === jp.G.Activated && pp.conn !== this.activeConn && pp.conn > this.closedThrough ? (this.endSession(), this.activeConn = pp.conn, this.endGameGrants(), this.dropGameCamera()) : pp.phase !== jp.G.Left && pp.phase !== jp.G.Closed || pp.c … [truncated]
+         "connection" === YY.type ? YY.phase === CY.D.Activated && YY.conn !== this.activeConn && YY.conn > this.closedThrough ? (this.endSession(), this.activeConn = YY.conn, this.endGameGrants(), this.dropGameCamera()) : YY.phase !== CY.D.Left && YY.phase !== CY.D.Closed || YY.c … [truncated]
```

#### 557. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5892-L5893` → after: `L5851-L5852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5851-L5852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5851-L5852) · [Before (L5892-L5893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5892-L5893)

```diff
-             if ("message" !== pp.type || pp.dD !== gz.yc.GameCodeMessage || pp.payloadKind !== jp.Cc.Msgpack) return null;
-             const op = (0, Rg.e)(pp.payload);
+             if ("message" !== YY.type || YY.vB !== kH.gc.GameCodeMessage || YY.payloadKind !== CY.mc.Msgpack) return null;
+             const QY = (0, Gb.b)(YY.payload);
```

#### 558. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5905-L5906` → after: `L5864-L5865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5864-L5865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5864-L5865) · [Before (L5905-L5906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5905-L5906)

```diff
-           if ((0, Lp.f)(pp)) return void this.guard((() => {
-             (0, Lp.b)(pp, gp)
+           if ((0, wY.h)(YY)) return void this.guard((() => {
+             (0, wY.e)(YY, bY)
```

#### 559. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5940` → after: `L5899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5899) · [Before (L5940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5940)

```diff
-         this.highlightOwed = null === op ? !(0, Cp.Fe)(pp, 0, Qz, Qz, 0) : !(0, Cp.Fe)(pp, 0, op.pos, op.normal, 1)
+         this.highlightOwed = null === QY ? !(0, FY._e)(YY, 0, Iv, Iv, 0) : !(0, FY._e)(YY, 0, QY.pos, QY.normal, 1)
```

#### 560. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5953` → after: `L5912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5912) · [Before (L5953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5953)

```diff
-           Tp = pp.gameNameWithVariation, Op = null !== (Bp = (0, zp.Lb)(Tp)) && void 0 !== Bp ? Bp : void 0, Dp = (0, Jp.k)(pp.lobbyName), ap = (0, Jp.y)(pp.lobbyName)
+           HY = YY.gameNameWithVariation, qY = null !== (yY = (0, vY.Pb)(HY)) && void 0 !== yY ? yY : void 0, BY = (0, hY.m)(YY.lobbyName), VY = (0, hY.B)(YY.lobbyName)
```

#### 561. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5964` → after: `L5923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5923) · [Before (L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5964)

```diff
-           lp = null !== (jp = null === (qp = this.options.gameFactory((0, zp.Ob)(Tp))) || void 0 === qp ? void 0 : qp(ap, Dp, Op, Ip)) && void 0 !== jp ? jp : {}
+           ZY = null !== (CY = null === (oY = this.options.gameFactory((0, vY.Wb)(HY))) || void 0 === oY ? void 0 : oY(VY, BY, qY, pY)) && void 0 !== CY ? CY : {}
```

#### 562. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5966` → after: `L5925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5925) · [Before (L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5966)

```diff
-           this.bl(dp)
+           this.HZ(DY)
```

#### 563. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5977` → after: `L5936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5936) · [Before (L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5977)

```diff
-           this.bl(dp)
+           this.HZ(DY)
```

#### 564. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5980` → after: `L5939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5939) · [Before (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5980)

```diff
-         this.owners = Up, this.tickers = Up.filter((pp => void 0 !== pp.Ll)), this.renderers = Up.filter((pp => void 0 !== pp.onAfterRender)), this.receivers = Up.filter((pp => void 0 !== pp.onReceivedMessageFromServer)), this.writeAltVeto(Up), this.writeHooks(Up), this.writePubl … [truncated]
+         this.owners = KY, this.tickers = KY.filter((YY => void 0 !== YY.AZ)), this.renderers = KY.filter((YY => void 0 !== YY.onAfterRender)), this.receivers = KY.filter((YY => void 0 !== YY.onReceivedMessageFromServer)), this.writeAltVeto(KY), this.writeHooks(KY), this.writePubl … [truncated]
```

#### 565. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6016-L6018` → after: `L5975-L5977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5975-L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5975-L5977) · [Before (L6016-L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6016-L6018)

```diff
-           Zp = Cp.u.frameMs(gp, 0);
-         Jz.j.frame(Zp, Cp.u.heading(gp, 0), Cp.u.pitch(gp, 0), Jz.g[pp]);
-         const Tp = (0, bz.k)(pp, Zp);
+           lY = FY.v.frameMs(bY, 0);
+         rv.q.frame(lY, FY.v.heading(bY, 0), FY.v.pitch(bY, 0), rv.j[YY]);
+         const HY = (0, yv.i)(YY, lY);
```

#### 566. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6033` → after: `L5992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5992) · [Before (L6033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6033)

```diff
-           this.bl(Op)
+           this.HZ(qY)
```

#### 567. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6035` → after: `L5994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5994) · [Before (L6035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6035)

```diff
-         this.showZoom(), this.items.flush(this.bl), this.writePromptWatch(), this.writeCustomButtons();
+         this.showZoom(), this.items.flush(this.HZ), this.writePromptWatch(), this.writeCustomButtons();
```

#### 568. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6037` → after: `L5996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5996) · [Before (L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6037)

```diff
-         this.ticks = 0, (0, bz.g)(zp, pp, Tp, this.bl)
+         this.ticks = 0, (0, yv.e)(vY, YY, HY, this.HZ)
```

#### 569. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6044` → after: `L6003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6003) · [Before (L6044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6044)

```diff
-           op = Cp.u.eventOverflowGen(pp, 0),
+           QY = FY.v.eventOverflowGen(YY, 0),
```

#### 570. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6048` → after: `L6007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6007) · [Before (L6048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6048)

```diff
-         const Zp = Cp.u.eventOverflowMask(pp, 0),
+         const lY = FY.v.eventOverflowMask(YY, 0),
```

#### 571. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6050` → after: `L6009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6009) · [Before (L6050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6050)

```diff
-         0 === Zp || null === Tp || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Cp.oe)(Tp, 0, Zp);
+         0 === lY || null === HY || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, FY.Je)(HY, 0, lY);
```

#### 572. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6057` → after: `L6016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6016) · [Before (L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6057)

```diff
-         if (pp === Cp.gc.Director) try {
+         if (YY === FY.mc.Director) try {
```

#### 573. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6060` → after: `L6019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6019) · [Before (L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6060)

```diff
-           return this.bl(Bp), Cp.mb.None
+           return this.HZ(yY), FY.ob.None
```

#### 574. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6062` → after: `L6021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6021) · [Before (L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6062)

```diff
-         if (!this.sessionLive || void 0 !== this.fault) return pp === Cp.gc.AltVeto ? Cp.m.Allow : 0;
+         if (!this.sessionLive || void 0 !== this.fault) return YY === FY.mc.AltVeto ? FY.k.Allow : 0;
```

#### 575. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6079-L6080` → after: `L6038-L6039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6038-L6039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6038-L6039) · [Before (L6079-L6080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6079-L6080)

```diff
-           case Cp.gc.AltVeto:
-           case Cp.gc.AltAction: {
+           case FY.mc.AltVeto:
+           case FY.mc.AltAction: {
```

#### 576. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6085` → after: `L6044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6044) · [Before (L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6085)

```diff
-             if (pp === Cp.gc.AltAction) return this.first((pp => {
+             if (YY === FY.mc.AltAction) return this.first((YY => {
```

#### 577. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6093` → after: `L6052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6052) · [Before (L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6093)

```diff
-             return "preventAction" === ip ? Cp.m.Prevent : "preventPlacement" === ip ? Cp.m.PreventPlacement : Cp.m.Allow
+             return "preventAction" === xY ? FY.k.Prevent : "preventPlacement" === xY ? FY.k.PreventPlacement : FY.k.Allow
```

#### 578. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6095` → after: `L6054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6054) · [Before (L6095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6095)

```diff
-           case Cp.gc.Click: {
+           case FY.mc.Click: {
```

#### 579. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6097-L6098` → after: `L6056-L6057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6056-L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6056-L6057) · [Before (L6097-L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6097-L6098)

```diff
-               Ip = 0 !== (pp & Cp.W.Alt),
-               lp = 0 !== (pp & Cp.W.HasPos),
+               pY = 0 !== (YY & FY.Z.Alt),
+               ZY = 0 !== (YY & FY.Z.HasPos),
```

#### 580. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6102` → after: `L6061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6061) · [Before (L6102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6102)

```diff
-               rp = 0 !== (pp & Cp.W.Up),
+               eY = 0 !== (YY & FY.Z.Up),
```

#### 581. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6104` → after: `L6063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6063) · [Before (L6104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6104)

```diff
-             if (0 === (pp & Cp.W.AttackOnly) && this.first((pp => {
+             if (0 === (YY & FY.Z.AttackOnly) && this.first((YY => {
```

#### 582. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6117` → after: `L6076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6076) · [Before (L6117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6117)

```diff
-           case Cp.gc.ChangeBlock: {
+           case FY.mc.ChangeBlock: {
```

#### 583. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6125` → after: `L6084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6084) · [Before (L6125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6125)

```diff
-           case Cp.gc.DropItem: {
+           case FY.mc.DropItem: {
```

#### 584. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6133` → after: `L6092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6092) · [Before (L6133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6133)

```diff
-             return this.onError(new Error(`Unknown game call kind ${pp}`)), 0
+             return this.onError(new Error(`Unknown game call kind ${YY}`)), 0
```

#### 585. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6137` → after: `L6096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6096) · [Before (L6137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6137)

```diff
-         const Dp = Tp === Cp.Nc ? null : uz.decode(this.api.eventBytes(zp, Math.min(Tp, Op)));
+         const BY = HY === FY.bd ? null : Ev.decode(this.api.eventBytes(vY, Math.min(HY, qY)));
```

#### 586. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6139-L6141` → after: `L6098-L6100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6098-L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6098-L6100) · [Before (L6139-L6141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6139-L6141)

```diff
-           Zp: [pp, op, gp],
-           Tp: Zp,
-           zp: Dp
+           bY: [YY, QY, bY],
+           lY: lY,
+           HY: BY
```

#### 587. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6149` → after: `L6108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6108) · [Before (L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6149)

```diff
-         })), this.Zl("blockChangeRefused", null), this.Zl("EditBoard", {
+         })), this.Rp("blockChangeRefused", null), this.Rp("EditBoard", {
```

#### 588. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6151` → after: `L6110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6110) · [Before (L6151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6151)

```diff
-         }), this.Zl("EditCodeBlock", {
+         }), this.Rp("EditCodeBlock", {
```

#### 589. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6157` → after: `L6116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6116) · [Before (L6157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6157)

```diff
-         pp === Cp.uc.ChestOpened ? this.items.chestOpened(gp, Zp, Tp) : pp !== Cp.uc.Synced && pp !== Cp.uc.ChestClosed && pp !== Cp.uc.ChestRefreshed || this.items.touch(), this.guard((() => {
+         YY === FY.Bc.ChestOpened ? this.items.chestOpened(bY, lY, HY) : YY !== FY.Bc.Synced && YY !== FY.Bc.ChestClosed && YY !== FY.Bc.ChestRefreshed || this.items.touch(), this.guard((() => {
```

#### 590. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6160-L6161` → after: `L6119-L6120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6119-L6120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6119-L6120) · [Before (L6160-L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6160-L6161)

```diff
-               case Cp.uc.Synced:
-                 Dp.e.Zl("syncedInvenFromServer");
+               case FY.Bc.Synced:
+                 BY.n.Rp("syncedInvenFromServer");
```

#### 591. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6163-L6165` → after: `L6122-L6124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6122-L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6122-L6124) · [Before (L6163-L6165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6163-L6165)

```diff
-               case Cp.uc.ChestOpened:
-               case Cp.uc.ChestClosed:
-                 Dp.e.Zl("chestToggleFromServer", pp === Cp.uc.ChestOpened, !0);
+               case FY.Bc.ChestOpened:
+               case FY.Bc.ChestClosed:
+                 BY.n.Rp("chestToggleFromServer", YY === FY.Bc.ChestOpened, !0);
```

#### 592. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6167-L6168` → after: `L6126-L6127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6126-L6127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6126-L6127) · [Before (L6167-L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6167-L6168)

```diff
-               case Cp.uc.ChestRefreshed:
-                 Dp.e.Zl("chestRefreshedFromServer");
+               case FY.Bc.ChestRefreshed:
+                 BY.n.Rp("chestRefreshedFromServer");
```

#### 593. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6170-L6172` → after: `L6129-L6131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6129-L6131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6129-L6131) · [Before (L6170-L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6170-L6172)

```diff
-               case Cp.uc.EnchantingTable:
-                 Dp.e.Zl("enchantingTable", {
-                   SO: Zp,
+               case FY.Bc.EnchantingTable:
+                 BY.n.Rp("enchantingTable", {
+                   yq: lY,
```

#### 594. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6176-L6177` → after: `L6135-L6136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6135-L6136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6135-L6136) · [Before (L6176-L6177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6176-L6177)

```diff
-               case Cp.uc.HotbarRequest:
-                 Dp.e.Zl("setSelectedInventorySlotI", op, !0);
+               case FY.Bc.HotbarRequest:
+                 BY.n.Rp("setSelectedInventorySlotI", QY, !0);
```

#### 595. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6179-L6180` → after: `L6138-L6139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6138-L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6138-L6139) · [Before (L6179-L6180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6179-L6180)

```diff
-               case Cp.uc.Scrolled:
-                 Dp.e.Zl("ScrollInventorySlot", op);
+               case FY.Bc.Scrolled:
+                 BY.n.Rp("ScrollInventorySlot", QY);
```

#### 596. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6182-L6183` → after: `L6141-L6142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6141-L6142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6141-L6142) · [Before (L6182-L6183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6182-L6183)

```diff
-               case Cp.uc.NumberKey:
-                 Dp.e.Zl("numkeyPressed", op + 1);
+               case FY.Bc.NumberKey:
+                 BY.n.Rp("numkeyPressed", QY + 1);
```

#### 597. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6185-L6186` → after: `L6144-L6145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6144-L6145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6144-L6145) · [Before (L6185-L6186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6185-L6186)

```diff
-               case Cp.uc.DropRequested:
-                 Dp.e.Zl("DropInvenItem", 0 !== op);
+               case FY.Bc.DropRequested:
+                 BY.n.Rp("DropInvenItem", 0 !== QY);
```

#### 598. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6189` → after: `L6148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6148) · [Before (L6189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6189)

```diff
-                 throw new qp.d(`InventoryEvent of no kind: what ${pp}`)
+                 throw new oY.b(`InventoryEvent of no kind: what ${YY}`)
```

#### 599. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6198` → after: `L6157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6157) · [Before (L6198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6198)

```diff
-         this.Zl("shotPlayer", {
+         this.Rp("shotPlayer", {
```

#### 600. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6206-L6207` → after: `L6165-L6166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6165-L6166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6165-L6166) · [Before (L6206-L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6206-L6207)

```diff
-         if (0 === (gp & jp.Wb.Watched)) this.Zl("closeShopOnDamaged", null);
-         else if (!(0, Mp.e)()) return;
+         if (0 === (bY & CY.Lb.Watched)) this.Rp("closeShopOnDamaged", null);
+         else if (!(0, gY.f)()) return;
```

#### 601. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6209-L6210` → after: `L6168-L6169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6168-L6169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6168-L6169) · [Before (L6209-L6210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6209-L6210)

```diff
-           Dp.e.Zl("damagedByOtherPlayer", {
-             JT: null,
+           BY.n.Rp("damagedByOtherPlayer", {
+             xH: null,
```

#### 602. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6212` → after: `L6171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6171) · [Before (L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6212)

```diff
-             Go: pp
+             jQ: YY
```

#### 603. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6218-L6219` → after: `L6177-L6178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6177-L6178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6177-L6178) · [Before (L6218-L6219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6218-L6219)

```diff
-           Dp.e.Zl("yourAttackHit", {
-             Yp: Zp,
+           BY.n.Rp("yourAttackHit", {
+             UY: lY,
```

#### 604. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6226` → after: `L6185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6185) · [Before (L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6226)

```diff
-         this.localPhysicsType = pp, this.Zl("PlayerPhysicsTypeUpdate", pp)
+         this.localPhysicsType = YY, this.Rp("PlayerPhysicsTypeUpdate", YY)
```

#### 605. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6230` → after: `L6189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6189) · [Before (L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6230)

```diff
-           pp === jp.Wd.UPDATE ? (0, np.g)(op, {
+           YY === CY.Ld.UPDATE ? (0, zY.i)(QY, {
```

#### 606. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6235` → after: `L6194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6194) · [Before (L6235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6235)

```diff
-           }) : kp.d.remove(op)
+           }) : dY.c.remove(QY)
```

#### 607. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6242` → after: `L6201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6201) · [Before (L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6242)

```diff
-         this.Zl("showBottomMessage", {
+         this.Rp("showBottomMessage", {
```

#### 608. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6249` → after: `L6208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6208) · [Before (L6249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6249)

```diff
-         this.Zl("showBottomMessage", Hz)
+         this.Rp("showBottomMessage", tv)
```

#### 609. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6253` → after: `L6212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6212) · [Before (L6253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6253)

```diff
-         !this.zoomUnshown || pp && this.zoomHeld || (this.zoomUnshown = !1, this.Zl("cameraZoomSet", this.zoom)), this.zoomHeld = pp
+         !this.zoomUnshown || YY && this.zoomHeld || (this.zoomUnshown = !1, this.Rp("cameraZoomSet", this.zoom)), this.zoomHeld = YY
```

#### 610. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6258-L6262` → after: `L6217-L6221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6217-L6221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6217-L6221) · [Before (L6258-L6262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6258-L6262)

```diff
-             JT: op,
-             kT: gp
-           } = (0, yz.c)(sz.u, pp);
-           Dp.e.Zl("damagedByOtherPlayer", {
-             JT: op,
+             xH: QY,
+             KH: bY
+           } = (0, mv.e)(Pv.t, YY);
+           BY.n.Rp("damagedByOtherPlayer", {
+             xH: QY,
```

#### 611. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6283` → after: `L6242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6242) · [Before (L6283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6283)

```diff
-                   mode: Cp.Td.All,
+                   mode: FY.oe.All,
```

#### 612. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6287-L6288` → after: `L6246-L6247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6246-L6247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6246-L6247) · [Before (L6287-L6288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6287-L6288)

```diff
-               } return Zp ? gp.size > Cp.Hc ? {
-               mode: Cp.Td.All,
+               } return lY ? bY.size > FY.Pc ? {
+               mode: FY.oe.All,
```

#### 613. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6291` → after: `L6250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6250) · [Before (L6291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6291)

```diff
-               mode: Cp.Td.Filter,
+               mode: FY.oe.Filter,
```

#### 614. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6294` → after: `L6253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6253) · [Before (L6294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6294)

```diff
-               mode: Cp.Td.Off,
+               mode: FY.oe.Off,
```

#### 615. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6300` → after: `L6259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6259) · [Before (L6300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6300)

```diff
-             mode: Cp.Td.All,
+             mode: FY.oe.All,
```

#### 616. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6304` → after: `L6263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6263) · [Before (L6304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6304)

```diff
-         if (gp.mode === Cp.Td.Off && !this.vetoSet) return;
+         if (bY.mode === FY.oe.Off && !this.vetoSet) return;
```

#### 617. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6306` → after: `L6265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6265) · [Before (L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6306)

```diff
-         (0, Cp.Jf)(op, 0, gp.mode, gp.roots.length, Zp) ? this.vetoSet = gp.mode !== Cp.Td.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
+         (0, FY.bg)(QY, 0, bY.mode, bY.roots.length, lY) ? this.vetoSet = bY.mode !== FY.oe.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
```

#### 618. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6319` → after: `L6278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6278) · [Before (L6319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6319)

```diff
-           for (const gp of pp) gp.onPlayerAltAction && (op |= 1 << Cp.gc.AltAction), (gp.onPlayerClick || gp.onPlayerClickUp || gp.onPlayerAttackEntity) && (op |= 1 << Cp.gc.Click), gp.onPlayerChangeBlock && (op |= 1 << Cp.gc.ChangeBlock), gp.onPlayerDropItem && (op |= 1 << Cp.gc … [truncated]
+           for (const bY of YY) bY.onPlayerAltAction && (QY |= 1 << FY.mc.AltAction), (bY.onPlayerClick || bY.onPlayerClickUp || bY.onPlayerAttackEntity) && (QY |= 1 << FY.mc.Click), bY.onPlayerChangeBlock && (QY |= 1 << FY.mc.ChangeBlock), bY.onPlayerDropItem && (QY |= 1 << FY.mc … [truncated]
```

#### 619. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6322` → after: `L6281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6281) · [Before (L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6322)

```diff
-         (0 !== gp || this.hooksSet) && ((0, Cp.Wf)(op, 0, gp) ? this.hooksSet = 0 !== gp : this.onError(new Error("SetHooks didn't fit the command ring")))
+         (0 !== bY || this.hooksSet) && ((0, FY.ng)(QY, 0, bY) ? this.hooksSet = 0 !== bY : this.onError(new Error("SetHooks didn't fit the command ring")))
```

#### 620. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6331` → after: `L6290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6290) · [Before (L6331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6331)

```diff
-         op !== this.promptWatchSent && pp && !this.stopped() && (0, Cp.qg)(pp, 0, Ez[op]) && (this.promptWatchSent = op)
+         QY !== this.promptWatchSent && YY && !this.stopped() && (0, FY.Hg)(YY, 0, sv[QY]) && (this.promptWatchSent = QY)
```

#### 621. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6335` → after: `L6294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6294) · [Before (L6335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6335)

```diff
-         op && pp !== this.writtenPublicLobby && ((0, Cp.hg)(op, 0, pp ? 1 : 0) ? this.writtenPublicLobby = pp : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
+         QY && YY !== this.writtenPublicLobby && ((0, FY.vg)(QY, 0, YY ? 1 : 0) ? this.writtenPublicLobby = YY : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
```

#### 622. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6339` → after: `L6298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6298) · [Before (L6339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6339)

```diff
-         op && ((0, Cp.Yf)(op, 0, null === pp ? 0 : 1, null === pp ? xz : Yz.encode(pp)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
+         QY && ((0, FY.qg)(QY, 0, null === YY ? 0 : 1, null === YY ? Nv : Uv.encode(YY)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
```

#### 623. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6349` → after: `L6308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6308) · [Before (L6349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6349)

```diff
-             this.bl(gp)
+             this.HZ(bY)
```

#### 624. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6355` → after: `L6314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6314) · [Before (L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6355)

```diff
-           Dp.e.Zl(pp, op)
+           BY.n.Rp(YY, QY)
```

#### 625. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6362` → after: `L6321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6321) · [Before (L6362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6362)

```diff
-           this.bl(pp)
+           this.HZ(YY)
```

#### 626. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6369` → after: `L6328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6328) · [Before (L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6369)

```diff
-           this.bl(pp)
+           this.HZ(YY)
```

#### 627. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6374` → after: `L6333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6333) · [Before (L6374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6374)

```diff
-         this.sessionLive = !1, this.localPhysicsType = sp.l.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
+         this.sessionLive = !1, this.localPhysicsType = cY.r.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
```

#### 628. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6404` → after: `L6363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6363) · [Before (L6404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6404)

```diff
-         void 0 !== op && this.bl(op)
+         void 0 !== QY && this.HZ(QY)
```

#### 629. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6414` → after: `L6373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6373) · [Before (L6414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6414)

```diff
-             gp ? this.onError(Tp) : this.bl(Tp)
+             bY ? this.onError(HY) : this.HZ(HY)
```

#### 630. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6422` → after: `L6381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6381) · [Before (L6422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6422)

```diff
-           this.bl(op)
+           this.HZ(QY)
```

#### 631. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6428` → after: `L6387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6387) · [Before (L6428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6428)

```diff
-       return pp === Cp.Qc ? null : String(pp)
+       return YY === FY.fd ? null : String(YY)
```

#### 632. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6432` → after: `L6391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6391) · [Before (L6432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6432)

```diff
-       pp.Ll(jp.Pd)
+       YY.AZ(CY.Gd)
```

#### 633. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6459-L6463` → after: `L6418-L6422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6418-L6422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6418-L6422) · [Before (L6459-L6463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6459-L6463)

```diff
-     const gO = [...oO, ...RZ.g];
-     var ZO = gp(37639),
-       TO = gp(7501),
-       zO = gp(12324),
-       OO = gp(37658);
+     const kv = [...Jv, ...Gl.j];
+     var Yq = bY(37822),
+       Qq = bY(7544),
+       bq = bY(12515),
+       lq = bY(37855);
```

#### 634. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6467` → after: `L6426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6426) · [Before (L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6467)

```diff
-           src: [...(0, zO.u)(pp).src],
+           src: [...(0, bq.s)(YY).src],
```

#### 635. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6472` → after: `L6431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6431) · [Before (L6472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6472)

```diff
-       return op.load = () => (op._preload = !0, (0, OO.g)(pp), gp()), op
+       return QY.load = () => (QY._preload = !0, (0, lq.e)(YY), bY()), QY
```

#### 636. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6500` → after: `L6459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6459) · [Before (L6500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6500)

```diff
-         (0, lZ.h)(pp)
+         (0, Vl.g)(YY)
```

#### 637. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6503` → after: `L6462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6462) · [Before (L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6503)

```diff
-         (0, IZ.e)(pp, op, gp)
+         (0, Bl.c)(YY, QY, bY)
```

#### 638. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6506` → after: `L6465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6465) · [Before (L6506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6506)

```diff
-     var lO = gp(41344);
+     var Vq = bY(41558);
```

#### 639. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6518` → after: `L6477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6477) · [Before (L6518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6518)

```diff
-         this.hidesHud !== pp && (this.hidesHud = pp, Ng.b.set({
+         this.hidesHud !== YY && (this.hidesHud = YY, Rb.d.set({
```

#### 640. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6540` → after: `L6499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6499) · [Before (L6540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6540)

```diff
-       Ng.b.get("scriptedCameraFacing") !== pp && Ng.b.set({
+       Rb.d.get("scriptedCameraFacing") !== YY && Rb.d.set({
```

#### 641. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6544-L6549` → after: `L6503-L6508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6503-L6508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6503-L6508) · [Before (L6544-L6549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6544-L6549)

```diff
-     var dO = gp(12488),
-       VO = gp(12404),
-       vO = gp(42964),
-       SO = gp(43269),
-       RO = gp(6047);
-     const FO = Object.entries(Cp.dc).reduce(((pp, op) => {
+     var xq = bY(12684),
+       Kq = bY(12597),
+       eq = bY(43208),
+       Dq = bY(43515),
+       Gq = bY(5916);
+     const Aq = Object.entries(FY.ic).reduce(((YY, QY) => {
```

#### 642. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6556` → after: `L6515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6515) · [Before (L6556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6556)

```diff
-       return 0 !== ((null !== (gp = pp.itemFlags[op]) && void 0 !== gp ? gp : 0) & Cp.yc.Stackable)
+       return 0 !== ((null !== (bY = YY.itemFlags[QY]) && void 0 !== bY ? bY : 0) & FY.Dc.Stackable)
```

#### 643. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6571` → after: `L6530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6530) · [Before (L6571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6571)

```diff
-           return gp === Cp.Dc ? void 0 : gp
+           return bY === FY.Ic ? void 0 : bY
```

#### 644. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6575` → after: `L6534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6534) · [Before (L6575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6575)

```diff
-           const Zp = null !== (gp = pp.itemHarvests[op]) && void 0 !== gp ? gp : 0;
+           const lY = null !== (bY = YY.itemHarvests[QY]) && void 0 !== bY ? bY : 0;
```

#### 645. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6580-L6581` → after: `L6539-L6540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6539-L6540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6539-L6540) · [Before (L6580-L6581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6580-L6581)

```diff
-           const Tp = null !== (gp = pp.itemLevels[op]) && void 0 !== gp ? gp : Cp.Dc;
-           return Tp !== Cp.Dc ? Tp : null !== (Zp = (0, lz.harvestsNullLevelOf)(op)) && void 0 !== Zp ? Zp : void 0
+           const HY = null !== (bY = YY.itemLevels[QY]) && void 0 !== bY ? bY : FY.Ic;
+           return HY !== FY.Ic ? HY : null !== (lY = (0, Vv.harvestsNullLevelOf)(QY)) && void 0 !== lY ? lY : void 0
```

#### 646. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6602` → after: `L6561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6561) · [Before (L6602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6602)

```diff
-           if (void 0 === op) throw new Error(`No item is named ${pp}, an item's root`);
+           if (void 0 === QY) throw new Error(`No item is named ${YY}, an item's root`);
```

#### 647. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6613-L6620` → after: `L6572-L6579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6572-L6579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6572-L6579) · [Before (L6613-L6620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6613-L6620)

```diff
-           blockFlags: JO(Tp, Cp.C.BYTES, Cp.C.flags),
-           blockHarvestTypes: JO(Tp, Cp.C.BYTES, Cp.C.harvestType),
-           blockHarvestLevels: JO(Tp, Cp.C.BYTES, Cp.C.harvestLevel),
-           blockAttachedTops: LO(Tp, Cp.C.BYTES, Cp.C.attachedTop),
-           itemFlags: JO(zp, Cp.zc.BYTES, Cp.zc.flags),
-           itemHarvests: JO(zp, Cp.zc.BYTES, Cp.zc.harvests),
-           itemLevels: JO(zp, Cp.zc.BYTES, Cp.zc.level)
-         }, (0, RO.k)(Object.freeze(Zp)), (0, SO.g)()
+           blockFlags: rq(HY, FY.D.BYTES, FY.D.flags),
+           blockHarvestTypes: rq(HY, FY.D.BYTES, FY.D.harvestType),
+           blockHarvestLevels: rq(HY, FY.D.BYTES, FY.D.harvestLevel),
+           blockAttachedTops: jq(HY, FY.D.BYTES, FY.D.attachedTop),
+           itemFlags: rq(vY, FY.Hc.BYTES, FY.Hc.flags),
+           itemHarvests: rq(vY, FY.Hc.BYTES, FY.Hc.harvests),
+           itemLevels: rq(vY, FY.Hc.BYTES, FY.Hc.level)
+         }, (0, Gq.j)(Object.freeze(lY)), (0, Dq.h)()
```

#### 648. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6623-L6625` → after: `L6582-L6584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6582-L6584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6582-L6584) · [Before (L6623-L6625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6623-L6625)

```diff
-         if ("number" === typeof pp) return void 0 === (0, RO.f)(pp) ? void 0 : pp;
-         const op = (0, RO.d)(pp);
-         return void 0 === op && yO.test(pp) ? void 0 === (0, RO.f)(+pp) ? void 0 : +pp : op
+         if ("number" === typeof YY) return void 0 === (0, Gq.g)(YY) ? void 0 : YY;
+         const QY = (0, Gq.c)(YY);
+         return void 0 === QY && mq.test(YY) ? void 0 === (0, Gq.g)(+YY) ? void 0 : +YY : QY
```

#### 649. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6628` → after: `L6587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6587) · [Before (L6628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6628)

```diff
-         if (!pp || pp === dO.c) return dO.g;
+         if (!YY || YY === xq.d) return xq.e;
```

#### 650. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6630` → after: `L6589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6589) · [Before (L6630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6630)

```diff
-         if (void 0 === op) throw new Error(`Item ${pp} not found in registry`);
+         if (void 0 === QY) throw new Error(`Item ${YY} not found in registry`);
```

#### 651. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6634` → after: `L6593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6593) · [Before (L6634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6634)

```diff
-         return 0 !== pp && void 0 !== (0, RO.f)(pp) ? this.metaOf(pp).rootId : pp
+         return 0 !== YY && void 0 !== (0, Gq.g)(YY) ? this.metaOf(YY).rootId : YY
```

#### 652. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6637` → after: `L6596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6596) · [Before (L6637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6637)

```diff
-         return this.metas[pp] ??= (0, VO.j)((0, RO.f)(pp), pp, this.rootIdOf, (0, lz.rootMetaDescOf)(pp))
+         return this.metas[YY] ??= (0, Kq.l)((0, Gq.g)(YY), YY, this.rootIdOf, (0, Vv.rootMetaDescOf)(YY))
```

#### 653. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6640` → after: `L6599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6599) · [Before (L6640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6640)

```diff
-         if (!pp || pp === dO.c) return 0;
+         if (!YY || YY === xq.d) return 0;
```

#### 654. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6642` → after: `L6601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6601) · [Before (L6642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6642)

```diff
-         if (void 0 === op) throw new Error(`Invalid block name. You sent ${pp}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
+         if (void 0 === QY) throw new Error(`Invalid block name. You sent ${YY}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
```

#### 655. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6646` → after: `L6605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6605) · [Before (L6646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6646)

```diff
-         if (!pp || pp === dO.c) return dO.c;
+         if (!YY || YY === xq.d) return xq.d;
```

#### 656. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6648-L6649` → after: `L6607-L6608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6607-L6608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6607-L6608) · [Before (L6648-L6649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6648-L6649)

```diff
-         if (void 0 === op) throw new Error(`Item ${pp} not found in registry`);
-         return (0, RO.f)(op)
+         if (void 0 === QY) throw new Error(`Item ${YY} not found in registry`);
+         return (0, Gq.g)(QY)
```

#### 657. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6653` → after: `L6612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6612) · [Before (L6653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6653)

```diff
-         if (pp === dO.c) return 0;
+         if (YY === xq.d) return 0;
```

#### 658. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6657-L6658` → after: `L6616-L6617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6616-L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6616-L6617) · [Before (L6657-L6658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6657-L6658)

```diff
-             Zp = op > 0 ? (0, RO.d)(pp.slice(0, op)) : void 0;
-           gp = void 0 !== Zp && this.isBlockId(Zp) && (0, lz.rootMetaDescOf)(Zp) === pp ? Zp : void 0
+             lY = QY > 0 ? (0, Gq.c)(YY.slice(0, QY)) : void 0;
+           bY = void 0 !== lY && this.isBlockId(lY) && (0, Vv.rootMetaDescOf)(lY) === YY ? lY : void 0
```

#### 659. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6661` → after: `L6620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6620) · [Before (L6661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6661)

```diff
-         if (!op) throw new Error(`Invalid block name. You sent ${pp}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
+         if (!QY) throw new Error(`Invalid block name. You sent ${YY}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
```

#### 660. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6668` → after: `L6627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6627) · [Before (L6668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6668)

```diff
-         return 0 !== pp && (0, RO.f)(pp) || dO.c
+         return 0 !== YY && (0, Gq.g)(YY) || xq.d
```

#### 661. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6676` → after: `L6635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6635) · [Before (L6676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6676)

```diff
-           name: (0, RO.f)(op),
+           name: (0, Gq.g)(QY),
```

#### 662. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6686` → after: `L6645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6645) · [Before (L6686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6686)

```diff
-         if (vO.d.has(op)) {
+         if (eq.c.has(QY)) {
```

#### 663. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6688` → after: `L6647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6647) · [Before (L6688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6688)

```diff
-             Zp = this.options.get((0, vO.e)(gp, op));
+             lY = this.options.get((0, eq.d)(bY, QY));
```

#### 664. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6702-L6703` → after: `L6661-L6662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6661-L6662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6661-L6662) · [Before (L6702-L6703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6702-L6703)

```diff
-           throw new Error(`ClientApi.${pp} is not available yet in the wasm client (${op})`)
-         }(`getItemStat("${pp}")`, `a table of the stat: the wasm client answers ${Object.keys(sO).join(", ")}`), op
+           throw new Error(`ClientApi.${YY} is not available yet in the wasm client (${QY})`)
+         }(`getItemStat("${YY}")`, `a table of the stat: the wasm client answers ${Object.keys(Pq).join(", ")}`), QY
```

#### 665. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6708` → after: `L6667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6667) · [Before (L6708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6708)

```diff
-         return null !== Tp && void 0 !== Tp || "displayName" !== op ? Tp : this.getItemName(pp)
+         return null !== HY && void 0 !== HY || "displayName" !== QY ? HY : this.getItemName(YY)
```

#### 666. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6714` → after: `L6673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6673) · [Before (L6714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6714)

```diff
-         return this.getClientOption(`${pp}GunStats`)
+         return this.getClientOption(`${YY}GunStats`)
```

#### 667. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6721` → after: `L6680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6680) · [Before (L6721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6721)

```diff
-         return 0 !== ((null !== (op = this.props.blockFlags[pp]) && void 0 !== op ? op : 0) & Cp.A.Solid)
+         return 0 !== ((null !== (QY = this.props.blockFlags[YY]) && void 0 !== QY ? QY : 0) & FY.B.Solid)
```

#### 668. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6728` → after: `L6687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6687) · [Before (L6728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6728)

```diff
-         return 0 !== ((null !== (op = this.props.blockFlags[pp]) && void 0 !== op ? op : 0) & Cp.A.Fluid)
+         return 0 !== ((null !== (QY = this.props.blockFlags[YY]) && void 0 !== QY ? QY : 0) & FY.B.Fluid)
```

#### 669. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6732` → after: `L6691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6691) · [Before (L6732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6732)

```diff
-         return 0 !== ((null !== (op = this.props.blockFlags[pp]) && void 0 !== op ? op : 0) & Cp.A.PlaceOver)
+         return 0 !== ((null !== (QY = this.props.blockFlags[YY]) && void 0 !== QY ? QY : 0) & FY.B.PlaceOver)
```

#### 670. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6736` → after: `L6695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6695) · [Before (L6736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6736)

```diff
-         return null !== (op = this.props.blockAttachedTops[pp]) && void 0 !== op ? op : 0
+         return null !== (QY = this.props.blockAttachedTops[YY]) && void 0 !== QY ? QY : 0
```

#### 671. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6753-L6755` → after: `L6712-L6714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6712-L6714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6712-L6714) · [Before (L6753-L6755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6753-L6755)

```diff
-               for (let pp = 0; pp + Cp.Jd.BYTES <= zp; pp += Cp.Jd.BYTES) Dp.push(Object.freeze({
-                 item: op.nameOfId(Cp.Jd.item(Op, pp)),
-                 amt: Cp.Jd.amount(Op, pp)
+               for (let YY = 0; YY + FY.de.BYTES <= vY; YY += FY.de.BYTES) BY.push(Object.freeze({
+                 item: QY.nameOfId(FY.de.item(qY, YY)),
+                 amt: FY.de.amount(qY, YY)
```

#### 672. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6775-L6781` → after: `L6734-L6740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6734-L6740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6734-L6740) · [Before (L6775-L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6775-L6781)

```diff
-     var XO = gp(40889),
-       mO = gp(38154),
-       WO = gp(38556),
-       cO = gp(11990),
-       GO = gp(41261),
-       wO = gp(41886),
-       PO = gp(54222);
+     var dq = bY(41085),
+       gq = bY(38313),
+       zq = bY(38686),
+       iq = bY(12191),
+       uq = bY(41476),
+       Oq = bY(42157),
+       Wq = bY(54395);
```

#### 673. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6789` → after: `L6748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6748) · [Before (L6789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6789)

```diff
-       return op.byteLength < jp.Zc ? op : op.subarray(0, jp.Zc - 1)
+       return QY.byteLength < CY.Kc ? QY : QY.subarray(0, CY.Kc - 1)
```

#### 674. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6797` → after: `L6756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6756) · [Before (L6797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6797)

```diff
-         this.keyframesVersion = HO, this.reloadFrom = null !== (pp = null === (op = this.view()) || void 0 === op ? void 0 : op.version) && void 0 !== pp ? pp : HO
+         this.keyframesVersion = tq, this.reloadFrom = null !== (YY = null === (QY = this.view()) || void 0 === QY ? void 0 : QY.version) && void 0 !== YY ? YY : tq
```

#### 675. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6800` → after: `L6759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6759) · [Before (L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6800)

```diff
-         const op = 1 === this.deps.core.Fpp(pp);
+         const QY = 1 === this.deps.core.LQY(YY);
```

#### 676. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6822` → after: `L6781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6781) · [Before (L6822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6822)

```diff
-         this.deps.replay.setCameraMode(PO.e.indexOf(pp))
+         this.deps.replay.setCameraMode(Wq.b.indexOf(YY))
```

#### 677. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6826` → after: `L6785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6785) · [Before (L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6826)

```diff
-         const op = Cp.u.replayViewPtr(this.deps.apiView(), 0);
+         const QY = FY.v.replayViewPtr(this.deps.apiView(), 0);
```

#### 678. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6828-L6829` → after: `L6787-L6788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6787-L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6787-L6788) · [Before (L6828-L6829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6828-L6829)

```diff
-         const gp = new DataView(this.deps.buffer(), op, Cp.Dd.BYTES),
-           Zp = Cp.Dd.version(gp, 0),
+         const bY = new DataView(this.deps.buffer(), QY, FY.Vd.BYTES),
+           lY = FY.Vd.version(bY, 0),
```

#### 679. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6832` → after: `L6791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6791) · [Before (L6832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6832)

```diff
-         const zp = Cp.Dd.markIn(gp, 0),
+         const vY = FY.Vd.markIn(bY, 0),
```

#### 680. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6835-L6840` → after: `L6794-L6799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6794-L6799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6794-L6799) · [Before (L6835-L6840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6835-L6840)

```diff
-             state: Cp.Dd.state(gp, 0),
-             cameraMode: null !== (pp = PO.e[Cp.Dd.cameraMode(gp, 0)]) && void 0 !== pp ? pp : "recording",
-             Ll: Cp.Dd.Ll(gp, 0),
-             totalTicks: Cp.Dd.totalTicks(gp, 0),
-             speed: Cp.Dd.speed(gp, 0),
-             mark: zp === Cp.Ad ? null : {
+             state: FY.Vd.state(bY, 0),
+             cameraMode: null !== (YY = Wq.b[FY.Vd.cameraMode(bY, 0)]) && void 0 !== YY ? YY : "recording",
+             AZ: FY.Vd.AZ(bY, 0),
+             totalTicks: FY.Vd.totalTicks(bY, 0),
+             speed: FY.Vd.speed(bY, 0),
+             mark: vY === FY.Rd ? null : {
```

#### 681. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6842` → after: `L6801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6801) · [Before (L6842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6842)

```diff
-               outTick: Cp.Dd.markOut(gp, 0)
+               outTick: FY.Vd.markOut(bY, 0)
```

#### 682. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6844` → after: `L6803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6803) · [Before (L6844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6844)

```diff
-             editVersion: Cp.Dd.editVersion(gp, 0)
+             editVersion: FY.Vd.editVersion(bY, 0)
```

#### 683. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6852` → after: `L6811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6811) · [Before (L6852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6852)

```diff
-         const op = this.reloadFrom === HO && pp.state !== jp.Bd.Cropping && pp.state !== jp.Bd.None,
+         const QY = this.reloadFrom === tq && YY.state !== CY.qd.Cropping && YY.state !== CY.qd.None,
```

#### 684. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6857` → after: `L6816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6816) · [Before (L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6857)

```diff
-         } = this.deps, Tp = Zp.Opp(), zp = Zp.nb(), Op = [];
+         } = this.deps, HY = lY.qQY(), vY = lY.uf(), qY = [];
```

#### 685. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6859` → after: `L6818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6818) · [Before (L6859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6859)

```diff
-           const pp = new DataView(this.deps.buffer(), zp, Tp * jp.Oc);
+           const YY = new DataView(this.deps.buffer(), vY, HY * CY.vc);
```

#### 686. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6861` → after: `L6820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6820) · [Before (L6861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6861)

```diff
-             const gp = op * jp.Oc,
+             const bY = QY * CY.vc,
```

#### 687. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6864-L6867` → after: `L6823-L6826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6823-L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6823-L6826) · [Before (L6864-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6864-L6867)

```diff
-               Ll: pp.getUint32(gp + jp.Vc, !0),
-               position: [Zp(jp.Rc), Zp(jp.Rc + 8), Zp(jp.Rc + 16)],
-               direction: [Zp(jp.Pc), Zp(jp.Pc + 8), Zp(jp.Pc + 16)],
-               easing: [Zp(jp.Qc), Zp(jp.Qc + 8), Zp(jp.Qc + 16), Zp(jp.Qc + 24)]
+               AZ: YY.getUint32(bY + CY.Ic, !0),
+               position: [lY(CY.Ec), lY(CY.Ec + 8), lY(CY.Ec + 16)],
+               direction: [lY(CY.xc), lY(CY.xc + 8), lY(CY.xc + 16)],
+               easing: [lY(CY.Bc), lY(CY.Bc + 8), lY(CY.Bc + 16), lY(CY.Bc + 24)]
```

#### 688. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6875` → after: `L6834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6834) · [Before (L6875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6875)

```diff
-           op = [Cp.u.eye(pp, 0, 0), Cp.u.eye(pp, 0, 1), Cp.u.eye(pp, 0, 2)];
+           QY = [FY.v.eye(YY, 0, 0), FY.v.eye(YY, 0, 1), FY.v.eye(YY, 0, 2)];
```

#### 689. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6879` → after: `L6838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6838) · [Before (L6879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6879)

```diff
-         }(Cp.u.heading(pp, 0), Cp.u.pitch(pp, 0)))
+         }(FY.v.heading(YY, 0), FY.v.pitch(YY, 0)))
```

#### 690. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6882` → after: `L6841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6841) · [Before (L6882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6882)

```diff
-         return this.deps.replay.setKeyframe(pp.Ll, Float64Array.from([...pp.position, ...pp.direction, ...pp.easing]))
+         return this.deps.replay.setKeyframe(YY.AZ, Float64Array.from([...YY.position, ...YY.direction, ...YY.easing]))
```

#### 691. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6892` → after: `L6851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6851) · [Before (L6892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6892)

```diff
-         return this.deps.replay.setMark(null !== (op = null === pp || void 0 === pp ? void 0 : pp.inTick) && void 0 !== op ? op : -1, null !== (gp = null === pp || void 0 === pp ? void 0 : pp.outTick) && void 0 !== gp ? gp : -1)
+         return this.deps.replay.setMark(null !== (QY = null === YY || void 0 === YY ? void 0 : YY.inTick) && void 0 !== QY ? QY : -1, null !== (bY = null === YY || void 0 === YY ? void 0 : YY.outTick) && void 0 !== bY ? bY : -1)
```

#### 692. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6909` → after: `L6868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6868) · [Before (L6909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6909)

```diff
-         return null !== gp && (0, Cp.rf)(gp, 0, pp, null === op ? uO : YO.encode(op))
+         return null !== bY && (0, FY.Of)(bY, 0, YY, null === QY ? Eq : Uq.encode(QY))
```

#### 693. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6914` → after: `L6873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6873) · [Before (L6914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6914)

```diff
-         return null !== Tp && (0, Cp.lf)(Tp, 0, op, gp, zp, YO.encode(pp))
+         return null !== HY && (0, FY.Lf)(HY, 0, QY, bY, vY, Uq.encode(YY))
```

#### 694. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6918` → after: `L6877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6877) · [Before (L6918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6918)

```diff
-         return null !== Tp && (0, Cp.uf)(Tp, 0, pp, op, Math.max(0, gp), YO.encode(Zp))
+         return null !== HY && (0, FY.Rf)(HY, 0, YY, QY, Math.max(0, bY), Uq.encode(lY))
```

#### 695. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6926` → after: `L6885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6885) · [Before (L6926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6926)

```diff
-                 return pp + gz.xb + (null !== (gp = null === op || void 0 === op ? void 0 : op.byteLength) && void 0 !== gp ? gp : 0)
+                 return YY + kH.Cb + (null !== (bY = null === QY || void 0 === QY ? void 0 : QY.byteLength) && void 0 !== bY ? bY : 0)
```

#### 696. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6933` → after: `L6892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6892) · [Before (L6933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6933)

```diff
-               Zp.setUint16(Tp, null !== (zp = null === Op || void 0 === Op ? void 0 : Op.byteLength) && void 0 !== zp ? zp : jp.Zc, !0), Tp += gz.xb, null !== Op && (gp.set(Op, Tp), Tp += Op.byteLength)
+               lY.setUint16(HY, null !== (vY = null === qY || void 0 === qY ? void 0 : qY.byteLength) && void 0 !== vY ? vY : CY.Kc, !0), HY += kH.Cb, null !== qY && (bY.set(qY, HY), HY += qY.byteLength)
```

#### 697. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6937` → after: `L6896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6896) · [Before (L6937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6937)

```diff
-         return null !== zp && (0, Cp.of)(zp, 0, null !== (Zp = pp.id) && void 0 !== Zp ? Zp : Cp.Sc, null !== (Tp = op.id) && void 0 !== Tp ? Tp : Cp.Sc, Op)
+         return null !== vY && (0, FY.Mf)(vY, 0, null !== (lY = YY.id) && void 0 !== lY ? lY : FY.gd, null !== (HY = QY.id) && void 0 !== HY ? HY : FY.gd, qY)
```

#### 698. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6948` → after: `L6907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6907) · [Before (L6948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6948)

```diff
-         this.deps.core.gpp()
+         this.deps.core.bQY()
```

#### 699. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6961` → after: `L6920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6920) · [Before (L6961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6961)

```diff
-         this.deps = pp, this.state = Iz.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (op = pp.now) && void 0 !== op ? op : () => performance.now()
+         this.deps = YY, this.state = Bv.e, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (QY = YY.now) && void 0 !== QY ? QY : () => performance.now()
```

#### 700. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6972` → after: `L6931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6931) · [Before (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6972)

```diff
-         this.live && (this.viewerShown(!0 === (null === (op = (gp = this.deps).viewerOpen) || void 0 === op ? void 0 : op.call(gp))), this.deps.client.recorderSession(pp, (0, PO.h)()))
+         this.live && (this.viewerShown(!0 === (null === (QY = (bY = this.deps).viewerOpen) || void 0 === QY ? void 0 : QY.call(bY))), this.deps.client.recorderSession(YY, (0, Wq.e)()))
```

#### 701. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6979` → after: `L6938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6938) · [Before (L6979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6979)

```diff
-         this.live && (this.state.recording || !0 !== (null === (pp = (op = this.deps).viewerOpen) || void 0 === pp ? void 0 : pp.call(op))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(jp.md.ToggleRecording)) : this. … [truncated]
+         this.live && (this.state.recording || !0 !== (null === (YY = (QY = this.deps).viewerOpen) || void 0 === YY ? void 0 : YY.call(QY))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(CY.Zc.ToggleRecording)) : this. … [truncated]
```

#### 702. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6982` → after: `L6941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6941) · [Before (L6982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6982)

```diff
-         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(jp.md.SaveClip) : this.deps.notify(cO.c.appCantSave) : this.deps.notify(cO.c.clippingNotOn)
+         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(CY.Zc.SaveClip) : this.deps.notify(iq.e.appCantSave) : this.deps.notify(iq.e.clippingNotOn)
```

#### 703. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6985` → after: `L6944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6944) · [Before (L6985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6985)

```diff
-         this.live && this.deps.client.recorderControl(pp ? jp.md.ViewerOpened : jp.md.ViewerClosed)
+         this.live && this.deps.client.recorderControl(YY ? CY.Zc.ViewerOpened : CY.Zc.ViewerClosed)
```

#### 704. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7011` → after: `L6970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6970) · [Before (L7011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7011)

```diff
-         this.deps.client.recorderOption(pp, void 0 === op || null === op ? null : null !== (gp = JSON.stringify(op)) && void 0 !== gp ? gp : null)
+         this.deps.client.recorderOption(YY, void 0 === QY || null === QY ? null : null !== (bY = JSON.stringify(QY)) && void 0 !== bY ? bY : null)
```

#### 705. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7040` → after: `L6999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6999) · [Before (L7040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7040)

```diff
-         } = this.deps, Tp = cO.c;
+         } = this.deps, HY = iq.e;
```

#### 706. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7042` → after: `L7001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7001) · [Before (L7042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7042)

```diff
-           case jp.ld.RecordingStarted:
+           case CY.Wc.RecordingStarted:
```

#### 707. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7049-L7050` → after: `L7008-L7009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7008-L7009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7008-L7009) · [Before (L7049-L7050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7049-L7050)

```diff
-           case jp.ld.RecordingStopped:
-             this.stopRecording(), this.deps.canDownload() && Zp(Tp.recordingStopped), this.saveState(jp.td.Recording, "saving");
+           case CY.Wc.RecordingStopped:
+             this.stopRecording(), this.deps.canDownload() && lY(HY.recordingStopped), this.saveState(CY.hd.Recording, "saving");
```

#### 708. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7052` → after: `L7011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7011) · [Before (L7052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7052)

```diff
-           case jp.ld.RecordingDiscarded:
+           case CY.Wc.RecordingDiscarded:
```

#### 709. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7055` → after: `L7014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7014) · [Before (L7055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7055)

```diff
-           case jp.ld.RecordingTurnedOff:
+           case CY.Wc.RecordingTurnedOff:
```

#### 710. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7058` → after: `L7017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7017) · [Before (L7058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7058)

```diff
-           case jp.ld.LimitReached:
+           case CY.Wc.LimitReached:
```

#### 711. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7061-L7062` → after: `L7020-L7021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7020-L7021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7020-L7021) · [Before (L7061-L7062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7061-L7062)

```diff
-           case jp.ld.ClipSaved:
-             this.saveState(jp.td.Clip, "saving");
+           case CY.Wc.ClipSaved:
+             this.saveState(CY.hd.Clip, "saving");
```

#### 712. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7064` → after: `L7023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7023) · [Before (L7064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7064)

```diff
-           case jp.ld.ClipEmpty:
+           case CY.Wc.ClipEmpty:
```

#### 713. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7067` → after: `L7026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7026) · [Before (L7067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7067)

```diff
-           case jp.ld.ClippingNotOn:
+           case CY.Wc.ClippingNotOn:
```

#### 714. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7070` → after: `L7029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7029) · [Before (L7070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7070)

```diff
-           case jp.ld.Disallowed:
+           case CY.Wc.Disallowed:
```

#### 715. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7073` → after: `L7032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7032) · [Before (L7073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7073)

```diff
-           case jp.ld.ClippingOn:
+           case CY.Wc.ClippingOn:
```

#### 716. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7080` → after: `L7039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7039) · [Before (L7080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7080)

```diff
-           case jp.ld.ClippingOff:
+           case CY.Wc.ClippingOff:
```

#### 717. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7087` → after: `L7046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7046) · [Before (L7087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7087)

```diff
-           case jp.ld.ClipSettingsChanged:
+           case CY.Wc.ClipSettingsChanged:
```

#### 718. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7093` → after: `L7052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7052) · [Before (L7093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7093)

```diff
-           case jp.ld.SaveBusy:
+           case CY.Wc.SaveBusy:
```

#### 719. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7096` → after: `L7055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7055) · [Before (L7096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7096)

```diff
-           case jp.ld.CloseViewerFirst:
+           case CY.Wc.CloseViewerFirst:
```

#### 720. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7101-L7102` → after: `L7060-L7061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7060-L7061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7060-L7061) · [Before (L7101-L7102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7101-L7102)

```diff
-         if (!this.deps.canDownload()) return this.saveState(pp, "failed"), void this.deps.notify(cO.c.appCantSave);
-         this.deps.download(op), this.saveState(pp, "done"), this.deps.notify(pp === jp.td.Clip ? cO.c.clipSaved : cO.c.recordingSaved)
+         if (!this.deps.canDownload()) return this.saveState(YY, "failed"), void this.deps.notify(iq.e.appCantSave);
+         this.deps.download(QY), this.saveState(YY, "done"), this.deps.notify(YY === CY.hd.Clip ? iq.e.clipSaved : iq.e.recordingSaved)
```

#### 721. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7105` → after: `L7064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7064) · [Before (L7105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7105)

```diff
-         this.saveState(pp, "failed"), this.deps.notify(pp === jp.td.Clip ? cO.c.clipFailed : cO.c.recordingFailed)
+         this.saveState(YY, "failed"), this.deps.notify(YY === CY.hd.Clip ? iq.e.clipFailed : iq.e.recordingFailed)
```

#### 722. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7108` → after: `L7067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7067) · [Before (L7108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7108)

```diff
-         this.recordingSince = null, this.clipTickPending = !1, this.set(Iz.c)
+         this.recordingSince = null, this.clipTickPending = !1, this.set(Bv.e)
```

#### 723. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7130` → after: `L7089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7089) · [Before (L7130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7130)

```diff
-         if (op + gz.xb > gp) return null;
+         if (QY + kH.Cb > bY) return null;
```

#### 724. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7132` → after: `L7091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7091) · [Before (L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7132)

```diff
-         if (op += gz.xb, Zp !== jp.Zc) {
+         if (QY += kH.Cb, lY !== CY.Kc) {
```

#### 725. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7137` → after: `L7096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7096) · [Before (L7137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7137)

```diff
-       return op === gp ? Tp : null
+       return QY === bY ? HY : null
```

#### 726. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7154` → after: `L7113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7113) · [Before (L7154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7154)

```diff
-               case jp.ud.Cleared:
+               case CY.id.Cleared:
```

#### 727. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7156` → after: `L7115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7115) · [Before (L7156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7156)

```diff
-               case jp.ud.Text:
+               case CY.id.Text:
```

#### 728. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7158` → after: `L7117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7117) · [Before (L7158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7158)

```diff
-               case jp.ud.Int:
+               case CY.id.Int:
```

#### 729. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7160` → after: `L7119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7119) · [Before (L7160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7160)

```diff
-               case jp.ud.Double:
+               case CY.id.Double:
```

#### 730. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7175` → after: `L7134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7134) · [Before (L7175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7175)

```diff
-               case jp.yd.FlyingText: {
+               case CY.md.FlyingText: {
```

#### 731. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7179-L7180` → after: `L7138-L7139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7138-L7139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7138-L7139) · [Before (L7179-L7180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7179-L7180)

```diff
-                   Xp: gp,
-                   np: Zp,
+                   gY: bY,
+                   dY: lY,
```

#### 732. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7185` → after: `L7144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7144) · [Before (L7185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7185)

```diff
-               case jp.yd.PlayerKilled: {
+               case CY.md.PlayerKilled: {
```

#### 733. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7195` → after: `L7154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7154) · [Before (L7195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7195)

```diff
-               case jp.yd.Killfeed: {
+               case CY.md.Killfeed: {
```

#### 734. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7237` → after: `L7196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7196) · [Before (L7237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7237)

```diff
-       return (pp, op, zp, Op) => !(pp < jp.ab.ReplayFailed || pp > jp.ab.RecorderEvent) && (gp = op, Zp = !0, (0, Cp._d)(pp, op, zp, Op, Tp) && Zp)
+       return (YY, QY, vY, qY) => !(YY < CY.Q.ReplayFailed || YY > CY.Q.RecorderEvent) && (bY = QY, lY = !0, (0, FY.qe)(YY, QY, vY, qY, HY) && lY)
```

#### 735. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7253` → after: `L7212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7212) · [Before (L7253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7253)

```diff
-               if (Tp + jp.Z > gp.byteLength) throw new Error(`the recorder module's events end mid-head at ${Tp}`);
+               if (HY + CY.P > bY.byteLength) throw new Error(`the recorder module's events end mid-head at ${HY}`);
```

#### 736. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7257-L7259` → after: `L7216-L7218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7216-L7218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7216-L7218) · [Before (L7257-L7259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7257-L7259)

```diff
-                 Dp = Tp + jp.Z;
-               if (Dp + Op > gp.byteLength || !op(zp, Zp, Dp, Op)) throw new Error(`the recorder module wrote a malformed event ${zp} (${Op} bytes) at ${Tp}`);
-               Tp = Dp + (0, jp.Fe)(Op)
+                 BY = HY + CY.P;
+               if (BY + qY > bY.byteLength || !QY(vY, lY, BY, qY)) throw new Error(`the recorder module wrote a malformed event ${vY} (${qY} bytes) at ${HY}`);
+               HY = BY + (0, CY.Be)(qY)
```

#### 737. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7277` → after: `L7236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7236) · [Before (L7277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7277)

```diff
-         const gp = null !== (op = this.parts.get(pp.save)) && void 0 !== op ? op : [];
+         const bY = null !== (QY = this.parts.get(YY.save)) && void 0 !== QY ? QY : [];
```

#### 738. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7301` → after: `L7260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7260) · [Before (L7301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7301)

```diff
-       return gp.e(83).then((() => gp(65156)))
+       return bY.e(83).then((() => bY(65434)))
```

#### 739. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7322` → after: `L7281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7281) · [Before (L7322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7322)

```diff
-           canDownload: null !== (op = pp.canDownload) && void 0 !== op ? op : () => !0,
+           canDownload: null !== (QY = YY.canDownload) && void 0 !== QY ? QY : () => !0,
```

#### 740. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7328` → after: `L7287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7287) · [Before (L7328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7328)

```diff
-             op === jp.td.Edited ? null === (Zp = this.viewer) || void 0 === Zp || Zp.saveDone(gp) : this.recorder.fileReady(op, gp)
+             QY === CY.hd.Edited ? null === (lY = this.viewer) || void 0 === lY || lY.saveDone(bY) : this.recorder.fileReady(QY, bY)
```

#### 741. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7360` → after: `L7319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7319) · [Before (L7360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7360)

```diff
-               case jp.ld.FileDiscarded:
+               case CY.Wc.FileDiscarded:
```

#### 742. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7363` → after: `L7322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7322) · [Before (L7363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7363)

```diff
-               case jp.ld.SaveFailed:
+               case CY.Wc.SaveFailed:
```

#### 743. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7366` → after: `L7325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7325) · [Before (L7366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7366)

```diff
-               case jp.ld.SaveBusy:
+               case CY.Wc.SaveBusy:
```

#### 744. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7389` → after: `L7348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7348) · [Before (L7389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7389)

```diff
-         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (pp = this.deps.loadViewer) && void 0 !== pp ? pp : pD)().catch((pp => {
+         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (YY = this.deps.loadViewer) && void 0 !== YY ? YY : Sq)().catch((YY => {
```

#### 745. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7407` → after: `L7366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7366) · [Before (L7407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7407)

```diff
-           pp > 0 && this.recorder.Ll()
+           YY > 0 && this.recorder.AZ()
```

#### 746. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7419` → after: `L7378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7378) · [Before (L7419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7419)

```diff
-         pp === jp.td.Edited ? null === (op = this.viewer) || void 0 === op || op.saveFailed(!1) : this.recorder.failed(pp)
+         YY === CY.hd.Edited ? null === (QY = this.viewer) || void 0 === QY || QY.saveFailed(!1) : this.recorder.failed(YY)
```

#### 747. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7422-L7425` → after: `L7381-L7384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7381-L7384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7381-L7384) · [Before (L7422-L7425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7422-L7425)

```diff
-     var gD = gp(42921),
-       ZD = gp(42936),
-       TD = gp(7427),
-       zD = gp(43105);
+     var kq = bY(43175),
+       YB = bY(43187),
+       QB = bY(7471),
+       bB = bY(43352);
```

#### 748. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7432` → after: `L7391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7391) · [Before (L7432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7432)

```diff
-         const gp = (0, Fg.n)(0, performance.now()),
+         const bY = (0, Ab.k)(0, performance.now()),
```

#### 749. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7434-L7435` → after: `L7393-L7394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7393-L7394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7393-L7394) · [Before (L7434-L7435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7434-L7435)

```diff
-         (0, zD.k)((() => {
-           (0, Fg.u)(jp.Cb.MouseDown, 0, 0, 0, gp), (0, Fg.u)(jp.Cb.MouseMove, 0, pp * Zp, op * Zp, 0), (0, Fg.u)(jp.Cb.MouseUp, 0, 0, 0, gp)
+         (0, bB.i)((() => {
+           (0, Ab.q)(CY.lb.MouseDown, 0, 0, 0, bY), (0, Ab.q)(CY.lb.MouseMove, 0, YY * lY, QY * lY, 0), (0, Ab.q)(CY.lb.MouseUp, 0, 0, 0, bY)
```

#### 750. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7440` → after: `L7399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7399) · [Before (L7440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7440)

```diff
-         this.analogue[0] = null !== (op = null === pp || void 0 === pp ? void 0 : pp.x) && void 0 !== op ? op : 0, this.analogue[1] = null !== (gp = null === pp || void 0 === pp ? void 0 : pp.y) && void 0 !== gp ? gp : 0, this.send()
+         this.analogue[0] = null !== (QY = null === YY || void 0 === YY ? void 0 : YY.x) && void 0 !== QY ? QY : 0, this.analogue[1] = null !== (bY = null === YY || void 0 === YY ? void 0 : YY.y) && void 0 !== bY ? bY : 0, this.send()
```

#### 751. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7443-L7444` → after: `L7402-L7403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7402-L7403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7402-L7403) · [Before (L7443-L7444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7443-L7444)

```diff
-         const gp = "freeCamUp" === pp ? Cp.Tb.Up : Cp.Tb.Down;
-         this.keys = op ? this.keys | gp : this.keys & ~gp, this.send()
+         const bY = "freeCamUp" === YY ? FY.Xb.Up : FY.Xb.Down;
+         this.keys = QY ? this.keys | bY : this.keys & ~bY, this.send()
```

#### 752. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7451` → after: `L7410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7410) · [Before (L7451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7451)

```diff
-         this.unsent = null !== pp && !(0, Cp.ue)(pp, 0, this.analogue, this.keys)
+         this.unsent = null !== YY && !(0, FY.Oe)(YY, 0, this.analogue, this.keys)
```

#### 753. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7454-L7461` → after: `L7413-L7420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7413-L7420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7413-L7420) · [Before (L7454-L7461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7454-L7461)

```diff
-     var DD = gp(6319),
-       aD = gp(1198),
-       BD = gp(988),
-       ID = gp(106),
-       lD = gp(12030),
-       bD = gp(38057),
-       jD = gp(11867),
-       qD = gp(5657);
+     var HB = bY(6257),
+       vB = bY(1192),
+       qB = bY(978),
+       BB = bY(105),
+       VB = bY(12235),
+       yB = bY(38225),
+       pB = bY(12052),
+       ZB = bY(5570);
```

#### 754. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7464-L7465` → after: `L7423-L7424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7423-L7424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7423-L7424) · [Before (L7464-L7465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7464-L7465)

```diff
-       const pp = Ng.b.get("clientEscMenuOptions"),
-         op = (0, aD.r)(pp);
+       const YY = Rb.d.get("clientEscMenuOptions"),
+         QY = (0, vB.v)(YY);
```

#### 755. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7467` → after: `L7426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7426) · [Before (L7467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7467)

```diff
-         mouse: (0, ID.isMobile)() ? op : pp.mouseSensitivity,
+         mouse: (0, BB.isMobile)() ? QY : YY.mouseSensitivity,
```

#### 756. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7474` → after: `L7433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7433) · [Before (L7474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7474)

```diff
-       const pp = (0, lD.e)(),
+       const YY = (0, VB.c)(),
```

#### 757. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7476` → after: `L7435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7435) · [Before (L7476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7476)

```diff
-       return op > 0 ? pp / op : 1
+       return QY > 0 ? YY / QY : 1
```

#### 758. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7481` → after: `L7440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7440) · [Before (L7481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7481)

```diff
-         pp.setSoundPrefs(Ng.b.get("soundVolume"), Ng.b.get("soundOnFromAd"))
+         YY.setSoundPrefs(Rb.d.get("soundVolume"), Rb.d.get("soundOnFromAd"))
```

#### 759. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7490` → after: `L7449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7449) · [Before (L7490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7490)

```diff
-         } = Ng.b.get("clientEscMenuOptions"), Op = {
+         } = Rb.d.get("clientEscMenuOptions"), qY = {
```

#### 760. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7495` → after: `L7454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7454) · [Before (L7495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7495)

```diff
-           cellLight: (0, DD.h)("cellLight") ? (0, DD.h)("cellLightUnlit") ? "all" : "lit" : "off"
+           cellLight: (0, HB.m)("cellLight") ? (0, HB.m)("cellLightUnlit") ? "all" : "lit" : "off"
```

#### 761. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7497` → after: `L7456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7456) · [Before (L7497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7497)

```diff
-         gp && (0, jp.ve)(gp) === (0, jp.ve)(Op) && gp.fogChunks === Tp || (gp = Op, pp.setEnvPrefs(gp))
+         bY && (0, CY.me)(bY) === (0, CY.me)(qY) && bY.fogChunks === HY || (bY = qY, YY.setEnvPrefs(bY))
```

#### 762. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7502` → after: `L7461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7461) · [Before (L7502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7502)

```diff
-           const pp = Ng.b.get("clientEscMenuOptions");
+           const YY = Rb.d.get("clientEscMenuOptions");
```

#### 763. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7504` → after: `L7463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7463) · [Before (L7504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7504)

```diff
-             nametagsHidden: Ng.b.get("areNametagsHidden"),
+             nametagsHidden: Rb.d.get("areNametagsHidden"),
```

#### 764. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7508` → after: `L7467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7467) · [Before (L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7508)

```diff
-             ezTowering: pp.ezTowering ? (0, BD.e)() : null,
+             ezTowering: YY.ezTowering ? (0, qB.f)() : null,
```

#### 765. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7511` → after: `L7470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7470) · [Before (L7511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7511)

```diff
-             touchWalk: !(0, jD.i)(),
+             touchWalk: !(0, pB.h)(),
```

#### 766. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7513-L7514` → after: `L7472-L7473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7472-L7473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7472-L7473) · [Before (L7513-L7514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7513-L7514)

```diff
-             nametagCutDistance: (0, bD.e)(),
-             plainOthers: (0, qD.l)()
+             nametagCutDistance: (0, yB.d)(),
+             plainOthers: (0, ZB.k)()
```

#### 767. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7517` → after: `L7476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7476) · [Before (L7517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7517)

```diff
-         (0, zp.wd)(Tp, op) || (Tp = op, pp.setUiPrefs(op))
+         (0, vY.Cd)(HY, QY) || (HY = QY, YY.setUiPrefs(QY))
```

#### 768. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7522` → after: `L7481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7481) · [Before (L7522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7522)

```diff
-         (0, zp.wd)(ap, op) || (ap = op, pp.setLookPrefs(op))
+         (0, vY.Cd)(VY, QY) || (VY = QY, YY.setLookPrefs(QY))
```

#### 769. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7525` → after: `L7484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7484) · [Before (L7525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7525)

```diff
-       const Ip = [(0, Dp.f)("appManagerUpdated|soundVolume", op), (0, Dp.f)("appManagerUpdated|soundOnFromAd", op), (0, Dp.f)("appManagerUpdated|clientEscMenuOptions", (() => {
+       const pY = [(0, BY.p)("appManagerUpdated|soundVolume", QY), (0, BY.p)("appManagerUpdated|soundOnFromAd", QY), (0, BY.p)("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 770. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7527` → after: `L7486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7486) · [Before (L7527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7527)

```diff
-       })), (0, Dp.f)(jD.e, Op), (0, Dp.f)("appManagerUpdated|enabledDebugFeatures", Zp), (0, Dp.f)("appManagerUpdated|areNametagsHidden", Op), (0, Dp.f)("appManagerUpdated|showDistantNametags", Op), (0, aD.t)(Bp)];
+       })), (0, BY.p)(pB.e, qY), (0, BY.p)("appManagerUpdated|enabledDebugFeatures", lY), (0, BY.p)("appManagerUpdated|areNametagsHidden", qY), (0, BY.p)("appManagerUpdated|showDistantNametags", qY), (0, vB.z)(yY)];
```

#### 771. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7532-L7537` → after: `L7491-L7496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7491-L7496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7491-L7496) · [Before (L7532-L7537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7532-L7537)

```diff
-     var rD = gp(43080),
-       dD = gp(43084);
-     var VD = (0, dD.d)("lend"),
-       vD = (0, dD.d)("starting"),
-       SD = (0, dD.d)("generation"),
-       RD = (0, dD.d)("end");
+     var FB = bY(43319),
+       xB = bY(43327);
+     var KB = (0, xB.e)("lend"),
+       eB = (0, xB.e)("starting"),
+       DB = (0, xB.e)("generation"),
+       GB = (0, xB.e)("end");
```

#### 772. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7574` → after: `L7533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7533) · [Before (L7574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7574)

```diff
-           0 !== Dp ? (new Uint8Array(op.buffer, Dp, Op.length).set(Op), pp.Fop(gp.headLen, Zp, Tp) && (zp = "sealing")) : zp = "tooLarge"
+           0 !== BY ? (new Uint8Array(QY.buffer, BY, qY.length).set(qY), YY.FbY(bY.headLen, lY, HY) && (vY = "sealing")) : vY = "tooLarge"
```

#### 773. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7583` → after: `L7542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7542) · [Before (L7583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7583)

```diff
-             op = pp.Aop(), op > 0 && (gp = pp.yop())
+             QY = YY.xbY(), QY > 0 && (bY = YY.KbY())
```

#### 774. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7595` → after: `L7554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7554) · [Before (L7595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7595)

```diff
-           pp.sop()
+           YY.ebY()
```

#### 775. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7604` → after: `L7563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7563) · [Before (L7604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7604)

```diff
-           pp.sop()
+           YY.ebY()
```

#### 776. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7631` → after: `L7590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7590) · [Before (L7631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7631)

```diff
-         if (pp.busy() || !sD(pp.memoryBytes(), pp.clipSeconds())) return "Ol";
+         if (YY.busy() || !PB(YY.memoryBytes(), YY.clipSeconds())) return "kp";
```

#### 777. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7639` → after: `L7598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7598) · [Before (L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7639)

```diff
-         if (!gp) return pp.trapped() ? "trapped" : pp.Eb() ? "Eb" : "failed";
+         if (!bY) return YY.trapped() ? "trapped" : YY.Sf() ? "Sf" : "failed";
```

#### 778. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7647-L7687` → after: `L7606-L7646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7606-L7646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7606-L7646) · [Before (L7647-L7687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7647-L7687)

```diff
-       nD = new Set([jp.md.ToggleRecording, jp.md.SaveClip]);
-     var XD = (0, dD.d)("bindings"),
-       mD = (0, dD.d)("module"),
-       WD = (0, dD.d)("memory"),
-       cD = (0, dD.d)("trapped"),
-       GD = (0, dD.d)("Eb"),
-       wD = (0, dD.d)("recycleDue"),
-       PD = (0, dD.d)("loading"),
-       HD = (0, dD.d)("generation"),
-       uD = (0, dD.d)("viewDrawn"),
-       YD = (0, dD.d)("clip"),
-       xD = (0, dD.d)("session"),
-       QD = (0, dD.d)("control"),
-       ED = (0, dD.d)("deferred"),
-       hD = (0, dD.d)("coreU8"),
-       tD = (0, dD.d)("coreU32"),
- ... (25 more removed lines; see GitHub link above)
+       wB = new Set([CY.Zc.ToggleRecording, CY.Zc.SaveClip]);
+     var dB = (0, xB.e)("bindings"),
+       gB = (0, xB.e)("module"),
+       zB = (0, xB.e)("memory"),
+       iB = (0, xB.e)("trapped"),
+       uB = (0, xB.e)("Sf"),
+       OB = (0, xB.e)("recycleDue"),
+       WB = (0, xB.e)("loading"),
+       tB = (0, xB.e)("generation"),
+       EB = (0, xB.e)("viewDrawn"),
+       UB = (0, xB.e)("clip"),
+       NB = (0, xB.e)("session"),
+       IB = (0, xB.e)("control"),
+       sB = (0, xB.e)("deferred"),
+       nB = (0, xB.e)("coreU8"),
+       MB = (0, xB.e)("coreU32"),
+ ... (25 more added lines; see GitHub link above)
```

#### 779. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7817` → after: `L7776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7776) · [Before (L7817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7817)

```diff
-         }, (0, rD.e)(this, la)[la](jp.kd.Prefs, yD(pp, op)), pp && (0, rD.e)(this, uD)[uD] && (0, rD.e)(this, ga)[ga]()
+         }, (0, FB.e)(this, VV)[VV](CY.Uc.Prefs, mB(YY, QY)), YY && (0, FB.e)(this, EB)[EB] && (0, FB.e)(this, kB)[kB]()
```

#### 780. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7824` → after: `L7783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7783) · [Before (L7824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7824)

```diff
-           if (!(0, rD.e)(this, cD)[cD]) return (0, rD.e)(this, mD)[mD] ? void(0, rD.e)(this, la)[la](jp.kd.Control, op) : ((0, rD.e)(this, QD)[QD] = op, void(0, rD.e)(this, ga)[ga]());
+           if (!(0, FB.e)(this, iB)[iB]) return (0, FB.e)(this, gB)[gB] ? void(0, FB.e)(this, VV)[VV](CY.Uc.Control, QY) : ((0, FB.e)(this, IB)[IB] = QY, void(0, FB.e)(this, kB)[kB]());
```

#### 781. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7826` → after: `L7785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7785) · [Before (L7826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7826)

```diff
-         } else(0, rD.e)(this, GD)[GD] || this.deps.coreCommand(jp.kd.Control, op)
+         } else(0, FB.e)(this, uB)[uB] || this.deps.coreCommand(CY.Uc.Control, QY)
```

#### 782. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7832` → after: `L7791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7791) · [Before (L7832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7832)

```diff
-         (0, rD.e)(this, la)[la](jp.kd.FilePartDone, function(pp, op) {
+         (0, FB.e)(this, VV)[VV](CY.Uc.FilePartDone, function(YY, QY) {
```

#### 783. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7839` → after: `L7798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7798) · [Before (L7839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7839)

```diff
-         return (0, rD.e)(this, la)[la](jp.kd.FileDone, function(pp) {
+         return (0, FB.e)(this, VV)[VV](CY.Uc.FileDone, function(YY) {
```

#### 784. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7854` → after: `L7813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7813) · [Before (L7854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7854)

```diff
-         if (!op || !gp) return void(null === pp || void 0 === pp || pp.resolve((0, rD.e)(this, cD)[cD] ? "trapped" : "Ol"));
+         if (!QY || !bY) return void(null === YY || void 0 === YY || YY.resolve((0, FB.e)(this, iB)[iB] ? "trapped" : "kp"));
```

#### 785. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7857` → after: `L7816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7816) · [Before (L7857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7857)

```diff
-         } = this.deps, Tp = Zp.ppp(2);
+         } = this.deps, HY = lY.YQY(2);
```

#### 786. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7863` → after: `L7822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7822) · [Before (L7863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7863)

```diff
-           Bp = null !== (lp = pp[Tp >>> 2]) && void 0 !== lp ? lp : 0, Ip = null !== (bp = pp[1 + (Tp >>> 2)]) && void 0 !== bp ? bp : 0
+           yY = null !== (ZY = YY[HY >>> 2]) && void 0 !== ZY ? ZY : 0, pY = null !== (fY = YY[1 + (HY >>> 2)]) && void 0 !== fY ? fY : 0
```

#### 787. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7870` → after: `L7829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7829) · [Before (L7870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7870)

```diff
-           zp = op.step(), Op = op.kop(), Dp = op.Mop(), ap = op.Xop()
+           vY = QY.step(), qY = QY.AbY(), BY = QY.LbY(), VY = QY.mbY()
```

#### 788. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7872` → after: `L7831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7831) · [Before (L7872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7872)

```diff
-           if (!(0, rD.e)(this, Va)[Va](jp)) throw null === pp || void 0 === pp || pp.resolve("Ol"), jp;
+           if (!(0, FB.e)(this, KV)[KV](CY)) throw null === YY || void 0 === YY || YY.resolve("kp"), CY;
```

#### 789. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7876` → after: `L7835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7835) · [Before (L7876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7876)

```diff
-           const pp = Zp.H6(2, zp);
+           const YY = lY.JYY(2, vY);
```

#### 790. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7884` → after: `L7843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7843) · [Before (L7884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7884)

```diff
-             throw null === pp || void 0 === pp || pp.resolve("Ol"), jp
+             throw null === YY || void 0 === YY || YY.resolve("kp"), CY
```

#### 791. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7891` → after: `L7850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7850) · [Before (L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7891)

```diff
-         if (!(0, rD.e)(this, pa)[pa]() && !(0, rD.e)(this, oa)[oa]()) return (0, rD.e)(this, ba)[ba](), void(null === pp || void 0 === pp || pp.resolve("Ol"));
+         if (!(0, FB.e)(this, SB)[SB]() && !(0, FB.e)(this, JB)[JB]()) return (0, FB.e)(this, yV)[yV](), void(null === YY || void 0 === YY || YY.resolve("kp"));
```

#### 792. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7900` → after: `L7859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7859) · [Before (L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7900)

```diff
-       (0, rD.e)(this, la)[la](jp.kd.Session, function(pp) {
+       (0, FB.e)(this, VV)[VV](CY.Uc.Session, function(YY) {
```

#### 793. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7952` → after: `L7911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7911) · [Before (L7952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7952)

```diff
-       if (!(0, rD.e)(this, mD)[mD]) return Promise.resolve((0, rD.e)(this, cD)[cD] ? "trapped" : "Ol");
+       if (!(0, FB.e)(this, gB)[gB]) return Promise.resolve((0, FB.e)(this, iB)[iB] ? "trapped" : "kp");
```

#### 794. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7981` → after: `L7940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7940) · [Before (L7981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7981)

```diff
-           Tp = (0, rD.e)(this, da)[da]((() => Zp.Dpp()));
+           HY = (0, FB.e)(this, xV)[xV]((() => lY.BQY()));
```

#### 795. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7983-L7984` → after: `L7942-L7943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7942-L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7942-L7943) · [Before (L7983-L7984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7983-L7984)

```diff
-         const zp = this.deps.core.Bpp();
-         if (Tp !== zp) return await (0, rD.e)(this, Ua)[Ua](new Error(`recorder port version ${Tp}, the core's ${zp}`)), !1;
+         const vY = this.deps.core.VQY();
+         if (HY !== vY) return await (0, FB.e)(this, oV)[oV](new Error(`recorder port version ${HY}, the core's ${vY}`)), !1;
```

#### 796. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7989` → after: `L7948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7948) · [Before (L7989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7989)

```diff
-         if (!(0, rD.e)(this, da)[da]((() => ((0, rD.e)(this, mD)[mD] = new op.Wop, (0, rD.e)(this, WD)[WD] = op.Jop(), !0)))) return !1;
+         if (!(0, FB.e)(this, xV)[xV]((() => ((0, FB.e)(this, gB)[gB] = new QY.PbY, (0, FB.e)(this, zB)[zB] = QY.DbY(), !0)))) return !1;
```

#### 797. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7992` → after: `L7951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7951) · [Before (L7992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7992)

```diff
-         return (0, rD.e)(this, QD)[QD] = null, pp && (0, rD.e)(this, la)[la](jp.kd.Control, pp), (0, rD.e)(this, aa)[aa]()
+         return (0, FB.e)(this, IB)[IB] = null, YY && (0, FB.e)(this, VV)[VV](CY.Uc.Control, YY), (0, FB.e)(this, vV)[vV]()
```

#### 798. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7999` → after: `L7958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7958) · [Before (L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7999)

```diff
-       return this.deps.core.E1(0), 1 === this.deps.core.E1(1) || ((0, rD.e)(this, ba)[ba](), this.deps.failed(kD), !1)
+       return this.deps.core.kYY(0), 1 === this.deps.core.kYY(1) || ((0, FB.e)(this, yV)[yV](), this.deps.failed(cB), !1)
```

#### 799. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8003` → after: `L7962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7962) · [Before (L8003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8003)

```diff
-       (0, rD.e)(this, YD)[YD] && (0, rD.e)(this, la)[la](jp.kd.Prefs, yD((0, rD.e)(this, YD)[YD].on, (0, rD.e)(this, YD)[YD].seconds)), (0, rD.e)(this, xD)[xD] && (0, rD.e)(this, KD)[KD]((0, rD.e)(this, xD)[xD])
+       (0, FB.e)(this, UB)[UB] && (0, FB.e)(this, VV)[VV](CY.Uc.Prefs, mB((0, FB.e)(this, UB)[UB].on, (0, FB.e)(this, UB)[UB].seconds)), (0, FB.e)(this, NB)[NB] && (0, FB.e)(this, TB)[TB]((0, FB.e)(this, NB)[NB])
```

#### 800. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8011` → after: `L7970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7970) · [Before (L8011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8011)

```diff
-           return null !== (pp = null === (op = (0, rD.e)(this, YD)[YD]) || void 0 === op ? void 0 : op.seconds) && void 0 !== pp ? pp : 0
+           return null !== (YY = null === (QY = (0, FB.e)(this, UB)[UB]) || void 0 === QY ? void 0 : QY.seconds) && void 0 !== YY ? YY : 0
```

#### 801. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8016` → after: `L7975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7975) · [Before (L8016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8016)

```diff
-         Eb: () => (0, rD.e)(this, GD)[GD],
+         Sf: () => (0, FB.e)(this, uB)[uB],
```

#### 802. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8026` → after: `L7985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7985) · [Before (L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8026)

```diff
-         const Tp = gp.Lop(op.length);
+         const HY = bY.GbY(QY.length);
```

#### 803. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8032` → after: `L7991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7991) · [Before (L8032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8032)

```diff
-       (0, rD.e)(this, HD)[HD]++, (0, rD.e)(this, Oa)[Oa]("Ol"), (0, rD.e)(this, fD)[fD].stop(), this.deps.core.E1(0), (0, rD.e)(this, ja)[ja](), (0, rD.e)(this, cD)[cD] || ((0, rD.e)(this, XD)[XD] = null, this.deps.unload())
+       (0, FB.e)(this, tB)[tB]++, (0, FB.e)(this, lV)[lV]("kp"), (0, FB.e)(this, XB)[XB].stop(), this.deps.core.kYY(0), (0, FB.e)(this, pV)[pV](), (0, FB.e)(this, iB)[iB] || ((0, FB.e)(this, dB)[dB] = null, this.deps.unload())
```

#### 804. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8080` → after: `L8039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8039) · [Before (L8080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8080)

```diff
-       return pp instanceof WebAssembly.RuntimeError && ((0, rD.e)(this, cD)[cD] = !0, (0, rD.e)(this, mD)[mD] = null, (0, rD.e)(this, WD)[WD] = null, (0, rD.e)(this, eD)[eD] = null, (0, rD.e)(this, XD)[XD] = null, (0, rD.e)(this, QD)[QD] = null, (0, rD.e)(this, Oa)[Oa]("trapped") … [truncated]
+       return YY instanceof WebAssembly.RuntimeError && ((0, FB.e)(this, iB)[iB] = !0, (0, FB.e)(this, gB)[gB] = null, (0, FB.e)(this, zB)[zB] = null, (0, FB.e)(this, aB)[aB] = null, (0, FB.e)(this, dB)[dB] = null, (0, FB.e)(this, IB)[IB] = null, (0, FB.e)(this, lV)[lV]("trapped") … [truncated]
```

#### 805. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8082` → after: `L8041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8041) · [Before (L8082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8082)

```diff
-     var Ea = gp(54225);
+     var sV = bY(54398);
```

#### 806. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8084` → after: `L8043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8043) · [Before (L8084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8084)

```diff
-       ["skyblock", () => gp.e(67).then((() => gp(65323)))]
+       ["skyblock", () => bY.e(67).then((() => bY(65608)))]
```

#### 807. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8090-L8091` → after: `L8049-L8050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8049-L8050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8049-L8050) · [Before (L8090-L8091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8090-L8091)

```diff
-         const op = (0, Ea.d)(pp);
-         if (!op) throw new Error(`${pp}'s replay hook module registered no hook`);
+         const QY = (0, sV.e)(YY);
+         if (!QY) throw new Error(`${YY}'s replay hook module registered no hook`);
```

#### 808. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8171-L8189` → after: `L8130-L8148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8130-L8148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8130-L8148) · [Before (L8171-L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8171-L8189)

```diff
-     var fa = (0, dD.d)("bindings"),
-       Ka = (0, dD.d)("module"),
-       Na = (0, dD.d)("memory"),
-       pB = (0, dD.d)("trapped"),
-       oB = (0, dD.d)("generation"),
-       gB = (0, dD.d)("loading"),
-       ZB = (0, dD.d)("lend"),
-       TB = (0, dD.d)("givenUp"),
-       zB = (0, dD.d)("afterSave"),
-       OB = (0, dD.d)("opens"),
-       DB = (0, dD.d)("saveAskedAt"),
-       aB = (0, dD.d)("unload"),
-       BB = (0, dD.d)("dropModule"),
-       IB = (0, dD.d)("loadFailed"),
-       lB = (0, dD.d)("saveReadsBody"),
-       bB = (0, dD.d)("command"),
- ... (3 more removed lines; see GitHub link above)
+     var XV = (0, xB.e)("bindings"),
+       TV = (0, xB.e)("module"),
+       RV = (0, xB.e)("memory"),
+       SV = (0, xB.e)("trapped"),
+       JV = (0, xB.e)("generation"),
+       kV = (0, xB.e)("loading"),
+       Yy = (0, xB.e)("lend"),
+       Qy = (0, xB.e)("givenUp"),
+       by = (0, xB.e)("afterSave"),
+       ly = (0, xB.e)("opens"),
+       Hy = (0, xB.e)("saveAskedAt"),
+       vy = (0, xB.e)("unload"),
+       qy = (0, xB.e)("dropModule"),
+       By = (0, xB.e)("loadFailed"),
+       Vy = (0, xB.e)("saveReadsBody"),
+       yy = (0, xB.e)("command"),
+ ... (3 more added lines; see GitHub link above)
```

#### 809. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8249` → after: `L8208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8208) · [Before (L8249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8249)

```diff
-         if ((0, rD.e)(this, pB)[pB]) return jp.sd.ModuleTrap;
+         if ((0, FB.e)(this, SV)[SV]) return CY.ed.ModuleTrap;
```

#### 810. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8260-L8263` → after: `L8219-L8222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8219-L8222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8219-L8222) · [Before (L8260-L8263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8260-L8263)

```diff
-           if ((0, rD.e)(this, pB)[pB]) return jp.sd.ModuleTrap;
-           const gp = Zp.Dpp(),
-             Tp = this.deps.core.Bpp();
-           if (gp !== Tp) return (0, rD.e)(this, IB)[IB](new Error(`replay port version ${gp}, the core's ${Tp}`), op);
+           if ((0, FB.e)(this, SV)[SV]) return CY.ed.ModuleTrap;
+           const bY = lY.BQY(),
+             HY = this.deps.core.VQY();
+           if (bY !== HY) return (0, FB.e)(this, By)[By](new Error(`replay port version ${bY}, the core's ${HY}`), QY);
```

#### 811. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8269-L8270` → after: `L8228-L8229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8228-L8229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8228-L8229) · [Before (L8269-L8270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8269-L8270)

```diff
-               (0, rD.e)(this, Ka)[Ka] = new pp.Gop, (0, rD.e)(this, Na)[Na] = pp.wop()
-             }))) return jp.sd.ModuleTrap
+               (0, FB.e)(this, TV)[TV] = new YY.rbY, (0, FB.e)(this, RV)[RV] = YY.jbY()
+             }))) return CY.ed.ModuleTrap
```

#### 812. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8276-L8277` → after: `L8235-L8236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8235-L8236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8235-L8236) · [Before (L8276-L8277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8276-L8277)

```diff
-           0 !== zp && (new Uint8Array(Zp.buffer, zp, pp.length).set(pp), op.open(), null !== gp && op.uop(gp), (0, rD.e)(this, TB)[TB] = (0, rD.e)(this, ZB)[ZB], (0, rD.e)(this, zB)[zB] = null, (0, rD.e)(this, OB)[OB]++, Tp = !0)
-         })) ? Tp ? "opening" : jp.sd.TooLarge : jp.sd.ModuleTrap
+           0 !== vY && (new Uint8Array(lY.buffer, vY, YY.length).set(YY), QY.open(), null !== bY && QY.cbY(bY), (0, FB.e)(this, Qy)[Qy] = (0, FB.e)(this, Yy)[Yy], (0, FB.e)(this, by)[by] = null, (0, FB.e)(this, ly)[ly]++, HY = !0)
+         })) ? HY ? "opening" : CY.ed.TooLarge : CY.ed.ModuleTrap
```

#### 813. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8285` → after: `L8244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8244) · [Before (L8285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8285)

```diff
-         } = this.deps, Tp = Zp.zpp(pp);
+         } = this.deps, HY = lY.vQY(YY);
```

#### 814. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8290` → after: `L8249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8249) · [Before (L8290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8290)

```diff
-           Op = op.step(zp, Tp - zp), Dp = op.kop()
+           qY = QY.step(vY, HY - vY), BY = QY.AbY()
```

#### 815. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8294` → after: `L8253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8253) · [Before (L8294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8294)

```diff
-         const ap = Zp.H6(1, Op);
+         const VY = lY.JYY(1, qY);
```

#### 816. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8300` → after: `L8259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8259) · [Before (L8300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8300)

```diff
-           return (0, rD.e)(this, lB)[lB] ? (0, rD.e)(this, zB)[zB] = "drop" : (0, rD.e)(this, BB)[BB](), void Zp.Tpp(jp.sd.Port)
+           return (0, FB.e)(this, Vy)[Vy] ? (0, FB.e)(this, by)[by] = "drop" : (0, FB.e)(this, qy)[qy](), void lY.HQY(CY.ed.Port)
```

#### 817. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8322` → after: `L8281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8281) · [Before (L8322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8322)

```diff
-           gp.Yop(pp, op)
+           bY.hbY(YY, QY)
```

#### 818. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8327` → after: `L8286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8286) · [Before (L8327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8327)

```diff
-           gp.xop(pp[0], pp[1], pp[2], op[0], op[1], op[2])
+           bY.wbY(YY[0], YY[1], YY[2], QY[0], QY[1], QY[2])
```

#### 819. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8332` → after: `L8291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8291) · [Before (L8332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8332)

```diff
-           gp.Qop(pp, op)
+           bY.dbY(YY, QY)
```

#### 820. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8337` → after: `L8296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8296) · [Before (L8337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8337)

```diff
-           gp.Eop(pp, op)
+           bY.gbY(YY, QY)
```

#### 821. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8342` → after: `L8301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8301) · [Before (L8342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8342)

```diff
-           gp.eop(pp, op)
+           bY.zbY(YY, QY)
```

#### 822. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8356` → after: `L8315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8315) · [Before (L8356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8356)

```diff
-             op = pp.save(), 0 !== op && (gp = new Uint8Array(Zp.buffer, pp.fop(), pp.Kop()).slice())
+             QY = YY.save(), 0 !== QY && (bY = new Uint8Array(lY.buffer, YY.ibY(), YY.ubY()).slice())
```

#### 823. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8366-L8367` → after: `L8325-L8326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8325-L8326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8325-L8326) · [Before (L8366-L8367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8366-L8367)

```diff
-               const zp = Zp.pgp();
-               0 !== zp && pp >= 0 && op >= 0 && pp + op <= zp && (gp = new Uint8Array(Tp.buffer, Zp.ogp() + pp, op))
+               const vY = lY.ObY();
+               0 !== vY && YY >= 0 && QY >= 0 && YY + QY <= vY && (bY = new Uint8Array(HY.buffer, lY.WbY() + YY, QY))
```

#### 824. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8373` → after: `L8332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8332) · [Before (L8373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8373)

```diff
-               pp.ggp()
+               YY.tbY()
```

#### 825. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8386` → after: `L8345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8345) · [Before (L8386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8386)

```diff
-           op.Zgp(pp)
+           QY.EbY(YY)
```

#### 826. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8391` → after: `L8350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8350) · [Before (L8391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8391)

```diff
-           op.Tgp(pp)
+           QY.UbY(YY)
```

#### 827. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8418` → after: `L8377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8377) · [Before (L8418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8418)

```diff
-       }) ? "reloading" : jp.sd.ModuleLoad
+       }) ? "reloading" : CY.ed.ModuleLoad
```

#### 828. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8448` → after: `L8407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8407) · [Before (L8448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8448)

```diff
-       (0, rD.e)(this, pB)[pB] = !0, (0, rD.e)(this, Ka)[Ka] = null, (0, rD.e)(this, Na)[Na] = null, (0, rD.e)(this, fa)[fa] = null, this.deps.crash(this.deps.markTrapped(pp)), this.deps.core.Tpp(jp.sd.ModuleTrap)
+       (0, FB.e)(this, SV)[SV] = !0, (0, FB.e)(this, TV)[TV] = null, (0, FB.e)(this, RV)[RV] = null, (0, FB.e)(this, XV)[XV] = null, this.deps.crash(this.deps.markTrapped(YY)), this.deps.core.HQY(CY.ed.ModuleTrap)
```

#### 829. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8450-L8451` → after: `L8409-L8410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8409-L8410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8409-L8410) · [Before (L8450-L8451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8450-L8451)

```diff
-     var AB = gp(9074),
-       yB = gp(43245);
+     var Ly = bY(9241),
+       my = bY(43493);
```

#### 830. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8462` → after: `L8421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8421) · [Before (L8462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8462)

```diff
-         case jp.yd.FlyingText: {
+         case CY.md.FlyingText: {
```

#### 831. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8467` → after: `L8426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8426) · [Before (L8467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8467)

```diff
-             return void console.warn(`${sB} a replay's flying text isn't JSON`, Bp)
+             return void console.warn(`${Py} a replay's flying text isn't JSON`, yY)
```

#### 832. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8469` → after: `L8428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8428) · [Before (L8469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8469)

```diff
-           Dp.e.Zl("forceFlyingMiddleMessage", {
+           BY.n.Rp("forceFlyingMiddleMessage", {
```

#### 833. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8471` → after: `L8430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8430) · [Before (L8471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8471)

```diff
-             np: pp.np,
+             dY: YY.dY,
```

#### 834. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8473` → after: `L8432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8432) · [Before (L8473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8473)

```diff
-             Xp: pp.Xp
+             gY: YY.gY
```

#### 835. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8477` → after: `L8436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8436) · [Before (L8477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8477)

```diff
-         case jp.yd.PlayerKilled:
+         case CY.md.PlayerKilled:
```

#### 836. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8481` → after: `L8440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8440) · [Before (L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8481)

```diff
-               deadEId: null !== (op = LB(pp.dead)) && void 0 !== op ? op : "",
+               deadEId: null !== (QY = jy(YY.dead)) && void 0 !== QY ? QY : "",
```

#### 837. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8483` → after: `L8442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8442) · [Before (L8483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8483)

```diff
-               withItem: null !== (gp = pp.withItem) && void 0 !== gp ? gp : "",
+               withItem: null !== (bY = YY.withItem) && void 0 !== bY ? bY : "",
```

#### 838. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8488` → after: `L8447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8447) · [Before (L8488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8488)

```diff
-         case jp.yd.Killfeed:
+         case CY.md.Killfeed:
```

#### 839. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8494-L8495` → after: `L8453-L8454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8453-L8454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8453-L8454) · [Before (L8494-L8495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8494-L8495)

```diff
-                 name: null !== (Zp = pp.killerName) && void 0 !== Zp ? Zp : void 0,
-                 colour: null !== (Tp = pp.killerColour) && void 0 !== Tp ? Tp : void 0
+                 name: null !== (lY = YY.killerName) && void 0 !== lY ? lY : void 0,
+                 colour: null !== (HY = YY.killerColour) && void 0 !== HY ? HY : void 0
```
